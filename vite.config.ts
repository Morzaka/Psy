import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';

// GitHub Pages serves the site from /Psy/, Cloudflare from the root of a domain.
// The GitHub workflow passes BASE_PATH and SITE_URL itself. On Cloudflare set
// SITE_URL once the site has its own domain.
const {BASE_PATH, SITE_URL, CF_PAGES, CF_PAGES_URL, WORKERS_CI} = process.env;
const onCloudflare = Boolean(CF_PAGES || WORKERS_CI);

// CF_PAGES_URL names a single deployment, https://<hash>.<project>.pages.dev;
// links and search engines need the lasting address without the hash.
const cloudflareUrl = CF_PAGES_URL?.replace(/^https:\/\/[0-9a-f]{8}\./, 'https://');

const withSlash = (value: string) => `${value.replace(/\/+$/, '')}/`;
const basePath = withSlash(BASE_PATH || (onCloudflare ? '/' : '/Psy'));
const siteUrl = withSlash(SITE_URL || cloudflareUrl || 'https://morzaka.github.io/Psy');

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
