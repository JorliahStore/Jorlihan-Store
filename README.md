# JorlihanStore

Proyecto frontend de una tienda de ropa creada únicamente con HTML, CSS y JavaScript.

## Incluye

- Catálogo responsive.
- Buscador y filtros con estado compartible en la URL y navegación Atrás/Adelante.
- Página individual de producto.
- Tallas y colores.
- Favoritos.
- Carrito persistente con localStorage y opción para vaciarlo manualmente.
- Cupones de descuento.
- Registro e inicio de sesión local (demo).
- Checkout con envío/retiro, autocompletado de cuenta y coordinación por WhatsApp.
- Diseño responsive para PC y móvil.

## Ejecutar

Para cargar el catálogo desde `data/products.json`, sirve el proyecto mediante Live Server en VS Code o un servidor HTTP local. Si abres `index.html` directamente con `file://`, el navegador puede bloquear `fetch` y la tienda usará el catálogo local de respaldo incluido en `js/app.js`.

## Pedidos y pagos

El resumen del pedido y el medio de pago seleccionado se preparan en WhatsApp. Si se elige transferencia, el mensaje incluye los datos bancarios y pide adjuntar el comprobante manualmente; el enlace no puede adjuntar archivos automáticamente. El sitio no procesa pagos ni debe solicitar datos de tarjetas en este flujo. El carrito, el cupón y el borrador del checkout se conservan en `localStorage`; el borrador incluye datos personales, así que evita guardar datos en dispositivos compartidos.

Para producción, el login y los pedidos deben conectarse a un backend, y el pago debe integrarse mediante un proveedor seguro como Webpay, Mercado Pago, Stripe u otro servicio, sin manejar datos de tarjetas directamente en JavaScript del navegador.
