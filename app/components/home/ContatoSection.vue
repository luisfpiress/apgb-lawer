<script setup lang="ts">
const content = useSiteContent()
const form = content.contato.formulario

type Status = 'idle' | 'enviando' | 'sucesso' | 'erro'
const status = ref<Status>('idle')

const campos = reactive({ nome: '', email: '', telefone: '', mensagem: '' })
const honeypot = ref('') // campo invisível; humanos não preenchem
const erros = reactive<{ nome?: string; email?: string }>({})
const abertoEm = Date.now()

function mascaraTelefone() {
  const d = campos.telefone.replace(/\D/g, '').slice(0, 11)
  if (d.length > 6) campos.telefone = `(${d.slice(0, 2)}) ${d.slice(2, -4)}-${d.slice(-4)}`
  else if (d.length > 2) campos.telefone = `(${d.slice(0, 2)}) ${d.slice(2)}`
  else campos.telefone = d
}

function validar(): boolean {
  erros.nome = campos.nome.trim() ? undefined : 'Informe seu nome.'
  erros.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(campos.email.trim()) ? undefined : 'Informe um e-mail válido.'
  return !erros.nome && !erros.email
}

async function enviar() {
  if (!validar()) return
  status.value = 'enviando'
  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: {
        ...campos,
        empresa: honeypot.value,
        t: Date.now() - abertoEm,
      },
    })
    status.value = 'sucesso'
  } catch {
    status.value = 'erro'
  }
}

function reiniciar() {
  campos.nome = ''
  campos.email = ''
  campos.telefone = ''
  campos.mensagem = ''
  status.value = 'idle'
}
</script>

<template>
  <section id="contato" class="contato apgb-anchor">
    <div class="apgb-container contato__grid">
      <div data-reveal>
        <p class="apgb-label apgb-label--sage contato__rotulo">{{ content.contato.rotulo }}</p>
        <h2 class="contato__titulo">Vamos entender<br />o seu cenário.</h2>

        <div class="contato__blocos">
          <div v-for="bloco in content.contato.blocos" :key="bloco.titulo" class="contato__bloco">
            <p class="contato__bloco-titulo">{{ bloco.titulo }}</p>
            <p class="contato__bloco-texto">{{ bloco.texto }}</p>
          </div>
        </div>
      </div>

      <div class="contato__cartao" data-reveal>
        <div v-if="status === 'sucesso'" class="contato__sucesso" aria-live="polite">
          <p class="contato__sucesso-titulo">{{ form.sucessoTitulo }}</p>
          <p class="contato__sucesso-texto">{{ form.sucessoTexto }}</p>
          <button type="button" class="contato__sucesso-btn" @click="reiniciar">{{ form.sucessoBotao }}</button>
        </div>

        <form v-else novalidate @submit.prevent="enviar">
          <p class="contato__form-titulo">{{ form.titulo }}</p>

          <div class="contato__campos">
            <div class="contato__campo">
              <label for="f-nome">Nome</label>
              <input
                id="f-nome"
                v-model="campos.nome"
                type="text"
                name="nome"
                autocomplete="name"
                required
                :aria-invalid="!!erros.nome"
              />
              <span v-if="erros.nome" class="contato__erro">{{ erros.nome }}</span>
            </div>

            <div class="contato__campo">
              <label for="f-email">E-mail</label>
              <input
                id="f-email"
                v-model="campos.email"
                type="email"
                name="email"
                autocomplete="email"
                required
                :aria-invalid="!!erros.email"
              />
              <span v-if="erros.email" class="contato__erro">{{ erros.email }}</span>
            </div>

            <div class="contato__campo">
              <label for="f-telefone">Telefone <span class="contato__opcional">(opcional)</span></label>
              <input
                id="f-telefone"
                v-model="campos.telefone"
                type="tel"
                name="telefone"
                autocomplete="tel"
                inputmode="tel"
                @input="mascaraTelefone"
              />
            </div>

            <div class="contato__campo contato__campo--cheio">
              <label for="f-mensagem">Como podemos ajudar</label>
              <textarea id="f-mensagem" v-model="campos.mensagem" name="mensagem" rows="4" />
            </div>

            <!-- honeypot anti-spam: invisível para humanos -->
            <div class="contato__hp" aria-hidden="true">
              <label for="f-empresa" tabindex="-1">Empresa</label>
              <input id="f-empresa" v-model="honeypot" type="text" name="empresa" tabindex="-1" autocomplete="off" />
            </div>
          </div>

          <div class="contato__acoes">
            <button type="submit" class="contato__enviar" :disabled="status === 'enviando'">
              {{ status === 'enviando' ? 'Enviando…' : form.botao }}
            </button>
            <a :href="content.meta.whatsappLink" target="_blank" rel="noopener" class="contato__whats">
              {{ form.linkAlternativo }}
            </a>
          </div>

          <p v-if="status === 'erro'" class="contato__erro contato__erro--geral" aria-live="polite">
            Não foi possível enviar agora. Tente novamente ou
            <a :href="content.meta.whatsappLink" target="_blank" rel="noopener">fale conosco pelo WhatsApp</a>.
          </p>

          <p class="contato__aviso">{{ form.aviso }}</p>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contato {
  background: var(--apgb-ink);
  color: var(--apgb-paper);
  padding: var(--apgb-sec-y) 0;
}

