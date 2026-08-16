<script setup lang="ts">
const content = useSiteContent()
</script>

<template>
  <section class="cta">
    <div class="cta__conteudo" data-reveal>
      <p class="apgb-label cta__rotulo">{{ content.ctaFinal.rotulo }}</p>
      <h2 class="cta__titulo">Fale com um advogado<br />e entenda suas opções.</h2>
      <a :href="content.ctaFinal.cta.href" target="_blank" rel="noopener" class="apgb-btn apgb-btn--dark">
        {{ content.ctaFinal.cta.rotulo }}
      </a>
    </div>
  </section>
</template>

<style scoped>
.cta {
  background: var(--apgb-paper);
  color: var(--apgb-text);
  border-top: 1px solid var(--apgb-line-light-3);
  padding: 110px var(--apgb-pad-x);
}

.cta__conteudo {
  max-width: 1000px;
  margin: 0 auto;
  text-align: center;
}

.cta__rotulo {
  margin: 0 0 26px;
}

.cta__titulo {
  font-size: clamp(32px, 4.4vw, 62px);
  font-weight: 200;
  line-height: 1.06;
  letter-spacing: -0.02em;
  margin: 0 0 44px;
}
</style>
