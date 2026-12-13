import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../workers/index.js";

// Stub ASSETS: echoes the mapped path so routing is visible.
const env = {
  ASSETS: {
    fetch: async (req) =>
      new Response(new URL(req.url).pathname, { headers: { "Content-Type": "text/html" } }),
  },
};
const get = (url) => worker.fetch(new Request(url), env);

test("www answers 308 to the apex with path and query", async () => {
  const res = await get("https://www.museskills.dev/about?x=1");
  assert.equal(res.status, 308);
  assert.equal(res.headers.get("Location"), "https://museskills.dev/about?x=1");
  assert.equal(res.headers.get("X-Robots-Tag"), null);
});

test("apex page maps to index.html with utf-8", async () => {
  const res = await get("https://museskills.dev/about");
  assert.equal(res.status, 200);
  assert.equal(await res.text(), "/about/index.html");
  assert.equal(res.headers.get("Content-Type"), "text/html; charset=utf-8");
});

test("path redirect keeps a relative Location and sends no noindex", async () => {
  const res = await get("https://museskills.dev/entry/grocery-price-book");
  assert.equal(res.status, 308);
  assert.equal(res.headers.get("Location"), "/entry/price-history-checker/");
  assert.equal(res.headers.get("X-Robots-Tag"), null);
});

test("_headers carries no noindex", () => {
  const h = readFileSync(new URL("../workers/_headers", import.meta.url), "utf8");
  assert.doesNotMatch(h, /X-Robots-Tag/i);
});

// Stub ASSETS that returns a page with an ETag and honours If-None-Match.
const PAGE = '<!DOCTYPE html><html lang="en"><head></head><body></body></html>';
const htmlEnv = {
  seen: [],
  ASSETS: {
    fetch: async (req) => {
      htmlEnv.seen.push(req.headers.get("If-None-Match"));
      if (req.headers.get("If-None-Match") === '"abc"') return new Response(null, { status: 304, headers: { ETag: '"abc"' } });
      return new Response(PAGE, { headers: { "Content-Type": "text/html", ETag: '"abc"', "Content-Length": String(PAGE.length) } });
    },
  },
};
const fromCountry = (country, headers = {}) => {
  const req = new Request("https://museskills.dev/privacy/", { headers });
  if (country) Object.defineProperty(req, "cf", { value: { country } });
  return worker.fetch(req, htmlEnv);
};

test("EEA visitor gets data-consent-region=eea and a region ETag", async () => {
  const res = await fromCountry("DE");
  assert.match(await res.text(), /^<!DOCTYPE html><html data-consent-region="eea" lang="en">/);
  assert.equal(res.headers.get("ETag"), '"abc-eea"');
  assert.equal(res.headers.get("Content-Length"), null);
});

test("US visitor gets data-consent-region=other", async () => {
  const res = await fromCountry("US");
  assert.match(await res.text(), /<html data-consent-region="other" lang="en">/);
  assert.equal(res.headers.get("ETag"), '"abc-other"');
});

test("unknown country leaves the page and ETag as served; a known one does not", async () => {
  assert.notEqual(await (await fromCountry("GB")).text(), PAGE);
  for (const country of [undefined, "XX", "T1"]) {
    const res = await fromCountry(country);
    assert.equal(await res.text(), PAGE);
    assert.equal(res.headers.get("ETag"), '"abc"');
  }
});

test("a region ETag revalidates only in the same region", async () => {
  htmlEnv.seen.length = 0;
  const same = await fromCountry("FR", { "If-None-Match": '"abc-eea"' });
  assert.equal(same.status, 304);
  assert.equal(same.headers.get("ETag"), '"abc-eea"');
  const other = await fromCountry("US", { "If-None-Match": '"abc-eea"' });
  assert.equal(other.status, 200);
  assert.deepEqual(htmlEnv.seen, ['"abc"', null]);
});

test("non-HTML paths are untouched by the region; HTML paths are tagged", async () => {
  assert.match(await (await fromCountry("NO")).text(), /data-consent-region="eea"/);
  const req = new Request("https://museskills.dev/favicon.svg");
  Object.defineProperty(req, "cf", { value: { country: "DE" } });
  const res = await worker.fetch(req, env);
  assert.equal(await res.text(), "/favicon.svg");
});

test("the 404 page for a non-HTML path is tagged; HEAD and other methods are not rewritten", async () => {
  const notFound = { ASSETS: { fetch: async () => new Response(PAGE, { status: 404, headers: { "Content-Type": "text/html", ETag: '"nf"' } }) } };
  const miss = new Request("https://museskills.dev/wp-login.php");
  Object.defineProperty(miss, "cf", { value: { country: "IE" } });
  const res = await worker.fetch(miss, notFound);
  assert.equal(res.status, 404);
  assert.match(await res.text(), /<html data-consent-region="eea"/);
  assert.equal(res.headers.get("ETag"), '"nf-eea"');
  const head = new Request("https://museskills.dev/privacy/", { method: "HEAD" });
  Object.defineProperty(head, "cf", { value: { country: "IE" } });
  const headRes = await worker.fetch(head, htmlEnv);
  assert.equal(headRes.headers.get("ETag"), '"abc"');
});
