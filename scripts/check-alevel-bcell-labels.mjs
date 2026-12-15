import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch(existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
try {
 for(const colorScheme of ['light','dark']) for(const width of [320,390,768,1280]) for(const route of ['catchup-a2-humoral','exam-a2humoral']) for(const target of [1,5]) {
  const page=await browser.newPage({viewport:{width,height:1000},colorScheme,reducedMotion:'reduce'});
  await page.goto(base+'/alevel/#'+route);
  await page.getByRole('button',{name:'Start step by step',exact:true}).press('Enter');
  for(let i=0;i<target;i++)await page.getByRole('button',{name:'Next step',exact:true}).press('Enter');
  const svg=page.locator('.al-model-visual svg');
  await svg.waitFor();
  if(target===1){assert.equal(await svg.getByText('Complementary: selected',{exact:true}).getAttribute('y'),'262');assert.ok(await svg.getByText('Complementary: selected',{exact:true}).evaluate(t=>t.getBBox().y>230));}
  else {assert.equal(await svg.getByText('antibody concentration',{exact:true}).count(),1);assert.equal(await svg.locator('path[stroke-dasharray="6 4"]').count(),1);}
  assert.ok(await svg.evaluate(s=>[...s.querySelectorAll('text')].every(t=>{const r=t.getBoundingClientRect(),b=s.getBoundingClientRect();return r.left>=b.left-1&&r.right<=b.right+1&&r.top>=b.top-1&&r.bottom<=b.bottom+1;})));
  const wrong=target===1?'It is the largest B cell':'The pathogen is weaker the second time';
  const right=target===1?'Only its antibodies are complementary to the antigen':'Memory cells divide quickly into plasma cells';
  const card=page.locator('.al-step-check');
  await card.getByRole('radio',{name:wrong,exact:true}).focus();await page.keyboard.press('Space');
  await card.getByRole('button',{name:'Check',exact:true}).press('Enter');
  await card.locator('.al-feedback').waitFor();
  assert.equal(await card.locator('.al-feedback[data-kind="correct"]').count(),0);
  await page.getByRole('button',{name:'Previous step',exact:true}).press('Enter');await page.getByRole('button',{name:'Next step',exact:true}).press('Enter');
  assert.ok(await card.getByRole('radio',{name:wrong,exact:true}).isChecked());
  await card.getByRole('radio',{name:right,exact:true}).focus();await page.keyboard.press('Space');
  await card.getByRole('button',{name:/^(Check|Try again)$/}).press('Enter');await card.locator('.al-feedback[data-kind="correct"]').waitFor();
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  await page.close();
 }
 console.log('B-cell caption clearance, graph quantity, bounds and keyboard feedback/return passed: 64 placements.');
}finally{await browser.close();server.close();}