.contato__grid {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 80px;
  align-items: start;
}

.contato__rotulo {
  margin: 0 0 24px;
  text-align: left;
}

.contato__titulo {
  font-size: clamp(34px, 4vw, 58px);
  font-weight: 200;
  line-height: 1.04;
  letter-spacing: -0.015em;
  margin: 0 0 40px;
}

.contato__blocos {
  display: grid;
  gap: 26px;
  max-width: 440px;
}

.contato__bloco-titulo {
  font-size: 11px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--apgb-sage);
  margin: 0 0 8px;
  text-align: left;
}

.contato__bloco-texto {
  font-size: 16px;
  font-weight: 300;
  line-height: 1.7;
  opacity: 0.8;
  margin: 0;
  white-space: pre-line;
}

/* Cartão do formulário — reto (sem raio), intencional */
.contato__cartao {
  background: var(--apgb-ink-2);
  border: 1px solid var(--apgb-line-dark-2);
  padding: 44px 40px;
}

.contato__form-titulo {
  font-size: 11px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--apgb-sage);
  margin: 0 0 30px;
  text-align: left;
}

.contato__campos {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.contato__campo {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.contato__campo--cheio {
  grid-column: 1 / -1;
}

.contato__campo label {
  font-size: 11.5px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  opacity: 0.55;
}

.contato__opcional {
  text-transform: none;
  letter-spacing: 0.04em;
}

.contato__campo input,
.contato__campo textarea {
  background: var(--apgb-input-bg);
  border: 1px solid var(--apgb-line-dark-3);
  border-radius: var(--apgb-radius-input);
  padding: 14px 16px;
  font-size: 15px;
  font-family: inherit;
  font-weight: 300;
  color: var(--apgb-paper);
  outline: none;
  transition: border-color var(--apgb-dur);
}

.contato__campo textarea {
  resize: vertical;
}

.contato__campo input:focus,
.contato__campo textarea:focus {
  border-color: var(--apgb-sage);
}

.contato__hp {
  position: absolute;
  left: -9999px;
  top: auto;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.contato__acoes {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-top: 30px;
  flex-wrap: wrap;
}

.contato__enviar {
  background: var(--apgb-sage);
  color: var(--apgb-ink);
  border: 0;
  padding: 17px 30px;
  font-size: 11.5px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background var(--apgb-dur);
}

.contato__enviar:hover {
  background: var(--apgb-sage-2);
}

.contato__enviar:disabled {
  opacity: 0.6;
  cursor: wait;
}

.contato__whats {
  color: var(--apgb-sage);
  font-size: 13.5px;
  font-weight: 300;
  border-bottom: 1px solid currentColor;
  padding-bottom: 1px;
}

.contato__erro {
  color: #d9a68f;
  font-size: 12.5px;
  text-align: left;
}

.contato__erro--geral {
  margin: 18px 0 0;
}

.contato__erro--geral a {
  text-decoration: underline;
  color: var(--apgb-sage);
}

.contato__aviso {
  font-size: 12px;
  font-weight: 300;
  line-height: 1.7;
  opacity: 0.45;
  margin: 26px 0 0;
}

.contato__sucesso {
  min-height: 430px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 18px;
}

.contato__sucesso-titulo {
  font-size: 36px;
  font-weight: 300;
  color: var(--apgb-sage-2);
  margin: 0;
  text-align: center;
}

.contato__sucesso-texto {
  font-size: 15.5px;
  font-weight: 300;
  line-height: 1.8;
  opacity: 0.75;
  max-width: 380px;
  margin: 0;
  text-align: center;
}

.contato__sucesso-btn {
  margin-top: 10px;
  background: transparent;
  color: var(--apgb-sage);
  border: 1px solid var(--apgb-sage);
  border-radius: var(--apgb-radius-pill);
  padding: 14px 26px;
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background var(--apgb-dur), color var(--apgb-dur);
}

.contato__sucesso-btn:hover {
  background: var(--apgb-sage);
  color: var(--apgb-ink);
}

@media (max-width: 1040px) {
  .contato__grid {
    grid-template-columns: 1fr;
    gap: 44px;
  }
}

@media (max-width: 820px) {
  .contato__cartao {
    padding: 30px 22px;
  }

  .contato__campos {
    grid-template-columns: 1fr;
  }
}
</style>
