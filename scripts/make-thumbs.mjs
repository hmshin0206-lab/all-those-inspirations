// Builds small JPEG frames for the contact sheet with macOS `sips`, and writes their sizes to src/data/frames.json.
// Run again after adding images to a post: node scripts/make-thumbs.mjs
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');
const HEIGHT = 320;
const sources = [
  ...fs.readdirSync(path.join(root, 'public/images/posts')).map((slug) => [slug, `public/images/posts/${slug}`]),
  ['_portfolio', 'public/images/pages/portfolio'],
];

const frames = {};
for (const [key, dir] of sources) {
  const seen = new Set();
  const files = fs.readdirSync(path.join(root, dir)).filter((f) => /\.(jpe?g|png|gif|webp)$/i.test(f)).sort((a, b) => (a.startsWith('cover') ? 1 : 0) - (b.startsWith('cover') ? 1 : 0) || a.localeCompare(b));
  for (const file of files) {
    const abs = path.join(root, dir, file);
    const hash = crypto.createHash('md5').update(fs.readFileSync(abs)).digest('hex');
    if (seen.has(hash)) continue;
    seen.add(hash);
    const out = `thumbs/${key}/${path.parse(file).name}.jpg`;
    const absOut = path.join(root, 'public', out);
    fs.mkdirSync(path.dirname(absOut), { recursive: true });
    if (!fs.existsSync(absOut)) execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '78', '--resampleHeight', String(HEIGHT), abs, '--out', absOut], { stdio: 'ignore' });
    const info = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', absOut]).toString();
    const w = +info.match(/pixelWidth: (\d+)/)[1], h = +info.match(/pixelHeight: (\d+)/)[1];
    (frames[key] ??= []).push({ src: `/${out}`, full: `/${dir.replace(/^public\//, '')}/${file}`, w, h });
  }
}
fs.mkdirSync(path.join(root, 'src/data'), { recursive: true });
fs.writeFileSync(path.join(root, 'src/data/frames.json'), JSON.stringify(frames, null, 1));
console.log(Object.values(frames).flat().length, 'frames for', Object.keys(frames).length, 'posts/pages');
