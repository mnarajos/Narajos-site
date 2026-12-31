import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
import {findQuestion} from './alevel-pairs-route-checks.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
try {
 for(const width of [1280,375]) {
  const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/alevel/#catchup-a2-fract');
  const host=page.locator('.al-card-lesson');
  await host.getByRole('heading',{name:'Spin at increasing speeds'}).waitFor();
  assert(await host.locator('figure:visible').filter({hasText:'Preparing a cell fraction'}).first().isVisible());
  assert(await host.locator('figure:visible').filter({hasText:'Successive centrifugation'}).first().isVisible());
  assert.doesNotMatch(await page.locator('main').innerText(),/marker/i,'marker enzyme data stays out of Learn');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'page reflows');
  const target=page.locator('#qf legend').filter({hasText:'forgot to add a buffer'});
  await findQuestion(page,base+'/alevel/#lesson-a2-fract',target);
  await page.getByText('The organelles may burst because water enters them by osmosis',{exact:true}).click();
  await page.locator('#act').press('Enter');
  assert.match(await page.locator('#fb').innerText(),/water still moves both ways but there is no net water movement/i);
  assert.deepEqual(errors,[]);await page.close();
 }
 console.log('Fractionation Learn and Revise: preparation and centrifugation cards and isotonic feedback passed at 1280 and 375 px.');
} finally {await browser.close();server.close();}
