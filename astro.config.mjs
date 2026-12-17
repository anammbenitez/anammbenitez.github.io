// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://docs.astro.build/en/guides/internationalization/
export default defineConfig({
  // GitHub Pages user site (repo `anammbenitez.github.io`), served at the root: https://anammbenitez.github.io/
  site: 'https://anammbenitez.github.io',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    // The project lives on a Windows drive (/mnt/*) seen from WSL, where file-change events never arrive: poll instead.
    server: { watch: { usePolling: true, interval: 300 } },
  },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
