// Every internal link goes through here so the GitHub Pages base path
// (/the-forge-website/) is always applied.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path = ''): string {
  const clean = path.replace(/^\//, '');
  if (clean === '') return `${BASE}/`;
  // pages end in "/", files (with an extension or #anchor) do not
  const isFile = /\.[a-z0-9]+($|#)/i.test(clean) || clean.startsWith('#');
  return `${BASE}/${clean}${isFile || clean.endsWith('/') ? '' : '/'}`;
}
