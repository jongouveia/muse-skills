// Compare two hosts path by path: status, content-type, location, security
// headers and body SHA-256. One request at a time, redirects not followed.
// Usage: node scripts/workers-parity.mjs --a https://museskills.dev --b https://muse-skills-pilot.jon-135.workers.dev
import { createHash } from 'node:crypto';

const args = process.argv.slice(2);
const opt = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const A = opt('--a', 'https://museskills.dev').replace(/\/$/, '');
const B = (opt('--b') ?? '').replace(/\/$/, '');
// Cloudflare's edge can serve old headers for a path after a new deploy; --bust adds a query to B requests.
const BUST = args.includes('--bust') ? `?pc=${Date.now()}` : '';
const EXPECT_NOINDEX_B = args.includes('--expect-noindex-b');
if (!B) throw new Error('--b is required');

const EXTRA = [
  '/sitemap.xml', '/sitemap-index.xml', '/robots.txt', '/favicon.ico', '/favicon.svg',
  '/apple-touch-icon.png', '/og-default.png', '/6a03572bd4746e3cd34f971e1e44d8a9.txt',
  '/googled97205a7373041c6.html', '/about', '/entry/grocery-price-book',
  '/entry/grocery-price-book/', '/this-page-does-not-exist', '/_headers', '/_redirects',
];
const HEADERS = ['content-type', 'cache-control', 'location', 'strict-transport-security', 'access-control-allow-origin', 'x-content-type-options', 'x-frame-options',
  'referrer-policy', 'permissions-policy', 'content-security-policy', 'x-robots-tag'];

async function get(base, path) {
  const res = await fetch(base + path + (base === B ? BUST : ''), { redirect: 'manual' });
  const body = Buffer.from(await res.arrayBuffer());
  const h = Object.fromEntries(HEADERS.map((k) => [k, res.headers.get(k)]));
  if (h.location) h.location = h.location.replace(A, '').replace(B, '').replace(BUST, '');
  return { status: res.status, h, sha: createHash('sha256').update(body).digest('hex').slice(0, 12), len: body.length };
}

const homeHtml = await (await fetch(`${A}/`)).text();
const assets = [...new Set([...homeHtml.matchAll(/(?:href|src)="(\/_astro\/[^"]+)"/g)].map((m) => m[1]))];
EXTRA.push(...assets);

const sm = await (await fetch(`${A}/sitemap-0.xml`)).text();
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const paths = [...new Set([...urls, ...EXTRA])];
let match = 0;
const diffs = [];
for (const p of paths) {
  const [a, b] = [await get(A, p), await get(B, p)];
  const d = [];
  if (a.status !== b.status) d.push(`status ${a.status} vs ${b.status}`);
  if (a.sha !== b.sha) d.push(`body ${a.sha}(${a.len}) vs ${b.sha}(${b.len})`);
  for (const k of HEADERS) {
    if (k === 'x-robots-tag' && EXPECT_NOINDEX_B && a.h[k] === null && b.h[k] === 'noindex') continue;
    if (a.h[k] !== b.h[k]) d.push(`${k}: ${JSON.stringify(a.h[k])} vs ${JSON.stringify(b.h[k])}`);
  }
  if (d.length) diffs.push([p, d]); else match++;
}
console.log(`sitemap URLs: ${urls.length}, extra paths: ${paths.length - urls.length}`);
console.log(`match on every field: ${match}/${paths.length}`);
const byKind = {};
for (const [p, d] of diffs) for (const x of d) (byKind[x.split(':')[0].split(' ')[0]] ??= []).push(p);
for (const [p, d] of diffs) console.log(p, '\n  ' + d.join('\n  '));
console.log(Object.fromEntries(Object.entries(byKind).map(([k, v]) => [k, v.length])));
