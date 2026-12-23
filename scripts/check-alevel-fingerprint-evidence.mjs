import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
import {readPracticeContent} from './independent-practice-content.mjs';

const {server,base}=await servePublic();
const browser=readPracticeContent(await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{headless:true,executablePath:'/usr/bin/chromium'}:{headless:true}));
const course=base+'/alevel/';
const at=(route,task)=>course+`#theory-a8-fingerprint?route=${route}&task=${task}`;
const errors=[];
const nums=s=>[...s.matchAll(/\d+/g)].map(m=>Number(m[0]));
const copies=s=>{const a=nums(s);return a.length===1?[a[0],a[0]]:a;};
async function rows(page,caption){const table=page.getByRole('table',{name:caption});await table.waitFor();return table.locator('tbody tr').evaluateAll(trs=>trs.map(tr=>[...tr.cells].map(td=>td.textContent.trim())));}
function parentFits(mother,offspring,candidate){return offspring.some((allele,index)=>mother.includes(allele)&&candidate.includes(offspring[1-index]));}
async function audit(page,scope,label){
 await page.addScriptTag({content:axe.source});
 const violations=await page.evaluate(async scope=>(await window.axe.run(scope,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)})),scope);
 assert.deepEqual(violations,[],label);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),label+' page does not overflow');
}
try {
 for(const width of [320,1280]){
  const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
  page.on('pageerror',e=>errors.push(e.message));
  await page.clock.install();
  const pilot=page.locator('#fingerprint-pilot');
  await page.goto(course+'#topic-a8');
  const card=page.locator('.concept').filter({has:page.locator('h3 a[href="#theory-a8-fingerprint?route=learn"]')});
  assert.equal(await card.count(),1);
  assert.equal(await card.getByRole('link',{name:/^Revise/}).getAttribute('href'),'#lesson-a8-fingerprint');
  assert.equal(await card.getByRole('link',{name:/^Challenge/}).getAttribute('href'),'#theory-a8-fingerprint?route=challenge');
  assert.equal(await card.getByRole('link',{name:/^Independent Practice/}).getAttribute('href'),'/alevel/independent-practice/fingerprint-evidence/');
  await card.locator('a.lesson-row-title').press('Enter');
  await pilot.getByRole('heading',{name:'From length to a gel band'}).waitFor();
  assert(await pilot.getByRole('img',{name:/wells near its negative electrode/i}).isVisible(),'reuse existing gel schematic');
  assert.equal(await page.getByRole('link',{name:'DNA probes and screening',exact:true}).getAttribute('href'),'/alevel/independent-practice/probe-screening/');
  assert.equal(await page.getByRole('link',{name:'Genetic crosses',exact:true}).getAttribute('href'),'/alevel/inheritance-carrier/');
  assert.equal(await page.getByRole('link',{name:'Gene regulation investigation',exact:true}).getAttribute('href'),'#exam-regulation');
  assert.deepEqual(await pilot.locator('.osm-routes a').allTextContents(),['Learn','Revise','Challenge']);
  assert.equal(await pilot.locator('.osm-routes [aria-current=page]').innerText(),'Learn');
  const controls=await pilot.locator('.osm-routes a').evaluateAll(els=>els.map(el=>({width:el.getBoundingClientRect().width,height:el.getBoundingClientRect().height,clipped:el.scrollWidth>el.clientWidth+1})));assert(controls.every(x=>x.height>=44&&!x.clipped));
  assert(Math.max(...controls.map(x=>x.width))-Math.min(...controls.map(x=>x.width))<2,'normal route controls are equal');
  await audit(page,'#fingerprint-pilot',`Learn ${width}`);
  await page.screenshot({path:`/tmp/fingerprint-learn-${width}.png`,fullPage:true});
  await pilot.getByRole('radio',{name:'260 bp'}).check();
  await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
  assert.match(await pilot.locator('.osm-feedback').innerText(),/Not quite/i);
  assert.equal(await pilot.getByText('Reteach',{exact:true}).count(),1);
  await pilot.locator('.osm-teaching summary').press('Enter');
  assert.match(await pilot.locator('.osm-teaching').innerText(),/shorter fragments travel further/i);
  assert(await pilot.getByRole('radio',{name:'260 bp'}).isChecked());
  await pilot.locator('.osm-teaching summary').press('Enter');
  await pilot.getByRole('radio',{name:'180 bp'}).check();
  await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
  assert.match(await pilot.locator('.osm-feedback').innerText(),/180 bp fragment is shorter/i);
  await pilot.getByRole('link',{name:/Continue: Follow inheritance/}).press('Enter');
  let data=await rows(page,'Worked family profile: fragment lengths (bp)');
  assert.deepEqual(data.map(r=>nums(r[2]).filter(n=>!nums(r[1]).includes(n))),[[180],[270],[350]]);
  assert(data.every(r=>parentFits(nums(r[1]),nums(r[2]),nums(r[3]))));
  await pilot.getByRole('radio',{name:'350 bp'}).check();
  await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
  await pilot.getByRole('link',{name:/Continue: Compare possible parents/}).press('Enter');
  data=await rows(page,'Guided family profile: fragment lengths (bp)');
  assert(data.every(r=>parentFits(nums(r[1]),nums(r[2]),nums(r[3]))));
  assert.deepEqual(data.map(r=>parentFits(nums(r[1]),nums(r[2]),nums(r[4]))),[true,false,true]);
  await pilot.getByRole('radio',{name:'K is compatible; L lacks a required length at B'}).check();
  await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
  assert.match(await pilot.locator('.osm-feedback').innerText(),/does not prove parentage/i);
  await pilot.getByRole('link',{name:/Continue: Apply the comparison independently/}).press('Enter');
  data=await rows(page,'Trace and reference profiles: fragment lengths (bp)');
  assert(data.every(r=>r[1]===r[2])); assert.equal(data.filter(r=>r[1]!==r[3]).length,1);
  await pilot.locator('textarea').fill('R matches all tested loci, but these few loci cannot establish a unique source.');
  await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
  assert.match(await pilot.locator('.osm-feedback').innerText(),/has not marked your writing/i);
  await pilot.getByRole('link',{name:/Back: Compare possible parents/}).press('Enter');
  await pilot.getByRole('link',{name:/Continue: Apply the comparison independently/}).press('Enter');
  assert.match(await pilot.locator('textarea').inputValue(),/^R matches/);
  assert.match(await pilot.locator('.osm-feedback').innerText(),/has not marked your writing/i);
  await page.goto(at('challenge','challenge-length'));
  await pilot.getByRole('radio',{name:'310, 230, 150 bp'}).check();
  await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
  assert.match(await pilot.locator('.osm-feedback').innerText(),/longest fragment.*shortest/is);
  await pilot.getByRole('link',{name:/Continue: When two candidates fit/}).press('Enter');
  // The three-locus gel picture (three gels stacked, one per locus) replaces the table. Read every band position back to a length and compare it with the SVG title.
  const gel=pilot.locator('.lesson-challenge-figure svg').first();await gel.waitFor();
  const titleText=await gel.locator('title').textContent();
  const drawn=await gel.evaluate(svg=>[...svg.querySelectorAll('rect[fill="#2f4a66"]')].map(r=>{const x=+r.getAttribute('x'),y=+r.getAttribute('y')+2,panel=Math.floor((y-100)/96),lane=Math.round((x+12-58)/44),top=[180,280,380][panel],oy=[108,204,300][panel];return {panel,lane,len:Math.round(top-(y-oy-8)/0.85)};}));
  const fromTitle={};for(const m of titleText.matchAll(/Locus ([ABC]): known parent (\d+) and (\d+), offspring (\d+) and (\d+), P (\d+) and (\d+), Q (\d+) and (\d+)/g))fromTitle[m[1]]=[[m[2],m[3]],[m[4],m[5]],[m[6],m[7]],[m[8],m[9]]].map(l=>l.map(Number));
  assert.equal(Object.keys(fromTitle).length,3);assert.equal(drawn.length,24);
  ['A','B','C'].forEach((locus,panel)=>fromTitle[locus].forEach((lens,lane)=>assert.deepEqual(drawn.filter(b=>b.panel===panel&&b.lane===lane).map(b=>b.len).sort((a,b)=>a-b),lens,`gel bands at locus ${locus}, lane ${lane}`)));
  data=['A','B','C'].map(l=>[l,...fromTitle[l].map(x=>x.join(', '))]);
  assert(data.every(r=>parentFits(nums(r[1]),nums(r[2]),nums(r[3]))&&parentFits(nums(r[1]),nums(r[2]),nums(r[4]))));
  await pilot.getByRole('radio',{name:'Both are compatible at these loci'}).check();
  await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
  await pilot.getByRole('link',{name:/Continue: Interpret a model mixture/}).press('Enter');
  await pilot.getByRole('heading',{name:'Interpret a model mixture',exact:true}).waitFor();
  assert.match(await pilot.innerText(),/exactly two people contributed DNA and all their alleles .* were detected/i);
  data=await rows(page,'Possible contributors at the same locus (bp)');
  const union=a=>[...new Set(a)].sort((a,b)=>a-b);
  assert.deepEqual(union([100,140,...nums(data[0][1])]),[100,140,160]);
  assert.deepEqual(union([100,140,...nums(data[1][1])]),[100,140,180]);
  await pilot.getByRole('radio',{name:'X fits; Y would add a 180 bp band'}).check();
  await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
  await pilot.getByRole('link',{name:/Continue: A missing band/}).press('Enter');
  const incompleteData=await rows(page,'Trace and reference: fragment lengths (bp)');
  assert.equal(incompleteData[1][1],'200 detected; completeness unknown');
  assert.match(await pilot.innerText(),/control for locus B failed, so some B fragments may not have been detected/i);
  await pilot.locator('textarea').fill('The B profile may be incomplete; repeat with a valid control.');
  await pilot.getByRole('button',{name:'Hint',exact:true}).press('Enter');
  assert.equal(await pilot.getByRole('button',{name:/Show answer/}).count(),0);
  await page.clock.fastForward(10001);
  await pilot.getByRole('button',{name:/Show answer/}).press('Enter');
  const help=await pilot.locator('.osm-hints').innerText();
  assert.match(help,/cannot be excluded/i);
  assert.match(help,/allele could have been missed.*whether the B profile is complete is unknown/i);
  assert.match(help,/repeat B/i);
  assert.match(await pilot.locator('textarea').inputValue(),/may be incomplete/);
  assert.equal(await pilot.getByText('Reteach',{exact:true}).count(),1);
  await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
  const incompleteReview=await pilot.locator('.osm-feedback').innerText();
  assert.match(incompleteReview,/not marked your writing/i);
  assert.match(incompleteReview,/may be present but not detected; R cannot be excluded/i);
  assert.match(incompleteReview,/allele could have been missed.*whether the B profile is complete is unknown/i);
  assert.match(incompleteReview,/repeat B/i);
  assert.doesNotMatch(incompleteReview,/(?:known to be incomplete|profile is incomplete|trace is incomplete)/i);
  await audit(page,'#fingerprint-pilot',`Challenge ${width}`);
  await page.screenshot({path:`/tmp/fingerprint-challenge-${width}.png`,fullPage:true});
  await pilot.getByRole('link',{name:/Continue: Evaluate a reported match/}).press('Enter');
  await pilot.getByRole('heading',{name:'Evaluate a reported match'}).waitFor();
  assert.match(await pilot.innerText(),/negative control prepared without sample or reference DNA also produced a band/i);
  await pilot.locator('textarea').fill('The control needs investigation and a match cannot establish presence.');
  await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
  const controlCriteria=await pilot.locator('.osm-criteria').innerText();
  assert.match(controlCriteria,/suggests possible contamination or another problem/i);
  assert.match(controlCriteria,/does not show when or how DNA was deposited/i);
  // The old question remains intact through both checked and unchecked detours.
  for(const checked of [false,true]){
    await page.goto(course+'#lesson-a8-fingerprint');
    if(await page.locator('#go').count())await page.locator('#go').press('Enter');
    const q=page.locator('#qf');await q.waitFor();
    // A pointer click on a correct answer may auto-check it after 150 ms.
    // Keyboard selection keeps this journey unchecked until the explicit Check.
    const answer=q.getByRole('radio').first();await answer.focus();await page.keyboard.press('Space');
    assert(await answer.isChecked());
    const question=await q.locator('legend').innerText();
    if(checked){
      await page.locator('#act').press('Enter');
      await page.locator('#fb').waitFor({state:'visible'});
    }
    const feedback=checked?await page.locator('#fb').innerText():null;
    await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Learn',exact:true}).press('Enter');
    await pilot.getByRole('heading',{name:'From length to a gel band'}).waitFor();
    await pilot.locator('.osm-routes').getByRole('link',{name:'Challenge',exact:true}).press('Enter');
    await pilot.getByRole('heading',{name:'Read an unfamiliar gel'}).waitFor();
    await page.getByRole('link',{name:'Review key ideas and diagrams'}).press('Enter');
    await page.waitForURL('**/#catchup-a8-fingerprint');
    await pilot.waitFor({state:'detached'}); // The hash changes before the recap has rendered.
    await page.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
    await page.waitForURL('**/#lesson-a8-fingerprint'); await q.waitFor();
    if(checked) await page.locator('#fb').waitFor({state:'visible'});
    assert(await answer.isChecked());assert.equal(await q.locator('legend').innerText(),question);
    if(checked)assert.equal(await page.locator('#fb').innerText(),feedback);
  }
  await page.goto(course+'#challenge-a8-fingerprint');
  await pilot.getByRole('heading',{name:'Read an unfamiliar gel'}).waitFor();
  await page.goto(course+'#catchup-a8-fingerprint-2');
  assert.match(await page.locator('main').innerText(),/electrophoresis/i);
  // Evaluate the independent assignment using its actual table, not a copied key.
  await page.goto(course+'independent-practice/fingerprint-evidence/');
  assert.match(await page.locator('main').innerText(),/25–45 minutes/);
  assert.match(await page.locator('main').innerText(),/negative control prepared without sample or reference DNA/i);
  assert.equal(await page.locator('details.answer').count(),10);
  assert.match(await page.locator('#diversity').innerText(),/For the nursery profiles in the table below, assume each sample is single-source and complete/i);
  const breeding=await page.locator('#breeding').innerText();
  assert.match(breeding,/For questions 5 and 6, assume there is no mutation or sample error/i);
  assert.match(breeding,/In a separate case, another seedling/i);
  assert.deepEqual(await page.locator('details.answer summary').evaluateAll(els=>els.map(el=>el.getAttribute('aria-label'))),Array.from({length:10},(_,i)=>`Review answer ${i+1}`));
  assert.equal(await page.locator('details.answer[open]').count(),0);
  const marker=await rows(page,'Simulated size marker');
  assert.deepEqual(marker.map(r=>nums(r[0])[0]),[100,200,300,400]);
  assert.deepEqual(marker.map(r=>Number(r[1])),[45,31,23,17]);
  assert.equal(marker.find(r=>Number(r[1])===31)[0],'200');
  const nursery=await rows(page,'Simulated fragment lengths (bp) at each locus');
  const fen=nursery.slice(0,3),wood=nursery.slice(3);
  assert.equal(fen.flatMap(r=>copies(r[1])).filter(n=>n===120).length,4);
  for(const col of [1,2,3]){
    assert.equal(new Set(fen.flatMap(r=>copies(r[col]))).size,2);
    assert.equal(new Set(wood.flatMap(r=>copies(r[col]))).size,3);
  }
  const offspring=[[120,140],[220,240],[300,340]], egg=fen[0];
  assert(wood.slice(0,2).every(r=>offspring.every((o,i)=>parentFits(copies(egg[i+1]),o,copies(r[i+1])))));
  assert.deepEqual(union([...copies(egg[3]),...copies(wood[0][3])]),[300,340]);
  assert.deepEqual(union([...copies(egg[3]),...copies(wood[1][3])]),[300,320,340]);
  const reviewKeys=[/Approximately 200 bp.*400 bp/s,/two P alleles.*120 bp/s,/4\s+6.*66\.7%/s,/Fen has two lengths.*Wood has three/s,/P 140 bp, Q 240 bp and R 340 bp/s,/Both W1 and W2.*compatible/s,/rare mutation.*repeat/s,/F1 and W2.*300, 320 and 340 bp/s,/failed control.*140 bp allele/s,/contamination.*more loci/s];
  for(let i=0;i<reviewKeys.length;i++){
    const review=page.getByLabel(`Review answer ${i+1}`,{exact:true});
    await review.press('Enter');
    assert.equal(await page.locator('details.answer[open]').count(),1,`review ${i+1} opens alone`);
    assert.match(await page.locator('details.answer[open]').innerText(),reviewKeys[i],`review ${i+1} has its own criteria and model`);
    await review.press('Enter');
  }
  await page.getByLabel('Review answer 3').press('Enter');
  assert.match(await page.locator('details.answer[open]').innerText(),/4\s+6.*66\.7%/s);
  assert.equal(await page.locator('details.answer[open]').count(),1);
  await audit(page,'main',`Independent ${width}`);
  await page.screenshot({path:`/tmp/fingerprint-practice-${width}.png`,fullPage:true});
  await page.close();
 }
 // Use both fallback and bundled Poppins weights at normal phone size.
 const fontCSS=[600,700].map(weight=>`@font-face{font-family:Poppins;src:url(data:font/woff2;base64,${readFileSync(`scripts/fixtures/poppins/Poppins-${weight}-latin.woff2`).toString('base64')}) format('woff2');font-weight:${weight}}`).join('\n');
 for(const mode of ['fallback','poppins']) {
   const page=await browser.newPage({viewport:{width:320,height:850},reducedMotion:'reduce'});
   await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,route=>route.abort());
   await page.goto(at('learn','learn-guided'));
   if(mode==='poppins') await page.addStyleTag({content:fontCSS});
   await page.evaluate(()=>document.fonts.ready);
   if(mode==='poppins') assert(await page.evaluate(()=>[...document.fonts].some(f=>/Source Sans 3/.test(f.family)&&f.weight==='700'&&f.status==='loaded')));
   const links=await page.locator('#fingerprint-pilot .osm-routes a').evaluateAll(els=>els.map(el=>{const r=document.createRange();r.selectNodeContents(el);return {lines:r.getClientRects().length,clipped:el.scrollWidth>el.clientWidth+1,width:el.getBoundingClientRect().width};}));
   assert(links.every(x=>x.lines===1&&!x.clipped));
   assert(Math.max(...links.map(x=>x.width))-Math.min(...links.map(x=>x.width))<2);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
   await page.screenshot({path:`/tmp/fingerprint-${mode}-320.png`,fullPage:true});
   await page.close();
 }
 // Dark mode, enlarged text, keyboard focus and local scrolling, in the real shell.
 for(const [path,label] of [[at('learn','learn-guided'),'guide'],[course+'independent-practice/fingerprint-evidence/','practice']]){
   const page=await browser.newPage({viewport:{width:320,height:850},colorScheme:'dark',reducedMotion:'reduce'});
   page.on('pageerror',e=>errors.push(e.message));await page.goto(path);
   await page.addStyleTag({content:'html {font-size: 200% !important}'});
   await page.evaluate(()=>document.fonts.ready);
   if(label==='guide') {
     const links=await page.locator('#fingerprint-pilot .osm-routes a').evaluateAll(els=>els.map(el=>{const b=el.getBoundingClientRect();return {top:b.top,bottom:b.bottom,left:b.left,right:b.right,clipped:el.scrollWidth>el.clientWidth+1};}));
     assert(links.every(x=>!x.clipped&&x.left>=0&&x.right<=320));
     assert(links[0].bottom<=links[1].top&&links[1].bottom<=links[2].top,'large-text routes stack without overlap');
     const brand=await page.locator('header.top .brand').boundingBox(),home=await page.locator('header.top .narajos-home').boundingBox();
     assert(brand.y+brand.height<=home.y,'large-text header wraps before its controls');
   }
   const table=page.locator('.fingerprint-table-scroll').first();
   await table.focus();assert(await table.evaluate(el=>el.matches(':focus-visible')&&parseFloat(getComputedStyle(el).outlineWidth)>=3));
   const before=await table.evaluate(el=>el.scrollLeft);await page.keyboard.press('ArrowRight');
   await page.waitForTimeout(300);assert((await table.evaluate(el=>el.scrollLeft))>before,'keyboard scrolls the local data region');
   await audit(page,'main',`Dark enlarged ${label}`);
   await page.screenshot({path:`/tmp/fingerprint-dark-large-${label}-320.png`,fullPage:true});
   await page.close();
 }
 const unavailable=await browser.newPage({viewport:{width:320,height:850}});
 await unavailable.addInitScript(()=>Object.defineProperty(window,'sessionStorage',{get(){throw new DOMException('Unavailable','SecurityError');}}));
 await unavailable.goto(at('learn','learn-guided'));
 assert.match(await unavailable.locator('#fingerprint-pilot .osm-storage').innerText(),/kept on this page only/i);
 await unavailable.close();
 assert.deepEqual(errors,[],'no browser errors');
 console.log('Fingerprint evidence: data and answer keys, all nine tasks, assignment, keyboard, support and returns, accessibility and layouts passed.');
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
