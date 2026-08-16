<script setup lang="ts">
const content = useSiteContent()
</script>

<template>
  <section id="manifesto" class="manifesto apgb-anchor">
    <div class="manifesto__glow" aria-hidden="true" />
    <div class="apgb-container manifesto__grid">
      <div data-reveal>
        <p class="apgb-label apgb-label--sage manifesto__rotulo">{{ content.manifesto.rotulo }}</p>
        <h2 class="manifesto__titulo">Somos<br />presentes.</h2>
      </div>

      <div class="manifesto__paragrafos" data-reveal>
        <p v-for="(paragrafo, i) in content.manifesto.paragrafos" :key="i" class="manifesto__p">
          {{ paragrafo }}
        </p>
        <p class="manifesto__fecho">{{ content.manifesto.fecho }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.manifesto {
  background: var(--apgb-ink);
  color: var(--apgb-paper);
  padding: 130px 0;
  overflow: hidden;
  position: relative;
}

.manifesto__glow {
  position: absolute;
  top: -30%;
  left: -10%;
  width: min(52vw, 760px);
  height: min(52vw, 760px);
  border-radius: 50%;
  background: radial-gradient(circle, rgba(169, 183, 178, 0.12), transparent 64%);
  pointer-events: none;
}

.manifesto__grid {
  display: grid;
  grid-template-columns: 0.7fr 1.3fr;
  gap: 70px;
  align-items: start;
  position: relative;
}

.manifesto__rotulo {
  margin: 0 0 24px;
  text-align: left;
}

.manifesto__titulo {
  font-size: clamp(32px, 3.6vw, 52px);
  font-weight: 200;
  line-height: 1.06;
  letter-spacing: -0.015em;
  margin: 0;
  color: var(--apgb-paper);
}

.manifesto__paragrafos {
  display: grid;
  gap: 26px;
  max-width: 820px;
}

.manifesto__p {
  font-size: 16.5px;
  font-weight: 300;
  line-height: 1.9;
  opacity: 0.78;
  margin: 0;
}

.manifesto__fecho {
  font-size: 16.5px;
  font-weight: 500;
  line-height: 1.9;
  color: var(--apgb-sage-2);
  margin: 0;
}

@media (max-width: 1040px) {
  .manifesto__grid {
    grid-template-columns: 1fr;
    gap: 44px;
  }
}
</style>
