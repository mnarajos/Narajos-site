import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
const executablePath=process.env.CHROMIUM_PATH || (!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);
const browser=await chromium.launch({headless:true,...(executablePath?{executablePath}:{})});
try {
 for(const width of [320,1280]) {
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'}); await page.clock.install();
  await page.route(/^https:\/\/(fonts|www\.youtube)/,r=>r.abort()); const errors=[]; page.on('pageerror',e=>errors.push(e.message));
  for(const [id,path] of [['health','/ks3/lesson/?topic=health-and-lifestyle&guided=1'],['gas','/ks3/particles/?guided=1'],['body','/ks3/lesson/?topic=the-body&guided=1']]) {
   await page.goto(base+path); const cards=page.locator('.ks3-lesson [data-catchup-check]:not(details *)'); await cards.first().waitFor();
   const transfer=page.locator('[data-ks3-transfer]'); await transfer.getByLabel('Your answer').fill(`Draft ${id}`);
   const comparison=transfer.locator('details').filter({has:page.locator('summary:text-matches("^Compare your (answer|explanation)$")')});
   assert.equal(await comparison.evaluate(e=>e.open),false);
   for(const [index,card] of (await cards.all()).entries()) {
    await card.locator('button[data-feedback]:not([data-correct])').first().focus(); await page.keyboard.press('Enter');
    await card.getByRole('button',{name:'Check',exact:true}).click(); assert((await card.locator('.ks3-feedback').innerText()).length>0);
    const hint=card.locator('summary').filter({hasText:/^Hint$/});
    await hint.evaluate(el=>el.closest('details').addEventListener('toggle',event=>{event.currentTarget.dataset.testToggled='true';},{once:true}));
    await hint.focus(); await page.keyboard.press('Enter'); await card.locator('details[data-test-toggled="true"]').waitFor();
    const answer=card.locator('summary').filter({hasText:/^Show answer$/}); assert.equal(await answer.isVisible(),false);
    if(index===0){await page.clock.fastForward(10000);assert(await answer.isVisible());}
    await card.getByRole('link',{name:/^Reteach/}).click(); await card.locator('button[data-correct]').click(); await card.getByRole('button',{name:'Check',exact:true}).click();
   }
   if(id==='health') {
    const figures=page.locator('.ks3-lesson .ks3-food-comparison .catchup-picture'); assert.equal(await figures.count(),3);
    for(const figure of await figures.all()){assert(await figure.isVisible());assert(await figure.locator('img').getAttribute('alt'));}
    if(width===320) assert(await figures.first().locator('img').evaluate(e=>e.getBoundingClientRect().height<=100));
   } else if(id==='gas') {
    const panel=page.locator('[data-gas-diagram-practice]'); assert.equal(await panel.evaluate(e=>e.open),false);
    assert(await transfer.evaluate(e=>!!(e.compareDocumentPosition(document.querySelector('[data-gas-diagram-practice]')) & Node.DOCUMENT_POSITION_FOLLOWING)));
    await panel.locator(':scope > summary').focus(); await page.keyboard.press('Enter'); assert(await panel.locator('diagram-practice').isVisible());
   } else {
    const worked=page.locator('.school-worked-example').filter({hasText:'Follow oxygen from a breath to a muscle'});
    assert(await worked.evaluate(e=>{
      const first=document.querySelector('#catchup-q1').closest('[data-catchup-check]');
      const second=document.querySelector('#catchup-q2').closest('[data-catchup-check]');
      return !!(first.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING) && !!(e.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING);
    }));
   }
   await page.reload(); assert.equal(await transfer.getByLabel('Your answer').inputValue(),`Draft ${id}`);
   await comparison.locator('summary').focus(); await page.keyboard.press('Enter'); assert.equal(await comparison.evaluate(e=>e.open),true);
   await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Revise',exact:true}).click();
   await page.getByRole('button',{name:'Reteach',exact:true}).click(); await page.getByRole('button',{name:'Return to question',exact:true}).first().click();
   await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Learn',exact:true}).click();
   assert.equal(await transfer.getByLabel('Your answer').inputValue(),`Draft ${id}`);
   if(id==='gas') {
    for(const suffix of ['#activity-syringe','&activity=syringe']){await page.goto(base+path+suffix);assert.equal(await page.locator('[data-gas-diagram-practice]').evaluate(e=>e.open),true);assert(await page.locator('diagram-practice[topic=syringe]').isVisible());}
   }
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  }
  assert.deepEqual(errors,[]); await page.close();
 }
 console.log('Nutrition, gas pressure and The Body: teaching, checks, support, review, routes and drafts passed at 320 and 1280 px.');
} finally {await browser.close(); await new Promise(resolve=>server.close(resolve));}
