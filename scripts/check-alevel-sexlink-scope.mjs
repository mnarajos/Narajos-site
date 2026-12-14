import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch(existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
try {
 for(const colorScheme of ['light','dark']) for(const width of [320,390,768,1280]) for(const route of ['catchup-a7-sexlink','exam-a7pedigree']) for(const scenario of ['chromosomes','joint','conditional']) {
  const page=await browser.newPage({viewport:{width,height:1000},colorScheme,reducedMotion:'reduce'});
  await page.goto(base+'/alevel/#'+route);
  const target=scenario==='chromosomes'?1:await page.evaluate(kind=>window.ALevelTeachingFamilies.a7pedigree.stepHeadings.indexOf(kind==='joint'?'Put it together':'Try another'),scenario);
  assert.ok(target>0,'the requested teaching/assessment context exists');
  await page.getByRole('button',{name:'Start step by step',exact:true}).press('Enter');
  for(let i=0;i<target;i++)await page.getByRole('button',{name:'Next step',exact:true}).press('Enter');
  const svg=page.locator('.al-model-visual svg');
  await svg.waitFor();
  if(target===1){assert.match(await svg.getAttribute('aria-label'),/usual XX\/XY model.*absent from the Y/);assert.equal(await svg.getByText('when the gene is absent from Y',{exact:true}).count(),1);}
  else {assert.match(await page.locator('.al-model-visual figcaption').innerText(),/Before the child’s sex is known: ¼ per box/);assert.match(await svg.getAttribute('aria-label'),/carrier mother.*unaffected father/);}
  assert.ok(await svg.evaluate(s=>[...s.querySelectorAll('text')].every(t=>{const r=t.getBoundingClientRect(),b=s.getBoundingClientRect();return r.left>=b.left-1&&r.right<=b.right+1&&r.top>=b.top-1&&r.bottom<=b.bottom+1;})));
  const wrong=target===1?'Two':scenario==='joint'?'0.5':'0.25';const right=target===1?'One':scenario==='joint'?'0.25':'0.5';
  const card=page.locator('.al-step-check');
  if(target===1){await card.getByRole('radio',{name:wrong,exact:true}).focus();await page.keyboard.press('Space');}else await card.getByRole('textbox').fill(wrong);
  await card.getByRole('button',{name:'Check',exact:true}).press('Enter');
  await card.locator('.al-feedback').waitFor();
  assert.equal(await card.locator('.al-feedback[data-kind="correct"]').count(),0);
  await page.getByRole('button',{name:'Previous step',exact:true}).press('Enter');await page.getByRole('button',{name:'Next step',exact:true}).press('Enter');
  if(target===1)assert.ok(await card.getByRole('radio',{name:wrong,exact:true}).isChecked());else assert.equal(await card.getByRole('textbox').inputValue(),wrong);
  if(target===1){await card.getByRole('radio',{name:right,exact:true}).focus();await page.keyboard.press('Space');}else await card.getByRole('textbox').fill(right);
  await card.getByRole('button',{name:/^(Check|Try again)$/}).press('Enter');await card.locator('.al-feedback[data-kind="correct"]').waitFor();
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  await page.close();
 }
 console.log('Sex-linkage scope and joint/conditional feedback/return passed: 96 placements.');
}finally{await browser.close();server.close();}
