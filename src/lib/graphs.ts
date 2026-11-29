/**
 * Turns posts and career data into CommitGraph rows + edges.
 * Pure functions (no astro:content) so they can be unit tested.
 */
import type { GraphEdge } from "./git-graph";

export type Ref =
  | { type: "head"; branch: string }
  | { type: "branch"; name: string }
  | { type: "remote"; name: string }
  | { type: "tag"; name: string };

interface BaseRow {
  lane: number;
  head?: boolean;
  small?: boolean;
  detached?: boolean;
  hash: string;
  refs: Ref[];
}

/* ------------------------------------------------------------------ blog */

export interface PostLike {
  key: string;
  date: Date;
  hash: string;
  series?: { id: string; part: number };
}

export type BlogRow<P extends PostLike> =
  | (BaseRow & { kind: "post"; post: P })
  | (BaseRow & { kind: "merge"; branch: string; published: number; planned: number })
  | (BaseRow & { kind: "init" });

export interface SeriesInfo {
  branch: string;
  plannedParts: number;
}

/**
 * Newest first. Each series becomes a branch on lane 1: a merge commit on main
 * sits right above its newest post, and its oldest post forks from the next
 * main commit below. The newest post of each earlier year gets a `tag: <year>`.
 */
export function blogGraph<P extends PostLike>(
  posts: P[],
  series: Record<string, SeriesInfo> = {},
  opts: { withSeries?: boolean; initHash?: string } = {},
): { rows: BlogRow<P>[]; edges: GraphEdge[] } {
  const withSeries = opts.withSeries ?? true;
  const sorted = [...posts].sort((a, b) => b.date.getTime() - a.date.getTime());
  const rows: BlogRow<P>[] = [];
  const seenSeries = new Set<string>();

  for (const post of sorted) {
    const sid = withSeries && post.series && series[post.series.id] ? post.series.id : undefined;
    if (sid && !seenSeries.has(sid)) {
      seenSeries.add(sid);
      const info = series[sid];
      const published = sorted.filter((p) => p.series?.id === sid).length;
      rows.push({ kind: "merge", lane: 0, small: true, hash: post.hash.split("").reverse().join(""), refs: [], branch: info.branch, published, planned: info.plannedParts });
      rows.push({ kind: "post", lane: 1, hash: post.hash, refs: [{ type: "branch", name: info.branch }], post });
      continue;
    }
    rows.push({ kind: "post", lane: sid ? 1 : 0, hash: post.hash, refs: [], post });
  }
  rows.push({ kind: "init", lane: 0, small: true, hash: opts.initHash ?? "0a9b8c7", refs: [] });

  // year tags on the newest post of each year below the first one
  let year = sorted[0]?.date.getUTCFullYear();
  for (const row of rows) {
    if (row.kind !== "post") continue;
    const y = row.post.date.getUTCFullYear();
    if (y !== year) {
      row.refs.push({ type: "tag", name: String(y) });
      year = y;
    }
  }

  // HEAD
  rows[0].head = true;
  rows[0].refs.unshift({ type: "head", branch: "main" }, { type: "remote", name: "origin/main" });

  const edges: GraphEdge[] = [];
  rows.forEach((row, i) => {
    if (row.kind === "merge") edges.push({ from: i, to: i + 1, toLane: 1 });
  });
  // fork: oldest post of each series → next lane-0 row below it
  for (const sid of seenSeries) {
    const last = rows.map((r, i) => (r.kind === "post" && r.post.series?.id === sid ? i : -1)).filter((i) => i >= 0).pop()!;
    const below = rows.findIndex((r, i) => i > last && r.lane === 0);
    edges.push({ from: last, to: below, toLane: 0 });
  }
  return { rows, edges };
}

/* ---------------------------------------------------------------- career */

export interface JobLike {
  id: string;
  org: { id: string; name: string };
  start: string;
  end: string | null;
}
export interface EduLike {
  id: string;
  org: { id: string; name: string };
  status: "done" | "planned" | "ongoing";
  /** "2024" or "2026-10" */
  date: string;
}

export type CareerRow<J extends JobLike, E extends EduLike> =
  | (BaseRow & { kind: "job"; job: J })
  | (BaseRow & { kind: "edu"; edu: E })
  | (BaseRow & { kind: "merge"; edu: E })
  | (BaseRow & { kind: "init" });

/** Year-only dates sort as mid-year. */
const sortKey = (d: string) => (/^\d{4}$/.test(d) ? `${d}-06` : d);

/**
 * Jobs on lane 0 (newest first, current job is HEAD -> carreira). Finished
 * education becomes a branch on lane 2 merged into carreira; planned or
 * ongoing education is an open branch on top that hasn't been merged.
 */
