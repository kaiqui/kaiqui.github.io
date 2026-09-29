---
title: "Compressão extrema de vetores para baratear IA: o que do TurboQuant realmente serve quando você não hospeda o modelo"
description: "Li o anúncio do TurboQuant do Google Research — “6x de compressão no KV cache”, “8x mais rápido no cálculo da atenção em H100”, “zero perda de acurácia” — e tive a reação que…"
pubDate: 2026-06-30
tags: ["turbo-quant", "ai", "cost-optimization"]
lang: pt
translationKey: turboquant-sem-hospedar-o-modelo
mediumUrl: https://medium.com/@kailima/compress%C3%A3o-extrema-de-vetores-para-baratear-ia-o-que-do-turboquant-realmente-serve-quando-voc%C3%AA-n%C3%A3o-5000a56dd3d8
---

![](../../../assets/posts/turboquant-sem-hospedar-o-modelo/1.gif)

> Li o anúncio do **TurboQuant** do Google Research — “6x de compressão no KV cache”, “8x mais rápido no cálculo da atenção em H100”, “zero perda de acurácia” — e tive a reação que todo mundo que paga conta de IA tem: *quero isso agora*. Mas quando fui aplicar num produto que consome um LLM **por API**, descobri que metade dos números do paper simplesmente não existe para mim. Este artigo é sobre essa linha divisória — o que do TurboQuant é miragem quando você não roda o modelo, e o que é ouro — e como implementei a parte que sobra em ~200 linhas de TypeScript sem dependência nenhuma.

## 30 segundos de TurboQuant

TurboQuant é uma técnica de **quantização de vetores**. O problema que ela ataca é específico: métodos tradicionais de quantização precisam guardar *constantes* (escala, offset) em alta precisão para cada bloco de números — o que adiciona 1–2 bits por valor e corrói o ganho de compressão. TurboQuant elimina esse overhead com um pipeline de duas etapas:

1.  **PolarQuant** — rotaciona o vetor aleatoriamente para “simplificar a geometria” e o converte para **coordenadas polares**: um **raio** (a força do dado, = a norma) e **ângulos** (a direção, = o significado). Como, após a rotação, a distribuição dos ângulos é conhecida e concentrada, dá pra mapear tudo numa grade circular fixa — **sem guardar constante por bloco**.
2.  **QJL** (Quantized Johnson–Lindenstrauss) — quantiza a direção com **1 bit por coordenada**: cada número vira só o seu **sinal** (+1 ou −1). É o “truque de 1 bit com overhead zero”.

Os alvos no paper são dois: o **KV cache** de LLMs (chega a 3 bits, 6x menor, sem fine-tuning) e **busca vetorial** em escala de bilhões de vetores (recall melhor que PQ/RabbitQ com codebooks menores).

Tudo lindo. E aí vem a pegadinha.

## A linha divisória: você hospeda o modelo ou aluga tokens?

Os números de manchete do TurboQuant — **KV cache, pesos, ativações, velocidade da atenção** — são ganhos que acontecem **dentro do GPU onde o modelo roda**. Eles só são seus se *você* roda o modelo.

Se o seu produto chama um LLM via API (Anthropic, OpenAI, Google, etc.), o seu modelo de cobrança é outro: **você paga por token de entrada e de saída.** E isso muda tudo:

-   O **KV cache vive no servidor do provedor.** Você não tem acesso a ele, não pode quantizá-lo, e — o ponto crucial — **a sua fatura não tem uma linha de “memória de KV cache”.** Ela tem tokens. Comprimir o KV cache 6x economizaria VRAM e latência de *quem serve o modelo*; para *quem aluga tokens*, é invisível.
-   O mesmo vale para **quantizar pesos** e para o **speedup de 8x na atenção**. São otimizações de inferência *server-side*. Você não controla a inferência — você manda um prompt e recebe texto.

Em uma frase: **num app por API, comprimir o interior do modelo não aparece na conta.** A conta é tokenizada. Se a otimização não reduz tokens, ela não reduz custo pra você.

Isso não é um defeito do TurboQuant — é um descasamento entre *onde* a técnica economiza e *onde* você paga. E reconhecer esse descasamento cedo evita semanas implementando algo que daria 0% de economia.

## O que transfere: a metade da busca vetorial

A boa notícia é que a **outra metade** do TurboQuant — a quantização de vetores para busca — transfere perfeitamente, porque ela vive do **seu** lado. Vetores (embeddings) você gera, armazena e consulta na sua própria infra. E essa metade vira economia de tokens por dois caminhos:

1.  **Cache semântico.** Se uma pergunta nova é semanticamente próxima de uma já respondida, você devolve a resposta guardada e **pula a chamada ao LLM**. Isso é economia *direta*: zero token gasto naquela resposta.
2.  **Retrieval enxuto.** Em vez de empurrar um monte de contexto pro prompt, você recupera só os trechos mais relevantes e manda apenas eles. Menos tokens de entrada por chamada.

