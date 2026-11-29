import { defineConfig } from 'astro/config';

// Served from https://davispiero.github.io/the-forge-website/
export default defineConfig({
  site: 'https://davispiero.github.io',
  base: '/the-forge-website',
  trailingSlash: 'always',
});