export function careerGraph<J extends JobLike, E extends EduLike>(
  jobs: J[],
  education: E[],
  hash: (id: string) => string,
): { rows: CareerRow<J, E>[]; edges: GraphEdge[] } {
  type Entry = { at: string; job?: J; edu?: E };
  const entries: Entry[] = [
    ...jobs.map((job) => ({ at: job.start, job })),
    ...education.map((edu) => ({ at: sortKey(edu.date), edu })),
  ].sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : 0));

  const rows: CareerRow<J, E>[] = [];
  const edges: GraphEdge[] = [];
  const forks: number[] = []; // lane-2 rows that must fork from the next lane-0 row
  let headSet = false;

  for (const e of entries) {
    if (e.job) {
      const current = e.job.end === null && !headSet;
      const refs: Ref[] = current ? [{ type: "head", branch: "carreira" }] : [];
      refs.push({ type: "tag", name: e.job.org.id });
      rows.push({ kind: "job", lane: 0, head: current, hash: hash(e.job.id), refs, job: e.job });
      if (current) headSet = true;
    } else if (e.edu) {
      const branch = `formacao/${e.edu.org.id}`;
      if (e.edu.status === "done") {
        rows.push({ kind: "merge", lane: 0, small: true, hash: hash(`merge-${e.edu.id}`), refs: [], edu: e.edu });
        edges.push({ from: rows.length - 1, to: rows.length, toLane: 2 });
        rows.push({ kind: "edu", lane: 2, small: true, detached: true, hash: hash(e.edu.id), refs: [], edu: e.edu });
      } else {
        rows.push({ kind: "edu", lane: 2, small: true, detached: true, hash: hash(e.edu.id), refs: [{ type: "branch", name: branch }], edu: e.edu });
      }
      forks.push(rows.length - 1);
    }
  }
  rows.push({ kind: "init", lane: 0, small: true, hash: hash("init"), refs: [] });

  for (const i of forks) {
    const below = rows.findIndex((r, j) => j > i && r.lane === 0);
    edges.push({ from: i, to: below, toLane: 0 });
  }
  edges.sort((a, b) => a.from - b.from);
  return { rows, edges };
}

/* ------------------------------------------------------------------ home */

export type HomeRow<P extends PostLike, J extends JobLike, E extends EduLike> =
  | (BaseRow & { kind: "post"; post: P })
  | (BaseRow & { kind: "wip"; series: string; branch: string; part: number; planned: number })
  | (BaseRow & { kind: "merge"; branch: string; published: number; planned: number })
  | (BaseRow & { kind: "job"; job: J })
  | (BaseRow & { kind: "edu"; edu: E })
  | (BaseRow & { kind: "init" });

const day = (d: Date) => d.toISOString().slice(0, 10);
/** "2025-11" → "2025-11-01"; "2024" → "2024-06-15" (year-only sorts as mid-year). */
const ymd = (d: string) => (/^\d{4}$/.test(d) ? `${d}-06-15` : /^\d{4}-\d{2}$/.test(d) ? `${d}-01` : d);

/**
 * One `git log --graph` for the home: posts, jobs and education, newest first.
 * - main (lane 0): standalone posts and jobs; the newest lane-0 row is HEAD.
 * - series (lane 1): an unfinished series is an open branch whose top row is
 *   the next part, still being written; a finished one is merged into main.
 *   Its oldest post forks from the next main commit below.
 * - education (lane 2): short branches that fork from the main commit below.
 */
export function homeLog<P extends PostLike, J extends JobLike, E extends EduLike>(
  posts: P[],
  series: Record<string, SeriesInfo>,
  jobs: J[],
  education: E[],
  hash: (id: string) => string,
): { rows: HomeRow<P, J, E>[]; edges: GraphEdge[] } {
  type Entry = { at: string; post?: P; job?: J; edu?: E };
  const entries: Entry[] = [
    ...posts.map((post) => ({ at: day(post.date), post })),
    ...jobs.map((job) => ({ at: ymd(job.start), job })),
    ...education.map((edu) => ({ at: ymd(edu.date), edu })),
  ].sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : 0));

  const rows: HomeRow<P, J, E>[] = [];
  const seriesIds = [...new Set(posts.map((p) => p.series?.id).filter((id): id is string => !!id && !!series[id]))];
  const published = (sid: string) => posts.filter((p) => p.series?.id === sid).length;

  // unfinished series: open branch on top, next part in progress
  for (const sid of seriesIds) {
    const info = series[sid];
    const n = published(sid);
    if (n < info.plannedParts) {
      rows.push({ kind: "wip", lane: 1, small: true, hash: "·······", refs: [{ type: "branch", name: info.branch }], series: sid, branch: info.branch, part: n + 1, planned: info.plannedParts });
    }
  }

  const seen = new Set<string>();
  const forks: number[] = [];
  for (const e of entries) {
    if (e.post) {
      const sid = e.post.series?.id && series[e.post.series.id] ? e.post.series.id : undefined;
      if (sid && !seen.has(sid)) {
        seen.add(sid);
        const info = series[sid];
        if (published(sid) >= info.plannedParts) {
          rows.push({ kind: "merge", lane: 0, small: true, hash: e.post.hash.split("").reverse().join(""), refs: [], branch: info.branch, published: published(sid), planned: info.plannedParts });
        }
      }
      rows.push({ kind: "post", lane: sid ? 1 : 0, hash: e.post.hash, refs: [], post: e.post });
    } else if (e.job) {
      rows.push({ kind: "job", lane: 0, hash: hash(e.job.id), refs: [{ type: "tag", name: e.job.org.id }], job: e.job });
    } else if (e.edu) {
      const open = e.edu.status !== "done";
      rows.push({ kind: "edu", lane: 2, small: true, detached: true, hash: hash(e.edu.id), refs: open ? [{ type: "branch", name: `formacao/${e.edu.org.id}` }] : [], edu: e.edu });
      forks.push(rows.length - 1);
    }
  }
  rows.push({ kind: "init", lane: 0, small: true, hash: hash("init"), refs: [] });

  const head = rows.findIndex((r) => r.lane === 0);
  rows[head].head = true;

  const edges: GraphEdge[] = [];
  rows.forEach((r, i) => {
    if (r.kind === "merge") edges.push({ from: i, to: i + 1, toLane: 1 });
  });
  for (const sid of seriesIds) {
    const last = rows.map((r, i) => (r.kind === "post" && r.post.series?.id === sid ? i : -1)).filter((i) => i >= 0).pop()!;
    forks.push(last);
  }
  for (const i of forks) {
    const below = rows.findIndex((r, j) => j > i && r.lane === 0);
    edges.push({ from: i, to: below, toLane: 0 });
  }
  edges.sort((a, b) => a.from - b.from);
  return { rows, edges };
}
