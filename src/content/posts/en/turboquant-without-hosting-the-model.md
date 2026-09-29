---
title: "Extreme Vector Compression to Make AI Cheaper: What TurboQuant Is Actually Good for When You Don't Host the Model"
description: "Half of TurboQuant's headline numbers don't exist for teams that consume an LLM through an API. The half that does fits in ~200 lines of dependency-free TypeScript."
pubDate: 2026-06-30
tags: ["turbo-quant", "ai", "cost-optimization"]
lang: en
translationKey: turboquant-sem-hospedar-o-modelo
---

![](../../../assets/posts/turboquant-sem-hospedar-o-modelo/1.gif)

> I read Google Research's **TurboQuant** announcement — "6x KV cache compression", "8x faster attention on H100", "zero accuracy loss" — and had the reaction everyone who pays an AI bill has: *I want this now*. But when I tried to apply it to a product that consumes an LLM **through an API**, I found that half of the paper's numbers simply don't exist for me. This article is about that dividing line — which parts of TurboQuant are a mirage when you don't run the model, and which parts are gold — and how I implemented the part that's left in ~200 lines of TypeScript with no dependencies at all.

## TurboQuant in 30 seconds

TurboQuant is a **vector quantization** technique. The problem it tackles is specific: traditional quantization methods have to store *constants* (scale, offset) in high precision for every block of numbers — which adds 1–2 bits per value and eats into the compression gain. TurboQuant removes that overhead with a two-stage pipeline:

