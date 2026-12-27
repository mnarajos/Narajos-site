import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 for(const width of [390,1280]){
  const page=await browser.newPage({viewport:{width,height:844}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/ocr-biology-a/module2/active/');assert.equal(await page.getAttribute('meta[name="robots"]','content'),'noindex, nofollow');
  assert.match(await page.locator('main').innerText(),/In development/);await page.evaluate(()=>localStorage.setItem('keystone.alevel.exam-skills.v1','{"sentinel":true}'));
  await page.getByRole('button',{name:'Start step by step'}).click();const family=await page.evaluate(()=>window.OcrCellCopy.family);let visuals=0;
  for(let i=0;i<family.model.length;i++){
   assert.doesNotMatch(await page.locator('main').innerText(),/\bAQA\b/);const q=family.checks[i];await page.locator(`.al-step-check input[value="${q.answer}"]`).check();await page.locator('.al-step-check button[type="submit"]').click();
   visuals+=await page.locator('.al-model-visual svg').count();if(i+1<family.model.length)await page.getByRole('button',{name:'Next step',exact:true}).click();
  }
  assert(visuals>0,'Copied figures should render');assert.match(family.model.join(' '),/endocytosis/i);assert.match(family.model.join(' '),/exocytosis/i);
  await page.goto(base+'/ocr-biology-a/module2/active/');await page.getByRole('button',{name:/^Challenge/}).click();await page.waitForURL(url=>url.searchParams.get('lesson')==='active-challenge');await page.waitForSelector('#qf',{timeout:45000});
  assert.match(await page.locator('#main').innerText(),/cholera/i);assert.match(await page.locator('.ocr-prototype-head').innerText(),/In development/);assert.equal(await page.locator('#ocr-back').getAttribute('href'),'/ocr-biology-a/module2/active/');
  await page.goto(base+'/ocr-biology-a/module2/active/');await page.getByRole('button',{name:/^Revise/}).click();await page.waitForURL(url=>url.searchParams.get('lesson')==='active');await page.waitForSelector('#qf',{timeout:45000});
  assert.match(await page.locator('.ocr-prototype-head').innerText(),/In development/);assert.equal(await page.locator('#ocr-back').getAttribute('href'),'/ocr-biology-a/module2/active/');
  assert.equal(await page.evaluate(()=>localStorage.getItem('keystone.alevel.exam-skills.v1')),'{"sentinel":true}');assert(await page.evaluate(()=>localStorage.getItem('narajos.ocr-a.biology.module2.active.learn.v1')));
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));assert.deepEqual(errors,[]);console.log(`OCR active working copy at ${width}px: ${family.model.length} steps, figures, passage Challenge and Revise entry passed.`);await page.close();
 }
}finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
