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
  await page.evaluate(() => window.__k.ev('LIVE=null;RV=null;L.over=false;L.rvMode=false;L.t="c3";L.c=DATA.c3.byId.gasmass;L.queue=[L.c.qs.find(q=>q.t==="tap" && q.fig==="massGraph"),DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.corrections=new Set();L.answerReveals=new Set();L.past=[];L.phase="q";showQ()'));
  const description = await page.locator('#qf svg[role="img"]').first().getAttribute('aria-label');
  assert.match(description, /240 and 148\.8; 300 and 148\.8/);
  assert.doesNotMatch(description, /stays|flat|reaction.*finished/i);
  await page.getByRole('button',{name:'Point at 240 seconds, 148.8 grams'}).press('Enter');
  assert.equal(await page.getByRole('button',{name:'Point at 240 seconds, 148.8 grams'}).getAttribute('aria-pressed'), 'true');
  await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
  assert.match(await page.locator('#fb').innerText(), /Correct!/);
  const otherSpots = await page.evaluate(() => window.__k.ev(`Object.keys(DATA).flatMap(t => (DATA[t].concepts || []).flatMap(c => c.qs.map((q,i) => ({t,c:c.id,i,q})).filter(x => x.q.t === "tap" && x.q.mode === "spot" && x.q.fig !== "massGraph")))`));
  assert.ok(otherSpots.length > 0);
  for (const {t,c,i,q} of otherSpots) {
    await page.evaluate(({t,c,i}) => window.__k.ev(`LIVE=null;RV=null;L.over=false;L.rvMode=false;L.t=${JSON.stringify(t)};L.c=DATA[L.t].byId[${JSON.stringify(c)}];L.queue=[L.c.qs[${i}],DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.corrections=new Set();L.answerReveals=new Set();L.past=[];L.phase="q";showQ()`), {t,c,i});
    const point = page.getByRole('button',{name:q.names[q.a],exact:true});
    await point.press('Enter');
    assert.equal(await point.getAttribute('aria-pressed'), 'true');
    await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
    assert.match(await page.locator('#fb').innerText(), /Correct!/);
  }
  console.log(`GCSE mass graph description and ${otherSpots.length + 1} graph-point assessment checks passed.`);
} finally {
  await browser.close();
  server.close();
}
