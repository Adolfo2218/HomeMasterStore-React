import React from 'react';
import {Link} from 'react-router-dom';
import {Header} from './Tienda.jsx';
import {useAuth} from '../context/AuthContext.jsx';

export function Layout({children}) {return <><Header/><main className="pagina-react">{children}</main><Footer/></>}
export function Footer(){const {usuario}=useAuth();if(usuario?.rol==='Vendedor')return <footer className="footer-react"><div className="container"><strong>Home Master Store</strong><p>Panel de consulta de productos y órdenes.</p></div></footer>;return <footer className="footer-react"><div className="container"><strong>Home Master Store</strong><p>Semillas, packs y artículos para tu hogar y jardín.</p><nav><Link to="/">Inicio</Link><Link to="/productos">Productos</Link><Link to="/contacto">Contacto</Link></nav></div></footer>}
export function SoloAdministrador({children}) {return <SoloRoles roles={['Administrador']}>{children}</SoloRoles>}
export function SoloRoles({children,roles=[]}) {const {usuario,cargandoSesion}=useAuth();if(cargandoSesion)return <Layout><main className="container py-5" role="status">Comprobando sesión...</main></Layout>;if(!usuario||!roles.includes(usuario.rol))return <Layout><section className="container seccion-react"><h1>Acceso restringido</h1><p>No tienes permisos para acceder a esta sección.</p><Link to="/login">Iniciar sesión</Link></section></Layout>;return children;}
