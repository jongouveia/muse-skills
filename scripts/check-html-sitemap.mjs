// Fails the build when the HTML sitemap (/sitemap/) and the XML sitemap drift.
// Every URL in the XML sitemap must be linked inside the page's <main>, and
// /sitemap/ itself must be in the XML sitemap. Run after `astro build`:
//   node scripts/check-html-sitemap.mjs dist
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const SELF = '/sitemap/';

export function xmlLocs(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1].trim()).pathname);
}

export function mainHrefs(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*)<\/main>/)?.[1] ?? '';
  const hrefs = new Set();
  for (const match of main.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    const href = match[1];
    if (href.startsWith('/') && !href.startsWith('//')) hrefs.add(href);
    else if (/^https?:\/\//.test(href) && new URL(href).hostname === 'museskills.dev') hrefs.add(new URL(href).pathname);
  }
  return hrefs;
}

export function checkHtmlSitemap(xml, html) {
  const locs = xmlLocs(xml);
  const hrefs = mainHrefs(html);
  return {
    missing: locs.filter((path) => path !== SELF && !hrefs.has(path)),
    selfListed: locs.includes(SELF),
  };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const dist = process.argv[2] ?? 'dist';
  // @astrojs/sitemap writes sitemap-index.xml plus numbered sitemap-N.xml files.
  const xml = readdirSync(dist)
    .filter((name) => /^sitemap-\d+\.xml$/.test(name))
    .map((name) => readFileSync(join(dist, name), 'utf8'))
    .join('\n');
  const html = readFileSync(join(dist, 'sitemap', 'index.html'), 'utf8');
  const { missing, selfListed } = checkHtmlSitemap(xml, html);
  const total = xmlLocs(xml).length;
  if (total === 0) {
    console.error('check-html-sitemap: no URLs found in dist/sitemap-N.xml');
    process.exit(1);
  }
  if (!selfListed) console.error(`check-html-sitemap: ${SELF} is not in the XML sitemap`);
  for (const path of missing) console.error(`check-html-sitemap: /sitemap/ does not link ${path}`);
  if (missing.length > 0 || !selfListed) process.exit(1);
  console.log(`check-html-sitemap: /sitemap/ links all ${total - 1} other XML sitemap URLs`);
}
