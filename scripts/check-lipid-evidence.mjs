import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
import {readPracticeContent} from './independent-practice-content.mjs';
import {checkQuestionReturns} from './alevel-pairs-route-checks.mjs';
const {server,base}=await servePublic();const browser=readPracticeContent(await chromium.launch());
try{for(const width of [320,1280]){
const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});await page.clock.install();
await page.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
const go=async task=>{const hash='#challenge-a3-absorption?task='+task;if(page.url().startsWith(base+'/alevel/'))await page.evaluate(hash=>new Promise(resolve=>{if(location.hash===hash){resolve();return;}addEventListener('hashchange',()=>resolve(),{once:true});location.hash=hash;}),hash);else await page.goto(base+'/alevel/'+hash);await page.locator('#osm-task-heading').waitFor();};const host=page.locator('#lipid-evidence');
await go('hydrolysis');await host.locator('input[type=radio][value="cells"]').check();await host.getByRole('button',{name:'Check answer'}).click();assert.match(await host.locator('.osm-feedback').innerText(),/epithelial cells are absent/);await host.getByRole('button',{name:'Try again'}).click();await host.locator('input[type=radio][value="bonds"]').check();await host.getByRole('button',{name:'Check answer'}).click();assert.match(await host.locator('.osm-feedback').innerText(),/hydrolys/i);
await go('calculate');await page.clock.fastForward(10001);await host.getByRole('button',{name:'Hint',exact:true}).click();await page.clock.fastForward(10001);await host.getByRole('button',{name:/Show answer/}).click();assert.match(await host.innerText(),/92%/);await host.getByRole('textbox').fill('8');await host.getByRole('button',{name:'Check answer'}).click();assert.match(await host.locator('.osm-feedback').innerText(),/original untreated value/);await host.getByRole('button',{name:'Try again'}).click();await host.getByRole('textbox').fill('92');await host.getByRole('button',{name:'Check answer'}).click();await page.reload();await host.locator('.osm-feedback').waitFor();assert.equal(await host.getByRole('textbox').inputValue(),'92');
await go('ratio');assert.deepEqual(await host.locator('tbody tr').evaluateAll(rows=>rows.map(r=>Number(r.querySelector('td').textContent))),[1.5,4.5]);await host.getByRole('textbox').fill('3');await host.getByRole('button',{name:'Check answer'}).click();assert.match(await host.locator('.osm-feedback').innerText(),/4\.5\s*(?:÷\s*)?1\.5/);
await go('evaluate');assert.match(await host.innerText(),/Challenge · 8 of 11/);
assert.deepEqual(await host.locator('tbody tr').evaluateAll(rows=>rows.map(r=>[...r.querySelectorAll('td')].map(c=>Number(c.textContent)))),[[5.8,3.0],[52,34]]);
await page.screenshot({path:`/tmp/lipid-data-${width}.png`,fullPage:true});
for(const [id,expected] of [['route',/Golgi apparatus/],['ors',/osmosis/],['evaluate',/2\.2 kg/]]){await go(id);await host.getByRole('textbox').fill('A short answer to review against the mark points.');await host.getByRole('button',{name:'Review answer'}).click();assert.match(await host.locator('.osm-criteria').innerText(),expected);}
await host.getByRole('link',{name:'Continue: Locate a possible limitation',exact:true}).press('Enter');
await host.getByRole('heading',{name:'Locate a possible limitation',exact:true}).waitFor();
await host.getByRole('textbox').fill('Treatment Y leaves more label inside the cells.');
await page.reload();
assert.match(await host.getByRole('textbox').inputValue(),/Treatment Y leaves more label/);
await page.addScriptTag({content:axe.source});assert.deepEqual(await page.evaluate(async()=>(await axe.run('#lipid-evidence',{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id)),[]);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
// Test restoration with real navigation, independently of accelerated support timing.
const returnPage=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
try{await returnPage.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
await returnPage.goto(base+'/alevel/#lesson-a3-absorption');await returnPage.locator('#qf').waitFor();await checkQuestionReturns(returnPage,{/* A pointer click on a correct answer checks it automatically; keyboard selection does not. */answer:async()=>{await returnPage.locator('#qf input[type=radio]').first().focus();await returnPage.keyboard.press('Space');},readAnswer:()=>returnPage.locator('#qf input[type=radio]:checked').getAttribute('value'),detours:[async()=>{await returnPage.evaluate(()=>new Promise(resolve=>{addEventListener('hashchange',()=>resolve(),{once:true});location.hash='challenge-a3-absorption?task=locate';}));await host.waitFor();const changed=returnPage.evaluate(()=>new Promise(resolve=>addEventListener('hashchange',()=>resolve(),{once:true})));await returnPage.getByRole('link',{name:'Return to your question',exact:true}).click();await changed;}]});
}finally{await returnPage.close();}
await page.goto(base+'/alevel/independent-practice/lipid-evidence/');assert.equal(await page.locator('.ip-q').count(),5);const reviews=page.locator('details.answer');assert.equal(await reviews.count(),5);for(let n=0;n<5;n++){const d=reviews.nth(n);await d.locator('summary').press('Enter');assert(await d.evaluate(e=>e.open));assert((await d.locator('.model-points li').count())>=3,'each review has model points to tick');assert.equal(await d.locator('.model-answer').count(),1);}
assert.match(await reviews.nth(1).innerText(),/150%/);assert.match(await reviews.nth(3).innerText(),/75%/);assert.equal(await page.locator('input:not([type=checkbox]),textarea').count(),0);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
await page.screenshot({path:`/tmp/lipid-assignment-${width}.png`,fullPage:true});await page.close();console.log(width,'eight Challenge tasks, five book-work reviews, support, retry/reload, table scrolling and question returns passed');
}}finally{await browser.close();server.close();}
