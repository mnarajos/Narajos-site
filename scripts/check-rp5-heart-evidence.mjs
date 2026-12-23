import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
import {readPracticeContent} from './independent-practice-content.mjs';
const {server,base}=await servePublic();
const browser=readPracticeContent(await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})}));
try{
 for(const width of [320,1280]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,route=>route.abort());await page.clock.install();
  await page.goto(base+'/alevel/#practical-5');await page.locator('#rp-activity:not([aria-busy])').waitFor();
  await page.getByRole('heading',{name:'Observe a dissected lamb heart'}).waitFor();
  const nav=page.getByRole('navigation',{name:'Learning routes'});await nav.getByRole('link',{name:'Challenge',exact:true}).press('Enter');
  const pilot=page.locator('#rp5-evidence-pilot'),feedback=pilot.locator('.osm-feedback');await pilot.getByRole('heading',{name:'Observe and infer'}).waitFor();
  assert.equal(await nav.locator('[aria-current="page"]').innerText(),'Challenge');
  assert.equal(await pilot.locator('img').evaluate(el=>el.complete&&el.naturalWidth>0),true);assert.match(await pilot.locator('figcaption').innerText(),/Arborelius.*CC BY 2.0/i);
  await pilot.locator('input[value="flow"]').check();await pilot.getByRole('button',{name:'Check answer'}).press('Enter');assert.equal(await feedback.getAttribute('data-outcome'),'retry');
  await pilot.locator('.osm-teaching summary').press('Enter');assert.match(await pilot.locator('.osm-teaching').innerText(),/does not show blood flow/i);assert(await pilot.locator('input[value="flow"]').isChecked());
  await pilot.locator('.osm-teaching summary').press('Enter');await pilot.locator('input[value="cusp"]').check();await pilot.getByRole('button',{name:'Check answer'}).press('Enter');assert.equal(await feedback.getAttribute('data-outcome'),'correct');
  await nav.getByRole('link',{name:'Learn',exact:true}).press('Enter');await page.getByRole('heading',{name:'Observe a dissected lamb heart'}).waitFor();await nav.getByRole('link',{name:'Challenge',exact:true}).press('Enter');await pilot.getByRole('heading',{name:'Observe and infer'}).waitFor();assert(await pilot.locator('input[value="cusp"]').isChecked());assert.equal(await feedback.getAttribute('data-outcome'),'correct');
  await pilot.getByRole('link',{name:/Continue: Connect structure and function/}).press('Enter');await pilot.getByRole('heading',{name:'Connect structure and function'}).waitFor();
  await pilot.locator('#osmosis-answer').fill('The cusp closes as ventricular pressure rises; chordae help prevent inversion.');await pilot.getByRole('button',{name:'Review answer'}).press('Enter');assert.equal(await feedback.getAttribute('data-outcome'),'review');assert.match(await feedback.innerText(),/has not marked your writing/i);
  await pilot.getByRole('link',{name:/Continue: Evaluate a comparison/}).press('Enter');await pilot.getByRole('heading',{name:'Evaluate a comparison'}).waitFor();await pilot.getByRole('link',{name:/^Back:/}).press('Enter');await pilot.getByRole('heading',{name:'Connect structure and function'}).waitFor();assert.match(await pilot.locator('#osmosis-answer').inputValue(),/cusp closes/);assert.equal(await feedback.getAttribute('data-outcome'),'review');
  await page.reload();await pilot.getByRole('heading',{name:'Connect structure and function'}).waitFor();assert.match(await pilot.locator('#osmosis-answer').inputValue(),/cusp closes/);assert.equal(await feedback.getAttribute('data-outcome'),'review');
  await pilot.getByRole('button',{name:'Hint',exact:true}).press('Enter');assert.equal(await pilot.getByRole('button',{name:/Show answer/}).count(),0);await page.clock.fastForward(10000);await pilot.getByRole('button',{name:/Show answer/}).press('Enter');assert.equal(await pilot.locator('.osm-teaching summary').count(),1);assert.equal(await feedback.getAttribute('data-outcome'),'review');
  if(width===320){await page.addScriptTag({content:axe.source});const violations=await page.evaluate(async()=>(await window.axe.run(document.querySelector('#rp5-evidence-pilot'),{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.filter(v=>['critical','serious'].includes(v.impact)).map(v=>v.id));assert.deepEqual(violations,[]);}
  await page.screenshot({path:`/tmp/narajos-rp5-challenge-${width}.png`,fullPage:true});
  await page.goto(base+'/alevel/#practical-5?route=challenge&task=challenge-design');await pilot.getByRole('heading',{name:'Plan a dissection record'}).waitFor();assert.match(await pilot.innerText(),/observations from your interpretation/i);
  await page.goto(base+'/alevel/#practical-5-practice');await page.getByRole('heading',{name:'Observe a dissected lamb heart'}).waitFor();
  await page.goto(base+'/alevel/#catchup-a3-dissect');await page.getByRole('link',{name:'Independent Practice: heart dissection'}).waitFor();
  await page.goto(base+'/alevel/independent-practice/heart-dissection-evidence/');await page.getByRole('heading',{name:'Heart dissection evidence'}).waitFor();assert.equal(await page.locator('details.answer').count(),9);assert.equal(await page.locator('details.answer[open]').count(),0);assert.equal(await page.locator('#view img').evaluate(el=>el.complete&&el.naturalWidth>0),true);assert.match(await page.locator('#view figcaption').innerText(),/Arborelius.*CC BY 2.0/i);
  assert.match(await page.locator('#measure').innerText(),/simulated/i);assert.deepEqual(await page.locator('table tbody td').allTextContents(),['9','8','10','4','5','3']);await page.locator('summary[aria-label="Review answer 7"]').press('Enter');assert.match(await page.locator('#measure details').first().innerText(),/9 mm.*4 mm.*9:4/is);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));if(width===320){await page.addScriptTag({content:axe.source});const violations=await page.evaluate(async()=>(await window.axe.run(document.querySelector('#main'),{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.filter(v=>['critical','serious'].includes(v.impact)).map(v=>v.id));assert.deepEqual(violations,[]);
   await page.addStyleTag({content:'body { font-size: 24px !important; }'});const scroller=page.locator('.data-scroll');assert(await scroller.evaluate(el=>el.scrollWidth>el.clientWidth));assert(await scroller.locator('td').first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize)>=24));await scroller.focus();await page.keyboard.press('ArrowRight');await page.waitForFunction(()=>document.querySelector('.data-scroll').scrollLeft>0);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));}
  await page.screenshot({path:`/tmp/narajos-rp5-assignment-${width}.png`,fullPage:true});assert.deepEqual(errors,[]);await page.close();
 }
 console.log('RP5 evidence: routes, checked and self-reviewed answers, support, return, existing dissection, attribution, assignment and responsive accessibility passed.');
}finally{await browser.close();await new Promise(r=>server.close(r));}
