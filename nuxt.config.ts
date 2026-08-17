// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  modules: ['@nuxt/content', '@nuxt/fonts', '@nuxtjs/sitemap', '@nuxtjs/robots'],

  css: ['~/assets/css/main.css'],

  // Usado por sitemap, robots e canonical. Trocar pelo domínio real via
  // NUXT_PUBLIC_SITE_URL no ambiente de deploy.
  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || 'https://apgbadvogados.com.br',
    name: 'APGB Advogados',
  },

  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      titleTemplate: (title) => (title ? title : 'APGB Advogados — Advocacia estratégica em São Paulo'),
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      meta: [{ name: 'theme-color', content: '#0f1b17' }],
    },
  },

  // Poppins self-hosted no build (LGPD + performance, sem request ao Google em produção)
  fonts: {
    families: [
      { name: 'Poppins', provider: 'google', weights: [200, 300, 400, 500], styles: ['normal', 'italic'] },
    ],
  },

  // Todas as páginas viram HTML estático no build; /api/contact permanece como função de servidor
  routeRules: {
    '/': { prerender: true },
    '/artigos': { prerender: true },
    '/artigos/**': { prerender: true },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/'],
    },
  },

  runtimeConfig: {
    // Envio do formulário (server/api/contact.post.ts).
    // Definir NUXT_RESEND_API_KEY no ambiente (runtime) para ativar o envio real.
    // Não ler process.env aqui: em build o valor seria embutido no bundle do servidor.
    resendApiKey: '',
    contactTo: 'apgbadvogados@gmail.com',
    contactFrom: 'APGB Advogados <contato@apgbadvogados.com.br>',
  },
})
