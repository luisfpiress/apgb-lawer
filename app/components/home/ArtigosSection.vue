<script setup lang="ts">
const content = useSiteContent()

// Os 3 artigos mais recentes vêm da coleção markdown (content/artigos)
const { data: artigos } = await useAsyncData('artigos-home', () =>
  queryCollection('artigos').order('date', 'DESC').limit(3).all(),
)
</script>

<template>
  <section id="artigos" class="artigos apgb-anchor">
    <div class="apgb-container">
      <div class="artigos__cabecalho" data-reveal>
        <div>
          <p class="apgb-label artigos__rotulo">{{ content.artigos.rotulo }}</p>
          <h2 class="artigos__titulo">Nosso olhar<br />sobre o direito.</h2>
        </div>
        <NuxtLink to="/artigos" class="apgb-btn apgb-btn--outline apgb-btn--outline-pill">
          {{ content.artigos.ctaTodos }}
        </NuxtLink>
      </div>

      <div class="artigos__grade" data-reveal>
        <ArtigoCard
          v-for="artigo in artigos"
          :key="artigo.path"
          :to="artigo.path"
          :tag="artigo.tag"
          :data="artigo.dataDisplay"
          :titulo="artigo.title ?? ''"
          :resumo="artigo.resumo"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.artigos {
  background: var(--apgb-paper-2);
  color: var(--apgb-text);
  padding: var(--apgb-sec-y) 0;
}

.artigos__cabecalho {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 40px;
  margin-bottom: 70px;
}

.artigos__rotulo {
  margin: 0 0 24px;
  text-align: left;
}

.artigos__titulo {
  font-size: clamp(32px, 3.8vw, 56px);
  font-weight: 200;
  line-height: 1.06;
  letter-spacing: -0.015em;
  margin: 0;
}

.artigos__grade {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

@media (max-width: 1040px) {
  .artigos__cabecalho {
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
    margin-bottom: 50px;
  }

  .artigos__grade {
    grid-template-columns: 1fr;
  }
}
</style>
