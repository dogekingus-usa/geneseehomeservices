// Genesee Home Services — Astro SSG (fleet standard: no tailwind.config.mjs, Commander pin #312)
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://geneseehomeservices.com',
  output: 'static',
  vite: { plugins: [tailwindcss()] },
  build: {
    format: 'file',
  },
});
