<script setup>
/** FOOTER: cierre, descripción de marca y datos legales mínimos. */
import { siteConfig } from "@/config/site.config";
</script>

<template>
  <footer class="site-footer">
    <div class="page-container footer-grid">
      <div>
        <span class="footer-mark">J&amp;M</span>
        <strong>{{ siteConfig.brand.name }}</strong>
        <p>{{ siteConfig.brand.description }}</p>
      </div>
      <div class="footer-meta">
        <a :href="siteConfig.contact.url" target="_blank" rel="noopener noreferrer">WhatsApp {{ siteConfig.contact.phoneDisplay }}</a>
        <p>© {{ new Date().getFullYear() }} {{ siteConfig.footer.legal }}</p>
        <p>{{ siteConfig.footer.location }}</p>
      </div>
    </div>
  </footer>
</template>
