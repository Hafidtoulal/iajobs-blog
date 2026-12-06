import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://iajobs.es',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/gracias/') })],
});
