<script setup>
/** HERO: comunica propuesta de valor y dirige al catálogo o contacto. */
import { siteConfig } from "@/config/site.config";
import { isConfiguredLinkAvailable } from "@/config/sections";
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
      <div class="textile-hero-art" role="img" aria-label="Composición de cierres e hilos para confección de jean">
        <div class="denim-panel">
          <span class="seam seam-one" /><span class="seam seam-two" />
          <div class="hero-zipper"><i /><b /><i /></div>
        </div>
        <div class="hero-spool"><span /><strong>20/3</strong><span /></div>
        <div class="orange-tag">INSUMOS<br>TEXTILES</div>
      </div>
    </div>
  </section>
</template>