Os dois dependem de **comparar vetores** — e é aí que a compressão de 1 bit do TurboQuant brilha: embeddings de float32 viram **1 bit por dimensão**, ~28–32x menores, e a comparação vira uma distância de Hamming (popcount), rápida e barata em memória. Um índice que ocupava 1 GB passa a ocupar ~32 MB.

Vamos implementar.

## Implementação (TypeScript puro, sem dependências)

A ideia é manter cada peça pequena, testável e portável. Quatro componentes: rotação, codec de 1 bit, estimador e índice/cache.

## 1\. Por que rotacionar — e como fazer barato

Quantizar para 1 bit é brutal: você joga fora toda a magnitude e fica só com o sinal de cada coordenada. Se a “energia” do vetor estiver concentrada em poucas dimensões (o que é comum em embeddings), o sinal das dimensões fracas vira ruído e a estimativa degrada.

A rotação aleatória resolve isso **espalhando a variância** por todas as dimensões antes do corte. O detalhe esperto do TurboQuant (e da literatura de Johnson–Lindenstrauss) é não usar uma matriz de rotação densa (O(d²) de memória e tempo), e sim uma **transformada de Hadamard com sinais aleatórios** — uma rotação ortogonal em O(d · log d), sem matriz para guardar:

```ts
// Hadamard rápida (in-place, tamanho potência de 2)
function fwht(a: Float64Array): void {
  const n = a.length;
  for (let len = 1; len < n; len <<= 1) {
    for (let i = 0; i < n; i += len << 1) {
      for (let j = i; j < i + len; j++) {
        const u = a[j], v = a[j + len];
        a[j] = u + v;
        a[j + len] = u - v;
      }
    }
  }
}
```

```ts
class RandomRotation {
  readonly paddedDim: number;          // dim arredondada p/ potência de 2 = nº de bits
  private readonly signs: Float64Array[]; // ±1 por passe (determinístico via seed)
  private readonly norm: number;
```

```ts
  apply(vec: Float64Array): Float64Array {
    const out = new Float64Array(this.paddedDim);
    out.set(vec);
    for (const s of this.signs) {            // 2 passes misturam melhor
      for (let i = 0; i < this.paddedDim; i++) out[i] *= s[i];
      fwht(out);
      for (let i = 0; i < this.paddedDim; i++) out[i] *= this.norm; // mantém ortonormal
    }
    return out;
  }
}
```

Pontos importantes: a rotação é **determinística a partir de uma seed** (encoder e consulta precisam usar a *mesma* rotação), e a normalização por 1/√n mantém a transformada ortonormal, preservando a norma.

## 2\. O codec: separar raio de ângulo, quantizar a direção em 1 bit

Aqui está o espírito do PolarQuant: **desacoplar a magnitude da direção.** Guardamos o raio (norma) à parte — um único número — e quantizamos só a direção, com 1 bit por coordenada (o sinal após a rotação). É o que mata o “overhead por bloco” que o paper critica: não há constante de escala por bloco; há um raio por vetor.

```ts
interface TurboCode {
  bits: Uint8Array; // sinais empacotados, 1 bit/dim
  radius: number;   // a norma ‖v‖
}
```

```ts
class TurboCodec {
  encode(vec: Float64Array): TurboCode {
    let sumSq = 0;
    for (const x of vec) sumSq += x * x;
    const radius = Math.sqrt(sumSq);
```

```ts
    const rotated = this.rotation.apply(vec);
    const bits = new Uint8Array(Math.ceil(this.bitDim / 8));
    for (let i = 0; i < this.bitDim; i++) {
      if (rotated[i] >= 0) bits[i >> 3] |= 0x80 >> (i & 7); // sinal → bit
    }
    return { bits, radius };
  }
}
```

Um embedding de 256 dimensões (1024 bytes em float32) vira 32 bytes de bits + 4 bytes de raio = **36 bytes**. ~28x menor.

## 3\. O estimador: cosseno a partir de bits

Esta é a parte bonita, e tem garantia teórica. Para dois vetores rotacionados por uma rotação aleatória, a **probabilidade de o sinal de uma coordenada divergir** é exatamente θ/π, onde θ é o ângulo entre os vetores originais (resultado clássico de *sign random projections*, de Charikar; QJL é a versão moderna e otimizada). Ou seja, a fração de bits diferentes (a distância de Hamming normalizada) **estima o ângulo diretamente**:

```text
cos(θ) ≈ cos(π · hamming / bitDim)
```

É um estimador **não-enviesado**: quanto mais bits, menor o erro.

```ts
function popcount8(x: number): number {
  x = x - ((x >> 1) & 0x55);
  x = (x & 0x33) + ((x >> 2) & 0x33);
  return (x + (x >> 4)) & 0x0f;
}
```

```ts
function hamming(a: Uint8Array, b: Uint8Array): number {
  let d = 0;
  for (let i = 0; i < a.length; i++) d += popcount8(a[i] ^ b[i]);
  return d;
}
```

