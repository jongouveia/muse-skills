# Cloudflare Workers pilot

Status on 2026-12-03: a pilot Worker serves the built site at https://muse-skills-pilot.jon-135.workers.dev. Vercel stays production. No custom domain and no DNS change exists. Every pilot response carries `X-Robots-Tag: noindex`.

## Files

- `wrangler.jsonc`: Worker `muse-skills-pilot`, static assets from `dist/`, no Worker script.
- `workers/_headers`: security headers, HSTS, CORS, utf-8 on HTML and text, immutable cache on `/_astro/*`, and the pilot noindex line. The build copies it to `dist/`. It is not in `public/`, so Vercel never serves it.
- `workers/_redirects`: the `grocery-price-book` 308.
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
| 308 `/entry/grocery-price-book` (with and without slash) | `workers/_redirects`. |
| 308 host `muse-skills.vercel.app` and `www.museskills.dev` to the apex | Not built. A path rule cannot match a host. At cutover, use a zone Redirect Rule for `www`. |
| Five security headers on every path | `workers/_headers`. |
| HSTS, CORS and utf-8 (Vercel adds them) | `workers/_headers`. |

The site is static (`output` unset, no adapter, no server endpoints), so `@astrojs/cloudflare` is not needed.

## Parity, 2026-12-03

All 184 sitemap URLs match on status, Content-Type, Cache-Control, Location, security headers and body SHA-256. The only intended difference is `X-Robots-Tag: noindex` on the pilot. Of 16 extra paths, 8 differ:

| Path | Vercel | Pilot | Why |
|---|---|---|---|
| `/about` | 200 | 307 to `/about/` | Cloudflare's `auto-trailing-slash` redirects to the canonical slash form. The site uses `trailingSlash: "always"`. |
| `/googled97205a7373041c6.html` | 200 | 307 to `/googled97205a7373041c6` (200) | Same handling strips `.html`. `html_handling: "none"` breaks directory index pages, so it is not used. At cutover, check Search Console verification (the domain property is verified by DNS too). |
| `/entry/grocery-price-book`, `/entry/grocery-price-book/` | 308, text body, no site headers | 308, empty body, site headers | Same status and Location. Cloudflare redirects carry no body. |
| 404 paths (`/this-page-does-not-exist`, `/_headers`, `/_redirects`) | `text/html; charset=utf-8` | `text/html` | `_headers` cannot match an unknown path. The 404 page body is identical. |
| `/_astro/global.*.css` | `text/css; charset=utf-8` | `text/css` | A splat rule on the file extension did not apply. Browsers read the file as utf-8. |

## Cutover checklist (not done)

1. Remove the `X-Robots-Tag` line from `workers/_headers`.
2. Add the `www` Redirect Rule and the custom domain. Keep MX and TXT records.
3. Check the zone settings `rum` and `email_obfuscation` are `off` (see the deskiq runbook).
4. Re-run the parity script with `--a` set to the Vercel deployment URL.
