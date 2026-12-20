import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch(existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
try {
 for(const colorScheme of ['light','dark']) for(const width of [320,390,768,1280]) for(const route of ['catchup-a2-active','exam-a2active']) {
  const page=await browser.newPage({viewport:{width,height:1000},colorScheme,reducedMotion:'reduce'});
  await page.goto(base+'/alevel/#'+route);
  await page.getByRole('button',{name:'Start step by step',exact:true}).press('Enter');
  for(let i=0;i<3;i++)await page.getByRole('button',{name:'Next step',exact:true}).press('Enter');
  const svg=page.locator('.al-model-visual svg');
  await svg.waitFor();
  const data=await svg.evaluate(el=>({paths:[...el.querySelectorAll('path[stroke-width="3"]')].map(p=>p.getAttribute('d')),right:[...el.querySelectorAll('text[x="222"]')].map(t=>t.textContent),fits:[...el.querySelectorAll('text')].every(t=>{const b=t.getBBox(),v=el.viewBox.baseVal;return b.x>=0&&b.y>=0&&b.x+b.width<=v.width&&b.y+b.height<=v.height;})}));
  assert.ok(data.paths[0].startsWith('M132 48L132 186'));
  assert.ok(data.paths[1].startsWith('M168 48L168 186'),'Both substances cross in the same direction');
  assert.deepEqual(data.right,['glucose','low','high']);
  assert.equal(await svg.locator('text[x="222"][y="84"]').textContent(),'low');
  assert.equal(await svg.locator('text[x="222"][y="180"]').textContent(),'high');
  assert.ok(data.fits);
  assert.match(await svg.getAttribute('aria-label'),/same direction/);
  const card=page.locator('.al-step-check');
  await card.getByRole('radio',{name:'ATP binding to the co-transporter',exact:true}).focus();await page.keyboard.press('Space');
  await card.getByRole('button',{name:'Check',exact:true}).press('Enter');
  await card.locator('.al-feedback').waitFor();
  assert.equal(await card.locator('.al-feedback[data-kind="correct"]').count(),0);
  await page.getByRole('button',{name:'Previous step',exact:true}).press('Enter');await page.getByRole('button',{name:'Next step',exact:true}).press('Enter');
  assert.ok(await card.getByRole('radio',{name:'ATP binding to the co-transporter',exact:true}).isChecked());
  await card.getByRole('radio',{name:'Sodium ions moving down their concentration gradient',exact:true}).focus();await page.keyboard.press('Space');
  await card.getByRole('button',{name:/^(Check|Try again)$/}).press('Enter');await card.locator('.al-feedback[data-kind="correct"]').waitFor();
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  await page.close();
 }
 console.log('Co-transport direction, gradient labels, bounds and keyboard feedback/return passed: 32 cases.');
}finally{await browser.close();server.close();}
