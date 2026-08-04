import { siteConfig } from "@/config/site.config";

export function createWhatsAppUrl(message) {
  const phone = siteConfig.contact.phone.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildOrderMessage(order) {
  return [
    "Hola, quisiera realizar el siguiente pedido en Importaciones J&M Sayani:",
    `• Producto: ${order.product.name}`,
    `• Descripción: ${order.product.description}`,
    `• Cantidad: ${order.quantity} ${order.unit}`,
    `• Provincia: ${order.province}`,
    `• Distrito: ${order.district}`,
    `• Dirección: ${order.address.trim()}`,
    "¿Podrían confirmarme disponibilidad, precio y delivery?",
  ].join("\n");
}
