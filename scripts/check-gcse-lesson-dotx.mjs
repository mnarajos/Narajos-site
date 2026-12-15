/* The dot and cross builder runs inside the Electronic structure Learn lesson, using the course's shared builder. */
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const site=await servePublic();
const browser=await chromium.launch();
const url=site.base+'/science-catch-up/lesson/?generic=1&topic=c1-shells&title=Electronic%20structure&code=5.1&year=10&from=gcse';
try{
 for(const [width,scheme] of [[320,'light'],[390,'light'],[1280,'light'],[390,'dark']]){
  const page=await browser.newPage({viewport:{width,height:900},colorScheme:scheme});
  const problems=[];page.on('pageerror',e=>problems.push(e.message));
  await page.goto(url);
  const box=page.locator('.lesson-dotx');
  await box.locator('.dx').waitFor({timeout:15000});
  assert.equal(await box.count(),1,'one builder in the lesson');
  assert.equal(await box.locator('h2').innerText(),'Practise: build a dot and cross diagram');
  assert.deepEqual(await box.locator('.ld-chip').allInnerTexts(),['Atoms 1 to 10','Atoms 11 to 20','Positive ions','Negative ions']);
  assert(await page.evaluate(()=>{const a=document.querySelector('.lesson-dotx'),e=document.querySelector('.school-completion');return !e||!!(e.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_PRECEDING);}),'it sits before the onward links');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'no sideways scrolling at '+width);
  // Build the right answer for every level and check it is marked correct; then a wrong answer shows the answer.
  for(let level=0;level<4;level++){
   await box.locator('.ld-chip').nth(level).click();
   assert.equal(await box.locator('.ld-chip').nth(level).getAttribute('aria-pressed'),'true');
   const want=await page.evaluate(()=>{const q=DXH.L().cur.q,t=dxTarget(q);return {counts:t.counts,ion:q.ion,ch:t.ch};});
   for(let k=0;k<want.counts.length;k++){
    await box.locator('[data-dx="addsh"]').click();
    for(let i=0;i<want.counts[k];i++){
     if(want.ion<0&&k===want.counts.length-1&&i===want.counts[k]-(-want.ion))await box.locator('input[name="dxm"][value="o"]').check({force:true});
     await box.locator(`[data-dx="add"][data-k="${k}"]`).click();
    }
   }
   if(want.ion){await box.locator('#dxbr').check();await box.locator(`input[name="dxch"][value="${want.ch}"]`).check({force:true});}
   await box.locator('#act').click();
   assert.match(await box.locator('.ld-verdict').innerText(),/Correct/,'level '+(level+1)+' right answer is marked correct');
   await box.locator('#ld-next').click();
  }
  await box.locator('[data-dx="addsh"]').click();await box.locator('[data-dx="add"][data-k="0"]').click();
  await box.locator('#act').click();
  assert.match(await box.locator('.ld-verdict').innerText(),/Not quite/);
  assert.equal(await box.locator('.dx-ans svg').count(),1,'a wrong answer shows the correct diagram');
  assert.equal(await box.locator('#act').isDisabled(),true);
  assert.deepEqual(problems,[],'no script errors');
  await page.close();
 }
 // The lesson's other routes carry no builder; the course's own practice page still has it.
 const other=await browser.newPage({viewport:{width:900,height:900}});
 await other.goto(url+'&route=revise');await other.waitForTimeout(800);
 assert.equal(await other.locator('.lesson-dotx').count(),0,'Revise route has no builder');
 await other.goto(site.base+'/gcse/#practice-dotx');
 await other.locator('.dx').waitFor({timeout:15000});
 assert.equal(await other.locator('.lesson-dotx').count(),0);
 console.log('GCSE lesson dot and cross: builder in the Electronic structure lesson at 320, 390 and 1280 px and in dark mode; all four levels marked correctly; wrong answers show the answer.');
}finally{await browser.close();site.server.close();}
