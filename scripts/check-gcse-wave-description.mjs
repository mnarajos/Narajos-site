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
  async function show(type) {
    await page.evaluate(type => window.__k.ev(`LIVE=null;RV=null;L.over=false;L.rvMode=false;L.t="p6";L.c=DATA.p6.byId.props;L.queue=[L.c.qs.find(q=>q.fig==="waveFig"&&q.t===${JSON.stringify(type)}),DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.corrections=new Set();L.answerReveals=new Set();L.past=[];L.phase="q";showQ()`),type);
  }
  await show('match');
  let description=await page.locator('#qf svg[role="img"]').first().getAttribute('aria-label');
  assert.match(description,/Arrow A.*vertical/i);
  assert.match(description,/Arrow B.*horizontal/i);
  await show('tap');
  description=await page.locator('#qf svg[role="img"]').first().getAttribute('aria-label');
  assert.match(description,/Position 1.*vertical/i);
  assert.match(description,/Position 2.*horizontal/i);
  assert.doesNotMatch(description,/amplitude|wavelength/i);
  for(const [i,name] of ['amplitude','wavelength'].entries()) {
    await page.getByRole('button',{name,exact:true}).click();
    await page.getByRole('button',{name:`Position ${i+1}: empty`}).click();
  }
  await page.getByRole('button',{name:'Check',exact:true}).click();
  assert.match(await page.locator('#fb').innerText(),/Correct!/);
  console.log('GCSE wave description and assessment check passed.');
} finally {
  await browser.close();
  server.close();
}
