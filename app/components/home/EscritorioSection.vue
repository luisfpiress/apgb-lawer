<script setup lang="ts">
const content = useSiteContent()
</script>

<template>
  <section id="escritorio" class="escritorio apgb-anchor">
    <div class="apgb-container escritorio__grid">
      <div data-reveal>
        <p class="apgb-label escritorio__rotulo">{{ content.escritorio.rotulo }}</p>
        <h2 class="escritorio__titulo">
          Advocacia que<br />
          antecede a<br />
          <strong>decisão.</strong>
        </h2>
      </div>

      <div data-reveal>
        <p class="escritorio__texto">{{ content.escritorio.texto }}</p>
        <a :href="content.escritorio.cta.href" target="_blank" rel="noopener" class="apgb-btn apgb-btn--outline">
          {{ content.escritorio.cta.rotulo }}
          <IconSymbol name="south" :size="15" />
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.escritorio {
  background: var(--apgb-paper);
  color: var(--apgb-text);
  padding: var(--apgb-sec-y) 0;
}

.escritorio__grid {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 80px;
  align-items: start;
}

.escritorio__rotulo {
  margin: 0 0 24px;
  text-align: left;
}

.escritorio__titulo {
  font-size: clamp(34px, 4vw, 60px);
  font-weight: 200;
  line-height: 1.05;
  letter-spacing: -0.015em;
  margin: 0;
}

.escritorio__titulo strong {
  font-weight: 500;
}

.escritorio__texto {
  font-size: 17.5px;
  font-weight: 300;
  line-height: 1.85;
  color: var(--apgb-text-3);
  margin: 0 0 40px;
}

@media (max-width: 1040px) {
  .escritorio__grid {
    grid-template-columns: 1fr;
    gap: 44px;
  }
}
</style>
