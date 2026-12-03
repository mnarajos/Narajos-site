import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});
try {
 for (const width of [320,1280]) {
  const page=await browser.newPage({viewport:{width,height:850}});
  for (const task of [
   {id:'states-of-matter',prompt:'A pure substance X is heated',wrong:'Make the particles move faster on average.',wrongFeedback:'A rise in average kinetic energy would raise the temperature.',right:'Overcome attractions between its particles.',rightFeedback:'overcoming attractions'},
   {id:'health-and-lifestyle',prompt:'How can protein in food provide building blocks',wrong:'Whole protein molecules pass unchanged through the gut wall into every cell.',wrongFeedback:'Large protein molecules must be broken down',right:'Digestion makes smaller soluble molecules that are absorbed into the blood and carried to cells.',rightFeedback:'small-intestine wall'}
  ]) {
   await page.goto(base+'/ks3/lesson/?topic='+task.id+'&guided=1');
   const extras=page.locator('details.school-lesson-extras');
   await extras.locator(':scope > summary').click();
   const card=extras.locator('article[data-catchup-check]').filter({hasText:task.prompt});
   await card.waitFor({state:'visible'});
   await card.getByRole('button',{name:task.wrong,exact:true}).focus();
   await page.keyboard.press('Enter');
   assert.equal((await card.getByRole('status').innerText()).trim(),'','selection must not submit');
   await card.getByRole('button',{name:'Check',exact:true}).click();
   assert.match(await card.getByRole('status').innerText(),new RegExp(task.wrongFeedback.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));
   await card.getByRole('button',{name:task.right,exact:true}).click();
   await card.getByRole('button',{name:'Check',exact:true}).click();
   assert((await card.getByRole('status').innerText()).includes(task.rightFeedback),'scientific explanation should follow the correct response');
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`overflow on ${task.id} at ${width}`);
  }
  await page.close();
 }
 console.log('Melting and nutrition diagnostics: explicit checking, targeted feedback, retry, keyboard and responsive layout passed.');
} finally {await browser.close();server.close();}
