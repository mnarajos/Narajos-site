import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
import {readPracticeContent} from './independent-practice-content.mjs';
import {findQuestion,checkQuestionReturns} from './alevel-pairs-route-checks.mjs';

const {server,base}=await servePublic();
const browser=readPracticeContent(await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{headless:true,executablePath:'/usr/bin/chromium'}:{headless:true}));
const app=base+'/alevel/',ip=base+'/alevel/independent-practice/adh-evidence/';
const errors=[];
async function audit(page,scope,label){
 await page.addScriptTag({content:axe.source});
 const violations=await page.evaluate(async target=>(await window.axe.run(target,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(({id,nodes})=>[id,nodes.map(({target})=>target)]),scope);
 assert.deepEqual(violations,[],`${label}: axe`);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`${label}: reflow`);
}
async function rows(page,selector){return page.locator(selector+' tbody tr').evaluateAll(rs=>rs.map(r=>[...r.querySelectorAll('td')].map(c=>c.textContent.trim())));}
async function tableTextFits(page,selector){
 const broken=await page.locator(selector+' th, '+selector+' td').evaluateAll(cells=>cells.flatMap(cell=>{
  const walk=document.createTreeWalker(cell,NodeFilter.SHOW_TEXT),bad=[];let node;
  while((node=walk.nextNode()))for(const match of node.data.matchAll(/[A-Za-z]{3,}|[−+-]?\d+(?:\.\d+)?/g)){const r=document.createRange();r.setStart(node,match.index);r.setEnd(node,match.index+match[0].length);if(r.getClientRects().length>1)bad.push(match[0]);}
  return bad;
 }));assert.deepEqual(broken,[],`${selector}: words and signed values remain intact`);
}
async function tableTextIsEnlarged(page,selector){
 const sizes=await page.locator(selector+', '+selector+' th, '+selector+' td').evaluateAll(elements=>elements.map(el=>parseFloat(getComputedStyle(el).fontSize)));
 assert(sizes.length>1&&sizes.every(size=>size>=24),`${selector}: table and cell text is at least 24px (got ${sizes.join(', ')})`);
}
async function keyboardScroll(page,selector,needsOverflow=true){
 const region=page.locator(selector);assert.equal(await region.getAttribute('tabindex'),'0');
 const describedBy=await region.getAttribute('aria-describedby');assert(describedBy);assert.match(await page.locator('#'+describedBy).innerText(),/scroll sideways.*arrow keys/i);
 const overflowing=await region.evaluate(el=>el.scrollWidth>el.clientWidth);if(needsOverflow)assert(overflowing,`${selector}: scrolls at enlarged text`);
 await region.focus();assert(await region.evaluate(el=>document.activeElement===el));
 if(overflowing){await page.keyboard.press('ArrowRight');await page.waitForFunction(sel=>document.querySelector(sel).scrollLeft>0,selector);}
}
async function select(scope,name){const radio=scope.getByRole('radio',{name,exact:true});await radio.focus();await radio.press('Space');assert(await radio.isChecked());}
try {
 for(const width of [320,375,1280]){
  const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));await page.clock.install();
  const pilot=page.locator('#adh-evidence-pilot');
  try{
   await page.goto(app+'#topic-a6');
   const card=page.locator('.concept').filter({has:page.locator('h3 a[href="#catchup-a6-adh"]')});
   assert.equal(await card.count(),1);assert.equal(await card.getByRole('link',{name:/^Challenge/}).getAttribute('href'),'#challenge-a6-adh');
   assert.equal(await card.getByRole('link',{name:/^Independent Practice/}).getAttribute('href'),'/alevel/independent-practice/adh-evidence/');
   await page.goto(app+'#catchup-a6-adh');
   assert.match(await page.locator('main').innerText(),/medulla needs a lower water potential.*loop of Henle.*ADH changes duct permeability/is);
   const nav=page.getByRole('navigation',{name:'Learning routes'});assert(!/in development/i.test(await nav.innerText()));
   await nav.getByRole('link',{name:'Challenge',exact:true}).press('Enter');await pilot.getByRole('heading',{name:'Trace the feedback'}).waitFor();
   assert.equal(await pilot.locator('.osm-routes [aria-current="page"]').innerText(),'Challenge');
   assert(await pilot.getByRole('img',{name:/collecting-duct cell.*ADH.*permeability/i}).isVisible());
   await audit(page,'#adh-evidence-pilot',`feedback ${width}`);
   await pilot.getByRole('button',{name:'Hint',exact:true}).press('Enter');assert.equal(await pilot.getByRole('button',{name:/Show answer/}).count(),0);
   await page.clock.fastForward(10001);await pilot.getByRole('button',{name:/Show answer/}).press('Enter');assert.match(await pilot.locator('.osm-hints').innerText(),/more ADH/i);
   await select(pilot,'Less ADH is released and less water is reabsorbed');await pilot.getByRole('button',{name:'Check answer'}).press('Enter');assert.match(await pilot.locator('.osm-feedback').innerText(),/not quite/i);
   await pilot.getByRole('button',{name:'Try again'}).press('Enter');await select(pilot,'More ADH is released and more water is reabsorbed');await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
   assert.match(await pilot.locator('.osm-feedback').innerText(),/more negative.*more ADH.*permeable/is);
   await pilot.getByRole('link',{name:/Continue: Alcohol and urine/}).press('Enter');await pilot.getByRole('heading',{name:'Alcohol and urine'}).waitFor();await select(pilot,'A larger volume of more dilute urine');await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
   await pilot.getByRole('link',{name:/Continue: Calculate the response/}).press('Enter');await pilot.getByRole('heading',{name:'Calculate the response'}).waitFor();
   assert.match(await pilot.innerText(),/Desmopressin is a drug that acts like ADH/);
   assert.deepEqual(await rows(page,'#adh-evidence-pilot table'),[['8','0.8','0.7'],['1','3.0','0.9'],['8','3.2','3.0']]);
   assert.equal((3-.9)/3*100,70);assert.equal(await pilot.locator('.adh-table-scroll').getAttribute('tabindex'),'0');await tableTextFits(page,'#adh-evidence-pilot table');
   await pilot.locator('#osmosis-answer').fill('7');await pilot.getByRole('button',{name:'Check answer'}).press('Enter');assert.match(await pilot.locator('.osm-feedback').innerText(),/3.0 − 0.9/);
   await pilot.getByRole('button',{name:'Try again'}).press('Enter');await pilot.locator('#osmosis-answer').fill('70');await pilot.getByRole('button',{name:'Check answer'}).press('Enter');assert.match(await pilot.locator('.osm-feedback').innerText(),/70%/);
   await audit(page,'#adh-evidence-pilot',`table ${width}`);await page.screenshot({path:`/tmp/adh-evidence-challenge-${width}.png`,fullPage:true});
   await page.goto(app+'#challenge-a6-adh?route=challenge&task=challenge-explain');await pilot.getByRole('heading',{name:'Explain X’s urine'}).waitFor();
   await pilot.locator('textarea').fill('Low measured ADH and a response in X; Y needs more evidence.');
   for(const reviewed of [false,true]){
    if(reviewed){await pilot.getByRole('button',{name:'Review answer'}).press('Enter');assert.match(await pilot.locator('.osm-criteria').innerText(),/low ADH concentration.*less permeable.*less water is reabsorbed/is);}
    await pilot.getByRole('link',{name:'Learn',exact:true}).press('Enter');await page.waitForURL('**/#catchup-a6-adh?from-adh=challenge-explain');await pilot.waitFor({state:'detached'});await page.getByRole('link',{name:'Return to your Challenge question'}).press('Enter');await pilot.getByRole('heading',{name:'Explain X’s urine'}).waitFor();
    assert.match(await pilot.locator('textarea').inputValue(),/^Low measured/);assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),reviewed?'review':null);
   }
   await page.goto(app+'#challenge-a6-adh?route=challenge&task=challenge-difference');await pilot.getByRole('heading',{name:'Size of the gradient'}).waitFor();await pilot.locator('#osmosis-answer').fill('600');await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
   await pilot.getByRole('link',{name:/Continue: Change the gradient/}).press('Enter');await pilot.getByRole('heading',{name:'Change the gradient'}).waitFor();
   await select(pilot,'Less water is reabsorbed, because the water potential gradient is smaller');await pilot.getByRole('button',{name:'Check answer'}).press('Enter');assert.match(await pilot.locator('.osm-feedback').innerText(),/600 to 300 kPa/is);
   await pilot.getByRole('link',{name:/Continue: Evaluate the claim/}).press('Enter');await pilot.getByRole('heading',{name:'Evaluate the claim'}).waitFor();assert.match(await pilot.innerText(),/Challenge · 8 of 10/);await pilot.locator('textarea').fill('Y has normal ADH.');await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
   assert.match(await pilot.locator('.osm-criteria').innerText(),/same as the control.*3\.2 to 3\.0/is);
   await page.goto(app+'#challenge-a6-adh?task=challenge-interpret');
   await pilot.getByRole('heading',{name:'Interpret the analogue',exact:true}).waitFor();
   await pilot.locator('textarea').fill('Y’s results do not locate a unique defect.');
   await page.reload();
   assert.equal(await pilot.locator('textarea').inputValue(),'Y’s results do not locate a unique defect.');
   await page.goto(ip);assert.match(await page.locator('main').innerText(),/25–45 minutes.*simulated/is);
   const setupText=await page.locator('#ducts > p').first().innerText();
   assert.match(setupText,/ADH analogue.*acts like ADH on collecting-duct cells/i);
   assert.match(setupText,/aquaporins are water-channel proteins.*assay compares their abundance at the duct-facing cell surface/i);
   assert.match(await page.locator('#ducts').innerText(),/one preparation was measured for each column/i);
   assert.equal(await page.locator('details.answer').count(),10);assert.equal(await page.locator('details.answer[open]').count(),0);
   assert.deepEqual(await rows(page,'#ducts table'),[['No','Yes','Yes'],['−700','−700','−400'],['4','12','12'],['0.4','1.2','0.6']]);
   assert.deepEqual(await rows(page,'#followup table'),[['12','5'],['1.2','0.5'],['−700','−400']]);
   assert.equal(-100-(-700),600);assert.equal(-100-(-400),300);assert(Math.abs(1.2/.4-3)<1e-10);assert.equal(1.2*20,24);assert.equal(.6*20,12);
   const patterns=[/hypothalamus.*posterior pituitary.*collecting-duct.*osmosis/is,/600 kPa.*higher water potential/is,/3 times.*same initial water-potential difference.*does not pump water/is,/600 kPa.*300 kPa.*smaller/is,/24 µL.*12 µL.*not whole-kidney urine volumes/is,/no net osmosis.*both directions/is,/rises by 8.*1 in Z.*same imposed gradient.*do not.*receptor/is,/600 kPa.*300 kPa.*initial net osmosis/is,/smaller measured duct response.*less negative medullary.*do not measure whole-kidney water loss.*cannot identify a unique cause/is,/independent replicate.*matched.*water potentials.*medullary water potential/is];
   for(let i=1;i<=10;i++){const review=page.getByLabel(`Review answer ${i}`,{exact:true});assert.equal(await review.count(),1);await review.press('Enter');assert.equal(await page.locator('details.answer[open]').count(),1);const text=await review.locator('..').innerText();assert.match(text,/Model answer/s);assert.match(text,patterns[i-1]);await review.press('Enter');}
   for(const region of await page.locator('.table-scroll').all())assert.equal(await region.getAttribute('tabindex'),'0');await tableTextFits(page,'#ducts table');await tableTextFits(page,'#followup table');
   await audit(page,'main',`assignment ${width}`);await page.screenshot({path:`/tmp/adh-evidence-practice-${width}.png`,fullPage:true});
   await page.locator('#ducts table').scrollIntoViewIfNeeded();await page.screenshot({path:`/tmp/adh-evidence-practice-viewport-${width}.png`});
   for(const hash of ['#catchup-a6-kidney','#catchup-a6-loop','#exam-interpret','#practical-11']){await page.goto(app+hash);assert((await page.locator('main').innerText()).length>100,`${hash} remains available`);}
  }finally{await page.close();}
 }
 const enlarged=await browser.newPage({viewport:{width:320,height:850},reducedMotion:'reduce'});
 try{
  await enlarged.goto(app+'#challenge-a6-adh?route=challenge&task=challenge-response');await enlarged.addStyleTag({content:'html{font-size:150% !important} body{font-size:24px !important}'});
  const captionBox=await enlarged.locator('#adh-evidence-pilot .adh-table-caption').boundingBox();assert(captionBox&&captionBox.x>=0&&captionBox.x+captionBox.width<=320,'table explanation remains visible');
  assert.equal(await enlarged.getByRole('table',{name:/ADH.*urine production/}).count(),1,'the table keeps its accessible caption');
  await tableTextIsEnlarged(enlarged,'#adh-evidence-pilot table');await tableTextFits(enlarged,'#adh-evidence-pilot table');await keyboardScroll(enlarged,'#adh-evidence-pilot .adh-table-scroll');await audit(enlarged,'#adh-evidence-pilot','enlarged Challenge');
  await enlarged.goto(ip);await enlarged.addStyleTag({content:'html{font-size:150% !important} body{font-size:24px !important}'});
  await tableTextIsEnlarged(enlarged,'#ducts table');await tableTextIsEnlarged(enlarged,'#followup table');
  await tableTextFits(enlarged,'#ducts table');await tableTextFits(enlarged,'#followup table');
  await keyboardScroll(enlarged,'#ducts .table-scroll');await keyboardScroll(enlarged,'#followup .table-scroll',false);await audit(enlarged,'main','enlarged assignment');
 }finally{await enlarged.close();}
 for(const width of [320,1280]){
  const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));
  try{
   // Keep this selection-restoration check on the MCQ variant of the rotating ADH family.
   await page.addInitScript(() => { Math.random = () => 0.25; });
   await findQuestion(page,app+'#lesson-a6-adh',page.locator('#qf legend').filter({hasText:'ADH reaches cells of the collecting duct'}));
   const answer=page.locator('#qf label.opt input').first();
   await checkQuestionReturns(page,{answer:async()=>{await answer.focus();await page.keyboard.press('Space');},readAnswer:()=>answer.isChecked(),detours:[async()=>{
    await page.locator('.learning-routes').getByRole('link',{name:'Challenge',exact:true}).press('Enter');const pilot=page.locator('#adh-evidence-pilot');await pilot.getByRole('heading',{name:'Trace the feedback'}).waitFor();
    await pilot.getByRole('link',{name:'Learn',exact:true}).press('Enter');await page.waitForURL('**/#catchup-a6-adh?from-adh=challenge-feedback');await pilot.waitFor({state:'detached'});await page.getByRole('link',{name:'Return to your Challenge question'}).press('Enter');await pilot.getByRole('heading',{name:'Trace the feedback'}).waitFor();await page.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
   }]});
  }finally{await page.close();}
 }
 const blocked=await browser.newPage({viewport:{width:320,height:850}});
 try{await blocked.addInitScript(()=>{Object.defineProperty(window,'sessionStorage',{get(){throw new DOMException('Unavailable','SecurityError');}})});await blocked.goto(app+'#challenge-a6-adh?route=challenge&task=challenge-explain');const pilot=blocked.locator('#adh-evidence-pilot');assert.match(await pilot.locator('.osm-storage').innerText(),/kept on this page only/i);await pilot.locator('textarea').fill('Draft without storage');await pilot.getByRole('button',{name:'Review answer'}).press('Enter');await pilot.getByRole('link',{name:'Learn',exact:true}).press('Enter');await blocked.waitForURL('**/#catchup-a6-adh?from-adh=challenge-explain');await pilot.waitFor({state:'detached'});await blocked.getByRole('link',{name:'Return to your Challenge question'}).press('Enter');await pilot.getByRole('heading',{name:'Explain X’s urine'}).waitFor();assert.equal(await pilot.locator('textarea').inputValue(),'Draft without storage');assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'review');}finally{await blocked.close();}
 const dark=await browser.newPage({viewport:{width:320,height:850},colorScheme:'dark',reducedMotion:'reduce'});
 try{await dark.goto(app+'#challenge-a6-adh?route=challenge&task=challenge-response');await audit(dark,'#adh-evidence-pilot','dark Challenge');await dark.screenshot({path:'/tmp/adh-evidence-challenge-dark-320.png',fullPage:true});await dark.goto(ip);assert.equal(await dark.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(16, 20, 23)');await audit(dark,'main','dark assignment');await dark.locator('#ducts table').scrollIntoViewIfNeeded();await dark.screenshot({path:'/tmp/adh-evidence-practice-dark-320.png'});}finally{await dark.close();}
 assert.deepEqual(errors,[],'no browser runtime errors');console.log('ADH evidence: calculations, eight Challenge tasks, ten assignment reviews, keyboard, returns, blocked storage, 320/375/1280 and axe passed.');
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
