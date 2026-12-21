import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
import {findQuestion,checkQuestionReturns} from './alevel-pairs-route-checks.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
async function audit(page,scope){
 await page.addScriptTag({content:axe.source});
 assert.deepEqual(await page.evaluate(async scope=>(await window.axe.run(scope,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})),scope),[]);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
}
const app=base+'/alevel/';
try{for(const width of [320,1280]){
 const p=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'}),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.clock.install();
 const pilot=p.locator('#glucose-evidence-pilot');
 await p.goto(app+'#topic-a6');
 const card=p.locator('.concept').filter({has:p.locator('h3 a[href="#catchup-a6-glucose"]')});
 assert.equal(await card.getByRole('link',{name:/^Challenge/}).getAttribute('href'),'#challenge-a6-glucose');
 assert.equal(await card.getByRole('link',{name:/^Independent Practice/}).getAttribute('href'),'/alevel/independent-practice/glucose-evidence/');
 await card.getByRole('link',{name:/^Challenge/}).click();await pilot.getByRole('heading',{name:'Read the table',exact:true}).waitFor();
 assert(!/in development/i.test(await pilot.innerText()));
 const rows=await pilot.locator('tbody tr').evaluateAll(rs=>rs.map(r=>[...r.children].map(c=>Number(c.textContent))));
 assert.deepEqual(rows,[[0,5,5,10],[30,8,12,50],[120,5,10,12]]);
 assert.equal(rows[2][2]-rows[0][2],5);
 const tasks=await p.evaluate(()=>window.ALevelGlucoseEvidence.tasks);
 assert.equal(tasks['glucose-compare'].answer,String(rows[2][2]-rows[0][2]));
 await pilot.getByRole('button',{name:'Hint',exact:true}).press('Enter');assert.equal(await pilot.getByRole('button',{name:/Show answer/}).count(),0);
 await p.clock.fastForward(10001);await pilot.getByRole('button',{name:/Show answer/}).press('Enter');assert.match(await pilot.locator('.osm-hints').innerText(),/10 − 5/);await p.clock.resume();
 await pilot.getByRole('radio',{name:'10 mmol dm⁻³',exact:true}).check();await pilot.getByRole('button',{name:'Check answer',exact:true}).press('Enter');assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'retry');
 await pilot.getByRole('button',{name:'Try again',exact:true}).press('Enter');assert(await pilot.getByRole('radio',{name:'10 mmol dm⁻³',exact:true}).isChecked());
 await pilot.getByRole('radio',{name:'5 mmol dm⁻³',exact:true}).check();await pilot.getByRole('button',{name:'Check answer',exact:true}).press('Enter');assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'correct');
 await pilot.getByRole('link',{name:/Continue: Where does insulin come from/}).press('Enter');await pilot.getByRole('heading',{name:'Where does insulin come from?',exact:true}).waitFor();await pilot.getByRole('radio',{name:/^β cells/}).check();await pilot.getByRole('button',{name:'Check answer',exact:true}).press('Enter');
 await pilot.getByRole('link',{name:/Continue: Effect of insulin on muscle/}).press('Enter');await pilot.getByRole('heading',{name:'Effect of insulin on muscle',exact:true}).waitFor();
 const uptake=await pilot.locator('tbody tr').evaluateAll(rs=>rs.map(r=>[...r.querySelectorAll('td')].map(c=>Number(c.textContent))));assert.deepEqual(uptake.map(r=>r[1]-r[0]),[6,2]);
 await pilot.getByRole('textbox').fill('6');await pilot.getByRole('button',{name:'Check answer',exact:true}).press('Enter');assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'correct');
 await pilot.getByRole('link',{name:/Continue: Explain the increase/}).press('Enter');await pilot.getByRole('heading',{name:'Explain the increase',exact:true}).waitFor();
 await pilot.locator('textarea').fill('Increases of 6 and 2; insulin adds GLUT4 carriers.');await pilot.getByRole('button',{name:'Review answer',exact:true}).press('Enter');assert.match(await pilot.locator('.osm-criteria').innerText(),/GLUT4/);
 await pilot.getByRole('link',{name:'Learn',exact:true}).press('Enter');await p.locator('a[href="#challenge-a6-glucose?task=glucose-explain"]').first().press('Enter');assert.match(await pilot.locator('textarea').inputValue(),/Increases of 6 and 2/);assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'review');
 await p.reload();assert.match(await pilot.locator('textarea').inputValue(),/Increases of 6 and 2/);assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'review');
 await p.goto(app+'#challenge-a6-glucose?task=glucose-ratio');await pilot.getByRole('heading',{name:'Compare the responses',exact:true}).waitFor();await pilot.getByRole('textbox').fill('33');await pilot.getByRole('button',{name:'Check answer',exact:true}).press('Enter');assert.match(await pilot.locator('.osm-feedback').innerText(),/2\s*(?:÷\s*)?6/);
 await pilot.getByRole('link',{name:/Continue: Evaluate the claim/}).press('Enter');await pilot.getByRole('heading',{name:'Evaluate the claim',exact:true}).waitFor();assert.match(await pilot.innerText(),/Challenge · 8 of 11/);assert.doesNotMatch(await pilot.innerText(),/diabetes/i);await pilot.locator('textarea').fill('Receptors were not measured.');await pilot.getByRole('button',{name:'Review answer',exact:true}).press('Enter');assert.match(await pilot.locator('.osm-criteria').innerText(),/receptors were not measured/);
 await audit(p,'#glucose-evidence-pilot');await p.screenshot({path:`/tmp/glucose-challenge-${width}.png`,fullPage:true});
 await p.goto(app+'#challenge-a6-glucose?task=glucose-compare');await pilot.getByRole('heading',{name:'Read the table',exact:true}).waitFor();const region=pilot.getByRole('region',{name:'Meal response data'});await region.focus();if(width===320){await p.keyboard.press('ArrowRight');await p.waitForFunction(()=>document.querySelector('[aria-label="Meal response data"]').scrollLeft>0);}
 await p.goto(app+'#topic-a6');await p.evaluate(()=>sessionStorage.clear());await p.reload();await findQuestion(p,app+'#lesson-a6-glucose',p.locator('#qf legend').filter({hasText:'From GCSE: which hormone lowers the blood glucose concentration?'}));
 await checkQuestionReturns(p,{answer:()=>p.locator('#qf').getByText('Adrenaline',{exact:true}).locator('..').locator('input').check(),readAnswer:()=>p.locator('#qf input:checked').inputValue(),detours:[async()=>{
  await p.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Challenge',exact:true}).press('Enter');await pilot.getByRole('heading',{name:'Read the table',exact:true}).waitFor();await pilot.getByRole('link',{name:'Learn',exact:true}).press('Enter');await p.locator('a[href="#challenge-a6-glucose?task=glucose-compare"]').first().press('Enter');await pilot.getByRole('heading',{name:'Read the table',exact:true}).waitFor();await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');await p.waitForURL('**/#lesson-a6-glucose');
 }]});
 await p.goto(app+'#challenge-a6-glucose?task=glucose-design');
 await pilot.getByRole('heading',{name:'Distinguish explanations',exact:true}).waitFor();
 await pilot.locator('textarea').fill('Measure membrane carriers independently of uptake.');
 await p.reload();
 assert.equal(await pilot.locator('textarea').inputValue(),'Measure membrane carriers independently of uptake.');
 await p.goto(base+'/alevel/independent-practice/glucose-evidence/');assert.equal(await p.locator('.question').count(),9);assert.equal(await p.locator('.question details[open]').count(),0);
 const numbers=await p.locator('table tbody').evaluateAll(bs=>bs.map(b=>[...b.querySelectorAll('tr')].map(r=>[...r.children].map(c=>c.textContent.trim()))));
 assert.equal(((+numbers[0][1][1]-+numbers[0][2][1])/+numbers[0][1][1]*100).toFixed(1),'37.5');assert.equal(((+numbers[0][1][2]-+numbers[0][2][2])/+numbers[0][1][2]*100).toFixed(1),'14.3');
 const slope=(+numbers[2][2][1])/(+numbers[2][2][0]);assert.equal(slope,0.08);assert(Math.abs(0.28/slope-3.5)<1e-10);assert.equal(Math.round(0.28/slope*4),14);
 for(let n=1;n<=9;n++){await p.locator(`#question-${n} summary`).press('Enter');assert(await p.locator(`#question-${n} details`).getAttribute('open')!==null);}
 assert.equal(await p.locator('.model-points-check').count(),9,'each answer has model points to tick');assert.equal(await p.locator('.model-answer').count(),9,'each answer has a set-out model answer');assert.equal(await p.locator('#question-3 .model-points-group').count(),2,'two-part questions separate their points');assert((await p.locator('#question-1 .model-answer .working').count())>=2,'calculations are set out as working');await p.locator('#question-4 .model-points-check input').first().check();assert.match(await p.locator('#question-4 .model-points-result').innerText(),/You ticked 1 of 6\..*site has not marked/);await p.locator('#question-4 .model-points-check input').first().uncheck();
 assert.match(await p.locator('#question-5 details').innerText(),/does not|not established/);assert.match(await p.locator('#question-8 details').innerText(),/method,.*standards|own standards/);
 await audit(p,'main');await p.screenshot({path:`/tmp/glucose-assignment-${width}.png`,fullPage:true});
 assert.deepEqual(errors,[]);await p.close();
 }
 const blocked=await browser.newPage({viewport:{width:320,height:850}});
 await blocked.addInitScript(()=>{Storage.prototype.setItem=function(){throw new Error('unavailable');};});
 await blocked.goto(app+'#challenge-a6-glucose?task=glucose-explain');
 const noSave=blocked.locator('#glucose-evidence-pilot');
 await noSave.locator('textarea').fill('My draft remains on this page.');
 await noSave.getByRole('button',{name:'Review answer',exact:true}).press('Enter');
 assert.match(await noSave.locator('.osm-storage').innerText(),/on this page only|could not be saved/);
 assert.equal(await noSave.locator('textarea').inputValue(),'My draft remains on this page.');
 await blocked.close();
 console.log('Glucose evidence passed: arithmetic, all tasks, support, keyboard, self-review, reload, checked returns, scoped axe and 320/1280px.');
}finally{await browser.close();await new Promise(r=>server.close(r));}
