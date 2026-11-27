// The home page's thought map: every post placed in 3D by what its words have in common with the others.
// TF-IDF vectors → first three principal components → a short force-directed settle, all at build time.
import { tokens, readingMinutes, postUrl, fmtDate, CATEGORY_LABEL, type Post } from './posts';

export type GraphNode = {
  kind: 'post' | 'topic';
  label: string;
  href?: string;
  meta: string;
  category?: string;
  topics: string[];
  r: number;
  pos: [number, number, number];
};
export type GraphLink = [number, number, number];

function principal(rows: Float64Array[], k: number) {
  const dim = rows[0].length;
  const comps: Float64Array[] = [];
  for (let c = 0; c < k; c++) {
    let u = Float64Array.from({ length: dim }, (_, i) => Math.sin(i * 12.9898 + c * 78.233));
    for (let it = 0; it < 80; it++) {
      const next = new Float64Array(dim);
      for (const v of rows) {
        let s = 0;
        for (let i = 0; i < dim; i++) s += v[i] * u[i];
        for (let i = 0; i < dim; i++) next[i] += v[i] * s;
      }
      for (const prev of comps) {
        let d = 0;
        for (let i = 0; i < dim; i++) d += next[i] * prev[i];
        for (let i = 0; i < dim; i++) next[i] -= d * prev[i];
      }
      let n = 0;
      for (let i = 0; i < dim; i++) n += next[i] * next[i];
      n = Math.sqrt(n) || 1;
      u = next.map((x) => x / n);
    }
    comps.push(u);
  }
  return rows.map((v) => comps.map((u) => v.reduce((a, x, i) => a + x * u[i], 0)) as [number, number, number]);
}

export function buildGraph(posts: Post[]) {
  const docs = posts.map(tokens);
  const df = new Map<string, number>();
  for (const d of docs) for (const w of new Set(d)) df.set(w, (df.get(w) ?? 0) + 1);
  const vocab = [...df].filter(([, n]) => n >= 2 && n < posts.length * 0.6).map(([w]) => w);
  const ix = new Map(vocab.map((w, i) => [w, i]));
  const X = docs.map((d) => {
    const v = new Float64Array(vocab.length);
    const tf = new Map<string, number>();
    for (const w of d) if (ix.has(w)) tf.set(w, (tf.get(w) ?? 0) + 1);
    for (const [w, n] of tf) v[ix.get(w)!] = (1 + Math.log(n)) * Math.log(posts.length / df.get(w)!);
    let norm = 0;
    for (const x of v) norm += x * x;
    norm = Math.sqrt(norm) || 1;
    return v.map((x) => x / norm);
  });

  // links: each post to its two closest posts in wording
  const links: GraphLink[] = [];
  const seen = new Set<string>();
  X.forEach((a, i) => {
    X.map((b, j) => [j, i === j ? -1 : a.reduce((s, x, k) => s + x * b[k], 0)] as const)
      .sort((p, q) => q[1] - p[1])
      .slice(0, 2)
      .forEach(([j, sim]) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (sim > 0.05 && !seen.has(key)) { seen.add(key); links.push([i, j, +sim.toFixed(3)]); }
      });
  });

  const mean = new Float64Array(vocab.length);
  for (const v of X) v.forEach((x, i) => (mean[i] += x / X.length));
  const raw = principal(X.map((v) => v.map((x, i) => x - mean[i])), 3);
  const scale = Math.max(...raw.flat().map(Math.abs)) || 1;
  const anchor = raw.map((p) => p.map((x) => x / scale) as [number, number, number]);

  const nodes: GraphNode[] = posts.map((p, i) => ({
    kind: 'post',
    label: p.data.title,
    href: postUrl(p),
    meta: `${CATEGORY_LABEL[p.data.category]} · ${fmtDate(p.data.date)} · ${readingMinutes(p)} min read`,
    category: p.data.category,
    topics: p.data.topics,
    r: +(1.3 + Math.sqrt(readingMinutes(p)) * 0.55).toFixed(2),
    pos: [...anchor[i]] as [number, number, number],
  }));

  // topic hubs, like tags in a notes graph
  const topics = [...new Set(posts.flatMap((p) => p.data.topics))];
  for (const t of topics) {
    const members = posts.map((p, i) => (p.data.topics.includes(t) ? i : -1)).filter((i) => i >= 0);
    const c = [0, 1, 2].map((k) => members.reduce((s, i) => s + anchor[i][k], 0) / members.length) as [number, number, number];
    const hub = nodes.push({ kind: 'topic', label: t, meta: `${members.length} posts`, topics: [t], r: 3 + Math.sqrt(members.length) * 0.6, pos: c.map((x, k) => x * 1.8 + Math.sin(nodes.length * 2.1 + k) * 0.25) as [number, number, number] }) - 1;
    for (const i of members) links.push([hub, i, 0]);
  }

  // settle: keep each post near its reading-based place, pull linked notes together, push everything apart
  const P = nodes.map((n) => [...n.pos]);
  const home = P.map((p) => [...p]);
  for (let it = 0; it < 360; it++) {
    const F = P.map(() => [0, 0, 0]);
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const d = [0, 1, 2].map((k) => P[i][k] - P[j][k]);
      const d2 = d[0] ** 2 + d[1] ** 2 + d[2] ** 2 + 0.002;
      const f = 0.0016 / d2;
      for (let k = 0; k < 3; k++) { F[i][k] += d[k] * f; F[j][k] -= d[k] * f; }
    }
    for (const [a, b, s] of links) {
      const rest = s ? 0.32 : 0.45;
      const d = [0, 1, 2].map((k) => P[b][k] - P[a][k]);
      const len = Math.hypot(...d) || 1e-6;
      const f = (len - rest) * (s ? 0.02 : 0.008);
      for (let k = 0; k < 3; k++) { F[a][k] += (d[k] / len) * f; F[b][k] -= (d[k] / len) * f; }
    }
    P.forEach((p, i) => { for (let k = 0; k < 3; k++) p[k] += F[i][k] + (home[i][k] - p[k]) * 0.012 - p[k] * 0.002; });
  }
  const fit = Math.max(...P.map((p) => Math.hypot(...p))) || 1;
  P.forEach((p, i) => (nodes[i].pos = p.map((x) => +(x / fit).toFixed(4)) as [number, number, number]));
  return { nodes, links };
}
