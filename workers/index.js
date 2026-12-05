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
    const asset = await env.ASSETS.fetch(new Request(url, request));
    const res = new Response(asset.body, asset);
    const type = res.headers.get("Content-Type") || "";
    if (/^text\/(html|plain|css|javascript)$/.test(type)) {
      res.headers.set("Content-Type", `${type}; charset=utf-8`);
    }
    return res;
  },
};
