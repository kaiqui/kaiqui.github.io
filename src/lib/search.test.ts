import { describe, expect, it } from "vitest";
import { matches } from "./search";

describe("palette filter", () => {
  it("requires every word, ignoring case and accents", () => {
    expect(matches("Compressão extrema de vetores", "compressao VETORES")).toBe(1);
    expect(matches("A armadilha do sidecar no Kubernetes", "sidecar datadog")).toBe(0);
    expect(matches("Custom metrics", "datadog", ["datadog", "aws"])).toBe(1);
    expect(matches("anything", "   ")).toBe(1);
  });
});
