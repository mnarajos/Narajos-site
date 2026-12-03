import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server, base} = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
try {
  for (const width of [320, 768, 1280]) {
    const page = await browser.newPage({viewport:{width, height:900}, reducedMotion:'reduce'});
    await page.addInitScript(() => { window.name = 'kstest'; });
    await page.goto(base + '/gcse/#lesson-b1-cells');
    await page.evaluate(() => window.__k.ev('LIVE=null; RV=null; L.over=false; L.rvMode=false; L.t="b1"; L.c=DATA.b1.byId.cells; L.queue=[L.c.qs.find(q=>q.q==="Label the parts of this plant cell."),L.c.qs[0]]; L.i=0; L.total=2; L.first=new Map(); L.retried=new Set(); L.corrections=new Set(); L.answerReveals=new Set(); L.past=[]; L.phase="q"; showQ()'));
    const diagram = page.locator('.tapwrap');
    const nucleus = await diagram.locator('.f-nuc').boundingBox();
    const nucleusTarget = await diagram.locator('.tgt[data-k="3"]').boundingBox();
    const chloroplast = await diagram.locator('.f-chl').nth(4).boundingBox();
    const chloroplastTarget = await diagram.locator('.tgt[data-k="1"]').boundingBox();
    assert(nucleusTarget.x >= nucleus.x + nucleus.width, `nucleus target obscures the structure at ${width}px`);
    assert(chloroplastTarget.x >= chloroplast.x + chloroplast.width, `chloroplast target obscures the structure at ${width}px`);
    assert.match(await diagram.locator('svg').getAttribute('aria-label'), /1 points.*2 points.*3 points.*4 points/);
    for (const [index, label] of ['cell wall', 'chloroplast', 'permanent vacuole', 'nucleus'].entries()) {
      await page.getByRole('button', {name:label, exact:true}).press('Enter');
      await diagram.locator(`.tgt[data-k="${index}"]`).press('Enter');
    }
    await page.getByRole('button', {name:'Check', exact:true}).press('Enter');
    assert.match(await page.locator('#fb').innerText(), /Correct!/);
    await page.close();
  }
  console.log('GCSE plant-cell diagram checks passed.');
} finally {
  await browser.close();
  server.close();
}
