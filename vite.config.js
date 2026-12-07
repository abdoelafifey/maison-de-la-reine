import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { viteSingleFile } from 'vite-plugin-singlefile';

// The header, footer and shared drawings are written once and placed into every page
const partials = {
  name: 'partials',
  transformIndexHtml: {
    order: 'pre',
    handler(html, { filename }) {
      const home = filename.endsWith('index.html');
      return html.replace(/<!--@(\w+)-->/g, (_, name) => readFileSync(new URL(`./src/partials/${name}.html`, import.meta.url), 'utf8')
        .replaceAll('{{home}}', home ? '' : 'index.html').replaceAll('{{logo}}', home ? '#hero' : 'index.html'));
    },
  },
};

// npm run build          the site: every page, with shared files (for hosting)
// PAGE=creation vite build   one page as a single HTML file that opens by double click, for review
const page = process.env.PAGE;
export default defineConfig({
  base: './',
  plugins: [partials, ...(page ? [viteSingleFile()] : [])],
  build: page
    ? { outDir: `dist-single/${page}`, rollupOptions: { input: `${page}.html` } }
    : { rollupOptions: { input: { home: 'index.html', homeE: 'home-e.html', homeD: 'home-d.html', creation: 'creation.html', appointment: 'appointment.html', contact: 'contact.html', collections: 'collections.html', collection: 'collection.html', about: 'about.html', faqs: 'faqs.html', privacy: 'privacy.html', terms: 'terms.html', notfound: '404.html' } } },
});
