<script setup>
/** HEADER: identidad y navegación hacia secciones habilitadas. */
import { computed } from "vue";
import { siteConfig } from "@/config/site.config";
import { getFirstContentHref, isSectionEnabled } from "@/config/sections";

const navigation = computed(() =>
  [
    { section: "catalog", label: "Productos", href: "#catalog" },
    { section: "about", label: "Nosotros", href: "#about" },
    { section: "benefits", label: "Cómo funciona", href: "#benefits" },
    { section: "contact", label: "Contacto", href: "#contact" },
  ].filter(({ section }) => isSectionEnabled(section)),
);
const homeHref = computed(() => getFirstContentHref());
</script>

<template>
  <header class="site-header">
    <div class="page-container header-inner">
      <a class="brand" :href="homeHref" :aria-label="`Ir al inicio de ${siteConfig.brand.name}`">
        <span class="brand-mark">{{ siteConfig.brand.shortName }}</span>
        <span class="brand-copy">
          <strong>{{ siteConfig.brand.name }}</strong>
          <small>Cierres · Hilos · Delivery</small>
        </span>
      </a>
      <nav aria-label="Navegación principal">
        <a v-for="item in navigation" :key="item.section" :href="item.href">
          {{ item.label }}
        </a>
      </nav>
      <a class="header-contact button-aero" :href="siteConfig.contact.url" target="_blank" rel="noopener noreferrer">
        Cotizar
      </a>
    </div>
  </header>
</template>
