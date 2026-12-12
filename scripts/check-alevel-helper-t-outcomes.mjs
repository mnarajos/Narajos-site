import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch(existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
try {
 for(const colorScheme of ['light','dark']) for(const width of [320,390,768,1280]) for(const route of ['catchup-a2-cellmed','exam-a2cellmed']) {
  const page=await browser.newPage({viewport:{width,height:1000},colorScheme,reducedMotion:'reduce'});
  await page.goto(base+'/alevel/#'+route);
  await page.getByRole('button',{name:'Start step by step',exact:true}).press('Enter');
  for(let i=0;i<4;i++){await page.getByRole('button',{name:'Next step',exact:true}).press('Enter');if(i===2){assert.equal(await page.locator('.al-model-visual svg').getByText('Repeated',{exact:true}).count(),1);assert.match(await page.locator('.al-model-visual svg').getAttribute('aria-label'),/repeated mitotic divisions.*not the result of one division/);}}
  const svg=page.locator('.al-model-visual svg');
  await svg.waitFor();
  const data=await svg.evaluate(el=>({branches:[...el.querySelectorAll('path')].filter(p=>/^M16 (112|184|256)H40/.test(p.getAttribute('d'))).length,fits:[...el.querySelectorAll('text')].every(t=>{const b=t.getBBox(),v=el.viewBox.baseVal;return b.x>=0&&b.y>=0&&b.x+b.width<=v.width&&b.y+b.height<=v.height;})}));
  assert.equal(data.branches,3,'Three separate stimulated responses');
  assert.ok(data.fits);
  assert.match(await svg.getAttribute('aria-label'),/differentiate into plasma cells that secrete antibodies/);
  assert.equal(await svg.getByText('B cells → plasma cells',{exact:true}).count(),1);
  const card=page.locator('.al-step-check');
  await card.getByRole('radio',{name:'Helper T cells',exact:true}).focus();await page.keyboard.press('Space');
  await card.getByRole('button',{name:'Check',exact:true}).press('Enter');
  await card.locator('.al-feedback').waitFor();
  assert.equal(await card.locator('.al-feedback[data-kind="correct"]').count(),0);
  await page.getByRole('button',{name:'Previous step',exact:true}).press('Enter');await page.getByRole('button',{name:'Next step',exact:true}).press('Enter');
  assert.ok(await card.getByRole('radio',{name:'Helper T cells',exact:true}).isChecked());
  await card.getByRole('radio',{name:'Cytotoxic T cells',exact:true}).focus();await page.keyboard.press('Space');
  await card.getByRole('button',{name:/^(Check|Try again)$/}).press('Enter');await card.locator('.al-feedback[data-kind="correct"]').waitFor();
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  await page.close();
 }
 console.log('Helper T-cell parallel responses, plasma cells, bounds and keyboard feedback/return passed: 32 cases.');
}finally{await browser.close();server.close();}
