// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://tarikrealestate.com',
  base: '/',

  // Inline the (small) stylesheet so the first paint needs no extra request.
  build: { inlineStylesheets: 'always' },

  // Downloaded at build time and served from our own domain.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: ['300 500'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Playfair Display',
      cssVariable: '--font-playfair',
      weights: ['400 500'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['serif'],
    },
  ],

  integrations: [
    react(),
    sitemap({
      // Utility pages (post-submit redirect, error page) — no indexing value.
      filter: (page) => !page.includes('/thank-you') && !page.endsWith('/404'),
    }),
  ],

  vite: {
    plugins: [tailwindcss()]
  }
});