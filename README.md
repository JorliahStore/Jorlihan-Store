# UrbanStyle Pro

Proyecto frontend de una tienda de ropa creada únicamente con HTML, CSS y JavaScript.

## Incluye

- Catálogo responsive.
- Buscador y filtros.
- Página individual de producto.
- Tallas y colores.
- Favoritos.
- Carrito persistente con localStorage.
- Cupones de descuento.
- Registro e inicio de sesión local (demo).
- Checkout con envío y coordinación del pedido por WhatsApp.
- Diseño responsive para PC y móvil.

## Ejecutar

Abre `index.html` en el navegador. Para una mejor experiencia puedes usar la extensión Live Server de VS Code.

## Pedidos y pagos

El resumen del pedido y los datos de transferencia se preparan en WhatsApp para coordinar la compra. Después de transferir, el cliente debe adjuntar manualmente el comprobante en el chat; el enlace no puede adjuntar archivos automáticamente. El sitio no procesa pagos ni debe solicitar datos de tarjetas en este flujo. El carrito y el cupón se conservan localmente en el navegador.

Para producción, el login y los pedidos deben conectarse a un backend, y el pago debe integrarse mediante un proveedor seguro como Webpay, Mercado Pago, Stripe u otro servicio, sin manejar datos de tarjetas directamente en JavaScript del navegador.
