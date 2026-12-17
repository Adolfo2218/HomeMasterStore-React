import React,{useState} from 'react';
import {Link,useNavigate} from 'react-router-dom';
import {useAuth} from '../context/AuthContext.jsx';
import {useCarrito} from '../context/CarritoContext.jsx';
import {formatoCLP} from '../components/Tienda.jsx';
import {useProductos} from '../context/ProductosContext.jsx';

export default function Checkout(){
 const {usuario,peticionProtegida,cargandoSesion}=useAuth();const {carrito,total,vaciar}=useCarrito();const productosContexto=useProductos();const recargar=productosContexto?.recargar||(()=>{});const nav=useNavigate();
 const [direccion,setDireccion]=useState('');const [procesando,setProcesando]=useState(false);const [error,setError]=useState('');const [orden,setOrden]=useState(null);
 async function comprar(e){e.preventDefault();setError('');if(!carrito.length){setError('Tu carrito está vacío.');return;}setProcesando(true);
  try{const resultado=await peticionProtegida('/api/v1/ordenes',{method:'POST',body:JSON.stringify({direccionEntrega:direccion,items:carrito.map(p=>({productoId:Number(p.id),cantidad:Number(p.cantidad)||1}))})});setOrden(resultado);vaciar();recargar();}
  catch(err){setError(err.message||'No fue posible registrar la compra. Verifica el stock e inténtalo nuevamente.');}
  finally{setProcesando(false);}
 }
 if(cargandoSesion)return <main className="container py-5" role="status">Restaurando sesión…</main>;
 if(orden)return <main className="container py-5" style={{maxWidth:760}}><div className="alert alert-success"><h1 className="h3">¡Compra registrada correctamente!</h1><p>Tu orden #{orden.id} fue registrada y quedó en estado {orden.estado}.</p><p>Total: <strong>{formatoCLP(orden.total)}</strong></p></div><p><Link className="btn btn-success" to="/mis-ordenes">Ver mis compras</Link> <Link className="btn btn-outline-secondary" to="/productos">Volver a la tienda</Link></p></main>;
 if(usuario?.rol!=='Cliente')return <main className="container py-5"><h1>Finalizar compra</h1><p>Debes iniciar sesión con una cuenta de cliente para realizar una compra.</p><Link to="/login" className="btn btn-success">Iniciar sesión</Link></main>;
 return <main className="container py-5" style={{maxWidth:820}}><h1>Finalizar compra</h1><p className="text-muted">Revisa tu pedido e ingresa la dirección de despacho. El pago es una simulación académica; la orden y el descuento de stock sí se registran en el backend.</p>
  {!carrito.length?<div className="alert alert-info">No tienes productos en el carrito. <Link to="/productos">Volver al catálogo</Link></div>:<><div className="table-responsive"><table className="table"><thead><tr><th>Producto</th><th>Cantidad</th><th>Precio</th><th>Subtotal</th></tr></thead><tbody>{carrito.map(p=><tr key={p.id}><td>{p.nombre}</td><td>{p.cantidad||1}</td><td>{formatoCLP(p.precio)}</td><td>{formatoCLP(Number(p.precio)*(Number(p.cantidad)||1))}</td></tr>)}</tbody></table></div><h2 className="h4 text-end">Total: {formatoCLP(total)}</h2><form onSubmit={comprar}><label className="form-label" htmlFor="direccion-entrega">Dirección de entrega</label><textarea id="direccion-entrega" className="form-control mb-3" rows="3" maxLength="300" required value={direccion} onChange={e=>setDireccion(e.target.value)} placeholder="Calle, número, comuna y región"/><small className="text-muted">Máximo 300 caracteres.</small>{error&&<div className="alert alert-danger mt-3" role="alert"><h2 className="h5">Compra no registrada</h2><p className="mb-0">{error}</p></div>}<div className="mt-3"><button className="btn btn-success" disabled={procesando}>{procesando?'Registrando compra…':'Confirmar compra'}</button> <Link to="/carrito" className="btn btn-outline-secondary">Volver al carrito</Link></div></form></>}
 </main>;
}
