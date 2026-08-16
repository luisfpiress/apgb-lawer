import type { RouterConfig } from '@nuxt/schema'

// Mantém o scrollBehavior padrão do Nuxt (que espera a página montar antes de
// rolar até a âncora em navegações entre páginas) e só define rolagem suave.
// O deslocamento do header fixo é compensado pelo scroll-margin-top (.apgb-anchor).
export default {
  scrollBehaviorType: 'smooth',
} satisfies RouterConfig
