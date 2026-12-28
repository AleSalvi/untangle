import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwind from '@tailwindcss/vite';
import { company } from './src/company';

const base = process.env.PAGES_BASE || '/';

export default defineConfig({
  site: company.site,
  base,
  trailingSlash: 'always',
  redirects: { '/': `${base}nl/` },
  integrations: [sitemap({ filter: url => new URL(url).pathname !== base })],
  vite: { plugins: [tailwind()] },
  devToolbar: { enabled: false },
});
