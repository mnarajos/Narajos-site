import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try{
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 const page=await browser.newPage({viewport:{width:390,height:844}});
 for(const lesson of ['haemo','bohr','cardiac-coordination','carbon-dioxide-transport','xylem','phloem','leafgas']){
  const ctx={window:{}};vm.runInNewContext(readFileSync(`public/ocr-biology-a/module3/${lesson}/exam-tips.js`,'utf8'),ctx);
  const answer=ctx.window.OcrExamTraps[ctx.window.OcrExamTrapKey][0].a;
  await page.goto(`${base}/ocr-biology-a/module3/${lesson}/`);await page.getByRole('button',{name:'Exam traps'}).click();
  await page.locator('.exam-traps').waitFor();await page.locator(`input[name="et"][value="${answer}"]`).check();await page.locator('[data-et="check"]').click();assert.match(await page.locator('.et-fb').innerText(),/Correct/);
  await page.goto(`${base}/ocr-biology-a/module3/${lesson}/#exam-traps`);await page.locator('.exam-traps').waitFor();
 }
 await page.close();console.log('Seven OCR exam tips open, accept the correct answer and support direct links.');
}finally{await browser?.close();await new Promise(resolve=>server.close(resolve));}
