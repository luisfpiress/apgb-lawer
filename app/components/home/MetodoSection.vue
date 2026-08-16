<script setup lang="ts">
const content = useSiteContent()
</script>

<template>
  <section id="metodo" class="metodo apgb-anchor">
    <div class="apgb-container">
      <div class="metodo__cabecalho" data-reveal>
        <div>
          <p class="apgb-label metodo__rotulo">{{ content.metodo.rotulo }}</p>
          <h2 class="metodo__titulo">Do diagnóstico<br />à decisão segura.</h2>
        </div>
        <p class="metodo__apoio">{{ content.metodo.apoio }}</p>
      </div>

      <div class="metodo__grade" data-reveal>
        <article v-for="etapa in content.metodo.etapas" :key="etapa.n" class="metodo__card">
          <p class="metodo__numeral">{{ etapa.n }}</p>
          <h3 class="metodo__etapa">{{ etapa.titulo }}</h3>
          <p class="metodo__texto">{{ etapa.texto }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.metodo {
  background: var(--apgb-paper-2);
  color: var(--apgb-text);
  padding: var(--apgb-sec-y) 0;
}

.metodo__cabecalho {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 40px;
  margin-bottom: 70px;
}

.metodo__rotulo {
  margin: 0 0 24px;
  text-align: left;
}

.metodo__titulo {
  font-size: clamp(32px, 3.8vw, 56px);
  font-weight: 200;
  line-height: 1.06;
  letter-spacing: -0.015em;
  margin: 0;
}

.metodo__apoio {
  font-size: 15.5px;
  font-weight: 300;
  line-height: 1.8;
  opacity: 0.66;
  max-width: 420px;
  margin: 0;
}

/* O gap de 1px é a própria divisória: o fundo do container aparece entre os cards */
.metodo__grade {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: var(--apgb-line-light-3);
}

.metodo__card {
  background: var(--apgb-paper-2);
  padding: 40px 30px 46px;
  transition: background var(--apgb-dur);
}

.metodo__card:hover {
  background: var(--apgb-white);
}

.metodo__numeral {
  font-family: var(--apgb-font-mono);
  font-size: 11px;
  letter-spacing: 0.16em;
  color: var(--apgb-muted);
  margin: 0 0 44px;
  text-align: left;
}

.metodo__etapa {
  font-size: 26px;
  font-weight: 300;
  line-height: 1.2;
  margin: 0 0 16px;
}

.metodo__texto {
  font-size: 14.5px;
  font-weight: 300;
  line-height: 1.75;
  opacity: 0.68;
  margin: 0;
}

@media (max-width: 1040px) {
  .metodo__cabecalho {
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
    margin-bottom: 50px;
  }

  .metodo__grade {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 820px) {
  .metodo__grade {
    grid-template-columns: 1fr;
  }
}
</style>
