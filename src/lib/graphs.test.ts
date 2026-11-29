import { describe, expect, it } from "vitest";
import { blogGraph, careerGraph, homeLog } from "./graphs";
import { layoutGraph } from "./git-graph";

const post = (key: string, date: string, series?: { id: string; part: number }) => ({
  key,
  date: new Date(date),
  hash: key.padEnd(7, "0").slice(0, 7),
  series,
});

describe("blogGraph", () => {
  const posts = [
    post("a", "2026-06-30"),
    post("s3", "2026-05-22", { id: "dd", part: 3 }),
    post("b", "2026-05-22"),
    post("s2", "2026-05-16", { id: "dd", part: 2 }),
    post("s1", "2026-05-16", { id: "dd", part: 1 }),
    post("c", "2025-05-29"),
  ];
  const series = { dd: { branch: "serie/dd", plannedParts: 5 } };

  it("puts a series on its own lane with a merge above and a fork below", () => {
    const { rows, edges } = blogGraph(posts, series);
    expect(rows.map((r) => (r.kind === "post" ? `${r.post.key}@${r.lane}` : `${r.kind}@${r.lane}`))).toEqual([
      "a@0", "merge@0", "s3@1", "b@0", "s2@1", "s1@1", "c@0", "init@0",
    ]);
    expect(edges).toEqual([
      { from: 1, to: 2, toLane: 1 },
      { from: 5, to: 6, toLane: 0 },
    ]);
    // must be a valid layout
    expect(() => layoutGraph(rows, edges)).not.toThrow();
  });

  it("marks HEAD, the series branch and year tags", () => {
    const { rows } = blogGraph(posts, series);
    expect(rows[0].head).toBe(true);
    expect(rows[0].refs.map((r) => r.type)).toEqual(["head", "remote"]);
    expect(rows[2].refs).toEqual([{ type: "branch", name: "serie/dd" }]);
    const c = rows.find((r) => r.kind === "post" && r.post.key === "c")!;
    expect(c.refs).toEqual([{ type: "tag", name: "2025" }]);
    const merge = rows[1];
    expect(merge.kind === "merge" && [merge.published, merge.planned]).toEqual([3, 5]);
  });

  it("can flatten series into main (tag pages, home)", () => {
    const { rows, edges } = blogGraph(posts, series, { withSeries: false });
    expect(rows.every((r) => r.lane === 0)).toBe(true);
    expect(edges).toEqual([]);
  });
});

describe("careerGraph", () => {
  const jobs = [
    { id: "jeitto", org: { id: "jeitto", name: "Jeitto" }, start: "2025-11", end: null },
    { id: "itau", org: { id: "itau", name: "Itaú" }, start: "2024-07", end: "2025-11" },
    { id: "luiza", org: { id: "luizalabs", name: "Luizalabs" }, start: "2024-02", end: "2024-07" },
    { id: "pag", org: { id: "pagbank", name: "PagBank" }, start: "2022-05", end: "2023-07" },
  ];
  const education = [
    { id: "puc", org: { id: "puc-rio", name: "PUC-Rio" }, status: "planned" as const, date: "2026-10" },
    { id: "fiap", org: { id: "fiap", name: "FIAP" }, status: "done" as const, date: "2024" },
    { id: "fatec", org: { id: "fatec", name: "FATEC" }, status: "done" as const, date: "2021" },
  ];

  it("orders by date with open and merged education branches", () => {
    const { rows, edges } = careerGraph(jobs, education, (id) => id.slice(0, 7));
    const label = (r: (typeof rows)[number]) =>
      r.kind === "job" ? r.job.id : r.kind === "init" ? "init" : `${r.kind}:${r.edu.id}`;
    expect(rows.map((r) => `${label(r)}@${r.lane}`)).toEqual([
      "edu:puc@2", "jeitto@0", "itau@0", "merge:fiap@0", "edu:fiap@2", "luiza@0", "pag@0", "merge:fatec@0", "edu:fatec@2", "init@0",
    ]);
    expect(edges).toEqual([
      { from: 0, to: 1, toLane: 0 },
      { from: 3, to: 4, toLane: 2 },
      { from: 4, to: 5, toLane: 0 },
      { from: 7, to: 8, toLane: 2 },
      { from: 8, to: 9, toLane: 0 },
    ]);
    expect(() => layoutGraph(rows, edges)).not.toThrow();
    // PUC-Rio must not be linked to FIAP by a straight lane-2 line
    const layout = layoutGraph(rows, edges);
    expect(layout.rows[1].body).toEqual([0]);
  });

  it("HEAD is the current job", () => {
    const { rows } = careerGraph(jobs, education, (id) => id);
    const head = rows.filter((r) => r.head);
    expect(head).toHaveLength(1);
    expect(head[0].kind === "job" && head[0].job.id).toBe("jeitto");
    expect(head[0].refs).toEqual([{ type: "head", branch: "carreira" }, { type: "tag", name: "jeitto" }]);
  });
});

describe("homeLog", () => {
  const posts = [
    post("a", "2026-06-30"),
    post("s2", "2026-05-22", { id: "dd", part: 2 }),
    post("b", "2026-05-20"),
    post("s1", "2026-05-16", { id: "dd", part: 1 }),
    post("c", "2024-03-01"),
  ];
  const jobs = [
    { id: "now", org: { id: "now", name: "Now" }, start: "2025-11", end: null },
    { id: "old", org: { id: "old", name: "Old" }, start: "2023-01", end: "2025-11" },
  ];
  const edu = [
    { id: "puc", org: { id: "puc", name: "PUC" }, status: "planned" as const, date: "2026-10" },
    { id: "fiap", org: { id: "fiap", name: "FIAP" }, status: "done" as const, date: "2024" },
  ];
  const id = (r: { kind: string; lane: number; post?: { key: string }; job?: { id: string }; edu?: { id: string } }) =>
    `${r.post?.key ?? r.job?.id ?? r.edu?.id ?? r.kind}@${r.lane}`;

  it("merges posts, jobs and education newest first, with an open series on top", () => {
    const { rows, edges } = homeLog(posts, { dd: { branch: "serie/dd", plannedParts: 3 } }, jobs, edu, (s) => s);
    expect(rows.map(id)).toEqual(["wip@1", "puc@2", "a@0", "s2@1", "b@0", "s1@1", "now@0", "fiap@2", "c@0", "old@0", "init@0"]);
    expect(rows[0]).toMatchObject({ kind: "wip", part: 3, planned: 3 });
    expect(rows[2].head).toBe(true);
    expect(edges).toEqual([
      { from: 1, to: 2, toLane: 0 },
      { from: 5, to: 6, toLane: 0 },
      { from: 7, to: 8, toLane: 0 },
    ]);
    expect(() => layoutGraph(rows, edges)).not.toThrow();
  });

  it("merges a finished series into main instead of leaving it open", () => {
    const { rows, edges } = homeLog(posts, { dd: { branch: "serie/dd", plannedParts: 2 } }, [], [], (s) => s);
    expect(rows.map(id)).toEqual(["a@0", "merge@0", "s2@1", "b@0", "s1@1", "c@0", "init@0"]);
    expect(edges).toEqual([
      { from: 1, to: 2, toLane: 1 },
      { from: 4, to: 5, toLane: 0 },
    ]);
    expect(() => layoutGraph(rows, edges)).not.toThrow();
  });
});
