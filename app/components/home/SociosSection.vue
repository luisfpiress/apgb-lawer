<script setup lang="ts">
const content = useSiteContent()
</script>

<template>
  <section id="socios" class="socios apgb-anchor">
    <div class="apgb-container">
      <div class="socios__cabecalho" data-reveal>
        <div>
          <p class="apgb-label socios__rotulo">{{ content.socios.rotulo }}</p>
          <h2 class="socios__titulo">Quem assina<br />é quem conduz.</h2>
        </div>
        <p class="socios__apoio">{{ content.socios.apoio }}</p>
      </div>

      <div class="socios__grade" data-reveal>
        <article v-for="socio in content.socios.lista" :key="socio.nome" class="socios__card">
          <div class="socios__moldura">
            <div class="socios__foto" :style="{ backgroundImage: `url(${socio.imagem})` }" role="img" :aria-label="`Foto de ${socio.nome}`" />
          </div>
          <p class="socios__papel">{{ socio.papel }}</p>
          <h3 class="socios__nome">{{ socio.nome }}</h3>
          <p class="socios__bio">{{ socio.bio }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.socios {
  background: var(--apgb-paper-2);
  color: var(--apgb-text);
  padding: var(--apgb-sec-y) 0;
}

.socios__cabecalho {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 80px;
  align-items: start;
  margin-bottom: 66px;
}

.socios__rotulo {
  margin: 0 0 24px;
  text-align: left;
}

.socios__titulo {
  font-size: clamp(32px, 3.8vw, 56px);
  font-weight: 200;
  line-height: 1.06;
  letter-spacing: -0.015em;
  margin: 0;
}

.socios__apoio {
  font-size: 16.5px;
  font-weight: 300;
  line-height: 1.85;
  opacity: 0.72;
  max-width: 640px;
  margin: 0;
}

.socios__grade {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

/* Fotos retas (sem raio) — intencional no design */
.socios__moldura {
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: var(--apgb-paper-3);
  margin-bottom: 22px;
}

.socios__foto {
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center 18%;
  filter: grayscale(1) contrast(1.04);
  transition: filter 0.5s ease, transform 0.6s ease;
}

.socios__card:hover .socios__foto {
  filter: grayscale(0) contrast(1);
  transform: scale(1.03);
}

.socios__papel {
  font-size: 11px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--apgb-label);
  margin: 0 0 10px;
  text-align: left;
}

.socios__nome {
  font-size: 28px;
  font-weight: 300;
  line-height: 1.2;
  margin: 0 0 14px;
}

.socios__bio {
  font-size: 14.5px;
  font-weight: 300;
  line-height: 1.75;
  opacity: 0.68;
  margin: 0;
}

@media (max-width: 1040px) {
  .socios__cabecalho {
    grid-template-columns: 1fr;
    gap: 24px;
    margin-bottom: 50px;
  }

  .socios__grade {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 820px) {
  .socios__grade {
    grid-template-columns: 1fr;
  }
}
</style>
