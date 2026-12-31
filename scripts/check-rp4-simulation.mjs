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
  await page.goto(base + '/alevel/#practical-4');
  const link = page.getByRole('link', { name: 'Open simulation' });
  await link.waitFor();
  assert.equal(await link.getAttribute('href'), '/alevel/beetroot/');
  assert.equal(await link.getAttribute('target'), '_blank');
  assert.equal(await link.getAttribute('aria-describedby'), 'rp4-simulation-new-tab');
  for (const route of ['revise', 'challenge']) {
    await page.goto(base + '/alevel/#practical-4?route=' + route);
    const routeLink = page.getByRole('link', { name: 'Open simulation' });
    await routeLink.waitFor();
    assert.equal(await routeLink.getAttribute('href'), '/alevel/beetroot/');
    assert.equal(await routeLink.getAttribute('aria-describedby'), 'rp4-simulation-new-tab');
  }
  await page.goto(base + '/teaching/simulations/');
  assert.equal(await page.getByRole('link', { name: /Membrane permeability in beetroot/ }).getAttribute('href'), '/alevel/beetroot/');
  await page.goto(base + '/alevel/beetroot/');
  await page.getByRole('heading', { name: 'Membrane permeability in beetroot' }).waitFor();
  assert.equal(await page.getByRole('link', { name: /Back to required practical 4/ }).getAttribute('href'), '/alevel/#practical-4');
  assert.equal(await page.getByRole('link', { name: 'Models and simulations' }).getAttribute('href'), '/teaching/simulations/');
  assert.equal(await page.getByRole('link', { name: 'Review membrane structure and permeability' }).getAttribute('href'), '/alevel/#catchup-a2-membrane');
  assert.equal(await page.getByRole('link', { name: 'Independent Practice' }).getAttribute('href'), '/alevel/#practical-4-practice');
  const destinations = await browser.newPage();
  await destinations.goto(base + '/alevel/#catchup-a2-membrane');
  await destinations.getByRole('heading', { name: /fluid-mosaic model and membrane permeability/i }).waitFor();
  await destinations.goto(base + '/alevel/#practical-4-practice');
  await destinations.locator('[data-rp-practice] h2').first().waitFor();
  await destinations.close();
  // Partial multi-select feedback must not reveal missing answers to screen readers.
  const feedbackPage=await browser.newPage();await feedbackPage.goto(base+'/alevel/beetroot/?activity=design');
  const design=feedbackPage.locator('#task-a6');await design.locator('input[data-multi="a6"][value="0"]').check();
  await design.locator('[data-act="multi"]').click();
  assert.equal(await feedbackPage.locator('#announce').innerText(),'Not quite. Reconsider the selected steps and the comparison they would allow.');
  assert(await design.locator('input[data-multi="a6"][value="0"]').isChecked());await feedbackPage.close();
  // A selected calibration fit must still drive checking after a teaching return.
  const fitPage=await browser.newPage();await fitPage.goto(base+'/alevel/beetroot/?activity=cal');
  await fitPage.locator('#task-k1 input[value="0"]').check();await fitPage.locator('#task-k1 [data-act="check"]').click();await fitPage.locator('#task-k1 [data-act="adv"]').click();
  await fitPage.locator('#call').click();await fitPage.locator('#skip-run').click();await fitPage.locator('#in-k2').waitFor();
  await fitPage.locator('input[name="gline"][value="straight"]').check();
  const estimate=await fitPage.evaluate(()=>{const z=window.__rp4,r=JSON.parse(localStorage.getItem('kst-rp4-v1')).runs.at(-1);return Math.round(z.readE(r,r.samp.find(x=>x.x===50).A,'straight'));});
  await fitPage.locator('#in-k2').fill(String(estimate));await fitPage.locator('#tasks [data-act="hint"]').click();assert.match(await fitPage.locator('#tasks .hint').innerText(),/Which reading locates this sample/);await fitPage.getByRole('link',{name:'Review membrane structure and permeability'}).click();await fitPage.waitForURL('**/alevel/#catchup-a2-membrane');await fitPage.goBack();
  assert(await fitPage.locator('input[name="gline"][value="straight"]').isChecked());assert.equal(await fitPage.locator('#in-k2').inputValue(),String(estimate));await fitPage.locator('#task-k2 [data-act="num"]').click();assert.match(await fitPage.locator('#task-k2').innerText(),/Using the straight fit/);await fitPage.close();
  const readRuns = p => p.evaluate(() => JSON.parse(localStorage.getItem('kst-rp4-v1')).runs);
  const selectVariable = async (p, value) => p.locator('input[name="iv"][value="'+value+'"]').check();
  const run = async p => {
    await p.locator('#call').click();
    await p.locator('#outcome').waitFor();
  };
  assert(await page.getByRole('radio',{name:'Temperature',exact:true}).isChecked());
  assert.equal(await page.locator('#gsvg').isVisible(),false);
  for(const [i,iv] of ['temp','eth','det'].entries()){
    if(i) await selectVariable(page,iv);
    await page.locator('#prediction-select').selectOption({label:'Increase overall'});
    await run(page);
    const runs=await readRuns(page), result=runs.at(-1);
    assert.equal(runs.length,i+1);
    assert.equal(result.s.iv,iv);
    assert.deepEqual(result.samp.map(p=>p.x), i?[0,20,40,60,80,100]:[20,30,40,50,60,70]);
    assert.equal(result.std.length,6);
    assert(result.samp.every(p=>Number.isFinite(p.A)));
    assert(result.samp.at(-1).A>result.samp[0].A);
    assert.match(await page.locator('#result-plot').innerText(), [/Temperature \/ °C/,/Ethanol \/ % by volume/,/Detergent \/ % of stock/][i]);
    assert.match(await page.locator('#result-plot').innerText(),/Absorbance at 520 nm/);
    await page.locator('#raw summary').click();
    assert.equal(await page.locator('#results tbody tr').count(),6);
    const resultsRegion=page.locator('#results .beetroot-table-scroll');
    assert.equal(await resultsRegion.getAttribute('tabindex'),'0');
    assert.equal(await resultsRegion.evaluate(el=>getComputedStyle(el).overflowX),'auto');
    await page.locator('#calibration summary').click();
    await page.getByRole('radio',{name:'Straight line',exact:true}).check();
    await page.locator('#gguide').click();
    assert.equal(await page.locator('#standards tbody').count(),2);
    await page.locator('#gguide').click();
    await page.locator('#conclusion').fill('More pigment entered the solution.');
    await page.locator('#review').click();
    assert.match(await page.locator('#review-text').innerText(),/cannot identify which changed first/);
    await page.locator('#conclusion').fill('Equal volumes let me compare the pigment released.');
    await page.locator('#review').click();
    await page.reload();
    assert(await page.locator('#conclusion').evaluate(e=>e.readOnly));
    assert.match(await page.locator('#conclusion').inputValue(),/Equal volumes/);
    await page.locator('#replay').click();
    assert(await page.locator('#replay-summary').isVisible());
    assert.equal((await readRuns(page)).length,i+1);
  }
  await page.locator('#runsel').selectOption('1');
  assert(await page.getByRole('radio',{name:'Temperature',exact:true}).isChecked());
  assert.match(await page.locator('#result-title').innerText(),/Run 1/);
  const original=(await readRuns(page))[0];
  await run(page);
  assert.equal((await readRuns(page)).length,4);
  assert.deepEqual((await readRuns(page))[0],original);
  await page.locator('#conclusion').fill('Pigment');
  await page.locator('#reteach').click();
  assert.match(await page.locator('#reteach-text').innerText(),/tonoplast/);
  await page.locator('#reteach-back').click();
  assert.equal(await page.locator('#reteach-text').isVisible(),false);
  assert.equal(await page.locator('#conclusion').inputValue(),'Pigment');
  await page.locator('#hint').click();
  assert.equal(await page.locator('#help').isVisible(),false);
  await page.locator('#help').click({timeout:15000});
  assert.match(await page.locator('#review-text').innerText(),/Compare your reasoning/);
  assert.equal((await readRuns(page)).at(-1).review.finished,undefined);
  await page.setViewportSize({width:320,height:800});
  const choicesFit = await page.locator('#cctrls').evaluate(controls => {
    const bounds = controls.getBoundingClientRect();
    return [...controls.querySelectorAll('label')].every(label => {
      const choice = label.getBoundingClientRect();
      return choice.left >= bounds.left && choice.right <= bounds.right + 1;
    });
  });
  assert(choicesFit, 'All three variable choices must fit inside the workbench at 320 px.');
  await page.locator('#closeups summary').press('Enter');
  await page.getByRole('button',{name:'Membrane close-up'}).press('Enter');
  assert(await page.locator('#zsvg').isVisible());
  await page.getByRole('button',{name:'Inside the colorimeter'}).press('Enter');
  assert(await page.locator('#lsvg').isVisible());
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.addScriptTag({content:axe.source});
  assert.deepEqual(await page.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa']})).violations.map(v=>v.id)),[]);
  const fixed = await page.evaluate(()=>{
    const m=window.__rp4, r=m.simRun(m.CSTD,1);
    return ['straight','curve'].map(type=>{
      const f=m.calFn(r,type);
      return [m.readE(r,f(0)-0.01,type),m.readE(r,f(100)+0.01,type),m.readE(r,f(60),type)];
    });
  });
  fixed.forEach(([lo,hi,mid])=>{assert.equal(lo,null);assert.equal(hi,null);assert(Math.abs(mid-60)<0.01);});
  // Identical initial randomness gives the same measurements with animation and skip.
  const samples=[];
  for(const skip of [true,false]){
    const p=await browser.newPage({viewport:{width:375,height:812},reducedMotion:'no-preference'});
    await p.addInitScript(()=>{Math.random=()=>0.4;});
    await p.goto(base+'/alevel/beetroot/');
    const box=await p.locator('#call').boundingBox();assert(box.y+box.height<=812);
    await p.getByRole('radio',{name:'Temperature',exact:true}).focus();
    await p.keyboard.press('ArrowRight');
    assert(await p.getByRole('radio',{name:'Ethanol',exact:true}).isChecked());
    await p.locator('#call').press('Enter');
    if(skip)await p.locator('#skip-run').press('Enter');
    await p.locator('#result-title').waitFor({timeout:45000});
    const result=(await readRuns(p))[0];samples.push(result.samp);
    await p.locator('#replay').click();await p.locator('#skip-run').click();
    assert.deepEqual(await readRuns(p),[result]);
    await p.close();
  }
  assert.deepEqual(samples[0],samples[1]);
  const blocked=await browser.newPage({reducedMotion:'reduce'});
  await blocked.addInitScript(()=>{Storage.prototype.setItem=()=>{throw new Error('blocked');};});
  await blocked.goto(base+'/alevel/beetroot/');await run(blocked);
  assert(await blocked.locator('#save-warning').isVisible());
  assert.equal(await blocked.locator('#tubes strong').count(),6);
  await blocked.close();assert.deepEqual(errors,[]);
  console.log('RP4 passed for three variables, animation/skip/replay, review, graph fits, saved runs, keyboard, phone and accessibility.');
} finally {
  await browser.close();
  await new Promise(resolve=>server.close(resolve));
}
