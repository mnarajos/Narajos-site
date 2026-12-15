import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
import {findQuestion,checkQuestionReturns} from './alevel-pairs-route-checks.mjs';

const {server,base}=await servePublic();
const browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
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
   await pilot.getByRole('heading',{name:'Follow the material'}).waitFor();
   assert.equal(await pilot.locator('.osm-routes [aria-current="page"]').innerText(),'Challenge');
   const routes=await pilot.locator('.osm-routes a').evaluateAll(xs=>xs.map(x=>({text:x.textContent.trim(),height:x.getBoundingClientRect().height,clipped:x.scrollWidth>x.clientWidth+1})));
   assert.deepEqual(routes.map(x=>x.text),['Learn','Revise','Challenge']);assert(routes.every(x=>x.height>=44&&!x.clipped));
   await audit(page,'#fractionation-pilot',`Challenge transfer ${width}`);
   await pilot.getByRole('button',{name:'Hint',exact:true}).press('Enter');
   assert.equal(await pilot.getByRole('button',{name:/Show answer/}).count(),0);
   await page.clock.fastForward(10001);await pilot.getByRole('button',{name:/Show answer/}).press('Enter');
   assert.match(await pilot.locator('.osm-hints').innerText(),/first supernatant/i);
   assert.equal(await pilot.getByText('Reteach',{exact:true}).count(),1);
   await select(page,'The same material is tested because the pellet and supernatant are identical');
   await pilot.getByRole('button',{name:'Check answer'}).press('Enter');assert.match(await pilot.locator('.osm-feedback').innerText(),/not quite.*different fractions/i);
   await pilot.getByRole('button',{name:'Try again'}).press('Enter');
   await select(page,'The material still in the first supernatant is not included in the second spin');
   await pilot.getByRole('button',{name:'Check answer'}).press('Enter');assert.match(await pilot.locator('.osm-feedback').innerText(),/not sedimented.*leaves that material out/is);
   await pilot.getByRole('link',{name:/Continue: Compare enrichment/}).press('Enter');
   await pilot.getByRole('heading',{name:'Compare enrichment'}).waitFor();
   const values=await pilot.locator('table tbody tr').evaluateAll(rows=>rows.map(r=>Array.from(r.querySelectorAll('td'),x=>Number(x.textContent))));
   assert.deepEqual(values,[[4,8],[12,8],[1,1.5]]);
   assert.deepEqual([values[0][0]*values[1][0],values[0][1]*values[1][1]],[48,64]);
   assert.match(await pilot.innerText(),/Each marker is compared across samples using its own validated, blank-corrected assay/is);
   assert.match(await pilot.innerText(),/without fraction-specific inhibition; activity could still change during preparation/i);
   await verifyTableFits(page,'#fractionation-pilot .fraction-table-scroll',`Challenge ${width}`);
   await audit(page,'#fractionation-pilot',`Challenge table ${width}`);
   await pilot.getByRole('radio',{name:'Pellet B'}).check();await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
   const enrichmentRetry=await pilot.locator('.osm-feedback').innerText();
   assert.match(enrichmentRetry,/Which value in the mitochondrial-marker row is greater/i);
   assert.doesNotMatch(enrichmentRetry,/A is 12|B is 8|Pellet A/i);
   await pilot.getByRole('button',{name:'Try again'}).press('Enter');await pilot.getByRole('radio',{name:'Pellet A'}).check();await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
   assert.match(await pilot.locator('.osm-feedback').innerText(),/12 U mg⁻¹.*8 U mg⁻¹.*does not establish purity/is);
   await page.screenshot({path:`/tmp/narajos-fractionation-challenge-${width}.png`,fullPage:true});
   await pilot.locator('.fraction-table-scroll').scrollIntoViewIfNeeded();
   await page.screenshot({path:`/tmp/narajos-fractionation-challenge-viewport-${width}.png`});
   await pilot.getByRole('link',{name:/Continue: Calculate recovered activity/}).press('Enter');
   await pilot.getByRole('heading',{name:'Calculate recovered activity'}).waitFor();
   await pilot.locator('#osmosis-answer').fill('8');await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
   const recoveryRetry=await pilot.locator('.osm-feedback').innerText();
   assert.match(recoveryRetry,/activity per mg of protein relate to the total protein/i);
   assert.doesNotMatch(recoveryRetry,/8 U mg⁻¹|8 mg|64 U/i);
   await pilot.getByRole('button',{name:'Try again'}).press('Enter');await pilot.locator('#osmosis-answer').fill('64');await pilot.getByRole('button',{name:'Check answer'}).press('Enter');assert.match(await pilot.locator('.osm-feedback').innerText(),/64 U.*48 U/is);
   await pilot.getByRole('link',{name:/Back: Compare enrichment/}).press('Enter');
   await pilot.getByRole('heading',{name:'Compare enrichment'}).waitFor();
   assert(await pilot.getByRole('radio',{name:'Pellet A'}).isChecked());assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'correct');
   await pilot.getByRole('link',{name:/Continue: Calculate recovered activity/}).press('Enter');
   await pilot.getByRole('heading',{name:'Calculate recovered activity'}).waitFor();
   assert.equal(await pilot.locator('#osmosis-answer').inputValue(),'64');assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'correct');
   await pilot.getByRole('link',{name:/Continue: Choose for a purpose/}).press('Enter');
   await pilot.getByRole('heading',{name:'Choose for a purpose'}).waitFor();
   const draft='A for enrichment and B for recovery; activity is not proof of purity.';
   await pilot.locator('textarea').fill(draft);
   for(const reviewed of [false,true]){
    if(reviewed){await pilot.getByRole('button',{name:'Review answer'}).press('Enter');assert.match(await pilot.locator('.osm-feedback').innerText(),/48 U.*48%.*64 U.*64%.*lysosomal marker is 1\.0 U mg⁻¹ in A and 1\.5 U mg⁻¹ in B.*released enzyme/is);}
    await pilot.getByRole('link',{name:'Learn',exact:true}).press('Enter');
    await page.getByRole('link',{name:'Return to your Challenge question'}).press('Enter');
    assert.equal(await pilot.locator('textarea').inputValue(),draft);
    assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),reviewed?'review':null);
   }
   await pilot.getByRole('link',{name:'Learn',exact:true}).press('Enter');
   await page.getByRole('link',{name:'Return to your Challenge question'}).waitFor();
   await page.goBack();await pilot.getByRole('heading',{name:'Choose for a purpose'}).waitFor();
   assert.equal(await pilot.locator('textarea').inputValue(),draft);assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'review');
   await pilot.getByRole('link',{name:/Continue: Test the interpretation/}).press('Enter');
   await pilot.getByRole('heading',{name:'Test the interpretation'}).waitFor();
   await pilot.locator('textarea').fill('Compare methods and use independent markers and microscopy.');await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
   assert.match(await pilot.locator('.osm-feedback').innerText(),/different components may sediment together.*independent biological samples.*matched aliquots.*independent markers and microscopy.*neither alone establishes normal function/is);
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
    /60 ÷ 120 × 100 = 50%.*not a percentage of intact mitochondria/is,
    /120 U ÷ 25 mg = 4\.8 U mg⁻¹.*12 ÷ 4\.8 = 2\.5 times.*not a measure of purity/is,
    /20 U.*20 U.*6 U.*106 U.*14 U/is,
    /10 U.*10 U.*48 U.*6 U.*74 U.*16 U.*difference alone does not establish/is,
    /50%.*other fractions also have activity.*does not count intact mitochondria.*lysosomal marker activity/is,
    /independent biological samples.*equal aliquots.*second-spin forces.*independent markers.*assay blanks/is
   ];
   for(let i=1;i<=10;i++){
    const review=page.getByLabel(`Review answer ${i}`,{exact:true});assert.equal(await review.count(),1);
    await review.press('Enter');assert.equal(await page.locator('details.answer[open]').count(),1);
    const text=await review.locator('..').innerText();assert.match(text,/Check:.*Model:/s);assert.match(text,models[i-1]);await review.press('Enter');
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
     const pilot=page.locator('#fractionation-pilot');await pilot.getByRole('heading',{name:'Follow the material'}).waitFor();
     await pilot.getByRole('link',{name:'Learn',exact:true}).press('Enter');
     await page.getByRole('link',{name:'Return to your Challenge question'}).press('Enter');
     await pilot.getByRole('heading',{name:'Follow the material'}).waitFor();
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
  await blocked.goto(app+'#challenge-a2-fract?route=challenge&task=challenge-decision');
  const pilot=blocked.locator('#fractionation-pilot');assert.match(await pilot.locator('.osm-storage').innerText(),/kept on this page only/i);
  await pilot.locator('textarea').fill('Draft without storage');await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
  await pilot.getByRole('link',{name:'Learn',exact:true}).press('Enter');await blocked.getByRole('link',{name:'Return to your Challenge question'}).press('Enter');
  assert.equal(await pilot.locator('textarea').inputValue(),'Draft without storage');assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'review');
  await blocked.reload();assert.equal(await pilot.locator('textarea').inputValue(),'');
 }finally{await blocked.close();}
 const dark=await browser.newPage({viewport:{width:320,height:850},colorScheme:'dark',reducedMotion:'reduce'});
 try{
  await dark.goto(app+'#challenge-a2-fract?route=challenge&task=challenge-enrichment');
  await audit(dark,'#fractionation-pilot','dark Challenge');
  await dark.screenshot({path:'/tmp/narajos-fractionation-challenge-dark-320.png',fullPage:true});
  await dark.goto(ip);await audit(dark,'main','dark Independent Practice');
 }finally{await dark.close();}
 // Enlarged text must not split numbers or words inside the data tables.
 const enlarged=await browser.newPage({viewport:{width:320,height:850},reducedMotion:'reduce'});
 try{
  await enlarged.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,route=>route.abort());
  for(const [url,selector,label] of [[app+'#challenge-a2-fract?route=challenge&task=challenge-enrichment','.fraction-table-scroll','Challenge'],[ip,'.table-scroll','Independent Practice']]){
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
 console.log('Fractionation evidence: calculations, controls, five Challenge tasks, ten assignment reviews, keyboard, returns, blocked storage, 320/375/1280 and axe passed.');
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
