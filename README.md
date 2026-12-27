# Personal Website of Hanno Zang

Live: https://www.hannozang.com

A small, hand-written static website (plain HTML + one stylesheet) with Bootstrap 5, used to share photos
and a few thoughts with family and friends. Everything it needs (Bootstrap, the Lato font, all images) is
served from the site itself - no CDNs, no cookies, no tracking.

Feel free to reuse the design of the website (but not my content: texts and photos).

## Layout

| Path | What |
|---|---|
| `index.html`, `aboutme.html`, `photography.html`, `projects.html` | Main pages |
| `china.html`, `ethiopia.html`, `iran.html`, `pakistan.html` | Photo galleries (Bootstrap carousels) |
| `privacy_en.html`, `privacy_de.html` | Short privacy notices (no Impressum on purpose) |
| `projects/` | Old project write-ups, no longer linked from anywhere (kept at their URLs) |
| `style.css` | The only stylesheet (loads on top of Bootstrap) |
| `vendor/` | Self-hosted Bootstrap 5.3.9 and Lato (with licences) |
| `img/` | Web-sized (about 1080 px) images referenced by the pages |
| `wrangler.jsonc`, `.assetsignore` | Cloudflare deployment config |
| `tools/smoke-test.js` | Click-through test (headless Chromium) |
| `CLAUDE.md` | Full context for working on this repo (read this first) |

## Run locally

```sh
python3 -m http.server 8765 --bind 127.0.0.1   # then open http://127.0.0.1:8765/
```

## Deploy

Push to `master`. Cloudflare Workers Builds publishes the repository root automatically
(see `CLAUDE.md` for details and the DNS setup).
