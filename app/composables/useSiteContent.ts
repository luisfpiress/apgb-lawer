import content from '~/data/content.json'

// Todo o conteúdo do site (textos jurídicos, áreas, sócios, contato)
// vem do content.json do handoff — não redigitar à mão.
export function useSiteContent() {
  return content
}

// O FAB de WhatsApp fica oculto enquanto o hero está visível (regra do design,
// para não duplicar o CTA). Páginas sem hero deixam o valor em false.
export function useHeroVisivel() {
  return useState<boolean>('heroVisivel', () => false)
}

export function useMenuAberto() {
  return useState<boolean>('menuAberto', () => false)
}
