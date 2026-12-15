import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium')
  ? { executablePath: '/usr/bin/chromium' } : {});
try {
  for (const width of [320, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    await page.clock.install();
    await page.route('**/alevel/', async route => {
      const response = await route.fetch();
      const html = (await response.text()).replace('if(window.name==="kstest")window.__k=',
        `if(window.name==="kstest")window.__showLabel=(c,f)=>{const cc=DATA.a5.byId[c];startLesson('a5',cc);L.queue=[cc.qs.find(q=>q.fig===f),DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return L.cur.q};if(window.name==="kstest")window.__k=`);
      await route.fulfill({ response, body: html });
    });
    await page.addInitScript(() => { window.name = 'kstest'; });
    await page.goto(base + '/alevel/', { waitUntil: 'load' });
    for (const [concept, figure] of [['krebs', 'krebsFig'], ['lightdep', 'chloroFig'], ['oxphos', 'mitoFig']]) {
      for (const scenario of ['correct', 'wrong', 'reveal']) {
        const question = await page.evaluate(([c, f]) => window.__showLabel(c, f), [concept, figure]);
        assert.equal(await page.locator('#tapres').isVisible(), false);
        if (scenario === 'reveal') {
          await page.clock.fastForward(10001);
          await page.getByRole('button', { name: 'Hint', exact: true }).press('Enter');
          await page.clock.fastForward(10001);
          await page.getByRole('button', { name: 'Show answer', exact: true }).click();
          const list = page.locator('#fb ol');
          assert.equal(await list.isVisible(), true);
          assert.equal(await list.locator('li').count(), question.labels.length);
          for (const label of question.labels) assert.ok((await list.innerText()).includes(label));
        } else {
          const order = question.labels.map((_, i) => scenario === 'wrong' && i < 2 ? 1 - i : i);
          for (const [position, label] of order.entries()) {
            await page.getByRole('button', { name: question.labels[label], exact: true }).click();
            await page.getByRole('button', { name: `Position ${position + 1}: empty` }).click();
          }
          await page.waitForTimeout(600);
          if (!await page.locator('#fb').isVisible()) await page.getByRole('button', { name: 'Check', exact: true }).click();
          await page.locator('#fb').waitFor();
          const list = page.locator('#tapres');
          assert.equal(await list.isVisible(), true);
          assert.equal(await list.locator('li').count(), question.labels.length);
          for (const label of question.labels) assert.ok((await list.innerText()).includes(label));
          if (scenario === 'wrong') assert.match(await list.innerText(), /You put/);
        }
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      }
    }
    await page.close();
  }
  console.log('A-level label feedback lists passed.');
} finally {
  await browser.close();
  server.close();
}
