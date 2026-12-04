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
    await page.evaluate(prompt => window.__k.ev(`LIVE=null;RV=null;L.over=false;L.rvMode=false;L.t="c1";L.c=DATA.c1.byId.particles;L.queue=[L.c.qs.find(q=>q.q===${JSON.stringify(prompt)}),DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.corrections=new Set();L.answerReveals=new Set();L.past=[];L.phase="q";showQ()`), prompt);
    return page.locator('#qf svg[role="img"]').first().getAttribute('aria-label');
  }
  const countDescription = await load('What is the atomic number of the atom in the diagram?');
  assert.match(countDescription, /key identifies plus circles as protons/i);
  assert.doesNotMatch(countDescription, /\b3 protons\b|\b4 neutrons\b/i);
  const labelDescription = await load('Label this diagram of an atom.');
  assert.match(labelDescription, /Positions 1 and 2.*3 points.*4 sits/i);
  assert.doesNotMatch(labelDescription, /proton|neutron|electron/i);
  for (const [index, label] of ['proton','neutron','electron','electron shell'].entries()) {
    await page.getByRole('button', {name:label, exact:true}).press('Enter');
    await page.locator(`.tgt[data-k="${index}"]`).press('Enter');
  }
  await page.getByRole('button', {name:'Check', exact:true}).press('Enter');
  assert.match(await page.locator('#fb').innerText(), /Correct!/);
  await page.evaluate(() => window.__k.ev('LIVE=null;RV=null;L.over=false;L.rvMode=false;L.t="c1";L.c=DATA.c1.byId.shells;L.queue=[L.c.qs.find(q=>q.q==="How many electrons does the atom in the diagram have?"),DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.corrections=new Set();L.answerReveals=new Set();L.past=[];L.phase="q";showQ()'));
  const shellDescription = await page.locator('#qf svg[role="img"]').first().getAttribute('aria-label');
  assert.match(shellDescription, /dots represent electrons.*inner ring.*left and right.*middle ring.*pair.*top, right, bottom and left.*outer ring.*top/i);
  assert.doesNotMatch(shellDescription, /\b(?:2|8|11) electrons\b/i);
  await page.locator('#qf input').first().fill('11');
  await page.getByRole('button', {name:'Check', exact:true}).press('Enter');
  assert.match(await page.locator('#fb').innerText(), /Correct!/);
  console.log('GCSE atom description and labelling checks passed.');
} finally {
  await browser.close();
  server.close();
}
