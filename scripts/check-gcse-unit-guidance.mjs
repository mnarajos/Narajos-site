import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();let browser;
try {
  browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
  const page=await browser.newPage({viewport:{width:320,height:850}});
  await page.addInitScript(()=>{window.name='kstest';});
  await page.route(/^https:\/\/fonts\./,r=>r.abort());
  await page.goto(base+'/gcse/#lesson-b1-micro2',{waitUntil:'domcontentloaded'});
  await page.locator('#qf').waitFor();
  await page.evaluate(()=>{const queue=window.__k.L().queue;queue.unshift(queue.splice(queue.findIndex(q=>q.t==='num'),1)[0]);window.__k.jump(0);});
  assert.match(await page.locator('#qf').innerText(),/Type the number\. The unit is given/);
  await page.locator('#numin').fill('100 µm');await page.locator('#act').click();
  assert.match(await page.locator('#msg').innerText(),/unit given is mm/i);
  await page.locator('#numin').fill('0.1 mm');await page.locator('#act').click();
  assert.match(await page.locator('#fb').innerText(),/Correct!/);
  console.log('GCSE microscopy rejects a mismatched unit and accepts the displayed unit.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
