import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// These are the existing questions: the mark types are part of the evidence,
// not answer labels. Check both the SVG alternative and its radio description.
const cases = [
  {concept:'ionic', kind:'atom', index:1, fragments:['shown shell 3: 7 crosses and 1 dot']},
  {concept:'ionic2', kind:'atom', index:0, fragments:['shown shell 2: 6 crosses and 2 dots']},
  {concept:'ionic2', kind:'ionic', index:0, fragments:['shown shell 1: 8 crosses and 0 dots', 'shown shell 1: 1 cross and 7 dots']},
  {concept:'ionic2', kind:'ionic', index:1, fragments:['shown shell 1: 8 crosses and 0 dots', 'shown shell 1: 2 crosses and 6 dots']}
];
const {server, base} = await servePublic();
let browser;
try {
  const systemChromium = !existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium');
  browser = await chromium.launch({headless:true, ...(systemChromium ? {executablePath:'/usr/bin/chromium'} : {})});
  for (const width of [320, 1280]) {
    const page = await browser.newPage({viewport:{width, height:900}, reducedMotion:'reduce'});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(() => { window.name = 'kstest'; });
    await page.goto(base + '/gcse/#lesson-b1-cells', {waitUntil:'domcontentloaded'});
    for (const entry of cases) {
      await page.waitForTimeout(1200);
      const q = await page.evaluate(({concept,kind,index}) => window.__k.ev(`LIVE=null;RV=null;L.over=false;L.rvMode=false;L.t='c2';L.c=DATA.c2.byId[${JSON.stringify(concept)}];L.queue=[L.c.qs.filter(q=>q.dc&&q.dc[0].k===${JSON.stringify(kind)})[${index}],DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.corrections=new Set();L.answerReveals=new Set();L.past=[];L.phase='q';showQ();L.cur.q`), entry);
      const label = page.locator(`label.opt[data-i="${q.a}"]`);
      const alt = await label.locator('svg').getAttribute('aria-label');
      assert.equal(await label.locator('.sr-only').innerText(), alt);
      assert.equal(await label.locator('svg').getAttribute('aria-hidden'), 'true');
      assert.equal(await page.getByRole('radio', {name:alt, exact:true}).count(), 1);
      for (const fragment of entry.fragments) assert.ok(alt.includes(fragment), `${q.q}: ${fragment}`);
      await label.locator('input').focus();
      await page.keyboard.press('Space');
      await page.getByRole('button', {name:'Check', exact:true}).click();
      assert.ok((await page.locator('body').innerText()).includes(q.why));
    }
    // Building diagrams uses dcSVG directly, without the choice-only detail.
    const drawing = await page.evaluate(() => window.__k.ev(`dcSVG({k:'atom',sym:'Cl',sh:['xx','xxxxxxxx','xxxxxxxo'],br:1,ch:'−'})`));
    assert.ok(!drawing.includes('shell 3:'));
    assert.deepEqual(errors, []);
    await page.close();
  }
  console.log('GCSE ion choice descriptions and keyboard feedback passed.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
