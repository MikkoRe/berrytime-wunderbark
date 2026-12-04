import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { affiliateLinks } from 'shared';

export default defineConfig({
  site: 'https://wunderbark.com',
  trailingSlash: 'always',
  integrations: [sitemap(), affiliateLinks({ site: 'wunderbark' })],
});
