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
  async function load(concept, fig) {
    await page.evaluate(({concept,fig}) => window.__k.ev(`LIVE=null;RV=null;L.over=false;L.rvMode=false;L.t="c5";L.c=DATA.c5.byId[${JSON.stringify(concept)}];L.queue=[L.c.qs.find(q=>q.fig===${JSON.stringify(fig)}),DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.corrections=new Set();L.answerReveals=new Set();L.past=[];L.phase="q";showQ()`),{concept,fig});
    return page.locator('#qf svg[role="img"]').first();
  }
  let diagram = await load('exoendo','cupCal');
  assert.match(await diagram.getAttribute('aria-label'), /with a lid/i);
  assert.equal(await diagram.getByText('lid',{exact:true}).count(), 1);
  await page.getByText('To reduce energy transfer to the surroundings',{exact:true}).click();
  await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
  assert.match(await page.locator('#fb').innerText(), /Correct!/);
  diagram = await load('exoendo2','cupCalOpen');
  assert.match(await diagram.getAttribute('aria-label'), /open polystyrene cup/i);
  assert.equal(await diagram.getByText('lid',{exact:true}).count(), 0);
  await page.getByText('Add a lid to the cup',{exact:true}).click();
  await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
  await page.getByText('Less energy is lost to the surroundings',{exact:true}).click();
  await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
  assert.match(await page.locator('#fb').innerText(), /Correct!/);
  console.log('GCSE calorimetry diagram and assessment checks passed.');
} finally {
  await browser.close();
  server.close();
}
