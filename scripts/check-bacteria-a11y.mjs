// Accessibility and viewport check for the bacteria-and-antibiotics simulation pages.
// Runs axe-core (WCAG 2.0 and 2.1, levels A and AA) on the opening state and on each panel and area,
// at 320 and 1280 px, in light and dark colour schemes. Runs in CI, where axe-core is installed.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const require = createRequire(import.meta.url);
const axe = require.resolve('axe-core/axe.min.js');
const PAGES = ['/alevel/antimicrobial-agar/', '/human-biology/bacteria-antibiotics/'];
const PANELS = ['lab', 'plate', 'data'];

const {server, base} = await servePublic();
const browser = await chromium.launch({headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? {executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH} : {})});

const failures = [];
async function violationsOf(page) {
  return page.evaluate(async () => {
    const r = await axe.run(document, {runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']}});
    return r.violations.map(v => ({id: v.id, targets: v.nodes.map(n => n.target)}));
  });
}

// Every state is checked before the script fails, so one run lists all the violations.
const record = (label, violations) => { if (violations.length) failures.push({label, violations}); };

try {
  for (const path of PAGES) for (const width of [320, 1280]) for (const colorScheme of ['light', 'dark']) {
    const label = `${path} ${width}px ${colorScheme}`;
    const page = await browser.newPage({viewport: {width, height: 900}, colorScheme, reducedMotion: 'reduce'});
    await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());
    await page.goto(base + path);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.addScriptTag({path: axe});
    record(`${label}: opening state`, await violationsOf(page));
    // each panel of the simulation (the lab bench, the plate and the data), then each area of tasks
    for (const panel of PANELS) {
      await page.evaluate(p => window.__rp6.setPanel(p), panel);
      await page.waitForTimeout(150);
      record(`${label}: ${panel} panel`, await violationsOf(page));
    }
    for (const area of ['explore', 'apply', 'core']) {
      await page.evaluate(a => window.__rp6.goArea(a), area);
      await page.waitForTimeout(150);
      record(`${label}: ${area} area`, await violationsOf(page));
    }
    // the model's assumptions are in a details element: open it and check the text inside
    await page.evaluate(() => { document.querySelector('#assume').open = true; });
    record(`${label}: assumptions open`, await violationsOf(page));
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${label}: no sideways scroll`);
    // the keyboard route to the plate ruler: it is a focusable slider with a text alternative
    await page.evaluate(() => window.__rp6.setPanel('plate'));
    assert.equal(await page.evaluate(() => { const r = document.querySelector('#ruler'); return !r || (r.getAttribute('role') === 'slider' && r.tabIndex === 0 && !!r.getAttribute('aria-label')); }), true, `${label}: ruler is keyboard operable`);
    await page.close();
  }
  assert.deepEqual(failures, [], 'axe violations: ' + JSON.stringify(failures, null, 1));
  console.log('Bacteria and antibiotics pages: axe and viewport checks passed at 320 and 1280 px, light and dark.');
} finally {
  await browser.close();
  await new Promise(r => server.close(r));
}
