<script setup>
/** Ilustración CSS: mantiene el proyecto liviano y sin imágenes externas. */
defineProps({
  type: { type: String, default: "thread" },
  label: { type: String, required: true },
});
</script>

<template>
  <div class="product-visual" :class="`is-${type}`" role="img" :aria-label="label">
    <div v-if="type === 'zipper'" class="zipper-art" aria-hidden="true">
      <span class="zipper-left" /><span class="zipper-pull" /><span class="zipper-right" />
    </div>
    <div v-else class="spool-art" aria-hidden="true">
      <span class="spool-top" /><span class="spool-thread" /><span class="spool-bottom" />
    </div>
    <small>{{ label }}</small>
  </div>
</template>
