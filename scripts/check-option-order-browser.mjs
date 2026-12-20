import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic({resume:true});
const browser=await chromium.launch();
mkdirSync('docs/reviews/mcq-presentation',{recursive:true});
try {
 for(const width of [320,1280]) {
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  for(const [course,fn] of [['gcse','optOrder'],['alevel','orderOpts']]) {
   await page.route('**/'+course+'/', async route => {
    const response=await route.fetch();
    const source=await response.text();
    await route.fulfill({response,body:source.replace('function optHTML(', 'window.__orderTest={order:'+fn+',render:optHTML};function optHTML(')});
   });
   await page.goto(base+'/'+course+'/');
   assert.deepEqual(await page.evaluate(()=>window.__orderTest.order(['Sample 10','Sample 2','Sample 1'],false)),[2,1,0]);
   assert.deepEqual(await page.evaluate(course=>window.__orderTest.order(['10 mm','2 mm','5 mm','Neither'],course==='alevel'),course),[1,2,0,3]);
   const labels=['2 × 10^-3 m','1 mm','0.01 m','500 µm'];
   assert.deepEqual(await page.evaluate(({fn,labels})=>window.__orderTest.order(labels),{fn,labels}),[3,1,0,2]);
   // Use the actual course's option renderer, not a test-only HTML implementation.
   await page.evaluate(labels=>{
    const main=document.querySelector('main');
    main.innerHTML='<h1>Length comparison</h1><form id="order-fixture">'+window.__orderTest.render('length',labels,false)+'</form>';
   },labels);
   const inputs=page.locator('#order-fixture input');
   assert.deepEqual(await inputs.evaluateAll(es=>es.map(e=>+e.value)),[3,1,0,2]);
   await inputs.first().focus();await page.keyboard.press('Space');
   assert.equal(await inputs.first().isChecked(),true);
   const accessible=await page.locator('#order-fixture').ariaSnapshot();
   assert(accessible.includes('radio')&&accessible.includes('500'));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.screenshot({animations:"disabled",path:`docs/reviews/mcq-presentation/${course}-${width}.png`});
   await page.goto(base+'/'+course+'/#lesson-'+(course==='gcse'?'b1-cells':'a1-replication'));
   await page.locator('#qf input[type=radio]').first().waitFor();
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.screenshot({animations:"disabled",path:`docs/reviews/mcq-presentation/${course}-live-${width}.png`});
  }
  await page.goto(base+'/human-biology/');
  assert.equal(await page.evaluate(()=>typeof NarajosOptionOrder.natural),'function');
  assert.deepEqual(errors,[]);
  await page.close();
 }
 console.log('Desktop/320px: real course renderers, original input indices, keyboard choice, accessible names and reflow passed.');
} finally {await browser.close();server.close();}
