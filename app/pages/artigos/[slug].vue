<script setup lang="ts">
const route = useRoute()
const site = useSiteConfig()

const { data: artigo } = await useAsyncData(`artigo-${route.path}`, () =>
  queryCollection('artigos').path(route.path).first(),
)

if (!artigo.value) {
  throw createError({ statusCode: 404, statusMessage: 'Artigo não encontrado', fatal: true })
}

const titulo = `${artigo.value.title} — APGB Advogados`

useSeoMeta({
  title: titulo,
  description: artigo.value.resumo,
  ogTitle: titulo,
  ogDescription: artigo.value.resumo,
  ogType: 'article',
  ogLocale: 'pt_BR',
  ogImage: `${site.url}/og.jpg`,
})

useHead({
  link: [{ rel: 'canonical', href: `${site.url}${route.path}` }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: artigo.value.title,
        description: artigo.value.resumo,
        datePublished: artigo.value.date,
        inLanguage: 'pt-BR',
        author: { '@type': 'Organization', name: 'APGB Advogados', url: site.url },
        publisher: { '@type': 'Organization', name: 'APGB Advogados', url: site.url },
        mainEntityOfPage: `${site.url}${route.path}`,
      }),
    },
  ],
})
</script>

<template>
  <article v-if="artigo">
    <header class="artigo-hero">
      <div class="apgb-container">
        <NuxtLink to="/artigos" class="artigo-hero__voltar">← Todos os artigos</NuxtLink>
        <p class="artigo-hero__meta">
          <span class="artigo-hero__tag">{{ artigo.tag }}</span>
          <span class="artigo-hero__data">{{ artigo.dataDisplay }}</span>
        </p>
        <h1 class="artigo-hero__titulo">{{ artigo.title }}</h1>
        <p class="artigo-hero__resumo">{{ artigo.resumo }}</p>
      </div>
    </header>

    <div class="artigo-corpo">
      <div class="apgb-container">
        <div class="artigo-corpo__prosa">
          <ContentRenderer :value="artigo" />
        </div>

        <p class="artigo-corpo__aviso">
          Conteúdo informativo, sem caráter de consulta jurídica (Provimento 205/2021 OAB). Para orientação sobre um
          caso concreto, fale com nossa equipe.
        </p>
      </div>
    </div>

    <HomeCtaFinal />
  </article>
</template>

<style scoped>
.artigo-hero {
  background: var(--apgb-ink);
  padding: 180px 0 80px;
}

.artigo-hero__voltar {
  display: inline-block;
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--apgb-sage);
  margin-bottom: 40px;
}

.artigo-hero__meta {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 0 0 26px;
}

.artigo-hero__tag {
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--apgb-sage);
  border: 1px solid var(--apgb-line-dark-3);
  border-radius: var(--apgb-radius-pill);
  padding: 6px 12px;
}

.artigo-hero__data {
  font-family: var(--apgb-font-mono);
  font-size: 10.5px;
  letter-spacing: 0.16em;
  color: var(--apgb-sage-3);
}

.artigo-hero__titulo {
  font-size: clamp(34px, 4.4vw, 64px);
  font-weight: 200;
  line-height: 1.06;
  letter-spacing: -0.015em;
  max-width: 900px;
  margin: 0 0 26px;
}

.artigo-hero__resumo {
  font-size: 17px;
  font-weight: 300;
  line-height: 1.8;
  opacity: 0.72;
  max-width: 680px;
  margin: 0;
}

.artigo-corpo {
  background: var(--apgb-paper);
  color: var(--apgb-text);
  padding: 90px 0 100px;
}

.artigo-corpo__prosa {
  max-width: 760px;
}

.artigo-corpo__prosa :deep(p) {
  font-size: 17px;
  font-weight: 300;
  line-height: 1.9;
  color: var(--apgb-text-3);
  margin: 0 0 26px;
}

.artigo-corpo__prosa :deep(h2) {
  font-size: 28px;
  font-weight: 300;
  line-height: 1.25;
  letter-spacing: -0.01em;
  margin: 52px 0 20px;
}

.artigo-corpo__prosa :deep(h3) {
  font-size: 21px;
  font-weight: 400;
  line-height: 1.3;
  margin: 40px 0 16px;
}

.artigo-corpo__prosa :deep(ul),
.artigo-corpo__prosa :deep(ol) {
  padding-left: 22px;
  margin: 0 0 26px;
  display: grid;
  gap: 10px;
}

.artigo-corpo__prosa :deep(li) {
  font-size: 16px;
  font-weight: 300;
  line-height: 1.75;
  color: var(--apgb-text-3);
}

.artigo-corpo__prosa :deep(li)::marker {
  color: var(--apgb-sage-3);
}

.artigo-corpo__prosa :deep(strong) {
  font-weight: 500;
}

.artigo-corpo__aviso {
  max-width: 760px;
  margin: 56px 0 0;
  padding-top: 26px;
  border-top: 1px solid var(--apgb-line-light-3);
  font-size: 13px;
  font-weight: 300;
  line-height: 1.8;
  color: var(--apgb-muted);
}

@media (max-width: 820px) {
  .artigo-hero {
    padding-top: 150px;
  }
}
</style>
