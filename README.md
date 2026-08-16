# APGB Advogados — site institucional

Site one-page do escritório **APGB Advogados — Almeida Pais, Gasperini & Borges**, implementado a partir do handoff de design (`design_handoff_site_apgb`).

## Stack

- **[Nuxt 4](https://nuxt.com)** (Vue 3) com **geração estática (SSG)** — todo o conteúdo é pré-renderizado em HTML, indexável pelo Google sem depender de JavaScript.
- **@nuxt/content** — artigos jurídicos em markdown (`content/artigos/*.md`).
- **@nuxtjs/sitemap + @nuxtjs/robots** — `sitemap.xml` e `robots.txt` automáticos.
- **@nuxt/fonts** — Poppins self-hosted no build (LGPD + performance).
- Ícones Material Symbols embutidos como SVG (`app/components/IconSymbol.vue`) — sem fonte de ícones.

Requer **Node 24** (há `.nvmrc`; use `nvm use`).

```bash
npm install
npm run dev        # desenvolvimento em http://localhost:3000
npm run generate   # build estático em .output/public
npx serve .output/public  # pré-visualizar o build
```

## Deploy

`npm run generate` + servir `.output/public` em qualquer host estático (Vercel, Netlify, Cloudflare Pages). **Atenção:** no modo 100% estático a rota `/api/contact` não existe — para o formulário funcionar, faça deploy com `npm run build` em Vercel/Netlify (as páginas continuam pré-renderizadas via `routeRules` e a API vira função serverless).

### Variáveis de ambiente

| Variável | Uso |
|---|---|
| `NUXT_PUBLIC_SITE_URL` | Domínio real do site (hoje usa o placeholder `https://www.apgbadvogados.com.br` — **trocar antes de publicar**). Alimenta sitemap, robots, canonical e OG. |
| `RESEND_API_KEY` | Chave do [Resend](https://resend.com) para envio do formulário para `apgbadvogados@gmail.com`. Sem a chave, o formulário exibe fallback direcionando ao WhatsApp. |

Para usar outro provedor de e-mail (SendGrid/SMTP), trocar apenas `server/api/contact.post.ts`. O `from` (`contactFrom` em `nuxt.config.ts`) usa o domínio de teste do Resend — trocar por remetente do domínio verificado do escritório.

## Estrutura

- `app/data/content.json` — **todo o conteúdo do site** (textos das seções, 15 áreas com serviços, sócios, contato). Veio do handoff; não redigitar texto jurídico à mão.
- `app/components/home/*` — as seções da home, na ordem do design.
- `app/components/AreaDrawer.vue` — painel lateral de detalhe da área (Esc, foco preso, trava de scroll).
- `content/artigos/*.md` — artigos (frontmatter: `title`, `resumo`, `tag`, `dataDisplay`, `date`). Criar um `.md` novo já publica card na home (3 mais recentes), lista em `/artigos`, página própria e entrada no sitemap.
- `app/assets/css/main.css` — tokens do design (`design-tokens.css` do handoff) + estilos globais.
- SEO: meta/OG/canonical e JSON-LD `LegalService` em `app/pages/index.vue`; JSON-LD `Article` em `app/pages/artigos/[slug].vue`.

## Fotos dos sócios

Os arquivos foram renomeados por pessoa seguindo o **mapeamento validado pela cliente** (README do handoff, seção 05): Raphaella usa a foto do arquivo original `beatriz.png` e Beatriz a do original `raphaella.png` — os nomes originais é que estavam trocados. **Confirmar com a cliente antes de publicar.** As fotos foram otimizadas (1,6 MB → ~120 KB).

## Pendências antes de publicar

- [ ] Trocar `NUXT_PUBLIC_SITE_URL` pelo domínio real
- [ ] Configurar `RESEND_API_KEY` (e remetente do domínio próprio)
- [ ] Trocar Instagram/LinkedIn no rodapé pelos perfis reais (`app/components/SiteFooter.vue`)
- [ ] Confirmar mapeamento das fotos das sócias com a cliente
- [ ] `public/og.jpg` é um placeholder gerado do hero — substituir por arte definitiva se desejado
- [ ] `public/favicon.svg` é um monograma provisório — derivar do logo oficial
- [ ] QA em dispositivos reais nos breakpoints 1440/1280/1024/768/390 e Lighthouse
