/**
 * CENTRO DE PERSONALIZACIÓN
 * Codex debe empezar por este archivo y por data/catalog.json.
 * Para ocultar una sección, elimina su id de enabledSections; no edites App.vue.
 */
export const siteConfig = {
  brand: {
    name: "Importaciones J&M Sayani",
    shortName: "J&M",
    tagline: "Insumos que mantienen tu producción en marcha",
    description:
      "Cierres nacionales e importados e hilos para confección, con venta por mayor y menor.",
  },

  // Valores válidos: header, hero, catalog, about, benefits, contact, footer, floating-contact.
  enabledSections: [
    "header",
    "hero",
    "catalog",
    "footer",
    "floating-contact",
  ],

  hero: {
    eyebrow: "Insumos para la industria del jean",
    title: "Cierres e hilos para confeccionar sin detenerte.",
    description:
      "Abastece tu taller o producción con cierres nacionales e importados e hilos especializados. Compra por mayor o menor y solicita delivery.",
    primaryAction: { label: "Explorar productos", href: "#catalog" },
    secondaryAction: {
      label: "Cotizar por WhatsApp",
      href: "https://wa.me/51949176665?text=Hola%2C%20quisiera%20solicitar%20una%20cotizaci%C3%B3n.",
    },
    highlights: ["Venta por mayor", "Venta por menor", "Delivery"],
  },

  catalog: {
    eyebrow: "Catálogo",
    title: "Todo para el ritmo de tu taller",
    description:
      "Selecciona un producto, indica la cantidad y envía tu pedido directamente a nuestro WhatsApp Business.",
    emptyMessage: "Agrega elementos en src/data/catalog.json.",
  },

  about: {
    eyebrow: "Nosotros",
    title: "[Historia, experiencia o propósito]",
    description:
      "[Texto breve que genere confianza sin inventar certificaciones ni cifras.]",
    visualLabel: "Imagen sobre el negocio · formato recomendado 4:5",
  },

  benefits: {
    eyebrow: "Cómo funciona",
    title: "[Proceso simple o beneficios principales]",
    items: [
      { title: "[Paso o beneficio 1]", description: "[Descripción breve.]" },
      { title: "[Paso o beneficio 2]", description: "[Descripción breve.]" },
      { title: "[Paso o beneficio 3]", description: "[Descripción breve.]" },
    ],
  },

  contact: {
    eyebrow: "Contacto",
    title: "[Invitación clara a conversar o comprar]",
    description: "[Indica el siguiente paso y el tiempo de respuesta, si se conoce.]",
    label: "Hablar por WhatsApp",
    url: "https://wa.me/51949176665?text=Hola%2C%20quisiera%20informaci%C3%B3n%20sobre%20sus%20productos.",
    phone: "51949176665",
    phoneDisplay: "+51 949 176 665",
    note: "Venta por mayor y menor · Servicio de delivery",
    panelTitle: "¿Qué necesitas para tu producción?",
    panelDescription: "Elige una consulta o escribe tu propio mensaje.",
    questions: [
      {
        label: "Quiero una cotización por mayor",
        message: "Hola, quisiera solicitar una cotización por mayor de sus productos.",
      },
      {
        label: "Consultar cierres disponibles",
        message: "Hola, quisiera conocer los cierres nacionales e importados disponibles.",
      },
      {
        label: "Consultar hilos disponibles",
        message: "Hola, quisiera conocer sus tipos de hilos, colores y presentaciones disponibles.",
      },
      {
        label: "Consultar cobertura de delivery",
        message: "Hola, quisiera consultar si realizan delivery a mi ubicación y cuál es el costo.",
      },
    ],
  },

  footer: {
    legal: "Importaciones J&M Sayani. Todos los derechos reservados.",
    location: "Perú · Pedidos al +51 949 176 665",
  },
};
