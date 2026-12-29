/**
 * Downloads article images hosted on Hashnode's CDN into each article's folder
 * and points the article at the local copy. Safe to run repeatedly.
 *
 *   npm run images            Hashnode images only
 *   npm run images -- --all   every remote image
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const POSTS = 'src/content/posts';
const all = process.argv.includes('--all');
const EXT = {
  'image/png': 'png', 'image/jpeg': 'jpg', 'image/gif': 'gif',
  'image/webp': 'webp', 'image/avif': 'avif', 'image/svg+xml': 'svg',
};
const wanted = (url) => all || new URL(url).hostname === 'cdn.hashnode.com';
let failed = 0;

for (const slug of await readdir(POSTS)) {
  const folder = path.join(POSTS, slug);
  const files = (await readdir(folder)).filter((name) => /^index\.mdx?$/.test(name));
  for (const name of files) {
    const file = path.join(folder, name);
    let text = await readFile(file, 'utf8');
    const cover = text.match(/^cover:\s*(https?:\S+)\s*$/m)?.[1];
    const inline = [...text.matchAll(/!\[[^\]]*\]\((https?:[^)\s]+)\)/g)].map((m) => m[1]);
    const taken = new Set((await readdir(folder)).map((f) => path.parse(f).name));
    const jobs = new Map();
    if (cover && wanted(cover)) jobs.set(cover, 'cover');
    let n = 1;
    for (const url of inline) {
      if (!wanted(url) || jobs.has(url)) continue;
      while (taken.has(`image-${n}`)) n++;
      jobs.set(url, `image-${n++}`);
    }
    for (const [url, base] of jobs) {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const type = res.headers.get('content-type')?.split(';')[0];
        const ext = EXT[type];
        if (!ext) throw new Error(`unexpected type ${type}`);
        await writeFile(path.join(folder, `${base}.${ext}`), Buffer.from(await res.arrayBuffer()));
        text = text.replaceAll(url, `./${base}.${ext}`);
        await writeFile(file, text);
        console.log(`✓ ${slug}/${base}.${ext}`);
      } catch (error) {
        failed++;
        console.error(`✗ ${slug}: ${url} (${error.message})`);
      }
    }
  }
}
if (failed) {
  console.error(`${failed} image(s) failed and keep their remote URL.`);
  process.exitCode = 1;
}
