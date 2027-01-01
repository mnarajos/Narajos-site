import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 for(const width of [390,1280]){
  const page=await browser.newPage({viewport:{width,height:844}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/ocr-biology-a/module2/active/');assert.equal(await page.getAttribute('meta[name="robots"]','content'),'noindex, nofollow');
  assert.doesNotMatch(await page.locator('main').innerText(),/In development/);await page.evaluate(()=>localStorage.setItem('keystone.alevel.exam-skills.v1','{"sentinel":true}'));
  await page.locator('#lesson .ocr-check').first().waitFor();const cards=await page.locator('#lesson .ocr-check').count();
  assert(await page.locator('#lesson svg').count()>0,'Copied figures should render');
  const text=await page.locator('#lesson').textContent();assert.match(text,/endocytosis/i);assert.match(text,/exocytosis/i);assert.doesNotMatch(await page.locator('main').innerText(),/\bAQA\b/);
  await page.goto(base+'/ocr-biology-a/module2/active/');await page.getByRole('button',{name:/^Challenge/}).click();await page.waitForURL(url=>url.hash.startsWith('#ocr-active-challenge?'));await page.getByText('Challenge · 1 of 7').first().waitFor();
  assert.doesNotMatch(await page.locator('main').innerText(),/cholera|passage/i);const tasks=await page.evaluate(()=>window.OcrCellChallenge.tasks);for(const [id,q] of Object.entries(tasks)){await page.goto(base+'/ocr-biology-a/module2/active/#ocr-active-challenge?route=challenge&task='+id);await page.waitForFunction(title=>document.querySelector('#osm-task-heading')?.textContent===title,q.title);assert(q.teaching?.includes('<li>'),id+' teaching');const reteach=page.getByRole('button',{name:'Reteach',exact:true});await reteach.click();assert.equal(await page.locator('#osm-teaching').textContent(),await page.evaluate(html=>{const d=document.createElement('div');d.innerHTML=html;return d.textContent;},q.teaching));await reteach.click();}
  await page.goto(base+'/ocr-biology-a/module2/active/');await page.getByRole('button',{name:/^Revise/}).click();await page.waitForURL(url=>url.searchParams.get('lesson')==='active');await page.waitForSelector('#qf',{timeout:45000});
  assert.doesNotMatch(await page.locator('.ocr-prototype-head').innerText(),/In development/);assert.equal(await page.locator('#ocr-back').getAttribute('href'),'/ocr-biology-a/module2/active/');
  assert.equal(await page.evaluate(()=>localStorage.getItem('keystone.alevel.exam-skills.v1')),'{"sentinel":true}');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));assert.deepEqual(errors,[]);console.log(`OCR active working copy at ${width}px: ${cards} question cards, figures, Challenge and Revise entry passed.`);await page.close();
 }
}finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
