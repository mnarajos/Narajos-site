import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
import {readPracticeContent} from './independent-practice-content.mjs';
import {findQuestion,checkQuestionReturns} from './alevel-pairs-route-checks.mjs';

const {server,base}=await servePublic();
const browser=readPracticeContent(await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{}));
const app=base+'/alevel/',ip=base+'/alevel/independent-practice/fractionation-evidence/';
const errors=[];
async function audit(page,scope,label){
 await page.addScriptTag({content:axe.source});
 const violations=await page.evaluate(async target=>(await window.axe.run(target,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(({id,nodes})=>[id,nodes.map(({target})=>target)]),scope);
 assert.deepEqual(violations,[],`${label}: axe`);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`${label}: page fits viewport`);
}
async function select(page,name){const input=page.getByRole('radio',{name,exact:true});await input.focus();await page.keyboard.press('Space');assert(await input.isChecked());}
async function verifyTableFits(page,selector,label){
 const region=page.locator(selector);
 assert.equal(await region.getAttribute('tabindex'),'0');
 assert(await region.evaluate(el=>el.scrollWidth<=el.clientWidth+1),`${label} table fits`);
}
try{
 for(const width of [320,375,1280]){
  const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
  page.on('pageerror',e=>errors.push(e.message));
  await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,r=>r.abort());await page.clock.install();
  const pilot=page.locator('#fractionation-pilot');
  try{
   await page.goto(app+'#topic-a2');
   const card=page.locator('.concept').filter({has:page.locator('h3 a[href="#catchup-a2-fract"]')});
   // Lesson hub: the row names what else the lesson has; the links are on the lesson page.
   assert.equal(await card.getByRole('link',{name:/^Revise/}).getAttribute('href'),'#lesson-a2-fract');
   {const hints=await card.locator('.lesson-icon .sr-only').allTextContents();assert(hints.includes('Independent Practice')&&hints.at(-1)==='Challenge');}
   await page.goto(app+'#catchup-a2-fract');
   assert.equal(await page.getByRole('navigation',{name:'More for this lesson'}).getByRole('link',{name:/^Independent Practice/}).getAttribute('href'),'/alevel/independent-practice/fractionation-evidence/');
   assert.equal(await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Challenge',exact:true}).getAttribute('href'),'#challenge-a2-fract');
   assert(!/in development/i.test(await page.getByRole('navigation',{name:'Learning routes'}).innerText()));
   assert(await page.getByRole('link',{name:/Independent Practice/}).first().isVisible());
   await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Challenge',exact:true}).press('Enter');
   await pilot.getByRole('heading',{name:'Why ice-cold?'}).waitFor();
   assert.equal(await pilot.locator('.osm-routes [aria-current="page"]').innerText(),'Challenge');
   assert.match(await pilot.innerText(),/Challenge · 1 of 12/);
   const routes=await pilot.locator('.osm-routes a').evaluateAll(xs=>xs.map(x=>({text:x.textContent.trim(),height:x.getBoundingClientRect().height,clipped:x.scrollWidth>x.clientWidth+1})));
   assert.deepEqual(routes.map(x=>x.text),['Learn','Revise','Challenge']);assert(routes.every(x=>x.height>=44&&!x.clipped));
   await audit(page,'#fractionation-pilot',`Challenge first ${width}`);
   await pilot.getByRole('button',{name:'Hint',exact:true}).press('Enter');
   assert.equal(await pilot.getByRole('button',{name:/Show answer/}).count(),0);
   await page.clock.fastForward(10001);await pilot.getByRole('button',{name:/Show answer/}).press('Enter');
   assert.match(await pilot.locator('.osm-hints').innerText(),/enzyme activity/i);
   assert.equal(await pilot.getByText('Reteach',{exact:true}).count(),1);
   await select(page,'To stop water entering the organelles by osmosis');
   await pilot.getByRole('button',{name:'Check answer'}).press('Enter');assert.match(await pilot.locator('.osm-feedback').innerText(),/not quite.*isotonic/i);
   await pilot.getByRole('button',{name:'Try again'}).press('Enter');
   await select(page,'To reduce the activity of enzymes that would break down the organelles');
   await pilot.getByRole('button',{name:'Check answer'}).press('Enter');assert.match(await pilot.locator('.osm-feedback').innerText(),/not digested/i);
   await page.goto(app+'#challenge-a2-fract?route=challenge&task=challenge-rat-transfer');
   await pilot.getByRole('heading',{name:'Follow the material'}).waitFor();
   await select(page,'The mitochondria, still in the supernatant, are not spun again');
   await pilot.getByRole('button',{name:'Check answer'}).press('Enter');assert.match(await pilot.locator('.osm-feedback').innerText(),/not yet sedimented/i);
   await pilot.getByRole('link',{name:/Continue: Where are the mitochondria/}).press('Enter');
   await pilot.getByRole('heading',{name:'Where are the mitochondria?'}).waitFor();
   const values=await pilot.locator('table tbody tr').evaluateAll(rows=>rows.map(r=>Number(r.querySelector('td').textContent)));
   assert.deepEqual(values,[12,156,20,12]);assert.equal(values.reduce((a,b)=>a+b),200);
   await verifyTableFits(page,'#fractionation-pilot .fraction-table-scroll',`Challenge ${width}`);
   await audit(page,'#fractionation-pilot',`Challenge table ${width}`);
   await pilot.locator('#osmosis-answer').fill('156');await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
   assert.match(await pilot.locator('.osm-feedback').innerText(),/total of all fractions/i);
   await pilot.getByRole('button',{name:'Try again'}).press('Enter');await pilot.locator('#osmosis-answer').fill('78');await pilot.getByRole('button',{name:'Check answer'}).press('Enter');assert.match(await pilot.locator('.osm-feedback').innerText(),/156\s*(?:÷\s*)?200/);
   await page.screenshot({path:`/tmp/narajos-fractionation-challenge-${width}.png`,fullPage:true});
   await pilot.getByRole('link',{name:/Continue: Explain the supernatant/}).press('Enter');
   await pilot.getByRole('heading',{name:'Explain the supernatant'}).waitFor();await pilot.locator('textarea').fill('Some mitochondria broke.');await pilot.getByRole('button',{name:'Review answer'}).press('Enter');assert.match(await pilot.locator('.osm-criteria').innerText(),/homogenisation/i);
   await pilot.getByRole('link',{name:/Continue: Evaluate the claim/}).press('Enter');
   await pilot.getByRole('heading',{name:'Evaluate the claim'}).waitFor();
   const draft='Most activity is in pellet 2, but other organelles may be there too.';
   await pilot.locator('textarea').fill(draft);
   for(const reviewed of [false,true]){
    if(reviewed){await pilot.getByRole('button',{name:'Review answer'}).press('Enter');assert.match(await pilot.locator('.osm-criteria').innerText(),/78%.*lysosomes.*electron microscope/is);}
    await pilot.getByRole('link',{name:'Learn',exact:true}).press('Enter');
    await page.getByRole('link',{name:'Return to your Challenge question'}).press('Enter');
    assert.equal(await pilot.locator('textarea').inputValue(),draft);
    assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),reviewed?'review':null);
   }
   await pilot.getByRole('link',{name:'Continue: Follow the material',exact:true}).press('Enter');
   await pilot.getByRole('radio',{name:'The material still in the first supernatant is not included in the second spin',exact:true}).waitFor();
   await page.goto(app+'#challenge-a2-fract?route=challenge&task=challenge-recovery');
   await pilot.getByRole('textbox').fill('64');
   await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
   assert.match(await pilot.locator('.osm-feedback').innerText(),/64 U/);
   await page.reload();
   assert.equal(await pilot.getByRole('textbox').inputValue(),'64');
   await page.goto(ip);
   assert.match(await page.locator('main').innerText(),/25–45 minutes.*simulated/is);
   assert.equal(await page.locator('details.answer').count(),10);assert.equal(await page.locator('details.answer[open]').count(),0);
   const rows=await page.locator('.data tbody tr').evaluateAll(rs=>rs.map(r=>Array.from(r.querySelectorAll('td'),x=>Number(x.textContent))));
   assert.deepEqual(rows,[[10,5,4,3],[2,12,5,2],[1,2,12,2]]);
   const mitochondria=rows[0].map((n,i)=>n*rows[1][i]),lysosomes=rows[0].map((n,i)=>n*rows[2][i]);
   assert.deepEqual(mitochondria,[20,60,20,6]);assert.equal(mitochondria.reduce((a,b)=>a+b),106);assert.equal(120-106,14);
   assert.deepEqual(lysosomes,[10,10,48,6]);assert.equal(lysosomes.reduce((a,b)=>a+b),74);assert.equal(90-74,16);
   assert.equal(60/120*100,50);assert.equal(120/25,4.8);assert.equal(12/(120/25),2.5);
   await verifyTableFits(page,'.table-scroll',`Independent Practice ${width}`);
   await audit(page,'main',`Independent Practice ${width}`);
   await page.screenshot({path:`/tmp/narajos-fractionation-practice-${width}.png`,fullPage:true});
   await page.locator('.table-scroll').scrollIntoViewIfNeeded();
   await page.screenshot({path:`/tmp/narajos-fractionation-practice-viewport-${width}.png`});
   const models=[
    /cold slows.*isotonic.*buffer.*filtration removes/is,
    /P1 is retained separately.*first supernatant.*more kinds of component may sediment together/is,
    /P2.*12 U mg⁻¹.*P3.*12 U mg⁻¹.*do not directly count/is,
    /12 U mg⁻¹ × 5 mg = 60 U/is,
    /60\s+120\s*× 100% = 50%.*not a percentage of intact mitochondria/is,
    /120 U\s+25 mg\s*= 4\.8 U mg⁻¹.*12\s+4\.8\s*= 2\.5 times.*not a measure of purity/is,
    /20 U.*20 U.*6 U.*106 U.*14 U/is,
    /10 U.*10 U.*48 U.*6 U.*74 U.*16 U.*difference alone does not establish/is,
    /50%.*other fractions also have activity.*does not count intact mitochondria.*lysosomal marker activity/is,
    /independent biological samples.*equal aliquots.*second-spin forces.*independent markers.*assay blanks/is
   ];
   for(let i=1;i<=10;i++){
    const review=page.getByLabel(`Review answer ${i}`,{exact:true});assert.equal(await review.count(),1);
    await review.press('Enter');assert.equal(await page.locator('details.answer[open]').count(),1);
    const text=await review.locator('..').innerText();assert.match(text,/Model answer/s);assert.match(text,models[i-1]);await review.press('Enter');
   }
   await page.getByLabel('Review answer 7',{exact:true}).press('Enter');assert.match(await page.locator('details.answer[open]').innerText(),/106 U.*14 U/is);
   await page.getByLabel('Review answer 7',{exact:true}).press('Enter');
   for(const hash of ['#catchup-a2-fract','#lesson-a2-ctx2','#exam-investigations','#practical-2']){
    await page.goto(app+hash);assert((await page.locator('main').innerText()).length>100,`${hash} remains available`);
   }
  }finally{await page.close();}
 }
 // Revise retains an unchecked or checked question through Challenge and Learn.
 for(const width of [320,1280]){
  const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
  page.on('pageerror',e=>errors.push(e.message));
  try{
   await findQuestion(page,app+'#lesson-a2-fract',page.locator('#qf legend').filter({hasText:'forgot to add a buffer'}));
   const answer=page.locator('#qf label.opt input').first();
   await checkQuestionReturns(page,{
    answer:async()=>{await answer.focus();await page.keyboard.press('Space');},readAnswer:()=>answer.isChecked(),
    detours:[async()=>{
     await page.locator('.learning-routes').getByRole('link',{name:'Challenge',exact:true}).press('Enter');
     const pilot=page.locator('#fractionation-pilot');await pilot.getByRole('heading',{name:'Why ice-cold?'}).waitFor();
     await pilot.getByRole('link',{name:'Learn',exact:true}).press('Enter');
     await page.getByRole('link',{name:'Return to your Challenge question'}).press('Enter');
     await pilot.getByRole('heading',{name:'Why ice-cold?'}).waitFor();
     await page.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
    }]
   });
  }finally{await page.close();}
 }
 // The two legacy questions retain their original keys and are checked in the UI.
 const source=readFileSync('public/alevel/index.html','utf8').split('\n');
 const fract=source.find(line=>line.includes('A student homogenised leaf tissue in distilled water'));
 const ctx=source.find(line=>line.includes('A student homogenised liver cells in a solution with a less negative water potential than the mitochondria'));
 assert.match(fract,/"opts":\["They would swell and could burst".*"a":0.*"a2":0.*swell and may burst/);
 assert.match(ctx,/"opts":\["Water entered them by osmosis, so they swelled and could burst".*"a":0.*swell and may burst/);
 for(const [hash,term] of [['fract','A student homogenised leaf tissue'],['ctx2','A student homogenised liver cells']]){
  for(const correct of [false,true]){
   const page=await browser.newPage({viewport:{width:320,height:850},reducedMotion:'reduce'});
   page.on('pageerror',e=>errors.push(e.message));
   try{
    await findQuestion(page,app+'#lesson-a2-'+hash,page.locator('#qf legend').filter({hasText:term}));
    const first=page.locator(`#qf input[name="a"][value="${correct?0:1}"]`);
    await first.focus();await page.keyboard.press('Space');await page.locator('#act').press('Enter');
    if(hash==='fract'){
     const reason=page.locator('#qf input[name="b"][value="0"]');await reason.focus();await page.keyboard.press('Space');await page.locator('#act').press('Enter');
    }
    const feedback=await page.locator('#fb').innerText();
    assert.match(feedback,correct?/correct/i:/not quite|not yet/i);
    if(correct||hash==='fract')assert.match(feedback,/swell and may burst/i);
    else{
     // A wrong multiple-choice answer conceals the correct option; the explanation follows a corrected attempt.
     assert.doesNotMatch(feedback,/swell and may burst/i);assert.equal(await page.locator('#qf label.opt.right').count(),0);
     await page.getByRole('button',{name:'Try again',exact:true}).press('Enter');
     assert(await first.isChecked(),'Try again keeps the earlier choice');
     const second=page.locator('#qf input[name="a"][value="0"]');await second.focus();await page.keyboard.press('Space');await page.locator('#act').press('Enter');
     assert.match(await page.locator('#fb').innerText(),/swell and may burst/i);
    }
    if(correct){
     const last=page.locator('#qf label.opt:visible').last();await last.scrollIntoViewIfNeeded();
     assert(await last.evaluate(el=>{const r=el.getBoundingClientRect(),y=Math.max(0,Math.min(innerHeight-1,r.top+r.height/2));return el.contains(document.elementFromPoint(r.left+r.width/2,y));}),`${hash}: checked choice is not covered`);
     await page.screenshot({path:`/tmp/narajos-fractionation-${hash}-checked-320.png`});
    }
   }finally{await page.close();}
  }
 }
 // Session storage can be unavailable; same-page task return must still keep a draft.
 const blocked=await browser.newPage({viewport:{width:320,height:850}});
 try{
  await blocked.addInitScript(()=>{Object.defineProperty(window,'sessionStorage',{get(){throw new DOMException('Unavailable','SecurityError');}})});
  await blocked.goto(app+'#challenge-a2-fract?route=challenge&task=challenge-pure');
  const pilot=blocked.locator('#fractionation-pilot');assert.match(await pilot.locator('.osm-storage').innerText(),/kept on this page only/i);
  await pilot.locator('textarea').fill('Draft without storage');await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
  await pilot.getByRole('link',{name:'Learn',exact:true}).press('Enter');await blocked.getByRole('link',{name:'Return to your Challenge question'}).press('Enter');
  assert.equal(await pilot.locator('textarea').inputValue(),'Draft without storage');assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'review');
  await blocked.reload();assert.equal(await pilot.locator('textarea').inputValue(),'');
 }finally{await blocked.close();}
 const dark=await browser.newPage({viewport:{width:320,height:850},colorScheme:'dark',reducedMotion:'reduce'});
 try{
  await dark.goto(app+'#challenge-a2-fract?route=challenge&task=challenge-percent');
  await audit(dark,'#fractionation-pilot','dark Challenge');
  await dark.screenshot({path:'/tmp/narajos-fractionation-challenge-dark-320.png',fullPage:true});
  await dark.goto(ip);await audit(dark,'main','dark Independent Practice');
 }finally{await dark.close();}
 // Enlarged text must not split numbers or words inside the data tables.
 const enlarged=await browser.newPage({viewport:{width:320,height:850},reducedMotion:'reduce'});
 try{
  await enlarged.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,route=>route.abort());
  for(const [url,selector,label] of [[app+'#challenge-a2-fract?route=challenge&task=challenge-percent','.fraction-table-scroll','Challenge'],[ip,'.table-scroll','Independent Practice']]){
   await enlarged.goto(url);await enlarged.addStyleTag({content:'html{font-size:150%}body{font-size:24px !important}'});
   const region=enlarged.locator(selector);await region.waitFor();
   assert(parseFloat(await region.locator('table').evaluate(el=>getComputedStyle(el).fontSize))>=24,`${label}: enlarged table text`);
   assert.equal(await region.getAttribute('tabindex'),'0',`${label}: keyboard focus`);
   assert(await enlarged.getByText('Scroll the table sideways if needed.',{exact:true}).isVisible(),`${label}: scroll cue`);
   const broken=await region.locator('caption,th,td').evaluateAll(cells=>cells.flatMap(cell=>{
    const walk=document.createTreeWalker(cell,NodeFilter.SHOW_TEXT),bad=[];let node;
    while((node=walk.nextNode()))for(const word of node.data.matchAll(/\S+/g)){
     const range=document.createRange();range.setStart(node,word.index);range.setEnd(node,word.index+word[0].length);
     if(new Set([...range.getClientRects()].filter(r=>r.width).map(r=>Math.round(r.top))).size>1)bad.push(word[0]);
    }
    return bad;
   }));
   assert.deepEqual(broken,[],`${label}: no split words or values`);
   assert(await enlarged.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`${label}: page fits viewport`);
   if(await region.evaluate(el=>el.scrollWidth>el.clientWidth+1)){
    await region.focus();await enlarged.keyboard.press('ArrowRight');
    await enlarged.waitForFunction(el=>el.scrollLeft>0,await region.elementHandle());
   }
   await enlarged.screenshot({path:`/tmp/narajos-fractionation-large-${label.replaceAll(' ','-')}.png`,fullPage:true});
  }
 }finally{await enlarged.close();}
 assert.deepEqual(errors,[],'no browser runtime errors');
 console.log('Fractionation evidence: calculations, controls, rat-liver and original protocol tasks, ten assignment reviews, keyboard, returns, blocked storage, 320/375/1280 and axe passed.');
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
