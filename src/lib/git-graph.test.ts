import { describe, expect, it } from "vitest";
import { layoutGraph } from "./git-graph";

describe("layoutGraph", () => {
  it("single lane: line between nodes, nothing above the first or below the last", () => {
    const { lanes, rows } = layoutGraph([{ lane: 0 }, { lane: 0 }, { lane: 0 }]);
    expect(lanes).toBe(1);
    expect(rows[0]).toEqual({ lane: 0, top: [], body: [0], curves: [] });
    expect(rows[1]).toEqual({ lane: 0, top: [0], body: [0], curves: [] });
    expect(rows[2]).toEqual({ lane: 0, top: [0], body: [], curves: [] });
  });

  it("series branch: merge commit curves down into the branch, oldest branch commit curves back to main", () => {
    // 0 main · 1 merge(main) · 2 s3 · 3 main · 4 s2 · 5 s1 · 6 main (fork point)
    const { lanes, rows } = layoutGraph(
      [{ lane: 0 }, { lane: 0 }, { lane: 1 }, { lane: 0 }, { lane: 1 }, { lane: 1 }, { lane: 0 }],
      [
        { from: 1, to: 2, toLane: 1 },
        { from: 5, to: 6, toLane: 0 },
      ],
    );
    expect(lanes).toBe(2);
    expect(rows[1].curves).toEqual([[0, 1]]);
    expect(rows[1].body).toEqual([0]);
    expect(rows[2]).toEqual({ lane: 1, top: [0, 1], body: [0, 1], curves: [] });
    expect(rows[3]).toEqual({ lane: 0, top: [0, 1], body: [0, 1], curves: [] });
    expect(rows[5]).toEqual({ lane: 1, top: [0, 1], body: [0, 1], curves: [[1, 0]] });
    expect(rows[6]).toEqual({ lane: 0, top: [0], body: [], curves: [] });
  });

  it("open branch on top (not merged yet) forks from a lower row", () => {
    // 0 puc-rio (lane 2, open) · 1 jeitto (lane 0)
    const { rows } = layoutGraph([{ lane: 2 }, { lane: 0 }], [{ from: 0, to: 1, toLane: 0 }]);
    expect(rows[0]).toEqual({ lane: 2, top: [], body: [2], curves: [[2, 0]] });
    expect(rows[1]).toEqual({ lane: 0, top: [0], body: [], curves: [] });
  });

  it("detached rows don't join the previous row on the same lane", () => {
    // 0 puc (lane 2, open) · 1 job · 2 merge → 3 fiap (lane 2, separate branch) · 4 job
    const { rows } = layoutGraph(
      [{ lane: 2 }, { lane: 0 }, { lane: 0 }, { lane: 2, detached: true }, { lane: 0 }],
      [
        { from: 0, to: 1, toLane: 0 },
        { from: 2, to: 3, toLane: 2 },
        { from: 3, to: 4, toLane: 0 },
      ],
    );
    expect(rows[1].top).toEqual([0]);
    expect(rows[1].body).toEqual([0]);
    expect(rows[3].top).toEqual([0, 2]);
  });

  it("long edge keeps the target lane straight across rows in between", () => {
    const { rows } = layoutGraph(
      [{ lane: 0 }, { lane: 0 }, { lane: 0 }, { lane: 2 }],
      [{ from: 0, to: 3, toLane: 2 }],
    );
    expect(rows[1].top).toEqual([0, 2]);
    expect(rows[2].body).toEqual([2]);
    expect(rows[3].top).toEqual([2]);
  });

  it("rejects edges that point up or to the wrong lane", () => {
    expect(() => layoutGraph([{ lane: 0 }, { lane: 1 }], [{ from: 1, to: 0, toLane: 0 }])).toThrow();
    expect(() => layoutGraph([{ lane: 0 }, { lane: 1 }], [{ from: 0, to: 1, toLane: 0 }])).toThrow();
  });
});
