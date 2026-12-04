import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { affiliateLinks } from 'shared';

export default defineConfig({
  site: 'https://berrytime.com',
  trailingSlash: 'always',
  integrations: [sitemap(), affiliateLinks({ site: 'berrytime' })],
});
