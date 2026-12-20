import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const site=await servePublic();
const browser=await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
try {
 for(const width of [1280,375,320]) {
  const page=await browser.newPage({viewport:{width,height:850},reducedMotion:width===1280?'no-preference':'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const topic of ['a2','a7']) {
   await page.goto(site.base+'/alevel/#topic-'+topic);
   const nav=page.getByRole('navigation',{name:'On this page'});
   await nav.waitFor();
   if(width>=1200){const side=await nav.boundingBox(),content=await page.locator('main').boundingBox();assert(side.x+side.width<content.x,'Sidebar must stay outside the content during page entry');}
   if(width<1200)await nav.locator('summary').click();
   const target=nav.locator('.topic-jump-subtopic a').nth(8);
   const label=await target.textContent();
   const hash=await page.evaluate(()=>location.hash);
   await target.focus();await target.press('Enter');
   assert.equal(await page.evaluate(()=>location.hash),hash);
   assert.equal(await page.evaluate(()=>document.activeElement.textContent),label);
   const rect=await page.evaluate(()=>document.activeElement.getBoundingClientRect().toJSON());
   assert(rect.top>=0&&rect.top<400,JSON.stringify(rect));
   if(width>=1200)assert(await nav.locator('details').getAttribute('open')!==null);
   else assert.equal(await nav.locator('details').getAttribute('open'),null);
   if(width<1200)await nav.locator('summary').click();
   await nav.getByRole('link',{name:'Flashcards',exact:true}).click();
   assert(await page.locator('#stfc').isVisible()||await page.locator('.topic-flash a').first().isVisible());
   assert.equal(await page.evaluate(()=>document.activeElement.id),'stfc');
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.screenshot({path:`/tmp/topic-navigation-${topic}-${width}.png`});
   await page.locator('main a[href^="#cards-"]').first().click();
   await page.locator('.topic-jump').waitFor({state:'detached'});
   await page.goBack();await nav.waitFor();
  }
  assert.deepEqual(errors,[]);await page.close();
 }
 console.log('Topic section navigation: desktop, narrow, keyboard, hidden sections and Back passed.');
} finally {await browser.close();await new Promise(resolve=>site.server.close(resolve));}
