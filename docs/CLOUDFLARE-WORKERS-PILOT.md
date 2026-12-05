# Cloudflare Workers pilot

Status on 2026-12-03: a pilot Worker serves the built site at https://muse-skills-pilot.jon-135.workers.dev. Vercel stays production. No custom domain and no DNS change exists. Every pilot response carries `X-Robots-Tag: noindex`.

## Files

- `wrangler.jsonc`: Worker `muse-skills-pilot`, static assets from `dist/` with `html_handling: "none"` and `run_worker_first: true`.
- `workers/index.js`: the Worker. It maps `/x` and `/x/` to `x/index.html` with no redirect, keeps `/x.html` at its exact path, answers the `grocery-price-book` 308s, and adds `charset=utf-8` to text types.
- `workers/_headers`: security headers, HSTS, CORS, immutable cache on `/_astro/*`, and the pilot noindex line. The build copies it to `dist/`. It is not in `public/`, so Vercel never serves it.
- `scripts/workers-parity.mjs`: compares two hosts for every sitemap URL plus 16 extra paths.

## Deploy the pilot

```sh
CLOUDFLARE_ACCOUNT_ID=135f78e5e851d0e098b74047aed705ce npm run deploy:workers
node scripts/workers-parity.mjs --expect-noindex-b --bust --b https://muse-skills-pilot.jon-135.workers.dev
```

Wrangler uses the OAuth login (`npx wrangler login`). Cloudflare's edge can keep old headers for a path after a deploy, so `--bust` adds a query to the pilot requests.

## Vercel rules and their Workers equivalent

| Vercel rule | Pilot |
|---|---|
| Rewrite `/sitemap.xml` to `/sitemap-index.xml` | `npm run build` already copies the index to `dist/sitemap.xml`. |
| 308 `/entry/grocery-price-book` (with and without slash) | `REDIRECTS` in `workers/index.js`. |
| 308 host `muse-skills.vercel.app` and `www.museskills.dev` to the apex | Not built. A path rule cannot match a host. At cutover, use a zone Redirect Rule for `www`. |
| Five security headers on every path | `workers/_headers`. |
| HSTS and CORS (Vercel adds them) | `workers/_headers`. |
| utf-8 on text types (Vercel adds it) | `workers/index.js`. |
| `/about` and `/about/` both 200; `/x.html` 200 | `workers/index.js` with `html_handling: "none"`. Cloudflare's other modes redirect. |

The site is static (`output` unset, no adapter, no server endpoints), so `@astrojs/cloudflare` is not needed.

## Parity, 2026-12-03

All 184 sitemap URLs and all 16 extra paths match on status, Content-Type, Cache-Control, Location, security headers and body SHA-256: 200 of 200. The only intended difference is `X-Robots-Tag: noindex` on the pilot, which the script skips with `--expect-noindex-b`. The extra paths cover `/about`, the Search Console HTML file, both `grocery-price-book` redirects, a 404, `/_headers`, `/_redirects`, robots.txt, the IndexNow key file and the build's CSS and font files.

Why a Worker: Tested modes: `auto-trailing-slash` answers 307 for `/about` and for `/x.html`. `none` serves exact files only, so `/about/` returns 404. The Worker maps page paths to `index.html` and runs with `none`. `_headers` rules match the mapped file path, so the Worker adds the utf-8 charset.

## Cutover checklist

Code steps are done on this branch: the `X-Robots-Tag` lines are gone, the Worker sends `www.museskills.dev` to the apex with a 308, `workers_dev` is off, and `wrangler.jsonc` routes both hosts as custom domains. `npm test` covers them (`scripts/workers-index.test.mjs`).

Before `wrangler deploy` (the deploy attaches the domains, so it is the cutover):

1. Connect Workers Builds (or another deploy on push to `main`). Dude ships entries to `main` daily; without it they reach Vercel only.
2. Check the zone settings `rum` and `email_obfuscation` are `off` (see the deskiq runbook).
3. Delete the Vercel A record on the apex and the `www` CNAME. Keep the TXT record.
4. `npm run build:workers`, then deploy from a clean checkout of `main`.
5. Re-run the parity script with `--a` set to the Vercel deployment URL and `--b` set to `https://museskills.dev`.

Rollback: restore the A record `76.76.21.21` and the CNAME `cname.vercel-dns.com`, both DNS only, after removing the custom domains.
