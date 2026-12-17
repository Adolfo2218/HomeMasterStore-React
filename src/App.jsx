import React, {useEffect} from 'react';
import {Routes,Route,Link,useLocation,Navigate} from 'react-router-dom';
import {CarritoProvider} from './context/CarritoContext.jsx';
import {AuthProvider} from './context/AuthContext.jsx';
import {ProductosProvider} from './context/ProductosContext.jsx';
import {Layout,SoloAdministrador,SoloRoles} from './components/Layout.jsx';
import {useAuth} from './context/AuthContext.jsx';
import {CarritoPagina} from './components/Tienda.jsx';
import Inicio from './pages/Inicio.jsx';
import Productos from './pages/Productos.jsx';
import Nosotros from './pages/Nosotros.jsx';
import Contacto from './pages/Contacto.jsx';
import {Blog,Articulo} from './pages/Blog.jsx';
import {Usuarios,NuevoUsuario} from './pages/Usuarios.jsx';
import AdministrarProductos from './pages/AdministrarProductos.jsx';
import {Login} from './pages/Login.jsx';
import {Registro} from './pages/Registro.jsx';
import DetalleProducto from './pages/DetalleProducto.jsx';
import Checkout from './pages/Checkout.jsx';
import Ordenes from './pages/Ordenes.jsx';
import './styles/ajustes.css';
function Desconocida(){return <Layout><section className="container seccion-react"><h1>Página no encontrada</h1><Link to="/">Volver al inicio</Link></section></Layout>}
function ScrollTop(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo(0,0)},[pathname]);return null}
function Rutas(){const {usuario,cargandoSesion}=useAuth();const {pathname}=useLocation();const rutasVendedor=pathname==='/productos'||pathname.startsWith('/productos/')||pathname==='/ordenes';if(cargandoSesion)return <Layout><main className="container py-5" role="status">Restaurando sesión…</main></Layout>;if(usuario?.rol==='Vendedor'&&!rutasVendedor)return <Navigate to="/productos" replace/>;return <><ScrollTop/><Routes>
<Route path="/" element={<Inicio/>}/><Route path="/index" element={<Inicio/>}/>
<Route path="/productos" element={<Productos/>}/><Route path="/productos/:id" element={<DetalleProducto/>}/><Route path="/carrito" element={<CarritoPagina/>}/><Route path="/checkout" element={<Layout><Checkout/></Layout>}/><Route path="/ordenes" element={<SoloRoles roles={['Administrador','Vendedor']}><Layout><Ordenes/></Layout></SoloRoles>}/><Route path="/mis-ordenes" element={<SoloRoles roles={['Cliente']}><Layout><Ordenes misOrdenes/></Layout></SoloRoles>}/>
<Route path="/login" element={<Layout><Login/></Layout>}/><Route path="/registrar" element={<Layout><Registro/></Layout>}/>
<Route path="/usuarios" element={<SoloAdministrador><Layout><Usuarios/></Layout></SoloAdministrador>}/>
<Route path="/nuevou" element={<SoloAdministrador><Layout><NuevoUsuario/></Layout></SoloAdministrador>}/>
<Route path="/admin/productos" element={<SoloAdministrador><Layout><AdministrarProductos/></Layout></SoloAdministrador>}/>
<Route path="/nosotros" element={<Nosotros/>}/><Route path="/contacto" element={<Contacto/>}/>
<Route path="/blog" element={<Blog/>}/><Route path="/blogs/:slug" element={<Articulo/>}/>
<Route path="*" element={<Desconocida/>}/></Routes></>}
export default function App(){return <AuthProvider><CarritoProvider><ProductosProvider><Rutas/></ProductosProvider></CarritoProvider></AuthProvider>}
