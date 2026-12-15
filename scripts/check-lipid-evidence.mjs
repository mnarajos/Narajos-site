import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
import {checkQuestionReturns} from './alevel-pairs-route-checks.mjs';
const {server,base}=await servePublic();const browser=await chromium.launch();
try{for(const width of [320,1280]){
const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});await page.clock.install();
await page.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
const go=async task=>{const hash='#challenge-a3-absorption?task='+task;if(page.url().startsWith(base+'/alevel/'))await page.evaluate(hash=>new Promise(resolve=>{if(location.hash===hash){resolve();return;}addEventListener('hashchange',()=>resolve(),{once:true});location.hash=hash;}),hash);else await page.goto(base+'/alevel/'+hash);await page.locator('#osm-task-heading').waitFor();};const host=page.locator('#lipid-evidence');
await go('hydrolysis');await host.getByRole('radio').nth(1).check();await host.getByRole('button',{name:'Check answer'}).click();assert.match(await host.locator('.osm-feedback').innerText(),/cells are absent/);await host.getByRole('button',{name:'Try again'}).click();await host.getByRole('radio').first().check();await host.getByRole('button',{name:'Check answer'}).click();assert.match(await host.locator('.osm-feedback').innerText(),/without epithelial cells/);
await go('calculate');await page.clock.fastForward(10001);await host.getByRole('button',{name:'Hint',exact:true}).click();await page.clock.fastForward(10001);await host.getByRole('button',{name:/Show answer/}).click();assert.match(await host.innerText(),/92%/);await host.getByRole('textbox').fill('8');await host.getByRole('button',{name:'Check answer'}).click();assert.match(await host.locator('.osm-feedback').innerText(),/original untreated/);await host.getByRole('button',{name:'Try again'}).click();await host.getByRole('textbox').fill('92');await host.getByRole('button',{name:'Check answer'}).click();await page.reload();await host.locator('.osm-feedback').waitFor();assert.equal(await host.getByRole('textbox').inputValue(),'92');
await go('locate');
assert.deepEqual(await host.locator('tbody tr').evaluateAll(rows=>rows.map(r=>[...r.querySelectorAll('td')].map(c=>Number(c.textContent)))),[[100,100,100],[8,12,11],[100,180,18]]);
const region=host.getByRole('region',{name:'Simulated treatment results',exact:true});await region.focus();if(width===320){await page.keyboard.press('ArrowRight');await page.waitForFunction(()=>document.querySelector('.lipid-table').scrollLeft>0);}
await page.screenshot({path:`/tmp/lipid-data-${width}.png`,fullPage:true});
for(const [id,expected] of [['locate',/not uniquely identify exocytosis/],['bypass',/micelles before crossing/],['design',/independently prepared biological/]]){await go(id);await host.getByRole('textbox').fill('Compare the measured stages and their controls; the final endpoint alone does not identify a unique mechanism.');await host.getByRole('button',{name:'Review answer'}).click();assert.match(await host.innerText(),expected);}
await page.addScriptTag({content:axe.source});assert.deepEqual(await page.evaluate(async()=>(await axe.run('#lipid-evidence',{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id)),[]);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
// Test restoration with real navigation, independently of accelerated support timing.
const returnPage=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
try{await returnPage.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
await returnPage.goto(base+'/alevel/#lesson-a3-absorption');await returnPage.locator('#qf').waitFor();await checkQuestionReturns(returnPage,{answer:async()=>returnPage.locator('#qf input[type=radio]').first().check(),readAnswer:()=>returnPage.locator('#qf input[type=radio]:checked').getAttribute('value'),detours:[async()=>{await returnPage.evaluate(()=>new Promise(resolve=>{addEventListener('hashchange',()=>resolve(),{once:true});location.hash='challenge-a3-absorption?task=locate';}));await host.waitFor();const changed=returnPage.evaluate(()=>new Promise(resolve=>addEventListener('hashchange',()=>resolve(),{once:true})));await returnPage.getByRole('link',{name:'Return to your question',exact:true}).click();await changed;}]});
}finally{await returnPage.close();}
await page.goto(base+'/alevel/independent-practice/lipid-evidence/');assert.equal(await page.locator('.question').count(),8);for(let n=1;n<=8;n++){const d=page.locator('#question-'+n+' details');await d.locator('summary').press('Enter');assert(await d.evaluate(e=>e.open));assert((await d.locator('div').innerText()).length>160);}
assert.match(await page.locator('#question-2').innerText(),/150%/);assert.match(await page.locator('#question-6').innerText(),/75%/);assert.equal(await page.locator('input,textarea').count(),0);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
await page.screenshot({path:`/tmp/lipid-assignment-${width}.png`,fullPage:true});await page.close();console.log(width,'five Challenge tasks, eight book-work reviews, support, retry/reload, table scrolling and question returns passed');
}}finally{await browser.close();server.close();}
