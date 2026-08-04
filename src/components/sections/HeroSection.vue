<script setup>
/** HERO: comunica propuesta de valor y dirige al catálogo o contacto. */
import { siteConfig } from "@/config/site.config";
import { isConfiguredLinkAvailable } from "@/config/sections";
import storeHeroImage from "@/assets/images/tienda-fisica-hero.webp";
</script>

<template>
  <section id="top" class="hero-section section-space" aria-labelledby="hero-title">
    <div class="page-container split-grid">
      <div class="hero-copy">
        <p class="eyebrow">{{ siteConfig.hero.eyebrow }}</p>
        <h1 id="hero-title" class="display-title">{{ siteConfig.hero.title }}</h1>
        <p class="lead">{{ siteConfig.hero.description }}</p>
        <div class="button-row">
          <a
            v-if="isConfiguredLinkAvailable(siteConfig.hero.primaryAction.href)"
            class="button button-aero"
            :href="siteConfig.hero.primaryAction.href"
          >
            {{ siteConfig.hero.primaryAction.label }}
          </a>
          <a
            v-if="isConfiguredLinkAvailable(siteConfig.hero.secondaryAction.href)"
            class="button button-aero button-aero-orange"
            :href="siteConfig.hero.secondaryAction.href"
          >
            {{ siteConfig.hero.secondaryAction.label }}
          </a>
        </div>
        <ul class="hero-highlights" aria-label="Modalidades de atención">
          <li v-for="highlight in siteConfig.hero.highlights" :key="highlight">{{ highlight }}</li>
        </ul>
      </div>
      <!-- Fotografía real optimizada: el texto permanece en HTML para accesibilidad y futuras ediciones. -->
      <figure class="textile-hero-art hero-store-photo">
        <img
          :src="storeHeroImage"
          alt="Interior de la tienda física de Importaciones JYM Sayani con hilos e insumos textiles"
          width="1440"
          height="1080"
          fetchpriority="high"
          decoding="async"
        >
        <figcaption class="orange-tag">Tienda física<br>Insumos textiles</figcaption>
      </figure>
    </div>
  </section>
</template>
