# Cambios frontend – correcciones Evaluación 3

- Perfil VENDEDOR reconocido por AuthContext.
- Navegación de vendedor limitada a catálogo y órdenes; ocultos carrito y enlaces ajenos al rol.
- Vista de órdenes y detalle compartida por vendedor/administrador; vendedor solo consulta.
- Checkout conectado a `POST /api/v1/ordenes`, con dirección y cantidades.
- Vista de compra exitosa y errores de compra no registrada.
- Carrito con cantidad por producto, actualización y eliminación.
- Precios presentados en pesos chilenos.
- Catálogo de respaldo actualizado sin nombres de relleno ni precios cero; sus valores son demostrativos y deben cotejarse con el catálogo real.
- Administración de productos incluye descripción y stock.
- Administración de usuarios permite seleccionar VENDEDOR y dispone de edición/eliminación.
- Pruebas actualizadas para formato CLP, vista VENDEDOR y flujo de compra.

Ejecutar `npm ci`, `npm run build` y `npm test` antes de entregar.
