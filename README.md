# kailima.me

Site pessoal (currículo + blog técnico) de Kaique Lima. PT/EN, tema git log, Tokyo Night.

## Stack
Astro 7 (estático) · MDX · Tailwind v4 · shadcn/ui (ilhas React) · Shiki · Vercel

## Comandos
| Comando | O que faz |
| --- | --- |
| `pnpm dev` | servidor local em `localhost:4321` |
| `pnpm build` | build de produção em `dist/` |
| `pnpm preview` | serve o build local |
| `pnpm check` | checagem de tipos (Astro + TS) |
| `pnpm test` | testes (vitest) |
| `pnpm import:medium` | importa posts do RSS do Medium para MDX |

## Estrutura
- `src/i18n/` — strings de UI e rotas localizadas (`/pt/carreira` ↔ `/en/career`)
- `src/components/` — componentes do tema git (grafo, commit, git show…)
- `src/content/` — posts, carreira, projetos, sobre
- `src/styles/global.css` — tokens Tokyo Night / Tokyo Night Day
