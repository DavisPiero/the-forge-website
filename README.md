# THE FORGE — official website

*Don’t just make music. Forge it.*

The public website for **THE FORGE**: THE FORGE STUDIO (the desktop music production app),
FORGE VOCALS (artist-inspired vocal presets) and FORGE SOUNDS (instruments and sample packs).

**Live site:** https://davispiero.github.io/the-forge-website/

## What’s here

| Path | What it is |
|---|---|
| `src/pages/` | One file per page: home, download, vocals, sounds, updates, docs, 404 |
| `src/content/*.json` | The catalogues and changelog. Edit these to add a preset, pack or update |
| `src/pages/catalog/index.json.ts` | Builds `catalog/index.json`, which THE FORGE STUDIO reads to find content |
| `src/styles/global.css` | Brand colours and shared styles |
| `public/brand/` | Logo (`logo.svg`) and the three loading-animation options (`loader-a/b/c-*.svg`) |
| `scripts/check-links.mjs` | Fails the build on broken internal links |
| `.github/workflows/deploy.yml` | Builds, checks and deploys to GitHub Pages on every push to `main` |

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:4321/the-forge-website/

`npm test` builds the site and runs the link check.

## Brand palette

| Name | Hex | Use |
|---|---|---|
| Charcoal | `#17191B` | Primary background |
| Graphite | `#292D30` | Panels and surfaces |
| Titanium | `#737A80` | Secondary controls, dividers |
| Industrial Amber | `#D58A36` | Accents and active states only |
| Silver | `#E2E3E1` | Primary text |

## Notes

- Built with [Astro](https://astro.build) as a static site. Every link goes through
  `src/lib/url.ts` so the `/the-forge-website/` base path is always correct.
- Installers and content packages will be published on GitHub Releases, not in this repo.
- No secrets belong in this repository.
- FORGE VOCALS artist-inspired presets are independent interpretations, not affiliated
  with or endorsed by the artists named.
