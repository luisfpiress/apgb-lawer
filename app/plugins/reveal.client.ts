// Reveal on scroll (README → Interactions):
// elementos com data-reveal entram com apgbUp ao aparecer na viewport.
// Sem JS a página fica inteira visível (a classe .apgb-js ativa o estado inicial oculto).
export default defineNuxtPlugin((nuxtApp) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  document.documentElement.classList.add('apgb-js')

  let observer: IntersectionObserver | null = null

  const show = (el: Element) => {
    if (el.getAttribute('data-shown') === '1') return
    el.setAttribute('data-shown', '1')
    observer?.unobserve(el)
  }

  const scan = () => {
    const els = document.querySelectorAll('[data-reveal]:not([data-shown])')
    els.forEach((el) => {
      // Fallback: se o usuário pulou por âncora, mostra o que já está acima da dobra
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) show(el)
      else observer?.observe(el)
    })
  }

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) show(entry.target)
      })
    },
    { threshold: 0.12 },
  )

  const rescan = () => requestAnimationFrame(scan)
  window.addEventListener('scroll', rescan, { passive: true })
  window.addEventListener('resize', rescan, { passive: true })

  nuxtApp.hook('page:finish', rescan)
  rescan()
})
