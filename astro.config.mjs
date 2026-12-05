// @ts-check
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { lingui } from '@lingui/vite-plugin';

// Absolute URLs for canonical, hreflang, sitemap and Open Graph tags.
const site = process.env.SITE_URL || 'https://philosophy.muszarski.com';

// Fully static: every page is prerendered, no server code. "/" picks a language in vercel.json.
export default defineConfig({
  site,
  // Canonical URLs have no trailing slash (/en/philosophers); sitemap and Vercel follow suit.
  trailingSlash: 'never',
  integrations: [
    svelte(),
    // One sitemap with xhtml:link hreflang alternates for /en and /pl; the "/" redirect and 404 are excluded.
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', pl: 'pl' } },
      filter: (page) => /\/(en|pl)(\/|$)/.test(new URL(page).pathname),
    }),
  ],
  vite: { plugins: [tailwindcss(), lingui()] },
});
