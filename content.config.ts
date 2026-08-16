import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    artigos: defineCollection({
      type: 'page',
      source: 'artigos/*.md',
      schema: z.object({
        tag: z.string(),
        dataDisplay: z.string(), // ex.: "Ago 2026" (formato dos cards do design)
        date: z.string(), // ISO, usada para ordenação e SEO
        resumo: z.string(),
      }),
    }),
  },
})
