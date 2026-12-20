import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? { executablePath: '/usr/bin/chromium' } : {});
try {
  for (const width of [320, 768, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    // Select real question objects while retaining the normal question renderer.
    await page.route('**/alevel/', async route => {
      const response = await route.fetch();
      const html = (await response.text()).replace('if(window.name==="kstest")window.__k=',
        'if(window.name==="kstest")window.__auditDNA=(i)=>{const cc=DATA.a1.byId.nucleic;startLesson("a1",cc);L.queue=[cc.qs.filter(q=>q.fig==="dnaLadder")[i],DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase="q";showQ()};if(window.name==="kstest")window.__k=');
      await route.fulfill({ response, body: html });
    });
    await page.addInitScript(() => { window.name = 'kstest'; });
    await page.goto(base + '/alevel/');
    for (const index of [0, 1]) {
      await page.evaluate(i => window.__auditDNA(i), index);
      const figure = page.locator('.tapwrap');
      await figure.scrollIntoViewIfNeeded();
      const bounds = await figure.evaluate(el => {
        const svg = el.querySelector('svg');
        const box = svg.getBoundingClientRect();
        const targets = [...el.querySelectorAll('.spot')].map(e => e.getBoundingClientRect());
        const features = [...svg.querySelectorAll('rect,polygon')].map(e => e.getBoundingClientRect());
        return targets.slice(2).map(target => ({
          size: Math.min(target.width, target.height),
          inBox: target.left >= box.left && target.right <= box.right && target.top >= box.top && target.bottom <= box.bottom,
          overlap: features.some(feature => target.left < feature.right && target.right > feature.left && target.top < feature.bottom && target.bottom > feature.top)
        }));
      });
      for (const target of bounds) {
        assert.ok(target.size >= 32, 'Retain the target size');
        assert.ok(target.inBox, 'Keep the target within the figure');
        assert.equal(target.overlap, false, 'Do not cover a base or sugar');
      }
      assert.doesNotMatch(await figure.locator('svg').getAttribute('aria-label'), /phosphodiester|hydrogen bonds/i);
      await page.locator('.spot').nth(index).focus();
      await page.keyboard.press('Enter');
      await page.getByRole('button', { name: 'Check', exact: true }).press('Enter');
      await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    }
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
