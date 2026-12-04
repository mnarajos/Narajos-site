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
  async function load(prompt) {
    await page.evaluate(prompt => window.__k.ev(`LIVE=null;RV=null;L.over=false;L.rvMode=false;L.t="b5";L.c=DATA.b5.byId.endocrine;L.queue=[L.c.qs.find(q=>q.q===${JSON.stringify(prompt)}),DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.corrections=new Set();L.answerReveals=new Set();L.past=[];L.phase="q";showQ()`),prompt);
    return page.locator('#qf svg[role="img"]').first().getAttribute('aria-label');
  }
  const description = await load('Label the endocrine glands.');
  assert.match(description, /Position 1.*base of the brain.*Position 2.*neck.*Position 3.*below the stomach.*Position 4.*left of two/i);
  assert.doesNotMatch(description, /pituitary|thyroid|pancreas|ovary/i);
  for (const [i,label] of ['pituitary gland','thyroid gland','pancreas','ovary'].entries()) {
    await page.getByRole('button',{name:label,exact:true}).press('Enter');
    await page.locator(`.tgt[data-k="${i}"]`).press('Enter');
  }
  await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
  assert.match(await page.locator('#fb').innerText(), /Correct!/);
  assert.match(await load('The diagram shows four endocrine glands, labelled A to D. Which gland releases insulin?'), /A is.*B is.*C is.*D is/i);
  console.log('GCSE endocrine description and labelling checks passed.');
} finally {
  await browser.close();
  server.close();
}
