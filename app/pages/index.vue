<script setup lang="ts">
const content = useSiteContent()
const site = useSiteConfig()

const titulo = 'APGB Advogados — Advocacia estratégica em São Paulo'
const descricao =
  'Assessoria jurídica para empresas e pessoas físicas em São Paulo: empresarial, trabalhista, civil, família, tributário e mais 10 áreas. Consultoria, prevenção e contencioso conduzidos pelos sócios.'

useSeoMeta({
  title: titulo,
  description: descricao,
  ogTitle: titulo,
  ogDescription: descricao,
  ogType: 'website',
  ogLocale: 'pt_BR',
  ogSiteName: 'APGB Advogados',
  ogImage: `${site.url}/og.jpg`,
  twitterCard: 'summary_large_image',
})

useHead({
  link: [{ rel: 'canonical', href: `${site.url}/` }],
  script: [
    {
      type: 'application/ld+json',
      // Dados estruturados LegalService (checklist SEO do handoff)
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'LegalService',
        name: 'APGB Advogados',
        alternateName: content.meta.escritorio,
        description: descricao,
        url: site.url,
        logo: `${site.url}/img/logo-escuro.png`,
        image: `${site.url}/og.jpg`,
        telephone: content.meta.whatsapp,
        email: content.meta.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Rua Belgrado, 142 — Vila Moinho Velho',
          addressLocality: 'São Paulo',
          addressRegion: 'SP',
          addressCountry: 'BR',
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '18:00',
        },
        areaServed: { '@type': 'Country', name: 'Brasil' },
        founder: content.socios.lista.map((socio) => ({ '@type': 'Person', name: socio.nome })),
        knowsAbout: content.areas.map((area) => area.titulo),
      }),
    },
  ],
})
</script>

<template>
  <div>
    <HomeHeroSection />
    <HomeEscritorioSection />
    <HomeMetodoSection />
    <HomeAreasSection />
    <HomeManifestoSection />
    <HomeSociosSection />
    <HomeCompromissosSection />
    <HomeArtigosSection />
    <HomeContatoSection />
    <HomeCtaFinal />
  </div>
</template>
