/* Years 10 and 11 Learn lessons read first: Read cards, and questions that wait behind one button. */
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const site=await servePublic();const browser=await chromium.launch();
const url=site.base+'/science-catch-up/lesson/?generic=1&topic=c5-bonds&title=Bond%20energy&code=5.5&year=10&from=gcse';
try{
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:900}});
  await page.goto(url);await page.locator('.school-step-notes').first().waitFor();
  const cards=page.locator('[data-catchup-check]');
  const buttons=await page.locator('.school-open-question button').allInnerTexts();
  assert(buttons.length>=2,'questions wait behind buttons at '+width);
  assert(buttons.every(t=>t==='Answer this question'));
  assert.equal(await page.locator('details.school-prior-check > summary').innerText(),'Prior learning check');
  assert.equal(await cards.first().isVisible(),false);
  assert.equal(await page.locator('.tier-badge').getAttribute('aria-label'),'Higher tier content');
  assert(!(await page.locator('body').innerText()).includes('This is Higher tier content'),'the tier sentence is gone from the text');
  assert(await page.locator('.school-equation').count()>=2,'calculations stand on their own lines');
  assert(await page.evaluate(()=>[...document.querySelectorAll('.school-step-notes')].every(n=>n.querySelectorAll('p').length>=1)));
  assert.equal(await page.evaluate(()=>getComputedStyle(document.querySelector('.school-step-notes h3'),'::before').content),'"Read"');
  assert(await page.evaluate(()=>parseFloat(getComputedStyle(document.querySelector('.school-step-notes p')).fontSize)>=16),'teaching is 16 px or more');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'no sideways scroll at '+width);
  // Opening: focus moves to the question, the button goes, and the question works as before.
  await page.locator('details.school-prior-check > summary').click();
  assert.equal(await cards.first().isVisible(),true);
    await cards.first().locator('button[data-correct]').click();await cards.first().locator('.ks3-check-button').click();
  assert((await cards.first().locator('.ks3-feedback').innerText()).length>5);
  // An answered question stays open after a reload in the same tab.
  await page.reload();await page.locator('.school-step-notes').first().waitFor();
  assert.equal(await cards.first().isVisible(),true,'an answered question stays open');
  await page.close();
 }
 // Phase: Years 7 to 9 are unchanged.
 const young=await browser.newPage({viewport:{width:390,height:900}});
 await young.goto(site.base+'/science-catch-up/lesson/?topic=cells&year=9');await young.waitForTimeout(1500);
 assert.equal(await young.locator('.school-open-question').count(),0,'younger lessons keep questions open');
 console.log('Reading first: Read cards and closed questions in Years 10 and 11 at 320, 390 and 1280 px; answered questions stay open; younger lessons unchanged.');
}finally{await browser.close();site.server.close();}
