import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const {server,base}=await servePublic();let browser;
try {
 browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
 for(const width of [390,1280])for(const [slug,id] of [["microscopy","micro"],["eukaryotic","euk"],["prokaryotic","prok"]]){
  const page=await browser.newPage({viewport:{width,height:844}}),errors=[],requests=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('request',req=>requests.push(new URL(req.url()).pathname));
  await page.addInitScript(()=>{window.name='kstest';window.__ksNoSupportWait=true;});
  await page.goto(base+'/ocr-biology-a/cells/'+slug+'/');
  await page.evaluate(()=>{localStorage.setItem('keystone-aqa-alevel-biology-v1','{"sentinel":true}');localStorage.setItem('keystone-aqa-alevel-paused-lessons-v1','{"sentinel":true}');});
  await page.locator('[data-route="revise"]').click();
  await page.waitForURL(url=>url.pathname==='/ocr-biology-a/cells/revise/'&&url.searchParams.get('lesson')===slug&&url.hash==='#lesson-a2-'+id);
  await page.waitForSelector('#qf',{timeout:45000});
  assert.match(await page.locator('.ocr-prototype-head').innerText(),/OCR A-level Biology A/);
  assert(!/AQA/.test(await page.locator('body').innerText()));
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert(!requests.some(path=>/^\/alevel\/questions\//.test(path)),'AQA question bank loaded on OCR page');
  let q=await page.evaluate(()=>window.__k.cur().q);assert.equal(q.t,'mcq');
  const wrong=q.opts.findIndex((_,i)=>i!==q.a);
  await page.locator(`input[name="a"][value="${wrong}"]`).evaluate(input=>input.checked=true);
  await page.locator('#act').click();
  assert.match(await page.locator('#fb').innerText(),/not quite|try again/i);
  await page.locator('#act').click();
  await page.locator(`input[name="a"][value="${q.a}"]`).evaluate(input=>input.checked=true);
  await page.locator('#act').click();
  assert.match(await page.locator('#fb').innerText(),/correct|right/i);
  await page.locator('#act').click();
  assert.match(await page.locator('#main').innerText(),/reteach|quick check/i);
  assert(!/AQA/.test(await page.locator('#main').innerText()));
  const aqa=await page.evaluate(()=>[localStorage.getItem('keystone-aqa-alevel-biology-v1'),localStorage.getItem('keystone-aqa-alevel-paused-lessons-v1')]);
  assert.deepEqual(aqa,['{"sentinel":true}','{"sentinel":true}']);
  assert.deepEqual(errors,[]);
  console.log(`OCR ${slug} Revise at ${width}px: navigation, wrong/correct feedback, reteach and AQA key isolation passed.`);
  await page.close();
 }
}finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
