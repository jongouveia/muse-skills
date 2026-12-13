/* Matches Vercel's static routing, which html_handling cannot express:
   /about and /about/ both answer 200 with about/index.html (no redirect),
   and /x.html answers 200 at that exact path. The assets binding runs with
   html_handling "none", which serves exact files only, so this Worker maps
   a page path to its index.html file. Every other path passes through.
   _headers rules match the mapped file path, not the request path, so the
   Worker also adds the utf-8 charset that Vercel sends and Cloudflare omits. */
/* vercel.json "redirects" for paths. Vercel answers 308 with a plain-text body
   and no site headers except HSTS; the Worker does the same because _redirects only sees
   the mapped file path. The Worker also sends www to the apex; muse-skills.vercel.app
   stays on Vercel. */
import { regionForCountry } from "../src/lib/consent.js";

const REDIRECTS = {
  "/entry/grocery-price-book": "/entry/price-history-checker/",
  "/entry/grocery-price-book/": "/entry/price-history-checker/",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // vercel.json host redirect: www to the apex, path and query kept.
    const to = url.hostname === "www.museskills.dev"
      ? `https://museskills.dev${url.pathname}`
      : REDIRECTS[url.pathname];
    if (to) {
      const headers = {
        Location: to + url.search,
        "Content-Type": "text/plain",
        "Strict-Transport-Security": "max-age=63072000",
        "Cache-Control": "public, max-age=0, must-revalidate",
      };
      return new Response("Redirecting...\n", { status: 308, headers });
    }
    const last = url.pathname.split("/").pop();
    let path = url.pathname;
    if (path.endsWith("/")) path += "index.html";
    else if (!last.includes(".")) path += "/index.html";
    url.pathname = path;
    // Consent region from the visitor's IP country (src/lib/consent.js). HTML
    // pages carry it as <html data-consent-region>, so the banner script reads
    // it before Clarity loads. Unknown country: no attribute, and the browser
    // time zone decides.
    const region = regionForCountry(request.cf?.country);
    const isPage = path.endsWith(".html");
    const assetRequest = new Request(url, request);
    if (region && isPage) scopeIfNoneMatch(assetRequest.headers, region);
    const asset = await env.ASSETS.fetch(assetRequest);
    const type = (asset.headers.get("Content-Type") || "").split(";")[0].trim();
    // Any HTML body is tagged, including the 404 page served for /x.php.
    const tag = region && type === "text/html" && request.method === "GET"
      && (asset.status === 200 || asset.status === 404) && asset.body;
    let res;
    if (tag) {
      const html = (await asset.text()).replace(/<html(?=[\s>])/i, `<html data-consent-region="${region}"`);
      res = new Response(html, asset);
      res.headers.delete("Content-Length");
    } else {
      res = new Response(asset.body, asset);
    }
    if (region && (tag || (isPage && asset.status === 304))) scopeEtag(res.headers, region);
    if (/^text\/(html|plain|css|javascript)$/.test(type)) {
      res.headers.set("Content-Type", `${type}; charset=utf-8`);
    }
    return res;
  },
};

/* The HTML differs by region, so its ETag must too: otherwise a browser that
   cached the page in one region gets a 304 for it in the other. */
function scopeEtag(headers, region) {
  const etag = headers.get("ETag");
  if (etag && etag.endsWith('"')) headers.set("ETag", `${etag.slice(0, -1)}-${region}"`);
}

function scopeIfNoneMatch(headers, region) {
  const value = headers.get("If-None-Match");
  if (!value) return;
  const suffix = `-${region}"`;
  if (value.includes(suffix)) headers.set("If-None-Match", value.split(suffix).join('"'));
  else headers.delete("If-None-Match");
}
