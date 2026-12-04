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
  await page.evaluate(() => window.__k.ev('LIVE=null;RV=null;L.over=false;L.rvMode=false;L.t="b2";L.c=DATA.b2.byId.health;L.queue=[L.c.qs.find(q=>q.fig==="smokeBar"),DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.corrections=new Set();L.answerReveals=new Set();L.past=[];L.phase="q";showQ()'));
  assert.equal(await page.locator('#qf figure figcaption').innerText(), 'Lung cancer deaths');
  await page.locator('#qf summary').filter({hasText: /Show (?:the data as a table|data table)/}).press('Enter');
  assert.match(await page.locator('#qf table').innerText(), /25\+\s+250/);
  await page.getByText('More cigarettes a day means a higher lung cancer death rate',{exact:true}).click();
  await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
  assert.match(await page.locator('#fb').innerText(), /Correct!/);
  console.log('GCSE smoking chart context and assessment checks passed.');
} finally {
  await browser.close();
  server.close();
}
