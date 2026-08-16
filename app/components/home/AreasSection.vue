<script setup lang="ts">
const content = useSiteContent()

const areaModal = ref<number | null>(null)
</script>

<template>
  <section id="areas" class="areas apgb-anchor">
    <div class="apgb-container">
      <div class="areas__cabecalho" data-reveal>
        <div>
          <p class="apgb-label areas__rotulo">{{ content.areasSecao.rotulo }}</p>
          <h2 class="areas__titulo">Uma frente para<br />cada necessidade.</h2>
        </div>
        <p class="areas__apoio">{{ content.areasSecao.apoio }}</p>
      </div>

      <div class="areas__grade" data-reveal>
        <button
          v-for="(area, i) in content.areas"
          :key="area.n"
          type="button"
          class="areas__card"
          @click="areaModal = i"
        >
          <IconSymbol :name="area.icone" :size="30" class="areas__icone" />
          <span class="areas__nome">{{ area.titulo }}</span>
          <IconSymbol name="arrow_forward" :size="14" class="areas__seta" />
        </button>
      </div>
    </div>

    <AreaDrawer
      v-if="areaModal !== null"
      :area="content.areas[areaModal]!"
      @fechar="areaModal = null"
    />
  </section>
</template>

<style scoped>
.areas {
  background: var(--apgb-paper-2);
  color: var(--apgb-text);
  padding: var(--apgb-sec-y) 0;
}

.areas__cabecalho {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 40px;
  margin-bottom: 70px;
}

.areas__rotulo {
  margin: 0 0 24px;
  text-align: left;
}

.areas__titulo {
  font-size: clamp(32px, 3.8vw, 56px);
  font-weight: 200;
  line-height: 1.06;
  letter-spacing: -0.015em;
  margin: 0;
}

.areas__apoio {
  font-size: 15.5px;
  font-weight: 300;
  line-height: 1.8;
  opacity: 0.66;
  max-width: 420px;
  margin: 0;
}

.areas__grade {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px 22px;
}

.areas__card {
  display: grid;
  grid-template-columns: 44px 1fr 18px;
  align-items: center;
  gap: 18px;
  background: var(--apgb-white);
  border: 0;
  border-radius: var(--apgb-radius-tile);
  padding: 22px 24px;
  cursor: pointer;
  text-align: left;
  box-shadow: var(--apgb-shadow-tile);
  transition: box-shadow var(--apgb-dur), transform var(--apgb-dur);
}

.areas__card:hover {
  transform: translateY(-2px);
  box-shadow: var(--apgb-shadow-tile-hover);
}

.areas__icone {
  color: var(--apgb-icon);
}

.areas__nome {
  font-size: 16.5px;
  font-weight: 400;
  line-height: 1.35;
  color: var(--apgb-text-2);
}

.areas__seta {
  color: var(--apgb-sage-3);
  justify-self: end;
}

@media (max-width: 1040px) {
  .areas__cabecalho {
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
    margin-bottom: 50px;
  }

  .areas__grade {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 820px) {
  .areas__grade {
    grid-template-columns: 1fr;
  }
}
</style>
