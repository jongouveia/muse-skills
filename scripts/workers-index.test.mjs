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
