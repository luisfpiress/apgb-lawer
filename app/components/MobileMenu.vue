<script setup lang="ts">
const content = useSiteContent()
const menuAberto = useMenuAberto()

function fechar() {
  menuAberto.value = false
}

watch(menuAberto, (aberto) => {
  if (import.meta.client) document.body.classList.toggle('apgb-lock', aberto)
})

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') fechar()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.classList.remove('apgb-lock')
})
</script>

<template>
  <Teleport to="body">
    <div v-if="menuAberto" id="menu-mobile" class="menu" role="dialog" aria-modal="true" aria-label="Menu">
      <div class="menu__top">
        <img src="/img/logo-header.png" alt="APGB Advogados" class="menu__logo" />
        <button class="menu__close" type="button" aria-label="Fechar menu" @click="fechar">×</button>
      </div>

      <nav class="menu__nav" aria-label="Navegação">
        <NuxtLink
          v-for="item in content.navegacao"
          :key="item.href"
          :to="`/${item.href}`"
          class="menu__link"
          @click="fechar"
        >
          {{ item.rotuloLongo }}
        </NuxtLink>
      </nav>

      <a
        :href="content.meta.whatsappLink"
        target="_blank"
        rel="noopener"
        class="apgb-btn apgb-btn--sage menu__cta"
        @click="fechar"
      >
        Fale com nossa equipe
      </a>
    </div>
  </Teleport>
</template>

<style scoped>
.menu {
  position: fixed;
  inset: 0;
  z-index: 96;
  background: var(--apgb-ink);
  padding: 26px 24px;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  animation: apgbFade 0.25s ease both;
}

.menu__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 34px;
}

.menu__logo {
  height: 44px;
  width: auto;
}

.menu__close {
  background: transparent;
  border: 0;
  color: var(--apgb-sage);
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
  padding: 4px 8px;
}

.menu__nav {
  display: grid;
  gap: 6px;
  margin-bottom: 40px;
}

.menu__link {
  font-size: 30px;
  font-weight: 200;
  line-height: 1.35;
  letter-spacing: -0.01em;
  padding: 8px 0;
  border-bottom: 1px solid var(--apgb-line-dark);
}

.menu__cta {
  width: 100%;
  justify-content: center;
  text-align: center;
  margin-top: auto;
}
</style>
