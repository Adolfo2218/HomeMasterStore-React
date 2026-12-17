import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
const CarritoContext = createContext(null);
export function CarritoProvider({children}) {
  const [carrito,setCarrito] = useState(() => { try { const items=JSON.parse(localStorage.getItem('carrito')||'[]'); return Array.isArray(items)?items.map(p=>({...p,cantidad:Math.max(1,Number(p.cantidad)||1)})):[]; } catch { return []; } });
  useEffect(()=>localStorage.setItem('carrito',JSON.stringify(carrito)),[carrito]);
  const agregar = (producto) => setCarrito(anterior=>{const id=producto.id;const existente=anterior.find(p=>String(p.id)===String(id));if(existente)return anterior.map(p=>String(p.id)===String(id)?{...p,cantidad:(Number(p.cantidad)||1)+1}:p);return [...anterior,{...producto,cantidad:1}];});
  const cambiarCantidad=(id,cantidad)=>setCarrito(anterior=>anterior.map(p=>String(p.id)===String(id)?{...p,cantidad:Math.max(1,Math.min(99,Number(cantidad)||1))}:p));
  const eliminar = (index) => setCarrito(anterior=>anterior.filter((_,i)=>i!==index));
  const vaciar = () => setCarrito([]);
  const total = useMemo(()=>carrito.reduce((s,p)=>s+(typeof p.precio === 'number'?p.precio:Number(String(p.precio).replace(/[^0-9.,]/g,'').replace(',','.'))||0)*(Number(p.cantidad)||1),0),[carrito]);
  const cantidadTotal=useMemo(()=>carrito.reduce((s,p)=>s+(Number(p.cantidad)||1),0),[carrito]);
  return <CarritoContext.Provider value={{carrito,agregar,eliminar,cambiarCantidad,vaciar,total,cantidadTotal}}>{children}</CarritoContext.Provider>;
}
export const useCarrito=()=>useContext(CarritoContext);
