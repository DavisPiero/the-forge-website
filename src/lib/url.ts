// Every internal link goes through here so the GitHub Pages base path
// (/the-forge-website/) is always applied. Pages end in "/", files don't.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path = ''): string {
  const [raw, hash] = path.replace(/^\//, '').split('#');
  const isFile = /\.[a-z0-9]+$/i.test(raw);
  const p = raw === '' || isFile || raw.endsWith('/') ? raw : `${raw}/`;
  return `${BASE}/${p}${hash ? `#${hash}` : ''}`;
}
