# Possible improvements

Done in December 2026: Bootstrap 5.3.9 (no jQuery / Font Awesome), everything self-hosted (no third-party requests),
new texts and portrait, short privacy notices instead of the Impressum template, Projects page reduced to a text,
hosting moved from Azure to Cloudflare Workers static assets with automatic deploys.

Everything below is optional - the site works as it is.

## Content
- Add more recent photo galleries (the Photography page says "going forward I might upload some more recent pictures").
- Decide what to do with the three old pages in `projects/` (delete, or add an "archived" notice at the top).
- Remove the "deprecated" tag next to Projects if it no longer fits the page.

## Technical
- Enable "Always Use HTTPS" in Cloudflare (SSL/TLS -> Edge Certificates) so plain `http://` redirects to HTTPS.
- Add `<meta name="description">` and Open Graph tags (nicer link previews when sharing the site).
- Alt texts for the gallery images (currently `China_6` etc.) and `loading="lazy"` for images further down.
- Responsive images (`srcset`) and WebP for the galleries.
- Security headers (e.g. CSP) via a `_headers` file (supported by Workers static assets).
- Replace the navbar/footer copy-paste with a tiny build step or a generator if the site grows.
- Optional: a custom `404.html` (set `assets.not_found_handling` to `404-page` in `wrangler.jsonc`).
