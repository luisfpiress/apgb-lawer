<script setup lang="ts">
const content = useSiteContent()
const heroVisivel = useHeroVisivel()

const palavraIdx = ref(0)
const palavras = content.hero.palavrasAlternantes
let timer: ReturnType<typeof setInterval> | undefined

const heroEl = ref<HTMLElement | null>(null)

function checarHero() {
  if (!heroEl.value) return
  heroVisivel.value = heroEl.value.getBoundingClientRect().bottom > window.innerHeight * 0.35
}

onMounted(() => {
  timer = setInterval(() => {
    palavraIdx.value = (palavraIdx.value + 1) % palavras.length
  }, content.hero.intervaloMs)

  heroVisivel.value = true
  checarHero()
  window.addEventListener('scroll', checarHero, { passive: true })
  window.addEventListener('resize', checarHero, { passive: true })
})

onBeforeUnmount(() => {
  clearInterval(timer)
  window.removeEventListener('scroll', checarHero)
  window.removeEventListener('resize', checarHero)
  heroVisivel.value = false
})

// Lista duplicada para o loop contínuo do marquee
const marqueeAreas = [...content.areas, ...content.areas]
</script>

<template>
  <section id="inicio" ref="heroEl" class="hero apgb-anchor">
    <div class="hero__glow hero__glow--1" aria-hidden="true" />
    <div class="hero__glow hero__glow--2" aria-hidden="true" />

    <div class="hero__conteudo">
      <h1 class="hero__titulo">
        Estratégia jurídica<br />
        na velocidade<br />
        <em class="hero__palavra">{{ palavras[palavraIdx] }}</em>
      </h1>

      <div class="hero__base">
        <p class="hero__sub">{{ content.hero.subtitulo }}</p>
        <div class="hero__cta-wrap">
          <a :href="content.hero.cta.href" target="_blank" rel="noopener" class="apgb-btn apgb-btn--sage">
            {{ content.hero.cta.rotulo }}
            <IconSymbol name="arrow_forward" :size="16" />
          </a>
        </div>
      </div>
    </div>

    <div class="hero__marquee" aria-hidden="true">
      <div class="hero__marquee-faixa">
        <template v-for="(area, i) in marqueeAreas" :key="i">
          <span class="hero__marquee-item">{{ area.titulo }}</span>
          <span class="hero__marquee-ponto" />
        </template>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 150px var(--apgb-pad-x) 0;
  overflow: hidden;
  position: relative;
  background: var(--apgb-ink);
}

.hero__glow {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

.hero__glow--1 {
  top: -18%;
  right: -8%;
  width: min(60vw, 900px);
  height: min(60vw, 900px);
  background: radial-gradient(circle, rgba(169, 183, 178, 0.16), transparent 62%);
  animation: apgbGlow 9s ease-in-out infinite;
}

.hero__glow--2 {
  bottom: -24%;
  left: -12%;
  width: min(52vw, 760px);
  height: min(52vw, 760px);
  background: radial-gradient(circle, rgba(139, 160, 154, 0.14), transparent 64%);
  animation: apgbGlow 12s ease-in-out infinite reverse;
}

.hero__conteudo {
  max-width: var(--apgb-max-w);
  margin: 0 auto;
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
}

.hero__titulo {
  font-size: clamp(48px, 8vw, 132px);
  font-weight: 200;
  line-height: 0.96;
  letter-spacing: -0.02em;
  margin: 0 0 56px;
  max-width: 1100px;
  animation: apgbUp 0.9s ease both;
}

.hero__palavra {
  font-style: italic;
  font-weight: 300;
  color: var(--apgb-sage);
}

.hero__base {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 60px;
  align-items: end;
  animation: apgbUp 1.1s ease both;
}

.hero__sub {
  font-size: 18px;
  font-weight: 300;
  line-height: 1.7;
  opacity: 0.78;
  max-width: 560px;
  margin: 0;
}

.hero__cta-wrap {
  display: flex;
  justify-content: flex-end;
}

.hero__marquee {
  border-top: 1px solid var(--apgb-line-dark);
  border-bottom: 1px solid var(--apgb-line-dark);
  padding: 16px 0;
  margin: 64px calc(-1 * var(--apgb-pad-x)) 0;
  overflow: hidden;
}

.hero__marquee-faixa {
  display: flex;
  align-items: center;
  gap: 28px;
  width: max-content;
  animation: apgbMarquee 46s linear infinite;
}

.hero__marquee-item {
  font-size: 12.5px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  white-space: nowrap;
  color: rgba(198, 207, 203, 0.55);
}

.hero__marquee-ponto {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--apgb-sage-3);
  flex: none;
}

@media (prefers-reduced-motion: reduce) {
  .hero__marquee-faixa {
    animation: none;
  }
}

@media (max-width: 820px) {
  .hero__base {
    grid-template-columns: 1fr;
    gap: 34px;
  }

  .hero__cta-wrap {
    justify-content: flex-start;
  }
}
</style>
