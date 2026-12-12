import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
const executablePath=process.env.CHROMIUM_PATH || (!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);
const browser=await chromium.launch({headless:true,...(executablePath?{executablePath}:{})});
try {
 for(const width of [390,1280]) {
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
  await page.route(/^https:\/\/(fonts|www\.youtube)/,route=>route.abort());
  const errors=[]; page.on('pageerror',e=>errors.push(e.message));
  for(const [id,diagram,label] of [['separating-techniques','filtration','Filter paper'],['electricity','circuits','Switch']]) {
   const path=`${base}/ks3/lesson/?topic=${id}&guided=1`;
   await page.goto(path);
   const transfer=page.locator('[data-ks3-transfer]');
   const extra=page.locator('details').filter({has:page.locator('summary:text-is("More practice (optional)")')});
   assert(await transfer.isVisible());
   assert(await transfer.evaluate(el=>!!(el.compareDocumentPosition(document.querySelector('summary') && [...document.querySelectorAll('summary')].find(s=>s.textContent==='More practice (optional)')) & Node.DOCUMENT_POSITION_FOLLOWING)));
   assert.equal(await extra.evaluate(e=>e.open),false);
   const compare=transfer.locator('details').filter({has:page.locator('summary:text-is("Compare your answer")')});
   assert.equal(await compare.evaluate(e=>e.open),false);
   await transfer.getByLabel('Your answer').fill(`Saved ${id}`);
   const cards=page.locator('.ks3-lesson [data-catchup-check]:not(details *)');
   for(const card of await cards.all()) {
    await card.locator('button[data-feedback]:not([data-correct])').first().focus(); await page.keyboard.press('Enter');
    await card.getByRole('button',{name:'Check',exact:true}).click(); assert((await card.locator('.ks3-feedback').innerText()).length>0);
    await card.locator('summary').filter({hasText:/^Hint$/}).focus(); await page.keyboard.press('Enter');
    assert.equal(await card.locator('summary').filter({hasText:/^Show answer$/}).isVisible(),false);
    await card.getByRole('link',{name:/^Reteach/}).click();
    await card.locator('button[data-correct]').click(); await card.getByRole('button',{name:'Check',exact:true}).click();
   }
   await extra.locator(':scope > summary').focus(); await page.keyboard.press('Enter'); assert.equal(await extra.evaluate(e=>e.open),true);
   const task=page.locator(`diagram-practice[topic="${diagram}"] details`).first();
   await task.locator('summary').focus(); await page.keyboard.press('Enter');
   await task.getByRole('button',{name:label,exact:true}).click(); await task.locator('[data-target="A"]').click();
   assert.match(await task.locator('.dp-placements').innerText(),new RegExp(`A · ${label}`));
   if(id==='separating-techniques') {
    const order=page.locator('[data-separation-order]');
    await order.locator('[data-order-card="0"]').focus(); await page.keyboard.press('Enter');
    await order.locator('[data-order-place]').first().press('Enter');
    assert.match(await order.locator('[data-order-position]').first().innerText(),/Pour the mixture/);
   }
   await page.reload(); assert.equal(await transfer.getByLabel('Your answer').inputValue(),`Saved ${id}`);
   assert.equal(await compare.evaluate(e=>e.open),false);
   await extra.locator(':scope > summary').click(); await task.locator('summary').click();
   assert.match(await task.locator('.dp-placements').innerText(),new RegExp(`A · ${label}`));
   if(id==='separating-techniques') assert.match(await page.locator('[data-separation-order] [data-order-position]').first().innerText(),/Pour the mixture/);
   await compare.locator('summary').focus(); await page.keyboard.press('Enter'); assert.equal(await compare.evaluate(e=>e.open),true);
   await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Revise',exact:true}).click();
   await page.getByRole('button',{name:'Reteach',exact:true}).click();
   await page.getByRole('button',{name:'Return to question',exact:true}).first().click();
   await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Learn',exact:true}).click();
   assert.equal(await transfer.getByLabel('Your answer').inputValue(),`Saved ${id}`);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
   await page.goto(`${path}#activity-${diagram}`);
   assert.equal(await extra.evaluate(e=>e.open),true,`${id}: direct hash opens practice`);
   assert(await page.locator(`diagram-practice[topic="${diagram}"]`).isVisible());
   await page.goto(`${path}&activity=${diagram}`);
   assert.equal(await extra.evaluate(e=>e.open),true,`${id}: direct activity query opens practice`);
   await page.goto(path);
   await page.evaluate(name => { location.hash = `activity-${name}`; },diagram);
   await page.waitForFunction(() => document.querySelector('details:has(diagram-practice)')?.open);
  }
  assert.deepEqual(errors,[]); await page.close();
 }
 console.log('Separating techniques and electricity: independent writing, optional practice, keyboard, retry and saved-state journeys passed at 390 and 1280 px.');
} finally {await browser.close();await new Promise(resolve=>server.close(resolve));}
