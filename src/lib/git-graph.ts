/**
 * Server-side layout for a `git log --graph` style list.
 *
 * Rows are ordered newest first. Each row sits on a lane (column). Lanes are
 * connected in two ways:
 *  - consecutive rows on the same lane are joined by a straight line;
 *  - explicit edges join a row to a row further down on another lane
 *    (a merge commit to its second parent, or a branch's oldest commit to the
 *    commit it forked from).
 *
 * Every row renders its own gutter in three parts, so rows can be any height:
 *  top        from the row's top edge to the node        (fixed height)
 *  body       from the node to the connector             (stretches)
 *  connector  a fixed-height strip at the row's bottom where curves are drawn
 */

export interface GraphInputRow {
  lane: number;
  /** Start a new branch on this lane instead of joining the previous row on the same lane. */
  detached?: boolean;
}

export interface GraphEdge {
  /** Row index where the edge starts (the upper row). */
  from: number;
  /** Row index where the edge ends (a lower row, on `toLane`). */
  to: number;
  toLane: number;
}

export interface GraphRowLayout {
  lane: number;
  /** Lanes drawn from the row's top down to the node height. */
  top: number[];
  /** Lanes drawn from the node height down through the body and connector. */
  body: number[];
  /** Curves drawn inside the connector: [fromLane at top, toLane at bottom]. */
  curves: [number, number][];
}

export interface GraphLayout {
  lanes: number;
  rows: GraphRowLayout[];
}

const sorted = (s: Set<number>) => [...s].sort((a, b) => a - b);

export function layoutGraph(rows: GraphInputRow[], edges: GraphEdge[] = []): GraphLayout {
  const n = rows.length;
  // straight[s]: lanes running straight through the gap between row s and s+1
  const straight: Set<number>[] = Array.from({ length: Math.max(n - 1, 0) }, () => new Set());
  // curves[s]: curves drawn in row s's connector
  const curves: [number, number][][] = Array.from({ length: n }, () => []);

  // consecutive rows on the same lane
  const lastOnLane = new Map<number, number>();
  rows.forEach((row, i) => {
    const prev = lastOnLane.get(row.lane);
    if (prev !== undefined && !row.detached) for (let s = prev; s < i; s++) straight[s].add(row.lane);
    lastOnLane.set(row.lane, i);
  });

  for (const e of edges) {
    if (e.from < 0 || e.to >= n || e.to <= e.from) {
      throw new Error(`invalid edge ${e.from}→${e.to}: must point to a lower row`);
    }
    if (rows[e.to].lane !== e.toLane) {
      throw new Error(`edge ${e.from}→${e.to} targets lane ${e.toLane}, but row ${e.to} is on lane ${rows[e.to].lane}`);
    }
    const fromLane = rows[e.from].lane;
    if (fromLane === e.toLane) {
      for (let s = e.from; s < e.to; s++) straight[s].add(fromLane);
      continue;
    }
    curves[e.from].push([fromLane, e.toLane]);
    for (let s = e.from + 1; s < e.to; s++) straight[s].add(e.toLane);
  }

  const layoutRows = rows.map((row, i): GraphRowLayout => {
    const top = new Set<number>(i > 0 ? straight[i - 1] : []);
    if (i > 0) for (const [, to] of curves[i - 1]) top.add(to);
    const body = new Set<number>(i < n - 1 ? straight[i] : []);
    for (const [from] of curves[i]) body.add(from);
    return { lane: row.lane, top: sorted(top), body: sorted(body), curves: curves[i] };
  });

  const lanes = rows.reduce((m, r) => Math.max(m, r.lane + 1), 1);
  return { lanes, rows: layoutRows };
}
