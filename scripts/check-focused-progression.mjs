import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||(existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),headless:true,args:['--no-sandbox']});
try{
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/teacher/');
 assert.equal(await page.title(),'Retrieval questions | Narajos Keystone');
 await page.getByRole('button',{name:'Year 11',exact:true}).click();
 await page.getByRole('button',{name:'MWB quiz',exact:true}).click();
 assert.equal(await page.locator('#lesson').inputValue(),'fq-bond');
 const questions=()=>page.locator('#qlist .txt').allTextContents();
 const short=await questions();assert.equal(short.length,5);
 let previous=short;
 for(const length of [10,15,20]){
  await page.selectOption('#quiz-count',String(length));const next=await questions();
  assert.equal(next.length,length);assert(previous.every(q=>next.includes(q)),'Increasing length must retain existing questions');previous=next;
 }
 assert(await page.locator('#donow-settings').isHidden());
 assert(await page.locator('#newset').isHidden());
 assert.equal(await page.locator('#purpose-settings').evaluate(e=>e.open),false);

 await page.locator('#qlist input').first().uncheck();
 await page.selectOption('#quiz-count','15');await page.selectOption('#quiz-count','20');
 assert.equal(await page.locator('#qlist input').first().isChecked(),false,'Keep teacher exclusions when extending');
 await page.locator('#qlist input').first().check();
 const long=await questions();assert.equal(long.length,20);assert.equal(new Set(long).size,20);
 assert.equal(short[0],long[0]);assert.equal(short.at(-1),long.at(-1));
 assert(short.every(q=>long.includes(q)));
 await page.reload();assert.equal((await questions()).length,20);assert.equal(await page.locator('#quiz-count').inputValue(),'20');
 await page.locator('#saved-sets summary').click();
 await page.fill('#set-name','Bonding <script>');await page.click('#save-set');
 assert.match(await page.locator('#saved-status').textContent(),/Saved/);
 const saved=await page.locator('#saved-set').inputValue();assert(saved);
 await page.selectOption('#lesson','fq-cp1');assert.equal((await questions()).length,20);
 await page.getByRole('button',{name:'Start MWB quiz',exact:true}).click();assert(await page.locator('#stage').evaluate(e=>e.classList.contains('open')));assert.equal(await page.evaluate(()=>R.timer),null,'Quiz defaults to teacher-paced presentation');
 await page.getByRole('button',{name:'Close',exact:true}).click();
 await page.selectOption('#saved-set',saved);await page.click('#load-set');
 assert.equal(await page.locator('#lesson').inputValue(),'fq-bond');assert.equal((await questions()).length,20);
 assert.equal(await page.locator('#saved-set option').count(),2);
 await page.reload();assert.equal(await page.locator('#saved-set option').count(),2);
 await page.getByText('Presentation timing',{exact:true}).click();await page.check('#quiz-timed');
 await page.click('#start');assert.notEqual(await page.evaluate(()=>R.timer),null);await page.click('#close');

 for(const year of [12,13]){
  await page.getByRole('button',{name:`Year ${year} · A-level Biology`,exact:true}).click();
  const keys=await page.locator('#lesson option').evaluateAll(os=>os.map(o=>o.value));assert.equal(keys.length,4);
  for(const key of keys){await page.selectOption('#lesson',key);assert.equal((await questions()).length,6);assert.match(await page.locator('#quiz-availability').textContent(),/6 of 20/);}
 }
 await page.setViewportSize({width:375,height:812});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await page.getByRole('button',{name:'Year 11',exact:true}).click();
 await page.locator('#quiz-sources summary').click();
 await page.locator('#source-list input[value="c1"]').press('Space');
 assert(await page.locator('#source-list input[value="c1"]').isChecked());
 let mixed=await page.evaluate(()=>sugg.map(q=>q.l));
 assert.deepEqual([...new Set(mixed)].sort(),['c1','fq-bond']);
 const initialMixed=await questions();
 await page.reload();assert.equal(await page.locator('#source-count').textContent(),'· 2 selected');
 assert.deepEqual(await questions(),initialMixed);
 await page.locator('#quiz-sources summary').click();await page.fill('#source-search','bonding');
 assert(await page.locator('#source-list input[value="c1"]').isHidden());
 await page.fill('#source-search','');
 await page.locator('#source-list input[value="fq-bond"]').uncheck();
 assert((await page.evaluate(()=>sugg.map(q=>q.l))).every(k=>k==='c1'));
 await page.locator('#source-list input[value="c1"]').click();
 assert(await page.locator('#source-list input[value="c1"]').isChecked(),'Prevent removing final source');
 await page.locator('#source-list input[value="fq-bond"]').check();
 await page.locator('#saved-sets summary').click();await page.fill('#set-name','Mixed sources');await page.click('#save-set');
 const mixedSaved=await page.locator('#saved-set').inputValue();
 await page.selectOption('#lesson','fq-cp1');assert.equal(await page.locator('#source-count').textContent(),'· 1 selected');
 await page.selectOption('#saved-set',mixedSaved);await page.click('#load-set');
 assert.equal(await page.locator('#source-count').textContent(),'· 2 selected');
 assert.deepEqual([...new Set(await page.evaluate(()=>sugg.map(q=>q.l)))].sort(),['c1','fq-bond']);
 await page.screenshot({path:'/tmp/focused-quiz-sources.png',fullPage:true});
 await page.click('#reset-sources');assert.equal(await page.locator('#source-count').textContent(),'· 1 selected');
 assert((await page.evaluate(()=>sugg.map(q=>q.l))).every(k=>k==='fq-bond'));
 const blocked=await browser.newPage();
 await blocked.addInitScript(()=>{Storage.prototype.setItem=function(){throw new Error('Storage disabled');};});
 await blocked.goto(base+'/teacher/');await blocked.locator('#saved-sets summary').click();
 await blocked.fill('#set-name','Test');await blocked.click('#save-set');
 assert.match(await blocked.locator('#saved-status').textContent(),/Could not save/);assert(await blocked.locator('#draft-status').isVisible());await blocked.close();
 assert.deepEqual(errors,[]);console.log('Retrieval questions progression checks passed: lengths, scope, all Biology topics, restore, presentation and mobile overflow.');
}finally{await browser.close();server.close();}
