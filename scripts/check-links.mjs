// Fails the build if any internal link or asset in dist/ points at a missing file,
// or if a link forgets the /the-forge-website/ base path.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const BASE = '/the-forge-website/';
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); } })(DIST);

const errors = [];
for (const file of files.filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(file, 'utf8');
  for (const [, ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:|#)/.test(ref)) continue;
    if (!ref.startsWith(BASE)) { errors.push(`${file}: "${ref}" is missing the base path`); continue; }
    let target = join(DIST, decodeURI(ref.slice(BASE.length).split('#')[0].split('?')[0]));
    if (ref.endsWith('/') || existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html');
    if (!existsSync(target)) errors.push(`${file}: broken link "${ref}"`);
  }
}
if (errors.length) { console.error(errors.join('\n')); console.error(`\n${errors.length} broken link(s).`); process.exit(1); }
console.log(`Link check passed: ${files.filter((f) => f.endsWith('.html')).length} pages, no broken internal links.`);
