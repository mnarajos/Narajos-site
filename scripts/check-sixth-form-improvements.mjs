import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
const {server,base}=await servePublic();
let browser;
try {
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || '/usr/bin/chromium'});
 for(const width of [320,1280]) {
  const page=await browser.newPage({viewport:{width,height:850}});
  await page.addInitScript(()=>{ window.name='kstest'; localStorage.setItem('keystone-aqa-alevel-biology-v1',JSON.stringify({tier:'F',tierSet:true,best:{'a1:test':{F:95,checkedIndependent:{F:95}}}})); });
  await page.goto(base+'/alevel/#settings');
  await page.getByRole('heading',{name:'Settings'}).waitFor();
  assert.equal(await page.locator('input[name=tier]').count(),0);
  assert.equal(await page.evaluate(()=>window.__k.tierState().tier),'FH');
  assert.equal(await page.evaluate(()=>window.__k.tierState().old.checkedIndependent.F),95);
  assert.equal(await page.evaluate(()=>window.__k.tierState().mastered),false);
  assert.equal(await page.evaluate(()=>window.__k.tierState().count),2);
  assert.deepEqual(await page.evaluate(()=>window.__k.practiceSelection()),{practice:['diagnostic','stretch'],all:['basic','diagnostic','stretch']});
  await page.goto(base+'/alevel/#topic-a2');
  const euk=page.locator('.concept').filter({has:page.locator('h3 a[href="#catchup-a2-euk"]')});
  const listed=Number((await euk.locator('.spec').innerText()).match(/(\d+) questions/)[1]);
  await page.goto(base+'/alevel/#lesson-a2-euk');
  const progress=await page.locator('#qf').innerText();
  assert.match(progress,new RegExp('Question 1 of '+listed+'\\.'));
  assert.doesNotMatch(progress,/From GCSE: which part of a cell contains the genetic material/);
  await page.goto(base+'/alevel/#lesson-a5-chemios?task=proton-leak');
  assert.match(await page.locator('main').innerText(),/inner mitochondrial membrane leaky to protons/);
  await page.goto(base+'/alevel/#flashcards');
  for(const n of [1,2,3]) assert.equal(await page.locator('main a[href="#cards-p'+n+'"]').count(),1);
  for(const unit of ['f170','f171']) {
   await page.goto(base+'/human-biology/#unit/'+unit);
   await page.locator('.hb-unit-overview').waitFor();
   const flash=unit==='f170'?'#flashcards':'#flashcards/f171';
   assert.equal(await page.locator('main a[href="'+flash+'"]').count(),1);
   assert.equal(await page.locator('main a[href="#skills/'+unit+'"]').count(),1);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  }
  for(const id of ['1.1.1','1.1.3','1.2.1','3.3.2']) {
   await page.goto(base+'/human-biology/#learn/'+id);
   await page.waitForURL('**/#catchup/f170/'+id);
   assert.equal(await page.getByText('Review the key ideas').count(),1);
  }
  await page.close();
 }
 console.log('Sixth-form navigation, saved tier and legacy route passed at 320 and 1280 px.');
} finally {if(browser)await browser.close();server.close();}
