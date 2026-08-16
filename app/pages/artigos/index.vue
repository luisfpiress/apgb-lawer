<script setup lang="ts">
const site = useSiteConfig()

const { data: artigos } = await useAsyncData('artigos-todos', () =>
  queryCollection('artigos').order('date', 'DESC').all(),
)

const titulo = 'Artigos jurídicos — APGB Advogados'
const descricao =
  'Análises e orientações práticas dos advogados do APGB sobre direito empresarial, trabalhista, saúde e outras áreas. Conteúdo informativo para decisões mais seguras.'

useSeoMeta({
  title: titulo,
  description: descricao,
  ogTitle: titulo,
  ogDescription: descricao,
  ogType: 'website',
  ogLocale: 'pt_BR',
  ogImage: `${site.url}/og.jpg`,
})

useHead({
  link: [{ rel: 'canonical', href: `${site.url}/artigos` }],
})
</script>

<template>
  <div>
    <section class="lista-hero">
      <div class="apgb-container">
        <p class="apgb-label apgb-label--sage lista-hero__rotulo">Artigos jurídicos</p>
        <h1 class="lista-hero__titulo">Nosso olhar<br />sobre o direito.</h1>
        <p class="lista-hero__apoio">
          Conteúdo informativo produzido pelos advogados do escritório. Cada texto traz um panorama prático do tema —
          para orientação sobre um caso concreto, fale com nossa equipe.
        </p>
      </div>
    </section>

    <section class="lista">
      <div class="apgb-container">
        <div class="lista__grade">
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

    <HomeCtaFinal />
  </div>
</template>

<style scoped>
.lista-hero {
  background: var(--apgb-ink);
  padding: 190px 0 90px;
}

.lista-hero__rotulo {
  margin: 0 0 24px;
  text-align: left;
}

.lista-hero__titulo {
  font-size: clamp(38px, 5vw, 76px);
  font-weight: 200;
  line-height: 1.02;
  letter-spacing: -0.02em;
  margin: 0 0 30px;
}

.lista-hero__apoio {
  font-size: 16.5px;
  font-weight: 300;
  line-height: 1.85;
  opacity: 0.72;
  max-width: 620px;
  margin: 0;
}

.lista {
  background: var(--apgb-paper-2);
  color: var(--apgb-text);
  padding: 90px 0 var(--apgb-sec-y);
}

.lista__grade {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

@media (max-width: 1040px) {
  .lista__grade {
    grid-template-columns: 1fr;
  }
}
</style>
