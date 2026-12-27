import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';

// The site's address for search engines and share links, whichever host serves it.
const siteUrl = 'https://evgenivna.com.ua/';

export default defineConfig({
  base: './', // relative, so the site works at any address
  define: {__SITE_URL__: JSON.stringify(siteUrl)},
  plugins: [
    react(),
    {
      name: 'site-url',
      transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
    },
  ],
  server: {
    // AI Studio sets DISABLE_HMR while its agent edits files.
    hmr: process.env.DISABLE_HMR !== 'true',
  },
});
