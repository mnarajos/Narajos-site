import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {checkQuestionReturns} from './alevel-pairs-route-checks.mjs';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
try{for(const width of [320,1280]){
const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
await page.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
await page.clock.install();
const go=async task=>{const hash='#challenge-a2-micro?task='+task;if(page.url().startsWith(base+'/alevel/'))await page.evaluate(hash=>new Promise(resolve=>{if(location.hash===hash){resolve();return;}addEventListener('hashchange',()=>resolve(),{once:true});location.hash=hash;}),hash);else await page.goto(base+'/alevel/'+hash);await page.locator('#osm-task-heading').waitFor();};
await go('calibrate');const host=page.locator('#microscopy-evidence');
await page.clock.fastForward(10001);await host.getByRole('button',{name:'Hint',exact:true}).click();await page.clock.fastForward(10001);await host.getByRole('button',{name:/Show answer/}).click();assert.match(await host.innerText(),/50\s*(?:÷\s*)?20/);await host.getByRole('textbox').fill('900');await host.getByRole('button',{name:'Check answer'}).click();assert.match(await host.locator('.osm-feedback').innerText(),/calibration/);
await host.getByRole('button',{name:'Try again'}).click();assert.equal(await host.getByRole('textbox').inputValue(),'900');await host.getByRole('textbox').fill('45');await host.getByRole('button',{name:'Check answer'}).click();assert.match(await host.locator('.osm-feedback').innerText(),/2.5 µm/);
await page.reload();await host.locator('.osm-feedback').waitFor();assert.equal(await host.getByRole('textbox').inputValue(),'45');
await go('objective');await host.getByRole('textbox').fill('20/25 = 0.8 micrometres per division; 56 divisions is 44.8 micrometres.');await host.getByRole('button',{name:'Review answer'}).click();assert.match(await host.locator('.osm-criteria').innerText(),/eyepiece unit represents 0\.8 µm/);
await go('scale');assert.equal(await host.getByRole('img',{name:'Cell image and scale bar'}).count(),1);await host.getByRole('textbox').fill('27');await host.getByRole('button',{name:'Check answer'}).click();assert.match(await host.locator('.osm-feedback').innerText(),/450\s*(?:÷\s*)?200/);
await page.screenshot({path:`/tmp/microscopy-scale-${width}.png`,fullPage:true});
await go('resolution');await host.locator('input[type=radio][value="both"]').check();await host.getByRole('button',{name:'Check answer'}).click();assert.match(await host.locator('.osm-feedback').innerText(),/smaller limit/);await host.getByRole('button',{name:'Try again'}).click();await host.locator('input[type=radio][value="e"]').check();await host.getByRole('button',{name:'Check answer'}).click();assert.match(await host.locator('.osm-feedback').innerText(),/0.08 µm/);
await go('microscope');assert.match(await host.innerText(),/Challenge · 1 of 7/);await host.getByRole('radio',{name:/The TEM/}).check();await host.getByRole('button',{name:'Check answer'}).click();assert.match(await host.locator('.osm-feedback').innerText(),/0\.025 µm/);await go('magnification');await host.getByRole('textbox').fill('15000');await host.getByRole('button',{name:'Check answer'}).click();assert.match(await host.locator('.osm-feedback').innerText(),/15,000/);await go('evaluate');await host.getByRole('textbox').fill('Images show sampled structure, not ATP synthesis. Repeat independent preparations and measure ATP production with matched controls.');await host.getByRole('button',{name:'Review answer'}).click();assert.match(await host.innerText(),/ATP is also used/);
await page.addScriptTag({content:axe.source});const violations=await page.evaluate(async()=>(await axe.run('#microscopy-evidence',{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(x=>x.id));assert.deepEqual(violations,[]);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
await page.screenshot({path:`/tmp/microscopy-review-${width}.png`,fullPage:true});
// Keep real navigation restoration separate from the accelerated support clock.
const returnPage=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
try{await returnPage.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
await returnPage.goto(base+'/alevel/#lesson-a2-micro');await returnPage.locator('#qf').waitFor();
await checkQuestionReturns(returnPage,{answer:async()=>{await returnPage.locator('#qf input[type=radio]').first().check();},readAnswer:()=>returnPage.locator('#qf input[type=radio]:checked').getAttribute('value'),detours:[async()=>{await returnPage.evaluate(()=>new Promise(resolve=>{addEventListener('hashchange',()=>resolve(),{once:true});location.hash='challenge-a2-micro?task=scale';}));await returnPage.locator('#microscopy-evidence').waitFor();const changed=returnPage.evaluate(()=>new Promise(resolve=>addEventListener('hashchange',()=>resolve(),{once:true})));await returnPage.getByRole('link',{name:'Return to your question',exact:true}).click();await changed;}]});
}finally{await returnPage.close();}
await page.close();console.log(width,'seven tasks, wrong/correct/retry/reload, written review, scale diagram and axe passed');
}}finally{await browser.close();server.close();}
