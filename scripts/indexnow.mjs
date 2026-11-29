#!/usr/bin/env node
// Submit museskills.dev URLs to IndexNow (Bing, Yandex, Seznam, Naver and others).
//
// Usage:
//   node scripts/indexnow.mjs                      sitemap URLs whose <lastmod> is on or
//                                                  after the start of yesterday (UTC)
//   node scripts/indexnow.mjs --since YYYY-MM-DD   same, from this date
//   node scripts/indexnow.mjs --all                every URL in the live sitemap (by hand
//                                                  only, after a launch or a domain move)
//   node scripts/indexnow.mjs <url> [<url> ...]    these URLs (the ship job's hook path)
//   add --offset N to skip the first N URLs, --dry-run to print without sending
//
// One POST carries at most 100 URLs and the script prints how to send the rest.
// Bing Webmaster Tools flags large submissions as "IndexNow is in batch mode";
// the standard is ~/.claude/skills/seo-url-audit/references/indexnow-standard.md.
//
// The key is the public/<32 hex>.txt file. IndexNow keys are public by design:
// the engines fetch https://museskills.dev/<key>.txt to confirm ownership, and a
// key file that is not live yet fails the POST with 403, so it is checked first.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const HOST = 'museskills.dev';
export const ENDPOINT = 'https://api.indexnow.org/indexnow';
export const MAX_PER_POST = 100;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function findKey(dir = path.join(root, 'public')) {
  const keys = fs.readdirSync(dir)
    .filter((f) => /^[a-f0-9]{32}\.txt$/.test(f))
    .filter((f) => fs.readFileSync(path.join(dir, f), 'utf8').trim() === f.slice(0, -4));
  if (keys.length !== 1) throw new Error(`expected one IndexNow key file in ${dir}, found ${keys.length}`);
  return keys[0].slice(0, -4);
}

export function parseLocs(xml) {
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
}

// Each <url> block's <loc> and its optional <lastmod>.
export function parseEntries(xml) {
  return xml.split(/<url>/).slice(1).flatMap((block) => {
    const loc = block.match(/<loc>\s*([^<\s]+)\s*<\/loc>/)?.[1];
    const lastmod = block.match(/<lastmod>\s*([^<]+?)\s*<\/lastmod>/)?.[1] ?? null;
    return loc ? [{ loc, lastmod }] : [];
  });
}

export function buildPayload(key, urls) {
  const list = [...new Set(urls)];
  if (list.length === 0) throw new Error('no URLs to submit');
  if (list.length > MAX_PER_POST) throw new Error(`one POST carries at most ${MAX_PER_POST} URLs, got ${list.length}`);
  for (const u of list) {
    const { protocol, host } = new URL(u);
    if (protocol !== 'https:' || host !== HOST) throw new Error(`URL is not on https://${HOST}: ${u}`);
  }
  return { host: HOST, key, keyLocation: `https://${HOST}/${key}.txt`, urlList: list };
}

// Sitemap lastmod values are often bare dates (UTC midnight), so the cutoff is a
// UTC midnight too: a run at any hour today covers everything since yesterday.
export function defaultCutoff(now = new Date()) {
  const midnight = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return new Date(midnight - 86_400_000);
}