1.  **PolarQuant** — randomly rotates the vector to "simplify its geometry" and converts it to **polar coordinates**: a **radius** (the data's strength, = the norm) and **angles** (the direction, = the meaning). Since the angle distribution is known and concentrated after the rotation, everything can be mapped onto a fixed circular grid — **without storing a per-block constant**.
2.  **QJL** (Quantized Johnson–Lindenstrauss) — quantizes the direction with **1 bit per coordinate**: each number becomes just its **sign** (+1 or −1). It's the "1-bit trick with zero overhead".

The paper has two targets: the LLM **KV cache** (down to 3 bits, 6x smaller, no fine-tuning) and **vector search** at the scale of billions of vectors (better recall than PQ/RabbitQ with smaller codebooks).

All great. And then comes the catch.

## The dividing line: do you host the model or rent tokens?

TurboQuant's headline numbers — **KV cache, weights, activations, attention speed** — are gains that happen **inside the GPU where the model runs**. They're only yours if *you* run the model.

If your product calls an LLM through an API (Anthropic, OpenAI, Google, etc.), your billing model is different: **you pay per input and output token.** And that changes everything:

-   The **KV cache lives on the provider's servers.** You can't access it, you can't quantize it, and — the crucial point — **your invoice has no "KV cache memory" line.** It has tokens. Compressing the KV cache 6x would save VRAM and latency for *whoever serves the model*; for *whoever rents tokens*, it's invisible.
-   The same goes for **quantizing weights** and the **8x attention speedup**. They're *server-side* inference optimizations. You don't control inference — you send a prompt and get text back.

In one sentence: **in an API app, compressing the inside of the model doesn't show up on the bill.** The bill is measured in tokens. If an optimization doesn't reduce tokens, it doesn't reduce cost for you.

That's not a flaw in TurboQuant — it's a mismatch between *where* the technique saves and *where* you pay. Spotting that mismatch early saves you weeks implementing something that would save 0%.

## What carries over: the vector search half

The good news is that the **other half** of TurboQuant — quantizing vectors for search — carries over perfectly, because it lives on **your** side. You generate, store and query vectors (embeddings) on your own infrastructure. And that half turns into token savings in two ways:

1.  **Semantic cache.** If a new question is semantically close to one you've already answered, you return the stored answer and **skip the LLM call**. That's a *direct* saving: zero tokens spent on that answer.
2.  **Lean retrieval.** Instead of stuffing lots of context into the prompt, you retrieve only the most relevant passages and send just those. Fewer input tokens per call.

Both depend on **comparing vectors** — and that's where TurboQuant's 1-bit compression shines: float32 embeddings become **1 bit per dimension**, ~28–32x smaller, and comparison becomes a Hamming distance (popcount), fast and cheap on memory. An index that took 1 GB now takes ~32 MB.

Let's build it.

## Implementation (plain TypeScript, no dependencies)

The idea is to keep each piece small, testable and portable. Four components: rotation, 1-bit codec, estimator and index/cache.

## 1\. Why rotate — and how to do it cheaply

Quantizing to 1 bit is brutal: you throw away all of the magnitude and keep only the sign of each coordinate. If the vector's "energy" is concentrated in a few dimensions (which is common with embeddings), the sign of the weak dimensions becomes noise and the estimate degrades.

A random rotation fixes that by **spreading the variance** across every dimension before the cut. The clever detail in TurboQuant (and in the Johnson–Lindenstrauss literature) is not to use a dense rotation matrix (O(d²) memory and time), but a **Hadamard transform with random signs** — an orthogonal rotation in O(d · log d), with no matrix to store:

```ts
// fast Hadamard transform (in place, power-of-2 length)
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
  readonly paddedDim: number;          // dim rounded up to a power of 2 = number of bits
  private readonly signs: Float64Array[]; // ±1 per pass (deterministic from a seed)
  private readonly norm: number;
```

```ts
  apply(vec: Float64Array): Float64Array {
    const out = new Float64Array(this.paddedDim);
    out.set(vec);
    for (const s of this.signs) {            // 2 passes mix better
      for (let i = 0; i < this.paddedDim; i++) out[i] *= s[i];
      fwht(out);
      for (let i = 0; i < this.paddedDim; i++) out[i] *= this.norm; // keeps it orthonormal
    }
    return out;
  }
}
```

Important points: the rotation is **deterministic from a seed** (the encoder and the query must use the *same* rotation), and normalizing by 1/√n keeps the transform orthonormal, preserving the norm.

## 2\. The codec: split radius from angle, quantize the direction to 1 bit

This is the spirit of PolarQuant: **decouple magnitude from direction.** We store the radius (norm) separately — a single number — and quantize only the direction, with 1 bit per coordinate (the sign after rotation). That's what kills the "per-block overhead" the paper criticizes: there's no per-block scale constant; there's one radius per vector.

```ts
interface TurboCode {
  bits: Uint8Array; // packed signs, 1 bit/dim
  radius: number;   // the norm ‖v‖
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
      if (rotated[i] >= 0) bits[i >> 3] |= 0x80 >> (i & 7); // sign → bit
    }
    return { bits, radius };
  }
}
```

A 256-dimension embedding (1024 bytes in float32) becomes 32 bytes of bits + 4 bytes of radius = **36 bytes**. ~28x smaller.

## 3\. The estimator: cosine from bits

This is the beautiful part, and it comes with a theoretical guarantee. For two vectors rotated by a random rotation, the **probability that a coordinate's sign differs** is exactly θ/π, where θ is the angle between the original vectors (a classic *sign random projections* result from Charikar; QJL is the modern, optimized version). In other words, the fraction of differing bits (the normalized Hamming distance) **estimates the angle directly**:

```text
cos(θ) ≈ cos(π · hamming / bitDim)
```

It's an **unbiased** estimator: the more bits, the smaller the error.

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
// inner product: ‖a‖·‖b‖·cos(θ) — the radius comes back in here
function dotFromCodes(a: TurboCode, b: TurboCode, bitDim: number): number {
  return a.radius * b.radius * cosineFromCodes(a, b, bitDim);
}
```

Notice how the radius, which we stored separately, comes back into the inner product. Direction and magnitude are handled independently — exactly the polar decomposition.

## 4\. ANN index and semantic cache

With that, an approximate nearest-neighbor index is trivial: store the codes and do a linear scan by Hamming distance. For tens of thousands of items (the case for many products), a linear scan is instant and uses a fraction of the memory.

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

And the semantic cache — the component that turns into direct token savings — is just a thin layer on top of the index:

```ts
class SemanticCache {
  lookup(vec: Float64Array): { value: T; score: number } | null {
    const [best] = this.index.search(vec, 1);
    return best && best.score >= this.threshold
      ? { value: this.values[best.id], score: best.score }
      : null;
  }
  // put(vec, value) inserts an entry
}
```

The savings flow looks like this:

```text
question → embedding → cache.lookup
   ├─ hit  → return the stored answer            (0 LLM tokens)
   └─ miss → call the LLM → cache.put(embedding, answer)
```

Note that the library **receives a ready-made vector** — it doesn't care who generates the embedding. That provider (an embeddings API or a local model) is a separate, pluggable decision, just like the abstraction you already use for the LLM.

## Results (and where it gets tight)

I validated the estimator with 2,000 pairs of random 256-dimension vectors:

| Metric | Value |
|---|---|
| Mean error `\|cos_estimated − cos_real\|` | ~0.06 |
| Compression vs float32 | 28.4x |
| Bytes per code (256 dims) | 36 |

An error of ~0.06 in the cosine is the price of throwing away everything but the sign. For **filtering candidates**, a **semantic cache** (with a threshold like ≥ 0.92) and **coarse retrieval**, that's more than enough. For fine-grained ranking, use quantization as a cheap first stage and re-rank the top-k with the full-precision vectors.

Three technical caveats worth stating:

-   **More bits, less error.** Larger dimensions (512, 1024) bring the error down — the estimator converges at 1/√bitDim.
-   **Symmetric vs asymmetric.** Here I quantized *both* sides (query and document) to 1 bit. **Asymmetric** QJL — keeping the *query* in full precision and only the document in 1 bit — cuts the error in half at negligible cost (the query is a single vector). That's the obvious next optimization.
-   **The radius can be squeezed.** I stored the norm as float32; the paper quantizes the radius on a logarithmic grid of a few bits. In high dimensions that's noise in the budget, but in production it closes the last gap.

## The takeaway

1.  **Before implementing an AI optimization, ask where it saves and where you pay.** If those two aren't on the same side of the API/self-hosted boundary, the gain for you may be zero. TurboQuant's headlines (KV cache, weights, attention) save *inside the model*; whoever rents tokens sees none of it.
2.  **The vector search half carries over — and it's delightful.** 1-bit quantization gives you ~30x smaller embeddings and popcount comparisons, with a provably correct cosine estimator in one line of code. That enables a semantic cache (skipping calls) and lean retrieval (fewer tokens) — *real* savings in an API app.
3.  **Don't confuse the star with the supporting act.** Even with all of this in place, the biggest cost cuts in an API product are still the basics: **choosing the right model tier**, **prompt caching** (caching the stable prefix of the prompt) and **a tight max\_tokens**. Vector quantization is a powerful complementary lever — not a replacement for those.

Implementing the right part of TurboQuant took a handful of functions and zero dependencies. Implementing the *wrong* part would have taken weeks and saved exactly nothing. The difference between the two was one question: *does this reduce tokens?*

*Reference: TurboQuant — Redefining AI efficiency with extreme compression (Google Research).*
