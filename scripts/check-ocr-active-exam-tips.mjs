import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic(); let browser;
try {
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 for(const width of [390,1280]){
  const page=await browser.newPage({viewport:{width,height:844}}),errors=[]; page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/ocr-biology-a/module2/active/');
  await page.getByRole('button',{name:'Start step by step'}).click();
  await page.locator('.al-contents summary').click();
  await page.locator('.al-contents').getByRole('button',{name:'Exam traps'}).click();
  const box=page.locator('.exam-traps'); await box.waitFor({state:'visible'});
  await box.locator('input[value="2"]').check(); await box.getByRole('button',{name:'Check',exact:true}).click(); assert.match(await box.innerText(),/Not quite/);
  await box.getByRole('button',{name:'Hint',exact:true}).click(); assert(await box.locator('.et-hint').count());
  await box.locator('input[value="0"]').check(); await box.getByRole('button',{name:'Check',exact:true}).click();
  assert.match(await box.innerText(),/Correct/); assert.match(await page.evaluate(() => window.OcrExamTraps[window.OcrExamTrapKey][0].from), /OCR H420/); assert.doesNotMatch(await box.innerText(), /OCR H420|AQA/);
  await box.getByRole('button',{name:'Next question'}).click();
  await box.locator('input[value="3"]').check();await box.getByRole('button',{name:'Check',exact:true}).click();
  assert.match(await box.innerText(),/Osmosis is the net movement of water from higher to lower water potential across a partially permeable membrane/i);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2)); assert.deepEqual(errors,[]);
  console.log(`OCR active exam trap at ${width}px: wrong answer, hint, correct answer and source privacy passed.`); await page.close();
 }
} finally {if(browser)await browser.close(); await new Promise(resolve=>server.close(resolve));}
