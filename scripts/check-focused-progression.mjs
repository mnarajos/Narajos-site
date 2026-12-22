import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||(existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),headless:true,args:['--no-sandbox']});
try{
 const page=await browser.newPage({viewport:{width:375,height:812}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/teacher/');
 // One set-up for both activities: Year and Topic stay in view; other topics sit behind Add topics.
 assert(await page.locator('#year-step').isVisible());assert(await page.locator('#lesson-step').isVisible());
 assert.equal(await page.locator('#courses').count(),0);
 await page.locator('#quiz-sources summary').click();
 assert(await page.locator('#source-list input[value="fq-bond"]').isChecked());
 assert((await page.evaluate(()=>sugg.map(q=>q.l))).every(k=>k==='fq-bond'));
 const original=await page.locator('#qlist .txt').allTextContents();
 await page.click('#quiz-count [data-v="10"]');
 const extended=await page.locator('#qlist .txt').allTextContents();assert(original.every(q=>extended.includes(q)));
 await page.locator('#qlist input').first().uncheck();await page.click('#quiz-count [data-v="15"]');assert(!(await page.locator('#qlist input').first().isChecked()));
 await page.locator('#qlist input').first().check();await page.click('#quiz-count [data-v="10"]');
 await page.check('#include-related');
 assert((await page.evaluate(()=>sugg.map(q=>q.l))).includes('c1'));
 assert.match(await page.locator('#related-help').textContent(),/Atomic structure/);
 await page.uncheck('#include-related');
 assert((await page.evaluate(()=>sugg.map(q=>q.l))).every(k=>k==='fq-bond'));
 await page.locator('#source-list input[value="c1"]').check();
 assert.deepEqual([...new Set(await page.evaluate(()=>sugg.map(q=>q.l)))].sort(),['c1','fq-bond']);
 await page.reload();await page.locator('#quiz-sources summary').click();assert(await page.locator('#source-list input[value="c1"]').isChecked());
 await page.locator('#saved-sets summary').click();await page.fill('#set-name','Mixed quiz');await page.click('#save-set');
 const saved=await page.locator('#saved-set').inputValue();assert(saved);
 await page.getByRole('button',{name:'Year 7',exact:true}).click();
 await page.selectOption('#saved-set',saved);await page.click('#load-set');assert(await page.locator('#source-list input[value="c1"]').isChecked());
 await page.click('#start');assert.equal(await page.evaluate(()=>R.timer),null);await page.click('#close');

 await page.getByRole('button',{name:'Year 12 · A-level Biology',exact:true}).click();
 assert(await page.locator('#source-list input[value="fq-a1"]').count());assert(await page.locator('#source-list input[value="fq-a8"]').count());
 await page.locator('#source-list input[value="fq-a8"]').check();
 await page.reload();await page.locator('#quiz-sources summary').click();assert(await page.locator('#source-list input[value="fq-a8"]').isChecked());
 await page.getByRole('button',{name:'Year 7',exact:true}).click();assert(await page.locator('#source-list input').count()>0);
 await page.getByRole('button',{name:'Do Now',exact:true}).click();assert(await page.locator('#year-step').isVisible());

 // Each year group reopens on its own last topic.
 await page.getByRole('button',{name:'Year 10',exact:true}).click();await page.selectOption('#lesson','r6');
 await page.getByRole('button',{name:'Year 8',exact:true}).click();await page.getByRole('button',{name:'Year 10',exact:true}).click();
 assert.equal(await page.locator('#lesson').inputValue(),'r6');
 // Folded options show their state and can be reset.
 await page.getByRole('button',{name:'Remember only',exact:true}).click();assert((await page.evaluate(()=>sugg.filter(q=>!q.gen).map(q=>q.ty))).every(t=>t==='R'));
 await page.locator('#options summary').click();await page.click('#know [data-v="older"]');assert.match(await page.locator('#options-count').textContent(),/1 changed/);
 await page.click('#reset-options');assert.equal(await page.locator('#options-count').textContent(),'');assert.equal(await page.evaluate(()=>S.types.length),4);
 // On the board a clicker (Page Down) moves one step on, once.
 await page.click('#start');await page.keyboard.press('PageDown');
 assert.match(await page.locator('#where').textContent(),/answers|Question 1/);await page.keyboard.press('Escape');assert(!(await page.locator('#stage').evaluate(e=>e.classList.contains('open'))));
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);
 console.log('Topic selection, related questions, courses, recovery and mobile checks passed.');
}finally{await browser.close();server.close();}