```ts
function cosineFromCodes(a: TurboCode, b: TurboCode, bitDim: number): number {
  return Math.cos(Math.PI * (hamming(a.bits, b.bits) / bitDim));
}
```

```ts
// produto interno: ‖a‖·‖b‖·cos(θ) — o raio volta a entrar aqui
function dotFromCodes(a: TurboCode, b: TurboCode, bitDim: number): number {
  return a.radius * b.radius * cosineFromCodes(a, b, bitDim);
}
```

Repare como o raio, que guardamos separado, reentra no produto interno. Direção e magnitude são tratadas de forma independente — exatamente a decomposição polar.

## 4\. Índice ANN e cache semântico

Com isso, um índice de vizinho-mais-próximo aproximado é trivial: guarde os códigos e faça uma varredura linear por Hamming. Para volumes de dezenas de milhares de itens (o caso de muitos produtos), a busca linear é instantânea e usa uma fração da memória.

```ts
class PackedIndex {
  search(vec: Float64Array, k = 5): { id: Id; score: number }[] {
    const q = this.codec.encode(vec);
    return this.codes
      .map((code, i) => ({ id: this.ids[i], score: cosineFromCodes(q, code, this.bitDim) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, k);
  }
}
```

E o cache semântico — o componente que vira economia direta de tokens — é só uma casca em cima do índice:

```ts
class SemanticCache {
  lookup(vec: Float64Array): { value: T; score: number } | null {
    const [best] = this.index.search(vec, 1);
    return best && best.score >= this.threshold
      ? { value: this.values[best.id], score: best.score }
      : null;
  }
  // put(vec, value) insere a entrada
}
```

O fluxo de economia fica:

```text
pergunta → embedding → cache.lookup
   ├─ hit  → devolve a resposta guardada            (0 tokens de LLM)
   └─ miss → chama o LLM → cache.put(embedding, resposta)
```

Note que a lib **recebe o vetor pronto** — ela é agnóstica de quem gera o embedding. Esse provedor (uma API de embeddings ou um modelo local) é uma decisão separada, plugável, igual à abstração que você já usa para o LLM.

## Resultados (e onde a régua aperta)

Validei o estimador com 2000 pares de vetores aleatórios de dimensão 256:

| Métrica | Valor |
|---|---|
| Erro médio `\|cos_estimado − cos_real\|` | ~0.06 |
| Compressão vs float32 | 28.4x |
| Bytes por código (256 dims) | 36 |

Um erro de ~0.06 no cosseno é o preço de jogar fora tudo menos o sinal. Para **filtrar candidatos**, **cache semântico** (com um limiar tipo ≥ 0.92) e **retrieval grosso**, isso é mais que suficiente. Para rankeamento fino, você usa a quantização como primeiro estágio (barato) e re-rankeia o top-k com os vetores em alta precisão.

Três honestidades técnicas que valem dizer:

-   **Mais bits, menos erro.** Dimensões maiores (512, 1024) derrubam o erro — o estimador converge com 1/√bitDim.
-   **Simétrico vs assimétrico.** Aqui quantizei *os dois* lados (query e documento) em 1 bit. O QJL **assimétrico** — manter a *query* em alta precisão e só o documento em 1 bit — corta o erro pela metade, com custo desprezível (a query é um vetor só). É a otimização óbvia de próximo passo.
-   **O raio dá pra apertar.** Guardei a norma em float32; o paper quantiza o raio numa grade logarítmica de poucos bits. Em alta dimensão isso é ruído no orçamento, mas em produção fecha o último gap.

## O recado, destilado

1.  **Antes de implementar uma otimização de IA, pergunte onde ela economiza e onde você paga.** Se as duas coisas não estão do mesmo lado da fronteira API/self-hosted, o ganho pode ser zero pra você. As manchetes do TurboQuant (KV cache, pesos, atenção) economizam *dentro do modelo*; quem aluga tokens não vê nada disso.
2.  **A metade da busca vetorial transfere — e é deliciosa.** Quantização de 1 bit te dá embeddings ~30x menores e comparação por popcount, com um estimador de cosseno provado em uma linha de código. Isso habilita cache semântico (pular chamadas) e retrieval enxuto (menos tokens) — economia *real* num app por API.
3.  **Não confunda a estrela com o coadjuvante.** Mesmo aplicando tudo isso, os maiores cortes de custo num produto por API continuam sendo os básicos: **escolher o tier de modelo certo**, **prompt caching** (cachear o prefixo estável do prompt) e **max\_tokens enxuto**. A quantização de vetores é um lever complementar poderoso — não o substituto desses.

Implementar a parte certa do TurboQuant levou um punhado de funções e zero dependências. Implementar a parte *errada* teria levado semanas e economizado exatamente nada. A diferença entre as duas foi uma pergunta: *isso reduz tokens?*

*Referência: TurboQuant — Redefining AI efficiency with extreme compression (Google Research).*
