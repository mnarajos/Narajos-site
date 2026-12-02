import { chromium } from 'playwright';
import { existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || (!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);
const browser = await chromium.launch({ headless: true, executablePath });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  for (const route of ['', '?route=revise', '?route=challenge']) {
    await page.goto(base + '/alevel/#practical-3' + route);
    const link = page.getByRole('link', { name: 'Open simulation' });
    await link.waitFor();
    assert.equal(await link.getAttribute('href'), '/alevel/water-potential/');
  }
  await page.goto(base + '/teaching/simulations/');
  assert.equal(await page.getByRole('link', { name: /Water potential of potato tissue/ }).getAttribute('href'), '/alevel/water-potential/');
  await page.goto(base + '/alevel/water-potential/');
  await page.getByRole('heading', { name: 'Water potential of potato tissue' }).waitFor();
  assert.equal(await page.getByRole('link', { name: /Back to required practical 3/ }).getAttribute('href'), '/alevel/#practical-3');
  await page.locator('input[name="speed"][value="fast"]').locator('..').click();
  await page.locator('#call').click();
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('nj-rp3-v1') || '{}').runs?.length === 1, null, { timeout: 45000 });
  const run = await page.evaluate(() => JSON.parse(localStorage.getItem('nj-rp3-v1')).runs[0]);
  assert.deepEqual(run.rows.map(row=>row.c), [0,0.2,0.4,0.6,0.8,1]);
  assert(run.rows.every(row=>row.cyl.length===3 && row.cyl.every(c=>Number.isFinite(c.m0) && Number.isFinite(c.m1))));
  const model = await page.evaluate(r=>({zero:window.__rp3.zeroOf(r,'curve'),psi:window.__rp3.psiOf(.27)}),run);
  assert(model.zero>=0 && model.zero<=1);
  assert(Math.abs(model.psi-(-752))<1e-6);

  await page.reload();
  assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('nj-rp3-v1')).runs[0]), run);
  await page.locator('#nav [data-area="apply"]').click();
  assert.match(await page.locator('#tasks').innerText(), /Mean of three repeats/);
  await page.locator('#in-a1').fill('-4.1');
  await page.locator('#tasks [data-act="num"]').click();
  assert.match(await page.locator('#tasks').innerText(), /Correct/);
  await page.reload();
  assert.match(await page.locator('#tasks').innerText(), /Correct/);
  // Different potatoes is an illustrative comparison, not a claim about all stored potatoes.
  await page.locator('#nav [data-area="explore"]').click();
  const potatoes = page.locator('.vcard').filter({has:page.getByRole('heading', {name:'Different potatoes'})});
  await potatoes.getByRole('button', {name:'Open'}).click();
  const taskText=await page.locator('#tasks').innerText();
  assert.match(taskText, /fresh potato.*−350 kPa.*stored potato.*−620 kPa/s);
  assert.match(taskText, /illustrative assumptions, not measured values or a rule for all potatoes/);
  const assumed=await page.evaluate(()=>({fresh:window.__rp3.POT.new.psi,stored:window.__rp3.POT.stored.psi}));
  assert.deepEqual(assumed,{fresh:-350,stored:-620});
  await page.getByText("At a lower concentration than the stored potato's (about 0.23 mol dm⁻³)",{exact:true}).click();
  await page.getByText('A weaker solution has the same, higher water potential as its cells',{exact:true}).click();
  await page.getByRole('button',{name:'Lock in my prediction and reason'}).click();
  assert.match(await page.locator('#tasks').innerText(), /Locked in/);
  await page.locator('input[name="speed"][value="fast"]').locator('..').click();
  await page.locator('#call').click();
  await page.getByText('Your prediction and reason were right.',{exact:true}).waitFor({timeout:45000});
  assert.match(await page.locator('#tasks').innerText(), /higher \(less negative\) water potential is matched by a weaker solution/);
  // Reach the later question directly without making up experimental evidence.
  await page.evaluate(()=>Object.assign(window.__rp3.st().adv,{p1:true,p2:true,p3:true}));
  await page.locator('#nav [data-area="explore"]').click();
  await potatoes.getByRole('button',{name:'Continue'}).click();
  assert.match(await page.locator('#tasks').innerText(), /If a potato loses water during storage/);
  await page.getByText('It could become more negative as cells lose turgor and their solutes become more concentrated',{exact:true}).click();
  await page.locator('#tasks [data-act="check"]').click();
  assert.match(await page.locator('#tasks').innerText(), /not a rule for every stored potato/);
  assert.doesNotMatch(await page.locator('#tasks').innerText(), /stored potatoes usually/i);
  await page.setViewportSize({ width: 320, height: 800 });
  const overflow = await page.evaluate(() => ({width: innerWidth, scrollWidth: document.documentElement.scrollWidth, elements: [...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.right>innerWidth+1 && getComputedStyle(e).position!=='absolute';}).slice(0,12).map(e=>({tag:e.tagName,cls:e.className?.baseVal||e.className,right:Math.round(e.getBoundingClientRect().right)}))}));
  assert(overflow.scrollWidth<=overflow.width, JSON.stringify(overflow));
  // Allow longer labels and different system-font metrics to wrap on narrow phones.
  const largerNav = await page.addStyleTag({content:'#nav .chip{font-size:1rem !important;padding-inline:.6rem !important}'});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert(await page.locator('#nav').evaluate(e=>e.scrollWidth<=e.clientWidth));
  await largerNav.evaluate(el=>el.remove());
  await page.waitForTimeout(400);
  await page.addScriptTag({ content: axe.source });
  const audit = await page.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).violations.map(v => ({id:v.id,nodes:v.nodes.map(n=>n.target)})));
  assert.deepEqual(audit, []);
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.waitForTimeout(300);
  const darkAudit = await page.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).violations.map(v => ({id:v.id,nodes:v.nodes.map(n=>n.target)})));
  assert.deepEqual(darkAudit, []);
  assert.deepEqual(errors, []);
  const blocked = await browser.newPage();
  await blocked.addInitScript(() => { Storage.prototype.setItem = function () { throw new Error('blocked'); }; });
  await blocked.goto(base + '/alevel/water-potential/');
  assert(await blocked.locator('#save-warning').isVisible());
  await blocked.close();
  console.log('RP3 navigation, run, saved progress, model assumptions, questions, mobile, accessibility and storage warning passed.');
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
