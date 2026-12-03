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
  async function load(concept, prompt) {
    await page.evaluate(({concept,prompt}) => window.__k.ev(`LIVE=null;RV=null;L.over=false;L.rvMode=false;L.t="c4";L.c=DATA.c4.byId[${JSON.stringify(concept)}];L.queue=[L.c.qs.find(q=>q.q===${JSON.stringify(prompt)}),DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.corrections=new Set();L.answerReveals=new Set();L.past=[];L.phase="q";showQ()`), {concept,prompt});
    return page.locator('#qf svg[role="img"]').first().getAttribute('aria-label');
  }
  const description = await load('electro', 'Label this electrolysis cell.');
  assert.match(description, /Position 1.*box.*Position 2.*left rod.*minus.*Position 3.*right rod.*plus.*Position 4.*liquid/i);
  assert.doesNotMatch(description, /cathode|anode|electrolyte|supply/i);
  for (const [i,label] of ['d.c. supply','cathode','anode','electrolyte'].entries()) {
    await page.getByRole('button',{name:label,exact:true}).press('Enter');
    await page.locator(`.tgt[data-k="${i}"]`).press('Enter');
  }
  await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
  assert.match(await page.locator('#fb').innerText(), /Correct!/);
  const labelled = await load('electro', 'In the diagram, which electrode do the positive ions move to?');
  assert.match(labelled, /left electrode.*negative.*cathode.*right electrode.*positive.*anode/i);
  console.log('GCSE electrolysis description and labelling checks passed.');
} finally {
  await browser.close();
  server.close();
}
