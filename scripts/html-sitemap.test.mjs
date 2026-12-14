// The HTML sitemap at /sitemap/ must link every URL in the XML sitemap, and
// the shared footer must link /sitemap/ on every page (Jon, 2026-12-14).
// `npm run build` runs scripts/check-html-sitemap.mjs on dist/ after
// `astro build`, so a drift between the two fails the build and the deploy.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { checkHtmlSitemap, mainHrefs, xmlLocs } from './check-html-sitemap.mjs';

const root = new URL('..', import.meta.url).pathname;
const site = 'https://museskills.dev';

const xml = (paths) => `<?xml version="1.0" encoding="UTF-8"?><urlset>${paths
  .map((path) => `<url><loc>${site}${path}</loc></url>`).join('')}</urlset>`;
const page = (mainLinks, footerLinks = ['/sitemap/']) => `<html><body>
  <header><a href="/">Muse Skills</a></header>
  <main id="main-content">${mainLinks.map((href) => `<a href="${href}">x</a>`).join('')}</main>
  <footer>${footerLinks.map((href) => `<a href="${href}">x</a>`).join('')}</footer>
</body></html>`;

test('xmlLocs reads every <loc> as a path', () => {
  assert.deepEqual(xmlLocs(xml(['/', '/about/', '/entry/a/'])), ['/', '/about/', '/entry/a/']);
});

test('mainHrefs reads links inside <main> only, absolute or root-relative', () => {
  const html = page(['/about/', `${site}/entry/a/`], ['/privacy/']);
  assert.deepEqual([...mainHrefs(html)].sort(), ['/about/', '/entry/a/']);
});

test('reports XML URLs the page body does not link, and passes once all are linked', () => {
  const result = checkHtmlSitemap(xml(['/', '/about/', '/entry/a/', '/sitemap/']), page(['/'], ['/about/', '/sitemap/']));
  assert.deepEqual(result.missing, ['/about/', '/entry/a/']);
  const linked = checkHtmlSitemap(xml(['/', '/about/', '/sitemap/']), page(['/', '/about/']));
  assert.deepEqual(linked, { missing: [], selfListed: true });
});

test('reports when /sitemap/ itself is missing from the XML sitemap', () => {
  const result = checkHtmlSitemap(xml(['/']), page(['/']));
  assert.equal(result.selfListed, false);
});

test('the shared footer, which the Base layout renders on every page, links /sitemap/', () => {
  const base = readFileSync(join(root, 'src/layouts/Base.astro'), 'utf8');
  assert.match(base, /<Footer \/>/);
  const footer = readFileSync(join(root, 'src/components/Footer.astro'), 'utf8');
  assert.match(footer, /<a class="hover:text-foreground" href="\/sitemap\/">Sitemap<\/a>/);
});

test('the build checks dist/ against the XML sitemap after astro build', () => {
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  assert.match(pkg.scripts.build, /astro build && .*node scripts\/check-html-sitemap\.mjs dist/);
});
