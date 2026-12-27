import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';

// GitHub Pages serves the site from /Psy/. The deploy workflow passes the real
// values, so a custom domain needs no change here.
const basePath = `${(process.env.BASE_PATH || '/Psy').replace(/\/+$/, '')}/`;
const siteUrl = `${(process.env.SITE_URL || 'https://morzaka.github.io/Psy').replace(/\/+$/, '')}/`;

export default defineConfig(({command, isPreview}) => ({
  base: command === 'build' || isPreview ? basePath : '/',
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
}));
