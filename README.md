# HomeMasterStore – Frontend React

Aplicación React 19 + Vite 7 para Home Master Store.

## Ejecutar

1. Iniciar primero el backend Spring Boot en `http://localhost:8080`.
2. En esta carpeta ejecutar:

```bash
npm ci
npm run dev
```

3. Abrir `http://localhost:5173`.

## Funcionalidades de esta versión
- Catálogo conectado a la API REST.
- Detalle de producto, precio en pesos chilenos y stock disponible.
- Carrito con cantidades y persistencia local.
- Checkout con dirección; registra la orden en el backend.
- Historial de compras para CLIENTE.
- Panel de órdenes para ADMIN y VENDEDOR.
- Vista VENDEDOR restringida a catálogo y consulta de órdenes.
- Administración de productos y usuarios para ADMIN.

El pago es una simulación académica: no se conecta con una pasarela externa.

## Verificación

```bash
npm run build
npm test
```

El proxy de Vite envía `/api` a `http://localhost:8080`.
