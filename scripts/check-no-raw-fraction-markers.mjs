// A raw "⟦top|bottom⟧" must never reach a student. Other scripts that rewrite text (for example the
// vocabulary linker) can split a marker so assets/fractions.js cannot convert it. This opens every
// A-level catch-up route named in the app and fails if a marker, or a half of one, is visible.
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const files = ['public/alevel/index.html', ...readdirSync('public/alevel').filter((f) => f.endsWith('.js')).map((f) => 'public/alevel/' + f), ...readdirSync('public/alevel/questions').map((f) => 'public/alevel/questions/' + f)];
const routes = new Set();
for (const f of files) for (const m of readFileSync(f, 'utf8').matchAll(/catchup-[a-z0-9]+(?:-[a-z0-9]+)*/g)) routes.add(m[0]);
assert(routes.size > 50, 'expected the catch-up routes to be found');

const walk = (dir) => readdirSync(dir, {withFileTypes: true}).flatMap((e) => e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]);
const pages = walk('public').filter((f) => f.endsWith('.html')).map((f) => f.slice('public'.length).replace(/index\.html$/, ''));

// The course apps turn _ and ^ into <sub> and <sup> elements. Inside a marker that splits it, so the marker would stay on screen. Use words or ᵣ, ².
for (const f of ['gcse', 'alevel'].flatMap(c => [`public/${c}/index.html`, `public/${c}/skill-steps.js`])) {
  const split = readFileSync(f, 'utf8').match(/⟦[^⟧\n]*[_^][^⟧\n]*⟧/g) || [];
  assert.deepEqual(split, [], `${f}: _ or ^ inside a fraction marker`);
}

// Text a person can see: scripts and styles are not text, and a marker inside script source is expected.
const visibleTextSource = `(root) => { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { if (!/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(n.parentNode.nodeName) && /[⟦⟧]/.test(n.nodeValue)) return true; } return false; }`;

const {server, base} = await servePublic();
const browser = await chromium.launch();
const bad = [];
let withFractions = 0;
try {
  const page = await browser.newPage({viewport: {width: 390, height: 800}});
  await page.addInitScript(`window.visibleText = ${visibleTextSource};`);
  await page.goto(base + '/alevel/');
  for (const path of pages) {
    await page.goto(base + path);
    await page.waitForTimeout(100);
    const raw = await page.evaluate(() => window.visibleText(document.body) || !!document.querySelector('[aria-label*="⟦"],[title*="⟦"],[alt*="⟦"],[placeholder*="⟦"]'));
    if (raw) bad.push(path);
  }
  for (const route of routes) {
    await page.goto(base + '/alevel/#' + route);
    await page.waitForTimeout(150);
    const state = await page.evaluate(() => ({
      raw: window.visibleText(document.querySelector('main') || document.body),
      fractions: document.querySelectorAll('main .frac').length
    }));
    if (state.raw) bad.push(route);
    if (state.fractions) withFractions++;
  }
} finally {
  await browser.close();
  server.close();
}
assert.deepEqual(bad, [], 'A raw fraction marker is visible on: ' + bad.join(', '));
assert(withFractions > 0, 'expected at least one catch-up route to show a stacked fraction');
console.log(`No raw fraction markers on ${pages.length} pages and ${routes.size} catch-up routes; ${withFractions} show stacked fractions.`);
