<script setup lang="ts">
const content = useSiteContent()

const navFooter = [
  { href: '/#escritorio', rotulo: 'O escritório' },
  { href: '/#metodo', rotulo: 'Como atuamos' },
  { href: '/#areas', rotulo: 'Áreas de atuação' },
  { href: '/#manifesto', rotulo: 'Manifesto' },
  { href: '/#socios', rotulo: 'Sócios' },
  { href: '/artigos', rotulo: 'Artigos jurídicos' },
  { href: '/APGB-Portfolio.pdf', rotulo: 'Portfólio em PDF', externo: true },
]
</script>

<template>
  <footer class="footer">
    <div class="apgb-container">
      <div class="footer__grid">
        <div>
          <img src="/img/logo-claro.png" alt="APGB Advogados — Almeida Pais, Gasperini & Borges" class="footer__logo" width="259" height="145" />
          <p class="footer__desc">
            Advocacia estratégica para empresas e pessoas físicas. Consultoria, prevenção e contencioso conduzidos
            pelos sócios, com análise técnica rigorosa e visão multidisciplinar.
          </p>
        </div>

        <div>
          <h2 class="footer__titulo">Navegação</h2>
          <ul class="footer__lista">
            <li v-for="item in navFooter" :key="item.href">
              <a v-if="item.externo" :href="item.href" target="_blank" rel="noopener">{{ item.rotulo }}</a>
              <NuxtLink v-else :to="item.href">{{ item.rotulo }}</NuxtLink>
            </li>
          </ul>
        </div>

        <div>
          <h2 class="footer__titulo">Contato</h2>
          <ul class="footer__lista">
            <li><a :href="content.meta.whatsappLink" target="_blank" rel="noopener">(11) 91601-8848</a></li>
            <li><a :href="`mailto:${content.meta.email}`">{{ content.meta.email }}</a></li>
            <li>{{ content.meta.endereco }}</li>
            <li>{{ content.meta.atendimento }}</li>
            <li><a href="https://www.instagram.com" target="_blank" rel="noopener">Instagram</a></li>
            <li><a href="https://www.linkedin.com" target="_blank" rel="noopener">LinkedIn</a></li>
          </ul>
        </div>
      </div>

      <div class="footer__base">
        <span>© 2026 APGB Advogados</span>
        <span>{{ content.meta.rodapeLegal }}</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--apgb-ink-3);
  padding: 70px 0 32px;
}

.footer__grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr;
  gap: 56px;
  padding-bottom: 44px;
  border-bottom: 1px solid var(--apgb-line-dark-2);
}

.footer__logo {
  width: 250px;
  height: auto;
  margin-bottom: 22px;
}

.footer__desc {
  font-size: 14.5px;
  font-weight: 300;
  line-height: 1.8;
  opacity: 0.6;
  max-width: 340px;
  margin: 0;
}

.footer__titulo {
  font-size: 11px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  font-weight: 400;
  color: var(--apgb-sage);
  margin: 0 0 20px;
}

.footer__lista {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 12px;
  font-size: 14.5px;
  font-weight: 300;
  line-height: 1.6;
  opacity: 0.75;
}

.footer__base {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding-top: 26px;
  font-size: 11.5px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.4;
}

@media (max-width: 820px) {
  .footer__grid {
    grid-template-columns: 1fr;
    gap: 36px;
  }
}
</style>
