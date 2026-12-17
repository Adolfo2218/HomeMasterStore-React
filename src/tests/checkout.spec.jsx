import React from 'react';
import Checkout from '../pages/Checkout.jsx';
import Ordenes from '../pages/Ordenes.jsx';
import {montar,cambiar,enviar,pulsar,esperar,apiMock,clienteApi,vendedorApi} from './utils.jsx';

describe('Compra y órdenes integradas',()=>{
 let vista;
 beforeEach(()=>{localStorage.clear();apiMock.reset();});
 afterEach(async()=>{if(vista)await vista.desmontar();vista=null;});
 const q=s=>vista.container.querySelector(s);
 it('66. Cliente registra una orden desde el checkout y se vacía el carrito',async()=>{
  apiMock.sesion(clienteApi);
  localStorage.setItem('carrito',JSON.stringify([{id:1,nombre:'Semillas de tomate',precio:2490,stock:40,imagen:'img/1.jpg',cantidad:2}]));
  vista=await montar(<Checkout/>);
  await esperar(()=>!!q('#direccion-entrega'));
  await cambiar(q('#direccion-entrega'),'Av. Los Jardines 123, Melipilla');
  await enviar(q('form'));
  await esperar(()=>vista.container.textContent.includes('Compra registrada correctamente'));
  expect(apiMock.ordenes.length).toBe(1);
  expect(apiMock.ordenes[0].total).toBe(4980);
  expect(JSON.parse(localStorage.getItem('carrito'))).toEqual([]);
 });
 it('67. Vendedor consulta el detalle de una orden',async()=>{
  apiMock.sesion(vendedorApi);
  apiMock.ordenes=[{id:7,clienteId:2,cliente:'Ana Test',correo:'ana@test.cl',direccionEntrega:'Calle 123, Melipilla',total:4980,estado:'RECIBIDA',creadaEn:new Date().toISOString(),detalles:[{id:1,productoId:1,nombreProducto:'Semillas de tomate',cantidad:2,precioUnitario:2490,subtotal:4980}]}];
  vista=await montar(<Ordenes/>);
  await esperar(()=>vista.container.textContent.includes('Ana Test'));
  await pulsar([...vista.container.querySelectorAll('button')].find(b=>b.textContent==='Ver detalle'));
  expect(vista.container.textContent).toContain('Calle 123, Melipilla');
  expect(vista.container.textContent).toContain('Semillas de tomate');
 });
});
