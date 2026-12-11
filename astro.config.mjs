// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Endereço público do site. Trocar pelo domínio próprio (.adv.br / .com.br) quando definido.
export const SITE_URL = 'https://caetano-advocacia.vercel.app';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
});
