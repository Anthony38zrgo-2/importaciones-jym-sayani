import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import App from "@/App.vue";
import catalog from "@/data/catalog.json";
import CatalogSection from "@/components/sections/CatalogSection.vue";
import HeroSection from "@/components/sections/HeroSection.vue";
import FloatingContact from "@/components/ui/FloatingContact.vue";
import OrderModal from "@/components/ui/OrderModal.vue";
import { buildOrderMessage } from "@/composables/useWhatsApp";
import { getUnknownSectionIds, isSectionEnabled } from "@/config/sections";

describe("Importaciones J&M Sayani", () => {
  it("renderiza únicamente las secciones configuradas", () => {
    const wrapper = mount(App);

    expect(getUnknownSectionIds()).toEqual([]);
    expect(wrapper.find("#catalog").exists()).toBe(true);
    expect(wrapper.find("#about").exists()).toBe(false);
    expect(wrapper.find("#benefits").exists()).toBe(false);
    expect(wrapper.find("#contact").exists()).toBe(false);
    expect(isSectionEnabled("floating-contact")).toBe(true);
  });

  it("abre el modal desde una tarjeta de producto", async () => {
    const wrapper = mount(CatalogSection, {
      global: { stubs: { Teleport: true } },
    });
    expect(wrapper.findAll(".product-visual img")).toHaveLength(catalog.length);
    await wrapper.find(".card-order").trigger("click");
    expect(wrapper.findComponent(OrderModal).exists()).toBe(true);
  });

  it("muestra la fotografía real de la tienda en el Hero", () => {
    const wrapper = mount(HeroSection);
    const image = wrapper.get(".hero-store-photo img");

    expect(image.attributes("src")).toContain("tienda-fisica-hero");
    expect(image.attributes("alt")).toContain("Interior de la tienda física");
  });

  it("muestra exactamente cuatro preguntas frecuentes", async () => {
    const wrapper = mount(FloatingContact);
    expect(wrapper.find(".floating-contact .whatsapp-icon").exists()).toBe(true);
    await wrapper.find(".floating-contact").trigger("click");
    expect(wrapper.findAll(".faq-list a")).toHaveLength(4);
    expect(wrapper.find(".whatsapp-mark .whatsapp-icon").exists()).toBe(true);
  });

  it("construye un mensaje de pedido con entrega", () => {
    const message = buildOrderMessage({
      product: { name: "Hilo 20/3", description: "Hilo resistente." },
      quantity: 3,
      unit: "conos",
      province: "Lima",
      district: "Ate",
      address: "Av. Principal 123",
    });

    expect(message).toContain("Producto: Hilo 20/3");
    expect(message).toContain("Cantidad: 3 conos");
    expect(message).toContain("Distrito: Ate");
  });
});
