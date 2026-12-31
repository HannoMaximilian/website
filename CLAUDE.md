# CLAUDE.md - context for working on hannozang.com

Read this first. It explains what the project is, how it is hosted and deployed, the decisions behind it
and the traps already hit. Keep it up to date when something changes.

## What this is
Personal website of Hanno Zang (https://www.hannozang.com): a private, non-commercial site for sharing photos and
a few thoughts with family and friends. Plain static HTML, Bootstrap 5, one stylesheet (`style.css`), no build step,
no package manager, no framework. First created in 2020, offline for a while after the domain lapsed, rebuilt in
December 2026. The owner writes all texts himself - do not invent or "improve" content without being asked
(small typo fixes are OK if you tell him).

## Hosting and deployment (as of 2026-12-27)
- **Host:** Cloudflare Workers with static assets. The Worker is called `hannozang-website`, configured by
  `wrangler.jsonc` (serves the repo root) and `.assetsignore` (files in the repo that must NOT be published:
  config, `README.md`, `CLAUDE.md`, `tools/`, `open_topics.md`, ...).
- **Deploy:** Workers Builds is connected to the GitHub repo `HannoMaximilian/website`. A push to `master` builds
  and deploys automatically (build command empty, deploy command `npx wrangler deploy`). `master` = production.
  Edits are typically prepared on a branch (e.g. `claude_edit`) and merged into `master`.
- **Domain:** registered at Cloudflare (expires 2029-07-12), DNS also at Cloudflare. `www.hannozang.com` is a
  custom domain of the Worker. `hannozang.com` (apex) is a proxied dummy `A 192.0.2.1` record plus the redirect
  rule **"apex to www"** (301) - do not delete either one.
- `workers_dev` and `preview_urls` are off: the site only exists at `www.hannozang.com`.
- Cloudflare serves `/aboutme.html` as `/aboutme` (redirects), so URLs in the address bar have no `.html`.
- "Always Use HTTPS" is enabled in Cloudflare (SSL/TLS -> Edge Certificates): `http://` redirects to `https://`.
- **History:** until Dec 2026 the site ran from an Azure Storage static website behind Azure Front Door (expensive).
  Front Door was already removed; the Azure storage account for the site was deleted on 2026-12-27.
  A separate Azure storage account `fotostoragehanno1` (resource group `FotoStorage`) holds the owner's large
  ORIGINAL photos (2012-2022) - it is NOT part of the website; never delete it. The Azure CLI (`az`) is installed
  and logged in, but the site no longer depends on Azure.

## Conventions and decisions (and why)
- **No third-party requests, ever.** Bootstrap and Lato (weights 400 and 700) are self-hosted in `vendor/` (Bootstrap 5.3.9, Lato under OFL;
  licences are included). No CDN, Google Fonts, jQuery or Font Awesome. Reason: GDPR (loading Google Fonts/CDNs
  leaks visitor IPs) and the privacy notice promises exactly this. If you add anything external, update the privacy notices.
- **No Impressum, deliberately.** It is a purely private, non-commercial site; the owner decided to drop the Impressum
  (and with it his home address). The two short privacy notices stay (`privacy_en.html`, `privacy_de.html`,
  linked in every footer): they name Cloudflare as host. Update them if hosting or third parties change.
  (This is not legal advice; it was discussed and decided by the owner.)
- **Contact email** appears only on the privacy pages, obfuscated as `hanno(d0t)zang(at)gmail(d0t)com`.
  He removed LinkedIn and the email from the About page on purpose.
- **Writing page** (`writing.html`, formerly Projects) lists the articles; each article is an HTML page in `writing/`
  (paths with `../`, like `projects/`). Drafts and working notes live in `articles/` (see `articles/GUIDELINES.md`;
  its `.md` files are excluded in `.assetsignore`). The old Projects intro text was dropped; the three old pages in
  `projects/` still exist at their URLs but nothing links to them. `/projects` no longer exists.
- **Images** in `img/` are web-sized and tracked in git (about 13 MB). Originals live elsewhere (`img_large/` is gitignored).
- Navbar and footer are copy-pasted into every page (13 HTML files, `projects/` pages use `../` paths).
  A nav change means editing all of them (a small Python/sed script works). `id="selected"` marks the current page.

## Traps already hit (Bootstrap 4 -> 5 migration, Dec 2026)
- Carousels must NOT have `data-bs-ride`/`data-bs-interval`: in 5.3 `interval=false` with `ride` makes them spin
  in a rapid loop. No attribute = no autoplay.
- Bootstrap 5 underlines links and its navbar colors lose against the global `a:link` rule in `style.css`.
  The block at the bottom of `style.css` restores the Bootstrap 4 look (no underline except on hover, grey navbar).
- Carousel arrows are inline SVG chevrons defined in `style.css` (no icon font).
- Pushing more than ~1 MB over HTTPS can fail with HTTP 401 ("send-pack: unexpected disconnect"). Fix, for that
  command only: `git -c http.postBuffer=104857600 push origin <branch>`.
- Images and the `img/` folder were gitignored before; they are tracked now. Do not re-ignore `/img`.

## Testing (do this after every change)
`tools/smoke-test.js` clicks through the whole site in headless Chromium (nav, galleries, carousels, footers, mobile menu,
modal) and fails on any request to a third-party host, any 4xx/5xx or any console error. Setup and usage are in the file's header.
Run it against a local `python3 -m http.server` before pushing, and against `https://www.hannozang.com/` after the deploy.
For visual checks take Playwright screenshots and look at them - passing assertions do not prove the page looks right.

## Open items
See `open_topics.md` (optional improvements). Nothing is broken at the moment.
