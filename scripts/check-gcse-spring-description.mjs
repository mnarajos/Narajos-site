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
  await page.evaluate(() => window.__k.ev('LIVE=null;RV=null;L.over=false;L.rvMode=false;L.t="p5";L.c=DATA.p5.byId.springs;L.queue=[L.c.qs.find(q=>q.fig==="springGraph"),DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.corrections=new Set();L.answerReveals=new Set();L.past=[];L.phase="q";showQ()'));
  const description = await page.locator('#qf svg[role="img"]').first().getAttribute('aria-label');
  assert.match(description, /0 and 0; 2 and 4; 4 and 8; 6 and 12; 8 and 19; 10 and 30/);
  assert.doesNotMatch(description, /straight line.*up to 6|proportional.*6/i);
  await page.locator('#qf summary').filter({hasText: /Show (?:the data as a table|data table)/}).press('Enter');
  assert.match(await page.locator('#qf table').innerText(), /19/);
  await page.getByText('6 N', {exact:true}).click();
  await page.getByRole('button', {name:'Check', exact:true}).press('Enter');
  assert.match(await page.locator('#fb').innerText(), /Correct!/);
  console.log('GCSE spring graph description and assessment check passed.');
} finally {
  await browser.close();
  server.close();
}
