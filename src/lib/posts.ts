import { getCollection, type CollectionEntry } from 'astro:content';
import frameData from '../data/frames.json';

export type Post = CollectionEntry<'posts'>;
export type Category = Post['data']['category'];
export type Frame = { src: string; full: string; w: number; h: number };

export const SECTIONS = [
  { category: 'essays', slug: 'essays', title: 'Essays', blurb: 'What I notice at work and across the industry.' },
  { category: 'study', slug: 'study-notes', title: 'Study Notes', blurb: 'Things I am learning. Some notes are finished, some are still growing.' },
  { category: 'build', slug: 'build-log', title: 'Build Log', blurb: 'A record of the things I build myself.' },
] as const satisfies readonly { category: Category; slug: string; title: string; blurb: string }[];

export const CATEGORY_LABEL: Record<Category, string> = { essays: 'Essay', study: 'Study note', build: 'Build log', life: 'Everyday' };

export async function allPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', (p) => !p.data.draft);
  return posts.sort((a, b) => +b.data.date - +a.data.date);
}

export const postUrl = (p: Post) => `/posts/${p.id}/`;
export const fmtDate = (d: Date) => d.toLocaleString('en-GB', { month: 'short', year: 'numeric' });

// Contact-sheet frames made by scripts/make-thumbs.mjs: `src` is the small frame, `full` the original picture.
const FRAMES = frameData as Record<string, Frame[]>;
export const framesOf = (key: string): Frame[] => FRAMES[key] ?? [];
export const thumbOf = (p: Post) => framesOf(p.id)[0];
/** Display width for a frame of the given height, with extreme banners and slivers cropped. */
export const frameWidth = (f: Frame, height: number) => Math.round(Math.min(Math.max(f.w / f.h, 0.6), 2.2) * height);

const plain = (md: string) => md.replace(/<[^>]+>/g, ' ').replace(/\]\([^)]*\)/g, ' ').replace(/[#*_>`![\]]/g, ' ');

export function readingMinutes(p: Post) {
  return Math.max(1, Math.round(plain(p.body ?? '').split(/\s+/).length / 220));
}

// Related posts by TF-IDF cosine similarity, computed at build time.
const STOP = new Set('that this with have from they were what when your about would there their which will been more some than them then into also just like because could other these those very much only over such most many even being after before while where every through'.split(' '));
export const tokens = (p: Post) =>
  `${p.data.title} ${p.data.title} ${p.data.title} ${plain(p.body ?? '')}`.toLowerCase().match(/[a-z가-힣]{4,}/g)?.filter((w) => !STOP.has(w)) ?? [];

let vectors: Map<string, Map<string, number>> | undefined;
function build(posts: Post[]) {
  const tf = new Map(posts.map((p) => {
    const m = new Map<string, number>();
    for (const w of tokens(p)) m.set(w, (m.get(w) ?? 0) + 1);
    return [p.id, m] as const;
  }));
  const df = new Map<string, number>();
  for (const m of tf.values()) for (const w of m.keys()) df.set(w, (df.get(w) ?? 0) + 1);
  vectors = new Map();
  for (const [id, m] of tf) {
    const v = new Map<string, number>();
    let norm = 0;
    for (const [w, n] of m) {
      const x = (1 + Math.log(n)) * Math.log(posts.length / df.get(w)!);
      v.set(w, x);
      norm += x * x;
    }
    norm = Math.sqrt(norm) || 1;
    for (const [w, x] of v) v.set(w, x / norm);
    vectors.set(id, v);
  }
}

export function related(post: Post, posts: Post[], n = 3): Post[] {
  if (!vectors) build(posts);
  const a = vectors!.get(post.id)!;
  return posts
    .filter((p) => p.id !== post.id)
    .map((p) => {
      let dot = 0;
      for (const [w, x] of vectors!.get(p.id)!) dot += x * (a.get(w) ?? 0);
      return { p, dot };
    })
    .sort((x, y) => y.dot - x.dot)
    .slice(0, n)
    .map((x) => x.p);
}

const pick = (slug: string) => framesOf(slug)[0];
export const WORK = [
  { title: 'Kaia', what: 'Web3 initiatives', when: 'Now', frames: [] as Frame[], text: 'Leading Web3 initiatives at Kaia. A case study of this work is being written.' },
  { title: 'LINE+', what: 'Global feature campaigns', when: '2018 – 2019', frames: framesOf('_portfolio').slice(0, 5) },
  {
    title: 'Design Leadership, Johns Hopkins Carey', what: 'Weekly course notes', when: '2017', href: '/study-notes/',
    frames: ['w2-empathize', 'w3-define', 'w4-persona', 'w5-social-pressure-mindfulness', 'afterglow-of-the-eight-weeks'].map(pick).filter(Boolean),
  },
  { title: 'LG Electronics', what: 'Sustainability reports', when: '2011 – 2016', frames: framesOf('_portfolio').slice(5) },
];