function parseDate(value) {
  const d = new Date(`${value}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== value) {
    throw new Error(`bad --since value: ${value} (expected YYYY-MM-DD)`);
  }
  return d;
}

export function changedSince(entries, cutoff) {
  return entries.filter((e) => e.lastmod && new Date(e.lastmod) >= cutoff).map((e) => e.loc);
}

const USAGE = 'Usage: node scripts/indexnow.mjs [--dry-run] [--offset N] [--since YYYY-MM-DD | --all | <url> ...]';

export function parseArgs(argv) {
  const opts = { all: false, dry: false, since: null, offset: 0, urls: [] };
  const args = argv.filter((a) => a !== '--');
  for (let i = 0; i < args.length; i++) {
    const [name, inline] = args[i].split(/=(.*)/s);
    const value = () => {
      const v = inline ?? args[++i];
      if (v === undefined) throw new Error(`${name} needs a value. ${USAGE}`);
      return v;
    };
    if (name === '--all' && inline === undefined) opts.all = true;
    else if (name === '--dry-run' && inline === undefined) opts.dry = true;
    else if (name === '--since') opts.since = value();
    else if (name === '--offset') {
      const v = value();
      if (!/^\d+$/.test(v)) throw new Error(`bad --offset value: ${v}`);
      opts.offset = Number(v);
    } else if (args[i].startsWith('-')) throw new Error(`unknown option ${args[i]}. ${USAGE}`);
    else opts.urls.push(args[i]);
  }
  if ([opts.all, opts.since !== null, opts.urls.length > 0].filter(Boolean).length > 1) {
    throw new Error(`use one of --since, --all or a URL list. ${USAGE}`);
  }
  if (opts.since !== null) parseDate(opts.since);
  return opts;
}

async function fetchText(fetch, url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`GET ${url} returned ${res.status}`);
  return res.text();
}

// Follows a sitemap index. A failed child throws, so a partial list never ships.
async function sitemapEntries(fetch, url = `https://${HOST}/sitemap.xml`) {
  const xml = await fetchText(fetch, url);
  if (!/<sitemapindex[\s>]/.test(xml)) return parseEntries(xml);
  const entries = [];
  for (const child of parseLocs(xml)) entries.push(...(await sitemapEntries(fetch, child)));
  return entries;
}

// Returns the exit code; throws on any failure.
export async function run(argv, { fetch = globalThis.fetch, log = console.log, now = new Date(), key = findKey() } = {}) {
  const opts = parseArgs(argv);
  let urls;
  let rerun;
  if (opts.urls.length > 0) {
    urls = opts.urls;
  } else {
    const entries = await sitemapEntries(fetch);
    if (entries.length === 0) throw new Error('the live sitemap has no URLs');
    if (opts.all) {
      urls = entries.map((e) => e.loc);
      rerun = '--all';
    } else {
      if (!entries.some((e) => e.lastmod)) {
        log(`The live sitemap has no <lastmod> values, so changed URLs cannot be found. Nothing sent. Pass the URLs, or --all by hand.`);
        return 1;
      }
      const cutoff = opts.since ? parseDate(opts.since) : defaultCutoff(now);
      const day = cutoff.toISOString().slice(0, 10);
      urls = changedSince(entries, cutoff);
      rerun = `--since ${day}`;
      if (urls.length === 0) {
        log(`Nothing in the sitemap changed since ${day}. Nothing sent.`);
        return 0;
      }
    }
  }

  const unique = [...new Set(urls)];
  // One foreign URL makes IndexNow reject the whole POST with 422; fail before any batch goes.
  for (const u of unique) buildPayload(key, [u]);
  const batch = unique.slice(opts.offset, opts.offset + MAX_PER_POST);
  const held = unique.length - opts.offset - batch.length;
  if (batch.length === 0) {
    log(`Nothing left after --offset ${opts.offset} (${unique.length} URLs qualify). Nothing sent.`);
    return 0;
  }
  const payload = buildPayload(key, batch);

  const served = (await fetchText(fetch, payload.keyLocation)).trim();
  if (served !== key) {
    throw new Error(`${payload.keyLocation} does not serve the key. Deploy public/${key}.txt before submitting.`);
  }

  if (opts.dry) {
    log(JSON.stringify(payload, null, 2));
  } else {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(30_000),
    });
    // 200 = accepted, 202 = accepted and key validation pending.
    if (res.status !== 200 && res.status !== 202) {
      throw new Error(`IndexNow returned ${res.status}: ${(await res.text()).slice(0, 300)}`);
    }
    log(`IndexNow ${res.status}: submitted ${batch.length} URLs`);
  }
  if (held > 0) {
    const next = rerun
      ? `${rerun} --offset ${opts.offset + MAX_PER_POST}`
      : unique.slice(opts.offset + MAX_PER_POST).map((u) => `'${u.replaceAll("'", "'\\''")}'`).join(' ');
    log(`${held} more URLs held back (${MAX_PER_POST} per POST). Wait an hour, then send the next batch: npm run indexnow -- ${next}`);
  }
  return 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  run(process.argv.slice(2)).then(
    (code) => process.exit(code),
    (e) => {
      console.error(e.message);
      process.exit(1);
    },
  );
}
