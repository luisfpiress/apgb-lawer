<script setup lang="ts">
interface Area {
  n: string
  titulo: string
  icone: string
  publico: string
  descricao: string
  servicos: string[]
}

const props = defineProps<{ area: Area }>()
const emit = defineEmits<{ fechar: [] }>()

const content = useSiteContent()
const painel = ref<HTMLElement | null>(null)

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    emit('fechar')
    return
  }

  // Foco preso no painel (role="dialog")
  if (e.key === 'Tab' && painel.value) {
    const focaveis = painel.value.querySelectorAll<HTMLElement>('button, a[href]')
    if (!focaveis.length) return
    const primeiro = focaveis[0]!
    const ultimo = focaveis[focaveis.length - 1]!
    if (e.shiftKey && document.activeElement === primeiro) {
      e.preventDefault()
      ultimo.focus()
    } else if (!e.shiftKey && document.activeElement === ultimo) {
      e.preventDefault()
      primeiro.focus()
    }
  }
}

onMounted(() => {
  document.body.classList.add('apgb-lock')
  window.addEventListener('keydown', onKeydown)
  nextTick(() => painel.value?.querySelector<HTMLElement>('button')?.focus())
})

onBeforeUnmount(() => {
  document.body.classList.remove('apgb-lock')
  window.removeEventListener('keydown', onKeydown)
})

const numeral = (i: number) => String(i + 1).padStart(2, '0')
</script>

<template>
  <Teleport to="body">
    <div class="drawer__overlay" @click="emit('fechar')">
      <div
        ref="painel"
        class="drawer"
        role="dialog"
        aria-modal="true"
        :aria-label="`Área de atuação: ${props.area.titulo}`"
        @click.stop
      >
        <header class="drawer__topo">
          <IconSymbol :name="props.area.icone" :size="38" class="drawer__icone" />
          <div>
            <p class="drawer__publico">{{ props.area.publico }}</p>
            <h3 class="drawer__titulo">{{ props.area.titulo }}</h3>
          </div>
          <button type="button" class="drawer__fechar" aria-label="Fechar painel" @click="emit('fechar')">×</button>
        </header>

        <div class="drawer__corpo">
          <p class="drawer__descricao">{{ props.area.descricao }}</p>

          <div class="drawer__faixa">
            <span class="drawer__faixa-rotulo">Como atuamos nesta área</span>
            <span class="drawer__faixa-linha" aria-hidden="true" />
          </div>

          <ol class="drawer__servicos">
            <li v-for="(servico, i) in props.area.servicos" :key="i" class="drawer__servico">
              <span class="drawer__servico-num">{{ numeral(i) }}</span>
              <span class="drawer__servico-texto">{{ servico }}</span>
            </li>
          </ol>
        </div>

        <footer class="drawer__base">
          <a
            :href="`${content.meta.whatsappLink}?text=${encodeURIComponent(`Olá! Gostaria de falar sobre ${props.area.titulo}.`)}`"
            target="_blank"
            rel="noopener"
            class="apgb-btn apgb-btn--dark drawer__cta"
          >
            Falar sobre esta área
          </a>
          <span class="drawer__nota">Resposta em horário comercial</span>
        </footer>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.drawer__overlay {
  position: fixed;
  inset: 0;
  z-index: 95;
  background: var(--apgb-overlay);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  display: flex;
  justify-content: flex-end;
  animation: apgbFade 0.3s ease both;
}

.drawer {
  width: 100%;
  max-width: 620px;
  height: 100%;
  overflow-y: auto;
  background: var(--apgb-paper);
  color: var(--apgb-text);
  display: flex;
  flex-direction: column;
  animation: apgbSlide 0.4s var(--apgb-ease) both;
}

.drawer__topo {
  position: sticky;
  top: 0;
  z-index: 2;
  background: var(--apgb-paper);
  border-bottom: 1px solid var(--apgb-line-light-2);
  padding: 26px 40px 22px;
  display: flex;
  align-items: center;
  gap: 20px;
}

.drawer__icone {
  color: var(--apgb-label);
  flex: none;
}

.drawer__publico {
  font-size: 10px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--apgb-muted);
  margin: 0 0 6px;
  text-align: left;
}

.drawer__titulo {
  font-size: 23px;
  font-weight: 400;
  line-height: 1.25;
  letter-spacing: -0.01em;
  margin: 0;
}

.drawer__fechar {
  margin-left: auto;
  background: transparent;
  border: 0;
  font-size: 26px;
  line-height: 1;
  color: var(--apgb-muted);
  cursor: pointer;
  padding: 4px 8px;
  transition: color var(--apgb-dur);
}

.drawer__fechar:hover {
  color: var(--apgb-ink);
}

.drawer__corpo {
  padding: 34px 40px 40px;
  flex: 1;
}

.drawer__descricao {
  font-size: 16.5px;
  font-weight: 300;
  line-height: 1.85;
  color: var(--apgb-text-3);
  margin: 0 0 38px;
}

.drawer__faixa {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 8px;
}

.drawer__faixa-rotulo {
  font-size: 10.5px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--apgb-label);
  white-space: nowrap;
}

.drawer__faixa-linha {
  flex: 1;
  height: 1px;
  background: rgba(22, 36, 31, 0.12);
}

.drawer__servicos {
  list-style: none;
  margin: 0;
  padding: 0;
}

.drawer__servico {
  display: grid;
  grid-template-columns: 30px 1fr;
  gap: 14px;
  align-items: baseline;
  padding: 14px 0;
  border-bottom: 1px solid var(--apgb-line-light);
}

.drawer__servico-num {
  font-family: var(--apgb-font-mono);
  font-size: 10.5px;
  letter-spacing: 0.16em;
  color: var(--apgb-sage-3);
}

.drawer__servico-texto {
  font-size: 15px;
  font-weight: 300;
  line-height: 1.6;
  color: var(--apgb-text-2);
  text-align: left;
}

.drawer__base {
  position: sticky;
  bottom: 0;
  z-index: 2;
  background: var(--apgb-paper);
  border-top: 1px solid var(--apgb-line-light-2);
  padding: 20px 40px;
  display: flex;
  align-items: center;
  gap: 20px;
}

.drawer__cta {
  padding: 15px 28px;
}

.drawer__nota {
  font-size: 13px;
  color: var(--apgb-muted);
}

@media (max-width: 820px) {
  .drawer {
    max-width: 100%;
  }

  .drawer__topo {
    padding: 22px 22px 18px;
  }

  .drawer__corpo {
    padding: 28px 22px 32px;
  }

  .drawer__base {
    padding: 16px 22px;
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
