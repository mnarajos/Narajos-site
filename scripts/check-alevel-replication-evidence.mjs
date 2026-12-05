import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
import {findQuestion,checkQuestionReturns} from './alevel-pairs-route-checks.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
const app=base+'/alevel/';
try{
 for(const width of [320,1280]){
  const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(app+'#topic-a1');
  const card=page.locator('.concept').filter({has:page.locator('h3 a[href="#catchup-a1-replication"]')});
  assert.equal(await card.getByRole('link',{name:/^Challenge/}).getAttribute('href'),'#challenge-a1-replication');
  assert.equal(await card.getByRole('link',{name:/^Independent Practice/}).getAttribute('href'),'/alevel/independent-practice/replication-evidence/');
  await page.goto(app+'#challenge-a1-replication');
  const pilot=page.locator('#replication-evidence-pilot');
  const science=await page.evaluate(()=>window.ALevelReplicationEvidence.tasks);
  assert.equal(science['challenge-third'].answer,2);
  assert.match(science['challenge-first'].model,/Both other models/);
  assert.match(science['challenge-second'].model,/25% heavy and 75% light.*25% heavy/s);
  await pilot.getByRole('heading',{name:'Predict before measuring'}).waitFor();
  await pilot.getByRole('radio',{name:'Separate heavy and light bands'}).focus();await page.keyboard.press('Space');
  await pilot.getByRole('button',{name:'Check answer'}).press('Enter');assert.match(await pilot.locator('.osm-feedback').innerText(),/original heavy molecule remains intact/i);
  await pilot.getByRole('link',{name:/Continue: What does one band show/}).press('Enter');await pilot.getByRole('heading',{name:'What does one band show?',exact:true}).waitFor();
  await pilot.getByRole('radio',{name:/It excludes the specified conservative prediction/}).focus();await page.keyboard.press('Space');await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
  await pilot.getByRole('link',{name:/Continue: Compare the predictions/}).press('Enter');await pilot.getByRole('heading',{name:'Compare the predictions',exact:true}).waitFor();
  await pilot.locator('textarea').fill('Compare predicted bands with both observations.');await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
  assert.match(await pilot.locator('.osm-feedback').innerText(),/50% intermediate and 50% light.*25% heavy and 75% light/is);
  await pilot.getByRole('link',{name:'Learn',exact:true}).press('Enter');await page.locator('a[href="#challenge-a1-replication?task=challenge-second"]').first().press('Enter');
  assert.equal(await pilot.locator('textarea').inputValue(),'Compare predicted bands with both observations.');assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'review');
  await pilot.getByRole('link',{name:/Continue: Predict a later generation/}).press('Enter');await pilot.getByRole('heading',{name:'Predict a later generation',exact:true}).waitFor();await pilot.locator('#osmosis-answer').fill('2');await pilot.getByRole('button',{name:'Check answer'}).press('Enter');assert.match(await pilot.locator('.osm-feedback').innerText(),/two molecules.*six are light/is);
  await pilot.getByRole('link',{name:/Continue: Evaluate the inference/}).press('Enter');await pilot.getByRole('heading',{name:'Evaluate the inference',exact:true}).waitFor();
  await pilot.locator('textarea').fill('Density does not show the arrangement of strands.');await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
  assert.match(await pilot.locator('.osm-feedback').innerText(),/density measures.*not which section or strand is old/is);
  await page.addScriptTag({content:axe.source});let violations=await page.evaluate(async()=>(await window.axe.run('#replication-evidence-pilot',{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(x=>x.id));assert.deepEqual(violations,[]);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  await page.goto(app+'#topic-a1');await page.evaluate(()=>sessionStorage.clear());await page.reload();
  await findQuestion(page,app+'#lesson-a1-replication',page.locator('#qf legend').filter({hasText:'What is the role of DNA polymerase?'}));
  await checkQuestionReturns(page,{answer:()=>page.locator('#qf').getByText('It unwinds the double helix',{exact:true}).locator('..').locator('input').check(),readAnswer:()=>page.locator('#qf input[type=radio]:checked').inputValue(),detours:[async()=>{await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Challenge',exact:true}).click();await pilot.getByRole('heading',{name:'Predict before measuring'}).waitFor();await pilot.getByRole('link',{name:'Learn',exact:true}).press('Enter');await page.locator('a[href="#challenge-a1-replication?task=challenge-prediction"]').first().press('Enter');await page.getByRole('link',{name:'Return to your question',exact:true}).click();await page.waitForURL('**/#lesson-a1-replication');}]});
  await page.goto(base+'/alevel/independent-practice/replication-evidence/');assert.match(await page.locator('main').innerText(),/simulated/i);assert.equal(await page.locator('.question details').count(),7);assert.equal(await page.locator('.question details[open]').count(),0);
  const rows=await page.locator('tbody tr').evaluateAll(rs=>rs.map(r=>Array.from(r.querySelectorAll('td'),x=>Number(x.textContent))));assert.deepEqual(rows,[[100,0,0],[0,100,0],[0,50,50],[0,25,75]]);
  await page.locator('#question-5 summary').focus();await page.keyboard.press('Enter');assert.match(await page.locator('#question-5 details').innerText(),/25%.*12\.5%/s);assert.match(await page.locator('#question-6 details').textContent(),/one heavy-labelled strand that already existed.*one newly made/s);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));await page.addScriptTag({content:axe.source});violations=await page.evaluate(async()=>(await window.axe.run('main',{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(x=>x.id));assert.deepEqual(violations,[]);assert.deepEqual(errors,[]);await page.close();
 }
 console.log('Replication evidence routes, checked returns, calculations and independent practice passed at 320 and 1280 px.');
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
