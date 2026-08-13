# Componentes del catálogo

## Secciones activas

- `AppHeader.vue`: identidad J&M, acceso al catálogo y cotización directa.
- `HeroSection.vue`: propuesta comercial e ilustración CSS de cierre e hilo.
- `CatalogSection.vue`: filtros por categoría, tarjetas y apertura del modal.
- `AppFooter.vue`: resumen comercial y WhatsApp.
- `FloatingContact.vue`: panel con cuatro preguntas y mensaje personalizado.

`enabledSections` en `site.config.js` controla el renderizado. Las secciones Nosotros, Beneficios y Contacto permanecen disponibles como herencia de la plantilla, pero están desactivadas.

## Pedido

`OrderModal.vue` recibe un producto y solicita cantidad, unidad, provincia, distrito y dirección. `useWhatsApp.js` crea el mensaje y la URL; la lógica no debe duplicarse en tarjetas.

`deliveryLocations.js` contiene una cobertura inicial para Lima, Callao y coordinación de otras provincias. Amplía ese archivo únicamente con cobertura confirmada por el negocio.

## Visuales

- `ProductVisual.vue`: muestra el WebP optimizado de cada producto y conserva una ilustración CSS como respaldo.
- `productImages.js`: importa de forma estática los archivos de `src/assets/products` para que Vite los optimice.
- `scripts/prepare-product-image.py`: genera el WebP 1200 × 675 de cada fotografía y permite conservar un punto de enfoque al recortar.
- `theme.css`: contiene variantes de azul jean, naranja y blanco humo.
- `components.css`: mantiene superficies planas y reserva el efecto aero para botones.

## Catálogo

Cada objeto de `catalog.json` necesita `id`, `name`, `category`, `description`, `price`, `badge` y `visualType`. Cada `id` debe tener un WebP de 1200 × 675 registrado en `productImages.js`; los valores válidos de respaldo para `visualType` son `zipper` y `thread`.
