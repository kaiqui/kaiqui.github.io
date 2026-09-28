# Publicação

## Post novo

1. Crie `src/content/posts/pt/<slug>.mdx` (ou `.md`). Frontmatter mínimo:
   ```yaml
   ---
   title: "Título"
   description: "Uma ou duas frases (aparece na listagem, no Google e no card de compartilhamento)."
   pubDate: 2026-10-01
   tags: [ai, security]
   lang: pt
   translationKey: <slug>          # o mesmo valor na versão EN
   # series: { id: datadog-custo, part: 4 }
   # draft: true                   # não publica em produção
   ---
   ```
2. Imagens em `src/assets/posts/<slug>/`, referenciadas com caminho relativo.
3. Blocos de código com linguagem (```` ```ts ````). Diff: `// [!code ++]` e `// [!code --]` no fim da linha.
4. `pnpm dev` e confira em `/pt/blog/<slug>`. O card de compartilhamento fica em `/pt/og/blog/<slug>.png`.
5. Versão EN: `src/content/posts/en/<slug-em-ingles>.mdx` com `lang: en` e o **mesmo** `translationKey`.

## Medium como distribuição (canonical)

O kailima.me é a fonte original. O Medium republica com `canonical` apontando pra cá, assim o Google credita o seu domínio.

**Posts novos:** publique no site, espere o deploy e use *Import a story* no Medium (medium.com/p/import) com a URL do post. O Medium já preenche o canonical.

**Os 10 posts antigos:** em cada story, abra *Edit story* → *Story settings* (⋯) → *Advanced settings* → marque *This story was originally published elsewhere* e cole a URL do kailima.me. Faça isso **depois** que o domínio estiver no ar.

| Story no Medium | Canonical |
|---|---|
| [A armadilha do sidecar no Kubernetes: quando a instrumentaçã…](https://medium.com/@kailima/a-armadilha-do-sidecar-no-kubernetes-quando-a-instrumenta%C3%A7%C3%A3o-economiza-e-quando-ela-s%C3%B3-aumenta-a-438f69e0109c) | `https://kailima.me/pt/blog/armadilha-do-sidecar-no-kubernetes` |
| [Como o MDM da Apple Realmente Funciona – e Por Que Ele Pode …](https://medium.com/@kailima/como-o-mdm-da-apple-realmente-funciona-e-por-que-ele-pode-ser-contornado-a3047e3fabee) | `https://kailima.me/pt/blog/como-o-mdm-da-apple-funciona` |
| [Por que compressão e KV cache serão mais importantes que pro…](https://medium.com/@kailima/por-que-compress%C3%A3o-e-kv-cache-ser%C3%A3o-mais-importantes-que-prompt-engineering-6d73fd0c7992) | `https://kailima.me/pt/blog/compressao-e-kv-cache-vs-prompt-engineering` |
| [Confused Deputy em Agentes de IA: O Problema de Escalada de …](https://medium.com/@kailima/confused-deputy-em-agentes-de-ia-o-problema-de-escalada-de-privil%C3%A9gios-1580482e7870) | `https://kailima.me/pt/blog/confused-deputy-em-agentes-de-ia` |
| [Custom metrics no Datadog: como economizar e onde o custo di…](https://medium.com/@kailima/custom-metrics-no-datadog-como-economizar-e-onde-o-custo-dispara-sem-aviso-7aa6cd65c0bf) | `https://kailima.me/pt/blog/custom-metrics-no-datadog` |
| [Reduzindo a Conta do Datadog: O Que Ninguém Te Conta Sobre I…](https://medium.com/@kailima/reduzindo-a-conta-do-datadog-o-que-ningu%C3%A9m-te-conta-sobre-infra-host-590a6653dd7f) | `https://kailima.me/pt/blog/datadog-infra-host` |
| [DevSecOps na Prática: A Importância do SCA Efetivo na Esteir…](https://medium.com/@kailima/devsecops-na-pr%C3%A1tica-a-import%C3%A2ncia-do-sca-efetivo-na-esteira-ci-cd-para-mitigar-ataques-%C3%A0-supply-a6c39b683aa9) | `https://kailima.me/pt/blog/devsecops-sca-na-esteira-ci-cd` |
| [Enriquecimento de Spans no Datadog: Elevando sua Observabili…](https://medium.com/@kailima/enriquecimento-de-spans-no-datadog-elevando-sua-observabilidade-a-um-novo-patamar-ca8352dc896a) | `https://kailima.me/pt/blog/enriquecimento-de-spans-no-datadog` |
| [Tirando sua empresa da era da pedra: LangChain e Vector Stor…](https://medium.com/@kailima/tirando-sua-empresa-da-era-da-pedra-langchain-e-vector-store-aa7318d3b4fa) | `https://kailima.me/pt/blog/langchain-e-vector-store` |
| [Compressão extrema de vetores para baratear IA: o que do Tur…](https://medium.com/@kailima/compress%C3%A3o-extrema-de-vetores-para-baratear-ia-o-que-do-turboquant-realmente-serve-quando-voc%C3%AA-n%C3%A3o-5000a56dd3d8) | `https://kailima.me/pt/blog/turboquant-sem-hospedar-o-modelo` |

## Currículos (PDF)

Ficam em `public/cv/` e são servidos com `X-Robots-Tag: noindex` (vercel.json): quem entra no site baixa, mas buscadores não indexam. Para trocar, substitua os arquivos mantendo o nome.
