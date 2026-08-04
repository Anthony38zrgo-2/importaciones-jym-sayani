<script setup>
/** CATÁLOGO: filtra productos y abre el pedido sin duplicar datos en la vista. */
import { computed, ref } from "vue";
import catalog from "@/data/catalog.json";
import { PRODUCT_IMAGES } from "@/data/productImages";
import { siteConfig } from "@/config/site.config";
import OrderModal from "@/components/ui/OrderModal.vue";
import ProductVisual from "@/components/ui/ProductVisual.vue";

const activeCategory = ref("Todos");
const selectedProduct = ref(null);
const categories = ["Todos", ...new Set(catalog.map(({ category }) => category))];
const filteredProducts = computed(() =>
  activeCategory.value === "Todos"
    ? catalog
    : catalog.filter(({ category }) => category === activeCategory.value),
);
</script>

<template>
  <section id="catalog" class="section-space catalog-section" aria-labelledby="catalog-title">
    <div class="page-container">
      <div class="catalog-heading">
        <div>
          <p class="eyebrow">{{ siteConfig.catalog.eyebrow }}</p>
          <h2 id="catalog-title" class="section-title">{{ siteConfig.catalog.title }}</h2>
        </div>
        <p>{{ siteConfig.catalog.description }}</p>
      </div>

      <div class="category-filters" aria-label="Filtrar productos">
        <button
          v-for="category in categories"
          :key="category"
          type="button"
          :class="{ 'is-active': activeCategory === category }"
          @click="activeCategory = category"
        >
          {{ category }}
        </button>
      </div>

      <div class="catalog-grid">
        <article v-for="item in filteredProducts" :key="item.id" class="catalog-card">
          <ProductVisual
            :src="PRODUCT_IMAGES[item.id]"
            :type="item.visualType"
            :label="`Fotografía de ${item.name}`"
          />
          <div class="card-body">
            <div class="card-meta">
              <span>{{ item.category }}</span><span v-if="item.badge">{{ item.badge }}</span>
            </div>
            <h3>{{ item.name }}</h3>
            <p>{{ item.description }}</p>
            <div class="card-footer">
              <strong>{{ item.price }}</strong>
              <button type="button" class="button-aero card-order" @click="selectedProduct = item">
                Pedir <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>

    <OrderModal v-if="selectedProduct" :product="selectedProduct" @close="selectedProduct = null" />
  </section>
</template>
