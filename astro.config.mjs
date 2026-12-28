import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.salvatorelarosa.info',
  trailingSlash: 'never',
  // Writes tabernacles.html rather than tabernacles/index.html, so the live URLs don't change.
  build: { format: 'file' },
  integrations: [sitemap()],
});
