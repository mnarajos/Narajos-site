// A raw "⟦top|bottom⟧" must never reach a student. Other scripts that rewrite text (for example the
// vocabulary linker) can split a marker so assets/fractions.js cannot convert it. This opens every
// A-level catch-up route named in the app and fails if a marker, or a half of one, is visible.
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const files = ['public/alevel/index.html', ...readdirSync('public/alevel').filter((f) => f.endsWith('.js')).map((f) => 'public/alevel/' + f)];
const routes = new Set();
for (const f of files) for (const m of readFileSync(f, 'utf8').matchAll(/catchup-[a-z0-9]+(?:-[a-z0-9]+)*/g)) routes.add(m[0]);
assert(routes.size > 50, 'expected the catch-up routes to be found');

const {server, base} = await servePublic();
const browser = await chromium.launch();
const bad = [];
let withFractions = 0;
try {
  const page = await browser.newPage({viewport: {width: 390, height: 800}});
  await page.goto(base + '/alevel/');
  for (const route of routes) {
    await page.goto(base + '/alevel/#' + route);
    await page.waitForTimeout(150);
    const state = await page.evaluate(() => ({
      raw: /[⟦⟧]/.test(document.querySelector('main')?.textContent || document.body.textContent),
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
console.log(`No raw fraction markers on ${routes.size} catch-up routes; ${withFractions} show stacked fractions.`);
