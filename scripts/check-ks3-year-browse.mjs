import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const {server,base}=await servePublic();
const browser=await chromium.launch();
try {
 for (const width of [320,1280]) {
  const page=await browser.newPage({viewport:{width,height:850},hasTouch:width===320});
  const errors=[]; page.on('pageerror',error=>errors.push(error.message));
  await page.goto(base+'/ks3/');
  assert.equal(await page.locator('[data-ks3-topics]').count(),0);
  const y7=page.locator('#year-7'); const y8=page.locator('#year-8');
  assert.equal(await y7.evaluate(e=>e.open),false); assert.equal(await y8.evaluate(e=>e.open),false);
  await page.screenshot({path:`/tmp/ks3-year-browse-${width}.png`,fullPage:true});
  await y7.locator('summary').focus(); await page.keyboard.press('Enter');
  assert.equal(await y7.locator('a').count(),12);
  assert.match(await y7.locator('a').first().innerText(),/Science Skills/i);
  await page.screenshot({path:`/tmp/ks3-year-open-${width}.png`,fullPage:true});
  await y8.locator('summary').click();
  assert.equal(await y7.evaluate(e=>e.open),false);
  assert.equal(await y8.locator('a').count(),13);
  assert.match(await y8.locator('a').first().innerText(),/Health/i);
  assert.equal(await page.getByRole('link',{name:'Year 9'}).getAttribute('href'),'/science-catch-up/?year=9');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  await page.getByRole('link',{name:'Year 9'}).click();
  await page.locator('[data-catchup-catalogue] a[href*="lesson/?topic="]').first().waitFor();
  assert.equal(new URL(page.url()).searchParams.get('year'),'9');
  await page.goto(base+'/ks3/#year-7');
  await y7.locator('a').first().waitFor();
  assert.equal(await y7.evaluate(e=>e.open),true);
  await y7.locator('a').first().click();
  await page.locator('.school-opening-hook').waitFor();
  assert.match(await page.locator('main').innerText(),/plan experiments scientifically/i);
  assert.deepEqual(errors,[]); await page.close();
 }
 console.log('KS3 year browsing: ordered links, keyboard, return hashes and desktop/320px layouts passed.');
} finally {await browser.close();server.close();}
