import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic,openFresh} from './browser-test-site.mjs';

// Add a test-only hook to the served copy, leaving the original engine and bank
// untouched. Check the exact AQA source activity before adapting it for OCR.
const {server,base}=await servePublic();
let browser;
try {
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 const page=await browser.newPage({viewport:{width:390,height:844}});
 await page.addInitScript(()=>{window.name='kstest';});
 await page.route('**/alevel/',async route=>{
  const response=await route.fetch(),html=await response.text();
  const marker='if(window.name==="kstest")window.__k={';
  assert(html.includes(marker),'Missing source test hook');
  const hook='startCellLabel:function(id){var c=DATA.a2.byId[id],q=c.qs.find(function(q){return q.t==="tap";});if(!q)return false;startLesson("a2",c,q,true);return true;},';
  await route.fulfill({response,body:html.replace(marker,marker+hook)});
 });
 for(const id of ['euk','prok']){
  await openFresh(page,base+'/alevel/#lesson-a2-'+id);
  await page.waitForFunction(()=>window.__k?.startCellLabel?.('euk'),null,{timeout:45000});
  if(id==='prok')assert(await page.evaluate(()=>window.__k.startCellLabel('prok')));
  await page.waitForSelector('#qf .chip');
  assert((await page.locator('#qf svg').getAttribute('aria-label')).includes('Positions 1 to 6'));
  assert.equal(await page.locator('#qf .tgt').count(),6);
  for(let i=0;i<6;i++){
   const chip=page.locator(`#qf .chip[data-l="${i}"]`),target=page.locator(`#qf .tgt[data-k="${i}"]`);
   await chip.focus();await page.keyboard.press('Enter');await target.focus();await page.keyboard.press('Enter');
   assert((await target.getAttribute('aria-label')).includes('Tap to remove.'));
  }
  await page.locator('#act').click();assert.match(await page.locator('#fb').innerText(),/correct/i);
  console.log(`${id}: source diagram and six labels work by keyboard with descriptive alternative`);
 }
} finally {if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
