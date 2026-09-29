# Checklist de lançamento

Passo a passo pra colocar o kailima.me no ar. Faça na ordem.

## 1. Revisar e mergear os PRs

O trabalho está em PRs empilhados. Faça merge na ordem, cada um na base do anterior:

1. #1 F0 fundação → `main`
2. #2 F1 kit git
3. #3 F2 conteúdo
4. #4 F3 páginas
5. #5 F4 busca ⌘K
6. #6 F5 SEO
7. #16 F6 QA (acessibilidade) — este PR

As traduções (#7–#15) são independentes: mergeie cada uma quando revisar o texto e trocar `draft: true` → `false` no arquivo `src/content/posts/en/…`.

> Dica: no GitHub, ao mergear o #1 os PRs seguintes reapontam sozinhos para `main`. Se preferir um merge só, dá pra mergear tudo via linha de comando na ordem.

## 2. Preencher o que ficou com placeholder

Antes de divulgar, troque nos arquivos:

- `src/content/about/{pt,en}.yaml` — bio (`bio:`), itens do "agora" (`now:`) e o editor no `git config` (`core.editor`).
- `src/content/projects/*.yaml` — os projetos reais. Cada arquivo é um card. Para projeto interno sem repositório, deixe `repo` de fora e descreva no texto (ex.: "projeto interno · Jeitto"). Campos: `name`, `description.{pt,en}`, `language`, `color`, `featured`, `order`, `repo?`, `postKey?`.
- `src/content/career/{pt,en}.yaml` — idiomas (`languages:`) e certificações, se tiver, não constavam nos currículos.
- Foto do "sobre": ainda é um placeholder `‹foto›`. (A página renderiza sem ela; quando tiver, me peça para plugar.)

## 3. Decisão pendente: telefone nos PDFs

Os CVs em `public/cv/` incluem o telefone e serão baixáveis. Eles já vão com `X-Robots-Tag: noindex` (não indexados pelo Google), mas ficam acessíveis a quem entra no site. Se quiser tirar o número, substitua os dois arquivos mantendo o nome.

## 4. Deploy no Vercel

1. GitHub → Settings → Applications → Vercel → **Repository access** → adicione `kailima.me`.
2. O projeto `kailima-me` já existe no Vercel. Em Settings → Git, conecte ao repositório (agora que ele tem acesso).
3. Framework: Astro (detectado). Build `pnpm build`, output `dist`. Sem variáveis de ambiente obrigatórias.
4. O primeiro deploy da `main` vira produção. Cada PR ganha um preview automático.

Verificação do preview:
- `curl -I -H "Accept-Language: en" <url>/` deve redirecionar para `/en`; sem o header, para `/pt`.
- Abrir `/pt`, `/en`, um post, `/pt/carreira`, e a busca (⌘K).

## 5. Domínio kailima.me

1. Vercel → projeto → Settings → Domains → adicione `kailima.me` e `www.kailima.me`.
2. No seu provedor de DNS, aponte conforme o Vercel indicar (registro A/ALIAS para o apex e CNAME para `www`), ou troque os nameservers para os da Vercel.
3. O Vercel emite o certificado HTTPS sozinho. `www` redireciona para o apex por padrão.
4. Confirme que `https://kailima.me` abre e que `https://kailima.me/sitemap-index.xml` responde.

## 6. Distribuição no Medium (canonical)

**Só depois de o domínio estar no ar.** Para cada um dos 10 posts antigos, no Medium: *Edit story* → *Story settings* (⋯) → *Advanced settings* → marque *originally published elsewhere* e cole a URL do kailima.me. A tabela com a URL de cada post está em `docs/PUBLICAR.md`.

Posts novos: publique aqui primeiro e use *Import a story* no Medium, que seta o canonical sozinho.

## 7. Pós-lançamento (opcional)

- Google Search Console: adicionar a propriedade e enviar `sitemap-index.xml`.
- Vercel → Analytics: ativar Web Analytics (grátis) se quiser métricas de acesso.
- Atualizar o link do site no LinkedIn, GitHub e no perfil do Medium.

---

## Qualidade verificada nesta entrega

- **Lighthouse** (preview de produção): performance 97–100, acessibilidade 100, boas práticas 100, SEO 100.
- **axe** (WCAG 2.1 AA): 0 violações em 8 páginas × tema claro/escuro.
- **Responsivo:** sem scroll horizontal em 360px nas 8 telas.
- **Testes:** 17 passando (`pnpm test`). **Tipos:** `pnpm check` limpo.
