// Smoke test for the website: clicks through it in headless Chromium and checks that
// nothing is broken and that NO third-party hosts are contacted (GDPR promise in the privacy notice).
//
// Usage (Playwright is not a dependency of this repo - install it anywhere, e.g. a temp dir):
//   mkdir /tmp/pw && cd /tmp/pw && npm init -y && npm i playwright && npx playwright install chromium
//   # local:  (cd <repo> && python3 -m http.server 8765 --bind 127.0.0.1) &
//   NODE_PATH=/tmp/pw/node_modules node tools/smoke-test.js http://127.0.0.1:8765/
//   # live:   NODE_PATH=/tmp/pw/node_modules node tools/smoke-test.js https://www.hannozang.com/
//
// Cloudflare serves /aboutme.html as /aboutme, so URLs are compared without ".html".
const { chromium } = require('playwright');
const B = (process.argv[2] || 'http://127.0.0.1:8765/').replace(/\/?$/, '/');
const norm = u => u.replace(/\.html$/, '').replace(/\/$/, '');
const pages = ['index.html', 'aboutme.html', 'photography.html', 'china.html', 'ethiopia.html', 'iran.html',
  'pakistan.html', 'writing.html', 'writing/personal-knowledge-base.html', 'writing/agentic-setup.html', 'projects/investment_insight.html', 'projects/technologymap.html',
  'projects/website.html', 'privacy_en.html', 'privacy_de.html'];
const fails = [];
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails.push(m); };
const at = (p, path) => norm(p.url()) === norm(B + path);

(async () => {
  const br = await chromium.launch();
  const ext = new Set(), errs = [], bad = [];
  const watch = p => {
    p.on('request', r => { if (!r.url().startsWith(B) && !r.url().startsWith('data:')) ext.add(r.url()); });
    p.on('console', m => { if (m.type() === 'error') errs.push(p.url() + ' ' + m.text()); });
    p.on('pageerror', e => errs.push(p.url() + ' ' + e.message));
    p.on('response', r => { if (r.status() >= 400) bad.push(r.status() + ' ' + r.url()); });
  };
  const p = await (await br.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
  watch(p);
  const go = async u => { await p.goto(B + u, { waitUntil: 'networkidle' }); };
  const click = async sel => { await p.click(sel); await p.waitForLoadState('networkidle'); };

  for (const u of pages) { await go(u); ok(await p.evaluate(() => typeof bootstrap !== 'undefined'), 'bootstrap JS loaded: ' + u); }
  await go('index.html');
  ok((await p.evaluate(async () => { await document.fonts.ready; return [...document.fonts].map(f => f.family + f.status); })).includes('Latoloaded'), 'Lato webfont loaded');

  for (const [label, url] of [['About Me', 'aboutme.html'], ['Photography', 'photography.html'], ['Writing', 'writing.html'], ['Home', 'index.html']]) {
    await click(`nav a.nav-link:text-is("${label}")`); ok(at(p, url) || (url === 'index.html' && at(p, '')), `navbar ${label}`);
  }
  for (const g of ['pakistan', 'ethiopia', 'iran', 'china']) {
    await go('photography.html'); await click(`a[href="./${g}.html"]`); ok(at(p, g + '.html'), 'photography -> ' + g);
    const idx = () => p.$$eval('.carousel-item', e => e.findIndex(x => x.classList.contains('active')));
    const i = [await idx()];
    for (const sel of ['.carousel-control-next', '.carousel-control-next', '.carousel-control-prev']) { await p.click(sel); await p.waitForTimeout(900); i.push(await idx()); }
    ok(i.join() === '0,1,2,1', `${g}: carousel next/next/prev = ${i}`);
    ok((await p.$$eval('.carousel-item img', e => e.filter(x => !x.naturalWidth).length)) === 0, `${g}: all images loaded`);
  }
  await go('index.html'); await click('#footer a:text-is("Privacy")'); ok(at(p, 'privacy_en.html'), 'footer Privacy link');
  await click('a:text-is("Deutsche Version")'); ok(at(p, 'privacy_de.html'), 'EN -> DE privacy link');
  await go('writing.html'); await click('a.article-card'); ok(at(p, 'writing/personal-knowledge-base.html'), 'writing -> article');
  await click('nav a:text-is("About Me")'); ok(at(p, 'aboutme.html'), 'article page: relative navbar link');
  await go('writing/personal-knowledge-base.html');
  await p.click('details.deep-dive-tabs summary');
  for (const [t, pane] of [['Skills', '#pane-skills'], ['Way of working', '#pane-way'], ['Structure', '#pane-pages']]) { await p.click(`.deep-dive button:text-is("${t}")`); await p.waitForTimeout(400); ok(await p.isVisible(pane), 'deep-dive tab: ' + t); }
  await p.click('details.deep-dive-graphic summary'); await p.click('#agd [data-id="kb"]'); ok((await p.textContent('#agd .agd-detail-title')) === 'Knowledge base', 'article graphic deep dive: click shows description');
  await go('writing/agentic-setup.html'); await p.click('.ag2-item[data-id="kb"]'); ok((await p.textContent('.ag2-detail-title')) === 'Knowledge base', 'agentic overview: click shows description');
  await go('projects/website.html'); await click('nav a:text-is("About Me")'); ok(at(p, 'aboutme.html'), 'projects/ page: relative navbar link');
  await go('projects/website.html'); await click('#footer a:text-is("Datenschutz")'); ok(at(p, 'privacy_de.html'), 'projects/ page: relative footer link');
  await go('projects/technologymap.html');
  const m = await p.$('#myImg2');
  if (m) { await m.scrollIntoViewIfNeeded(); await m.click(); ok(await p.isVisible('#myModal2'), 'technologymap modal opens'); await p.click('#close2'); ok(!(await p.isVisible('#myModal2')), 'modal closes'); }
  await go('aboutme.html'); ok(await p.$eval('img[alt^="Portrait"]', i => i.naturalWidth === 1600), 'about portrait loads');

  const mp = await (await br.newContext({ viewport: { width: 390, height: 800 } })).newPage(); watch(mp);
  await mp.goto(B + 'index.html', { waitUntil: 'networkidle' });
  ok(!(await mp.isVisible('#navbarMenu a:text-is("About Me")')), 'mobile: menu collapsed');
  await mp.click('.navbar-toggler'); await mp.waitForTimeout(600);
  ok(await mp.isVisible('#navbarMenu a:text-is("About Me")'), 'mobile: toggler opens menu');

  ok(ext.size === 0, 'no requests to third-party hosts ' + JSON.stringify([...ext]));
  ok(bad.length === 0, 'no 4xx/5xx responses ' + JSON.stringify(bad));
  ok(errs.length === 0, 'no console/page errors ' + JSON.stringify(errs));
  console.log(fails.length ? `\nFAILED: ${fails.length}` : '\nALL PASSED');
  await br.close(); process.exit(fails.length ? 1 : 0);
})();
