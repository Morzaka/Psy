// Puts the rendered page and its structured data into dist/index.html, so the
// text is there for search engines and before the script loads.
import {readFile, rm, writeFile} from 'node:fs/promises';

const page = new URL('../dist/index.html', import.meta.url);
const ssr = new URL('../dist-ssr/', import.meta.url);
const {render, jsonLd} = await import(new URL('entry-server.js', ssr).href);

let html = await readFile(page, 'utf8');
for (const [marker, value] of [
  ['<!--app-->', render()],
  ['<!--json-ld-->', `<script type="application/ld+json">${jsonLd()}</script>`],
]) {
  if (!html.includes(marker)) throw new Error(`${marker} is missing from dist/index.html`);
  html = html.replace(marker, () => value);
}
await writeFile(page, html);
await rm(ssr, {recursive: true});
