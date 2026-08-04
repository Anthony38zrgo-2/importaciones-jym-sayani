<script setup>
/** PROCESO/BENEFICIOS: usa pasos para procesos o ventajas para servicios. */
import { siteConfig } from "@/config/site.config";
</script>

<template>
  <section id="benefits" class="section-space" aria-labelledby="benefits-title">
    <div class="page-container">
      <p class="eyebrow">{{ siteConfig.benefits.eyebrow }}</p>
      <h2 id="benefits-title" class="section-title">{{ siteConfig.benefits.title }}</h2>
      <ol class="benefits-grid">
        <li v-for="(item, index) in siteConfig.benefits.items" :key="item.title">
          <span>{{ String(index + 1).padStart(2, "0") }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
