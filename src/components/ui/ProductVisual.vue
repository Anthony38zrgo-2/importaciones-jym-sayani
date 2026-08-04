<script setup>
/** Imagen WebP con ilustración CSS de respaldo si el recurso no está disponible. */
defineProps({
  src: { type: String, default: "" },
  type: { type: String, default: "thread" },
  label: { type: String, required: true },
});
</script>

<template>
  <div class="product-visual" :class="[`is-${type}`, { 'has-image': src }]">
    <img
      v-if="src"
      :src="src"
      :alt="label"
      width="1200"
      height="675"
      loading="lazy"
      decoding="async"
    >
    <div v-else-if="type === 'zipper'" class="zipper-art" role="img" :aria-label="label">
      <span class="zipper-left" /><span class="zipper-pull" /><span class="zipper-right" />
    </div>
    <div v-else class="spool-art" role="img" :aria-label="label">
      <span class="spool-top" /><span class="spool-thread" /><span class="spool-bottom" />
    </div>
    <small v-if="!src">{{ label }}</small>
  </div>
</template>
