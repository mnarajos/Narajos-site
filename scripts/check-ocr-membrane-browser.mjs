import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 for(const width of [390,1280]){
  const page=await browser.newPage({viewport:{width,height:844}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/ocr-biology-a/module2/membranes/');
  await page.waitForSelector('#lesson .ocr-check');
  assert.doesNotMatch(await page.locator('main').innerText(),/In development/);
  assert.equal(await page.getAttribute('meta[name="robots"]','content'),'noindex, nofollow');
  await page.evaluate(()=>localStorage.setItem('keystone.alevel.exam-skills.v1','{"sentinel":true}'));
  await page.locator('#lesson .ocr-check').first().waitFor();
  const cards=await page.locator('#lesson .ocr-check').count();assert(cards>=4,'Question cards should render');
  assert(await page.locator('#lesson svg').count()>0,'Copied membrane figures should render');
  assert(await page.locator('#lesson img').count()>0,'Copied colorimeter photo should render');
  assert.doesNotMatch(await page.locator('main').innerText(),/\b(?:RP4|AQA)\b/);
  await page.getByRole('button',{name:'Challenge',exact:true}).click();
  await page.waitForSelector('#lesson .osm-task');assert.match(await page.locator('#lesson').innerText(),/fluid mosaic/i);
  await page.goto(base+'/ocr-biology-a/module2/membranes/');await page.getByRole('button',{name:/^Revise/}).click();
  await page.waitForURL(url=>url.pathname==='/ocr-biology-a/cells/revise/'&&url.searchParams.get('lesson')==='membranes');await page.waitForSelector('#qf',{timeout:45000});
  assert.match(await page.locator('.ocr-prototype-head').innerText(),/Cell membranes/);assert.equal(await page.locator('#ocr-back').getAttribute('href'),'/ocr-biology-a/module2/membranes/');
  assert.doesNotMatch(await page.locator('body').innerText(),/\b(?:RP4|AQA)\b/);
  assert.equal(await page.evaluate(()=>localStorage.getItem('keystone.alevel.exam-skills.v1')),'{"sentinel":true}');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));assert.deepEqual(errors,[]);
  console.log(`OCR membrane working copy at ${width}px: ${cards} question cards, figures, photo and Challenge entry passed.`);
  await page.close();
 }
}finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
