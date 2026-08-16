<script setup lang="ts">
const content = useSiteContent()

// Oculto enquanto o hero está visível para não duplicar o CTA (regra do design)
const heroVisivel = useHeroVisivel()
</script>

<template>
  <a
    :href="content.meta.whatsappLink"
    target="_blank"
    rel="noopener"
    class="fab"
    :class="{ 'fab--oculto': heroVisivel }"
    :aria-hidden="heroVisivel"
    :tabindex="heroVisivel ? -1 : 0"
  >
    Falar no WhatsApp
  </a>
</template>

<style scoped>
.fab {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 75;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--apgb-sage);
  color: var(--apgb-ink);
  padding: 15px 22px;
  font-size: 11.5px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  font-weight: 400;
  border-radius: var(--apgb-radius-pill);
  box-shadow: var(--apgb-shadow-fab);
  transition: opacity var(--apgb-dur), background var(--apgb-dur);
  opacity: 1;
  pointer-events: auto;
}

.fab:hover {
  background: var(--apgb-sage-2);
  color: var(--apgb-ink);
}

.fab--oculto {
  opacity: 0;
  pointer-events: none;
}

@media (max-width: 820px) {
  .fab {
    left: 20px;
    right: 20px;
    justify-content: center;
  }
}
</style>
