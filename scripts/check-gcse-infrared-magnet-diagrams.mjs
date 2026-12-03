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
  async function load(topic, concept, fig) {
    await page.evaluate(({topic,concept,fig}) => window.__k.ev(`LIVE=null;RV=null;L.over=false;L.rvMode=false;L.t=${JSON.stringify(topic)};L.c=DATA[L.t].byId[${JSON.stringify(concept)}];L.queue=[L.c.qs.find(q=>q.fig===${JSON.stringify(fig)}),DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.corrections=new Set();L.answerReveals=new Set();L.past=[];L.phase="q";showQ()`),{topic,concept,fig});
    return page.locator('#qf svg[role="img"]').first();
  }
  let diagram = await load('p6','infrared','leslieCubeBare');
  assert.doesNotMatch(await diagram.getAttribute('aria-label'), /detector/i);
  assert.equal(await diagram.getByText('detector',{exact:true}).count(), 0);
  assert.equal(await diagram.getByText('shiny black',{exact:true}).count(), 1);
  await page.getByText('Use an infrared detector',{exact:true}).click();
  await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
  await page.getByText('A detector gives measurements, not opinions',{exact:true}).click();
  await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
  assert.match(await page.locator('#fb').innerText(), /Correct!/);
  diagram = await load('p6','infrared','leslieCube');
  assert.match(await diagram.getAttribute('aria-label'), /infrared detector/i);
  assert.equal(await diagram.getByText('detector',{exact:true}).count(), 1);
  diagram = await load('p7','electro','solenoid');
  const coil = await diagram.locator('path.f-ray').getAttribute('d');
  assert.equal((coil.match(/ C/g) || []).length, 16, 'eight continuous turns');
  assert.match(coil, /^M82 46 /);
  assert.match(coil, /242 46$/);
  assert.equal(await diagram.locator('path.f-ink[d="M82 46V40H70V130H152M242 46V130H160"]').count(), 1, 'both coil leads reach the cell');
  await page.getByText('Adding more turns to the coil',{exact:true}).click();
  await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
  assert.match(await page.locator('#fb').innerText(), /Correct!/);
  console.log('GCSE infrared and electromagnet diagram checks passed.');
} finally {
  await browser.close();
  server.close();
}
