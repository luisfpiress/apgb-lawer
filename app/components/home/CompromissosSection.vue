<script setup lang="ts">
const content = useSiteContent()
</script>

<template>
  <section class="compromissos">
    <div class="apgb-container">
      <p class="apgb-label compromissos__rotulo" data-reveal>{{ content.compromissos.rotulo }}</p>

      <div class="compromissos__grade" data-reveal>
        <article v-for="item in content.compromissos.lista" :key="item.titulo" class="compromissos__item">
          <h3 class="compromissos__titulo">{{ item.titulo }}</h3>
          <p class="compromissos__texto">{{ item.texto }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.compromissos {
  background: var(--apgb-white);
  color: var(--apgb-text);
  padding: 110px 0;
}

.compromissos__rotulo {
  margin: 0 0 54px;
  text-align: left;
}

.compromissos__grade {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
}

.compromissos__item {
  border-top: 1px solid var(--apgb-line-light-6);
  padding-top: 26px;
}

/* Título alinhado à esquerda — exceção explícita à regra de justificar */
.compromissos__titulo {
  font-size: 25px;
  font-weight: 300;
  line-height: 1.45;
  color: var(--apgb-text-3);
  text-align: left;
  margin: 0 0 16px;
}

.compromissos__texto {
  font-size: 14.5px;
  font-weight: 300;
  line-height: 1.8;
  opacity: 0.66;
  margin: 0;
}

@media (max-width: 1040px) {
  .compromissos__grade {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
</style>
