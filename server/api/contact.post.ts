interface ContactBody {
  nome?: string
  email?: string
  telefone?: string
  mensagem?: string
  empresa?: string // honeypot
  t?: number // ms desde a abertura do formulário
}

export default defineEventHandler(async (event) => {
  const body = await readBody<ContactBody>(event)

  // Anti-spam: honeypot preenchido ou envio rápido demais → responde ok sem enviar
  if (body.empresa || (typeof body.t === 'number' && body.t < 3000)) {
    return { ok: true }
  }

  const nome = body.nome?.trim() ?? ''
  const email = body.email?.trim() ?? ''
  if (!nome || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw createError({ statusCode: 400, statusMessage: 'Nome e e-mail válidos são obrigatórios.' })
  }

  const config = useRuntimeConfig(event)
  if (!config.resendApiKey) {
    // Sem chave configurada não há como entregar o e-mail — o front oferece o WhatsApp
    throw createError({ statusCode: 503, statusMessage: 'Envio de e-mail não configurado.' })
  }

  const texto = [
    `Nome: ${nome}`,
    `E-mail: ${email}`,
    body.telefone?.trim() ? `Telefone: ${body.telefone.trim()}` : null,
    '',
    body.mensagem?.trim() || '(sem mensagem)',
  ]
    .filter((linha) => linha !== null)
    .join('\n')

  await $fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${config.resendApiKey}` },
    body: {
      from: config.contactFrom,
      to: [config.contactTo],
      reply_to: email,
      subject: `[Site] Solicitação de atendimento — ${nome}`,
      text: texto,
    },
  })

  return { ok: true }
})
