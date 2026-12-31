import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 for(const width of [390,1280]){
  const page=await browser.newPage({viewport:{width,height:844}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/ocr-biology-a/module4/phagocytosis/');
  await page.waitForSelector('#lesson .al-key');
  assert.match(await page.locator('main').innerText(),/In development/);
  assert.equal(await page.getAttribute('meta[name="robots"]','content'),'noindex, nofollow');
  await page.evaluate(()=>localStorage.setItem('keystone.alevel.exam-skills.v1','{"sentinel":true}'));
  await page.getByRole('button',{name:'Start step by step'}).click();
  const family=await page.evaluate(()=>window.OcrCellCopy.family);let visuals=0,photos=0;
  for(let i=0;i<family.model.length;i++){
   assert.doesNotMatch(await page.locator('main').innerText(),/\b(?:RP4|AQA)\b/);
   const q=family.checks[i];await page.locator(`.al-step-check input[value="${q.answer}"]`).check();
   await page.locator('.al-step-check button[type="submit"]').click();
   visuals+=await page.locator('.al-model-visual svg').count();photos+=await page.locator('.al-model-visual img').count();
   if(i===family.model.length-1){const blood=page.locator('.al-model-visual img[src$="blood-film-neutrophil.webp"]');assert.equal(await blood.count(),1);await blood.scrollIntoViewIfNeeded();await blood.evaluate(e=>e.decode());assert(await blood.evaluate(e=>e.complete&&e.naturalWidth>0));assert.match(await page.locator('.al-model-visual').innerText(),/Echinaceapallida|CC BY-SA/);}
   if(i+1<family.model.length)await page.getByRole('button',{name:'Next step',exact:true}).click();
  }
  assert(visuals>0,'Copied immunity figures should render');
  await page.getByRole('button',{name:'Challenge',exact:true}).click();
  await page.waitForSelector('#lesson .osm-task');assert.match(await page.locator('#lesson').innerText(),/antigen/i);
  await page.goto(base+'/ocr-biology-a/module4/phagocytosis/');await page.getByRole('button',{name:/^Revise/}).click();
  await page.waitForURL(url=>url.pathname==='/ocr-biology-a/module4/phagocytosis/revise/'&&url.searchParams.get('lesson')==='phagocytosis');await page.waitForSelector('#qf',{timeout:45000});
  assert.match(await page.locator('.ocr-prototype-head').innerText(),/Antigens and phagocytosis[\s\S]*In development/);assert.equal(await page.locator('#ocr-back').getAttribute('href'),'/ocr-biology-a/module4/phagocytosis/');
  assert.doesNotMatch(await page.locator('body').innerText(),/\b(?:RP4|AQA)\b/);
  assert.equal(await page.evaluate(()=>localStorage.getItem('keystone.alevel.exam-skills.v1')),'{"sentinel":true}');
  assert(await page.evaluate(()=>localStorage.getItem('narajos.ocr-a.biology.module4.phagocytosis.learn.v1')),'Phagocytosis Learn progress should have its own lesson-specific key');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));assert.deepEqual(errors,[]);
  console.log(`OCR phagocytosis working copy at ${width}px: ${family.model.length} steps, figures and Challenge entry passed.`);
  await page.close();
 }
}finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
