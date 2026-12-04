import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server, base} = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
try {
  const page = await browser.newPage({viewport:{width:320,height:900},reducedMotion:'reduce'});
  await page.addInitScript(() => { window.name = 'kstest'; });
  await page.goto(base + '/gcse/#lesson-b1-cells');
  await page.evaluate(() => window.__k.ev('LIVE=null;RV=null;L.over=false;L.rvMode=false;L.t="b7";L.c=DATA.b7.byId.chains;L.queue=[L.c.qs.find(q=>q.fig==="chainFig"),DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.corrections=new Set();L.answerReveals=new Set();L.past=[];L.phase="q";showQ()'));
  const description = await page.locator('#qf svg[role="img"]').first().getAttribute('aria-label');
  assert.match(description, /Position 1.*hawk.*position 2.*blue tit.*position 3.*caterpillar.*position 4.*oak leaves/i);
  assert.doesNotMatch(description, /producer|consumer/i);
  for (const [i,label] of ['tertiary consumer','secondary consumer','primary consumer','producer'].entries()) {
    await page.getByRole('button',{name:label,exact:true}).press('Enter');
    await page.locator(`.tgt[data-k="${i}"]`).press('Enter');
  }
  await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
  assert.match(await page.locator('#fb').innerText(), /Correct!/);
  console.log('GCSE food-chain description and labelling checks passed.');
} finally {
  await browser.close();
  server.close();
}
