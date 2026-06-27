// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // <-- Añade esta línea
  site: 'https://arbotal.com',

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()]
});