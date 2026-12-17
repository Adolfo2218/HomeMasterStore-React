import React from 'react';
import {Link, useParams} from 'react-router-dom';
import {Layout} from '../components/Layout.jsx';
import {useProductos} from '../context/ProductosContext.jsx';
import {productos as productosDemo} from '../data/productos.js';
import {formatoCLP} from '../components/Tienda.jsx';
import {useCarrito} from '../context/CarritoContext.jsx';
import {useAuth} from '../context/AuthContext.jsx';

export default function DetalleProducto(){
  const {id}=useParams();
  const estado=useProductos();
  const {agregar}=useCarrito();
  const {usuario}=useAuth();
  const lista=estado?.productos?.length?estado.productos:productosDemo;
  const producto=lista.find(p=>String(p.id)===String(id));
  if(estado?.cargando)return <Layout><main className="container py-5" role="status">Cargando detalle del producto...</main></Layout>;
  if(!producto)return <Layout><section className="container seccion-react"><h1>Producto no encontrado</h1><Link to="/productos">Volver al catálogo</Link></section></Layout>;
  return <Layout><section className="container seccion-react"><p><Link to="/productos">← Volver al catálogo</Link></p><div className="row g-4 align-items-start"><div className="col-md-5"><img className="img-fluid rounded" src={'/'+String(producto.imagen||'').replace(/^\//,'')} alt={producto.nombre}/></div><div className="col-md-7"><h1>{producto.nombre}</h1><p className="text-muted">Categoría: {producto.categoria||'Sin categoría'}</p><h2>{formatoCLP(producto.precio)}</h2>{producto.etiqueta&&<p><span className="badge bg-success">{producto.etiqueta}</span></p>}<p>{producto.descripcion||'Consulta la información del producto en nuestro catálogo.'}</p><p><strong>Stock disponible:</strong> {producto.stock ?? 'No informado'}</p>{usuario?.rol!=='Vendedor'&&<button type="button" className="btn btn-success" disabled={Number(producto.stock)===0} onClick={()=>agregar(producto)}>{Number(producto.stock)===0?'Sin stock':'Agregar al carrito'}</button>}</div></div></section></Layout>;
}
