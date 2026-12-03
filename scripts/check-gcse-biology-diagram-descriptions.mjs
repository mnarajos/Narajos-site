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
    await page.evaluate(({concept,prompt}) => window.__k.ev(`LIVE=null;RV=null;L.over=false;L.rvMode=false;L.t="b2";L.c=DATA.b2.byId[${JSON.stringify(concept)}];L.queue=[L.c.qs.find(q=>q.q===${JSON.stringify(prompt)}),DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.corrections=new Set();L.answerReveals=new Set();L.past=[];L.phase="q";showQ()`), {concept,prompt});
    return page.locator('#qf svg[role="img"]').first().getAttribute('aria-label');
  }
  for (const [concept,prompt,labels,pattern] of [
    ['heart','Label the four chambers of the heart.',['right atrium','right ventricle','left atrium','left ventricle'],/Position 1.*upper chamber.*Position 2.*lower chamber.*Position 3.*upper chamber.*Position 4.*lower chamber/i],
    ['ptissues','Label the tissues in this leaf.',['upper epidermis','palisade mesophyll','spongy mesophyll','guard cell'],/Position 1.*top surface.*Position 2.*tall.*Position 3.*rounded.*Position 4.*gap/i]
  ]) {
    const description = await load(concept,prompt);
    assert.match(description, pattern);
    for (const label of labels) assert.ok(!description.toLowerCase().includes(label));
    for (const [i,label] of labels.entries()) {
      await page.getByRole('button',{name:label,exact:true}).press('Enter');
      await page.locator(`.tgt[data-k="${i}"]`).press('Enter');
    }
    await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
    assert.match(await page.locator('#fb').innerText(), /Correct!/);
  }
  assert.match(await load('heart','Which letter on the diagram shows the left ventricle?'), /A is.*B is.*C is.*D is/i);
  assert.match(await load('ptissues','Which letter on the leaf diagram shows the palisade mesophyll?'), /A points.*B points.*C points.*D points/i);
  console.log('GCSE heart and leaf description and labelling checks passed.');
} finally {
  await browser.close();
  server.close();
}
