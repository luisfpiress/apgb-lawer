<script setup lang="ts">
const content = useSiteContent()
const menuAberto = useMenuAberto()

// Nav sem o item Contato (o CTA do header já leva ao WhatsApp)
const navItens = content.navegacao.filter((item) => item.href !== '#contato')
</script>

<template>
  <header class="header">
    <div class="header__inner">
      <NuxtLink to="/#inicio" class="header__logo-link" aria-label="APGB Advogados — início">
        <img src="/img/logo-header.png" alt="APGB Advogados" class="header__logo" width="600" height="256" />
      </NuxtLink>

      <div class="header__right">
        <nav class="header__nav" aria-label="Navegação principal">
          <NuxtLink v-for="item in navItens" :key="item.href" :to="`/${item.href}`" class="header__link">
            {{ item.rotulo }}
          </NuxtLink>
        </nav>

        <a :href="content.meta.whatsappLink" target="_blank" rel="noopener" class="apgb-btn apgb-btn--header header__cta">
          Fale com nossa equipe
        </a>

        <button
          class="header__menu-btn"
          type="button"
          :aria-expanded="menuAberto"
          aria-controls="menu-mobile"
          @click="menuAberto = true"
        >
          Menu
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 70;
  background: var(--apgb-header-bg);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border-bottom: 1px solid var(--apgb-line-dark);
}

.header__inner {
  max-width: var(--apgb-max-w);
  margin: 0 auto;
  padding: 16px var(--apgb-pad-x);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
}

.header__logo {
  display: block;
  height: 56px;
  width: auto;
}

.header__right {
  display: flex;
  align-items: center;
  gap: 28px;
}

.header__nav {
  display: flex;
  align-items: center;
  gap: 28px;
}

.header__link {
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  font-weight: 300;
  opacity: 0.75;
  transition: color var(--apgb-dur), opacity var(--apgb-dur);
}

.header__link:hover {
  color: var(--apgb-sage);
  opacity: 1;
}

.header__menu-btn {
  display: none;
  background: transparent;
  color: var(--apgb-paper);
  border: 1px solid var(--apgb-line-dark-3);
  border-radius: var(--apgb-radius-pill);
  padding: 11px 16px;
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  cursor: pointer;
}

.header__menu-btn:hover {
  color: var(--apgb-sage);
  border-color: var(--apgb-sage);
}

@media (max-width: 1150px) {
  .header__right,
  .header__nav {
    gap: 20px;
  }

  .header__link {
    font-size: 11px;
    letter-spacing: 0.1em;
  }
}

@media (max-width: 1000px) {
  .header__nav,
  .header__cta {
    display: none;
  }

  .header__menu-btn {
    display: inline-flex;
  }
}

@media (max-width: 820px) {
  .header__logo {
    height: 44px;
  }
}
</style>
