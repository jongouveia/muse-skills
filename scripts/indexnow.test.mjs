import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import * as indexnow from './indexnow.mjs';

const { buildPayload, findKey, parseLocs } = indexnow;

const KEY = '6a03572bd4746e3cd34f971e1e44d8a9';

test('parseLocs reads every loc from a sitemap', () => {
  const xml = '<urlset><url><loc>https://museskills.dev/</loc></url><url><loc> https://museskills.dev/packs/ </loc></url></urlset>';
  assert.deepEqual(parseLocs(xml), ['https://museskills.dev/', 'https://museskills.dev/packs/']);
});

test('buildPayload dedupes URLs and points keyLocation at the key file', () => {
  const p = buildPayload(KEY, ['https://museskills.dev/a/', 'https://museskills.dev/a/']);
  assert.deepEqual(p, {
    host: 'museskills.dev',
    key: KEY,
    keyLocation: `https://museskills.dev/${KEY}.txt`,
    urlList: ['https://museskills.dev/a/'],
  });
});

test('buildPayload rejects URLs off the canonical host', () => {
  assert.throws(() => buildPayload(KEY, ['https://www.museskills.dev/a/']), /not on https:\/\/museskills.dev/);
  assert.throws(() => buildPayload(KEY, ['http://museskills.dev/a/']), /not on/);
  assert.throws(() => buildPayload(KEY, []), /no URLs/);
});

test('findKey returns the one key file whose content matches its name', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'indexnow-'));
  fs.writeFileSync(path.join(dir, `${KEY}.txt`), KEY);
  fs.writeFileSync(path.join(dir, `${'0'.repeat(32)}.txt`), 'not the key');
  fs.writeFileSync(path.join(dir, 'robots.txt'), 'User-agent: *');
  try {
    assert.equal(findKey(dir), KEY);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('the repo ships exactly one key file', () => {
  assert.equal(findKey(), KEY);
});

// Fake network for run(): serves the key file and the sitemaps, records POSTs.
function fakeNet({ sitemap, key = KEY, postStatus = 202 }) {
  const posts = [];
  const files = {
    [`https://museskills.dev/${KEY}.txt`]: key,
    'https://museskills.dev/sitemap.xml':
      '<sitemapindex><sitemap><loc>https://museskills.dev/sitemap-0.xml</loc></sitemap></sitemapindex>',
    'https://museskills.dev/sitemap-0.xml': sitemap,
  };
  const fetch = async (url, init = {}) => {
    if (init.method === 'POST') {
      posts.push(JSON.parse(init.body));
      return new Response('', { status: postStatus });
    }
    if (!(url in files)) return new Response('not found', { status: 404 });
    return new Response(files[url], { status: 200 });
  };
  return { fetch, posts };
}

const pages = (n) => Array.from({ length: n }, (_, i) => `https://museskills.dev/entry/e${i}/`);
const urlset = (entries) =>
  `<urlset>${entries.map(([loc, mod]) => `<url><loc>${loc}</loc>${mod ? `<lastmod>${mod}</lastmod>` : ''}</url>`).join('')}</urlset>`;
const NOW = new Date('2026-11-29T15:00:00Z');

async function run(argv, net) {
  const out = [];
  const code = await indexnow.run(argv, { fetch: net.fetch, log: (m) => out.push(m), now: NOW, key: KEY });
  return { code, out: out.join('\n') };
}

test('buildPayload refuses more than 100 URLs in one POST', () => {
  assert.throws(() => buildPayload(KEY, pages(101)), /100/);
  assert.equal(buildPayload(KEY, pages(100)).urlList.length, 100);
});

test('the default cutoff is the start of yesterday UTC', () => {
  assert.equal(indexnow.defaultCutoff?.(NOW).toISOString(), '2026-11-28T00:00:00.000Z');
});

test('--all sends the first 100 sitemap URLs and reports the rest', async () => {
  const net = fakeNet({ sitemap: urlset(pages(150).map((u) => [u])) });
  const { code, out } = await run(['--all'], net);
  assert.equal(code, 0);
  assert.equal(net.posts.length, 1);
  assert.deepEqual(net.posts[0].urlList, pages(100));
  assert.match(out, /50 .*held back/);
  assert.match(out, /--offset 100/);
});

test('--offset sends the next batch', async () => {
  const net = fakeNet({ sitemap: urlset(pages(150).map((u) => [u])) });
  await run(['--all', '--offset', '100'], net);
  assert.deepEqual(net.posts[0].urlList, pages(150).slice(100));
});

test('explicit URLs are capped at 100 per POST too', async () => {
  const net = fakeNet({ sitemap: urlset([]) });
  const { code, out } = await run(pages(120), net);
  assert.equal(code, 0);
  assert.equal(net.posts[0].urlList.length, 100);
  assert.match(out, /20 .*held back/);
  assert.ok(out.endsWith(`npm run indexnow -- ${pages(120).slice(100).map((u) => `'${u}'`).join(' ')}`));
});

test('no arguments sends only URLs whose lastmod is on or after yesterday', async () => {
  const u = pages(4);
  const net = fakeNet({
    sitemap: urlset([[u[0], '2026-11-27'], [u[1], '2026-11-28'], [u[2], '2026-11-29T08:00:00Z'], [u[3]]]),
  });
  const { code } = await run([], net);
  assert.equal(code, 0);
  assert.deepEqual(net.posts[0].urlList, [u[1], u[2]]);
});

test('--since sets the cutoff', async () => {
  const u = pages(2);
  const net = fakeNet({ sitemap: urlset([[u[0], '2026-11-01'], [u[1], '2026-10-31']]) });
  await run(['--since', '2026-11-01'], net);
  assert.deepEqual(net.posts[0].urlList, [u[0]]);
});

test('a sitemap with no lastmod sends nothing and says so', async () => {
  const net = fakeNet({ sitemap: urlset(pages(5).map((u) => [u])) });
  const { code, out } = await run([], net);
  assert.equal(net.posts.length, 0);
  assert.notEqual(code, 0);
  assert.match(out, /no <lastmod>/);
});

test('nothing changed since the cutoff sends nothing', async () => {
  const net = fakeNet({ sitemap: urlset([[pages(1)[0], '2026-11-01']]) });
  const { code } = await run([], net);
  assert.equal(code, 0);
  assert.equal(net.posts.length, 0);
});

test('a key file that is not served stops the run before the POST', async () => {
  const net = fakeNet({ sitemap: urlset(pages(2).map((u) => [u])), key: 'stale' });
  await assert.rejects(run(['--all'], net), /does not serve the key/);
  assert.equal(net.posts.length, 0);
});

test('200 and 202 succeed, other statuses fail', async () => {
  for (const status of [200, 202]) {
    assert.equal((await run([pages(1)[0]], fakeNet({ sitemap: '', postStatus: status }))).code, 0);
  }
  await assert.rejects(run([pages(1)[0]], fakeNet({ sitemap: '', postStatus: 403 })), /403/);
});

test('a bad --since date is rejected', async () => {
  await assert.rejects(run(['--since', '2026-13-45'], fakeNet({ sitemap: '' })), /--since/);
});
