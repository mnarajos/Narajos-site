import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const {server,base}=await servePublic();
const browser=await chromium.launch();
const passages=[['a1','pass1'],['a1','pass1b'],['a2','pass2'],['a2','pass2b'],['a3','pass3'],['a3','pass3b'],['a4','pass4'],['a4','pass4b'],['a5','pass5'],['a5','pass5b'],['a6','pass6'],['a6','pass6b'],['a7','pass7'],['a7','pass7b']];
try{
 for(const width of [320,1280]){
  const page=await browser.newPage({viewport:{width,height:850}});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  for(const [topic,id] of passages){
   await page.goto(base+`/alevel/#lesson-${topic}-${id}`);
   await page.locator('#qf').waitFor();
   const choice=page.locator('#qf input[type="radio"]').first();
   await choice.check();const selected=await choice.inputValue();
   await page.locator('.q-reteach').click();
   await page.getByRole('link',{name:'Return to your question'}).click();
   await page.locator('#qf').waitFor();
   assert.equal(await page.locator('#qf input:checked').inputValue(),selected,`${id}: unchecked choice restored`);
   assert(await page.locator('#fb').isHidden(),`${id}: unchecked choice remains unchecked`);
   await page.locator('#qf input[value="0"]').check();
   await page.locator('#act').click();
   await page.locator('#fb').waitFor({state:'visible'});
   assert(await page.locator('#fb').isVisible(),`${id}: checked feedback shown`);
   await page.locator('.q-reteach').click();
   await page.getByRole('link',{name:'Return to your question'}).click();
   await page.locator('#fb').waitFor({state:'visible'});
   assert(await page.locator('#fb').isVisible(),`${id}: checked feedback restored`);
   assert.equal(await page.locator('#qf input:checked').inputValue(),'0',`${id}: checked choice restored`);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`${id}: no horizontal overflow at ${width}`);
  }
  assert.deepEqual(errors,[],`no script errors at ${width}`);
  await page.close();
 }
 console.log('Fourteen application passages retained checked and unchecked responses after Reteach at 320/1280.');
}finally{await browser.close();server.close();}
