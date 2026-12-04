// Build step 3 of 3 (see "build" in package.json): turns the client build in dist/ into a
// static site with the full page text in the HTML, so crawlers and no-JS clients see content.
//
//   dist/index.html            → template (Vite's output, with hashed asset tags)
//   dist-ssr/entry-server.js   → render(url) from `vite build --ssr`
//
// Writes dist/<route>.html for every PAGE_ROUTES entry, dist/404.html and dist/sitemap.xml.

import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');

const { render, PAGE_ROUTES, NOT_FOUND_ROUTE, SITE_URL, t, routeTitle, routeDescription, structuredDataFor } = await import(
  pathToFileURL(join(ssrDir, 'entry-server.js')).href
);

// Inline the (single, ~8 kB gzipped) stylesheet: one less render-blocking request before
// first paint, which matters most on slow mobile connections.
let template = await readFile(join(distDir, 'index.html'), 'utf8');
const cssLink = template.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/);
if (cssLink) {
  const css = await readFile(join(distDir, cssLink[1]), 'utf8');
  template = template.replace(cssLink[0], () => `<style>${css}</style>`);
}

const SEO_BLOCK = /<!--seo:start[\s\S]*?<!--seo:end-->/;
const ROOT_DIV = '<div id="root"></div>';
if (!SEO_BLOCK.test(template) || !template.includes(ROOT_DIV)) {
  throw new Error('prerender: dist/index.html is missing the seo markers or the empty #root div');
}

const escapeAttr = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escapeText = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// `<` escaped so no string inside the JSON can close the <script> element early.
const jsonLdTag = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

function headFor({ title, description, url, noindex, structuredData = [] }) {
  const tags = [
    `<title>${escapeText(title)}</title>`,
    `<meta name="description" content="${escapeAttr(description)}" />`,
    noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${escapeAttr(title)}" />`,
    `<meta property="og:description" content="${escapeAttr(description)}" />`,
    url ? `<meta property="og:url" content="${url}" />` : '',
    `<meta name="twitter:title" content="${escapeAttr(title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(description)}" />`,
    ...structuredData.map(jsonLdTag),
  ];
  return tags.filter(Boolean).join('\n    ');
}

async function prerender(path, outFile, { noindex = false } = {}, route) {
  const appHtml = await render(path);
  if (!/<h1[\s>]/.test(appHtml)) throw new Error(`prerender: ${path} rendered without an <h1>`);
  if (/[�\u0000]/.test(appHtml)) throw new Error(`prerender: ${path} contains broken characters`);

  const head = headFor({
    title: routeTitle(route, t),
    description: routeDescription(route, t),
    url: noindex ? null : `${SITE_URL}${path}`,
    noindex,
    structuredData: noindex ? [] : structuredDataFor(path),
  });
  const html = template.replace(SEO_BLOCK, head).replace(ROOT_DIV, `<div id="root">${appHtml}</div>`);

  const target = join(distDir, outFile);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
  console.log(`  ${path.padEnd(26)} → dist/${outFile.replace(/\\/g, '/')} (${(html.length / 1024).toFixed(1)} kB)`);
}

console.log('Prerendering:');
for (const route of PAGE_ROUTES) {
  // Flat <name>.html (not <name>/index.html): Netlify serves /sluzby from sluzby.html directly,
  // whereas a directory index makes it 301 /sluzby → /sluzby/ and the canonical URL would redirect.
  const outFile = route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`;
  await prerender(route.path, outFile, {}, route);
}
await prerender(NOT_FOUND_ROUTE.path, '404.html', { noindex: true }, NOT_FOUND_ROUTE);

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...PAGE_ROUTES.filter((r) => r.sitemap).map(
    (r) =>
      `  <url>\n    <loc>${SITE_URL}${r.path}</loc>\n    <changefreq>${r.sitemap.changefreq}</changefreq>\n    <priority>${r.sitemap.priority.toFixed(1)}</priority>\n  </url>`,
  ),
  '</urlset>',
  '',
].join('\n');
await writeFile(join(distDir, 'sitemap.xml'), sitemap);
console.log(`  sitemap.xml (${PAGE_ROUTES.filter((r) => r.sitemap).length} URLs)`);

await rm(ssrDir, { recursive: true, force: true });
