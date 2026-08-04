# Importaciones J&M Sayani

Catálogo web de cierres nacionales e importados e hilos para la industria del jean. Permite filtrar productos, preparar pedidos con datos de delivery y enviarlos a WhatsApp Business.

## Desarrollo local

```sh
npm install
npm run dev
```

## Contenido principal

- `src/config/site.config.js`: marca, textos, teléfono y preguntas de WhatsApp.
- `src/data/catalog.json`: productos y descripciones.
- `src/data/deliveryLocations.js`: provincias y distritos disponibles en el modal.
- `src/assets/products`: fotografías WebP de catálogo en formato 1200 × 675.
- `src/assets/images/tienda-fisica-hero.webp`: fotografía optimizada de la tienda física usada en el Hero.
- `src/data/productImages.js`: registro de imágenes optimizadas por Vite.
- `src/styles/theme.css`: paleta azul jean, naranja y blanco humo.
- `src/styles/components.css`: diseño flat y botones aero.

Las secciones activas son Header, Hero, Catálogo, Footer y panel flotante de WhatsApp. Se controlan mediante `enabledSections`; las demás secciones heredadas de la plantilla permanecen desactivadas.

## Pedidos

Cada tarjeta abre un modal con producto, cantidad, unidad, provincia, distrito y dirección. Al confirmar, la información se convierte en un mensaje dirigido a `+51 949 176 665`. La disponibilidad, el precio y el costo del delivery se confirman por WhatsApp; la web no inventa esos datos.

## Verificación

```sh
npm run check
```

## Despliegue

Existe soporte para GitHub Pages y OpenAI Sites, pero no hay despliegue automático. El workflow de Pages solo se ejecuta manualmente mediante `workflow_dispatch`.
