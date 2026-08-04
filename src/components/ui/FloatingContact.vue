<script setup>
/** Panel de WhatsApp: cuatro accesos rápidos y un mensaje personalizado. */
import { onBeforeUnmount, onMounted, ref } from "vue";
import { siteConfig } from "@/config/site.config";
import { createWhatsAppUrl } from "@/composables/useWhatsApp";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon.vue";

const panelOpen = ref(false);
const customMessage = ref("");

function closePanel() {
  panelOpen.value = false;
}

function sendCustomMessage() {
  const message = customMessage.value.trim();
  if (!message) return;
  window.open(createWhatsAppUrl(`Hola, quisiera hacer la siguiente consulta: ${message}`), "_blank", "noopener,noreferrer");
}

function handleEscape(event) {
  if (event.key === "Escape") closePanel();
}

onMounted(() => document.addEventListener("keydown", handleEscape));
onBeforeUnmount(() => document.removeEventListener("keydown", handleEscape));
</script>

<template>
  <Transition name="contact-panel">
    <aside v-if="panelOpen" id="whatsapp-panel" class="whatsapp-panel" role="dialog" aria-modal="false" aria-labelledby="whatsapp-title">
      <header>
        <div class="whatsapp-mark" aria-hidden="true">
          <WhatsAppIcon />
        </div>
        <div><strong>{{ siteConfig.brand.name }}</strong><small>WhatsApp Business · {{ siteConfig.contact.phoneDisplay }}</small></div>
        <button type="button" aria-label="Cerrar opciones de WhatsApp" @click="closePanel">×</button>
      </header>
      <div class="whatsapp-body">
        <h2 id="whatsapp-title">{{ siteConfig.contact.panelTitle }}</h2>
        <p>{{ siteConfig.contact.panelDescription }}</p>
        <div class="faq-list">
          <a v-for="question in siteConfig.contact.questions" :key="question.label" :href="createWhatsAppUrl(question.message)" target="_blank" rel="noopener noreferrer">
            <span>{{ question.label }}</span><i aria-hidden="true">↗</i>
          </a>
        </div>
        <form @submit.prevent="sendCustomMessage">
          <label for="custom-message">Otra consulta</label>
          <textarea id="custom-message" v-model="customMessage" maxlength="240" rows="3" placeholder="Escribe tu mensaje" required />
          <div><small>{{ customMessage.length }}/240</small><button type="submit" class="button-aero" :disabled="!customMessage.trim()">Enviar</button></div>
        </form>
      </div>
    </aside>
  </Transition>

  <button
    type="button"
    class="floating-contact button-aero"
    :class="{ 'is-open': panelOpen }"
    :aria-expanded="panelOpen"
    aria-controls="whatsapp-panel"
    :aria-label="panelOpen ? 'Cerrar opciones de WhatsApp' : 'Abrir opciones de WhatsApp'"
    @click="panelOpen = !panelOpen"
  >
    <span aria-hidden="true"><WhatsAppIcon /></span>
  </button>
</template>
