import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
import {readPracticeContent} from './independent-practice-content.mjs';

const {server,base}=await servePublic();
const browser=readPracticeContent(await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {}));
const app=base+'/alevel/';
const fontCSS=[600,700].map(weight=>`@font-face{font-family:Poppins;src:url(data:font/woff2;base64,${readFileSync(`scripts/fixtures/poppins/Poppins-${weight}-latin.woff2`).toString('base64')}) format('woff2');font-weight:${weight}}`).join('\n');
const errors=[];
async function audit(page,selector,label){
  await page.addScriptTag({content:axe.source});
  const violations=await page.evaluate(async target=>(await window.axe.run(target,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(({id,nodes})=>[id,nodes.map(({target})=>target)]),selector);
  assert.deepEqual(violations,[],`${label} accessibility`);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`${label} fits the viewport`);
}
async function loadFont(page){
  await page.addStyleTag({content:fontCSS});
  await page.evaluate(async()=>{await document.fonts.load('700 16px "Source Sans 3"');await document.fonts.ready;});
  assert(await page.evaluate(()=>[...document.fonts].some(f=>/Source Sans 3/.test(f.family)&&f.weight==='700'&&f.status==='loaded')),'Poppins fixture loaded');
}
async function textFits(page,selector,label){
  const failures=await page.locator(selector).evaluateAll(elements=>elements.flatMap(el=>{
    if(!el.getClientRects().length)return [];
    const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),issues=[];let n;
    while((n=walker.nextNode())){
      const range=document.createRange();range.selectNodeContents(n);const rect=range.getBoundingClientRect();
      const parent=el.getBoundingClientRect();
      if(rect.width && (rect.left < parent.left-2 || rect.right > parent.right+2))issues.push({text:n.textContent.trim().slice(0,100),left:rect.left,right:rect.right,parentLeft:parent.left,parentRight:parent.right});
    }
    return issues;
  }));
  assert.deepEqual(failures,[],`${label} visible text fits its container`);
}
try {
  for(const width of [1280,320]){
    const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
    page.on('pageerror',e=>errors.push(e.message));
    await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,r=>r.abort());
    await page.clock.install();
    const pilot=page.locator('#polymer-pilot');
    try{
      await page.goto(app+'#topic-a1');
      for(const concept of ['polysac','enzymes']){
        const card=page.locator('.concept').filter({has:page.locator(`h3 a[href="#catchup-a1-${concept}"]`)});
        assert.equal(await card.count(),1);
        assert.equal(await card.locator(`a[href="#polymer-${concept}?route=challenge"]`).count(),1,'existing polymer Challenge remains available');
        assert.equal(await card.getByRole('link',{name:/^Independent Practice/}).getAttribute('href'),'/alevel/independent-practice/polymer-evidence/');
        // Lesson hub: the box's Challenge star opens the polymer activity; its Learn route keeps its own address.
        await page.goto(page.url().replace(/#.*$/,'')+`#polymer-${concept}?route=learn`);
        await pilot.getByRole('heading',{name:concept==='polysac'?'Read an unfamiliar carbohydrate':'Explain specificity in exam wording'}).waitFor();
        assert.equal(await pilot.locator('.osm-routes [aria-current="page"]').innerText(),'Learn');
        assert.equal(await pilot.locator('.osm-routes').getByRole('link',{name:'Revise',exact:true}).getAttribute('href'),`#lesson-a1-${concept}`);
        await page.goto(app+`#catchup-a1-${concept}-1`);
        assert(await page.getByRole('link',{name:concept==='polysac'?/Continue: unfamiliar polymer structures/:/Continue: enzyme specificity/}).isVisible(),'existing teaching links to the Learn route');
        await page.goto(app+'#topic-a1');
      }
      await page.goto(app+'#polymer-polysac?route=learn&task=poly-learn-read');
      await loadFont(page);
      assert.equal(await page.locator('h1#polymer-heading').innerText(),'Unfamiliar polymers');
      assert.match(await pilot.locator('figure.polymer-diagram svg[role=img]').first().getAttribute('aria-label'),/Raffinose.*Stachyose/);
      assert.equal(await pilot.locator('figure.polymer-diagram .polymer-diagram-panel').first().evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(255, 255, 255)','diagram sits on a white panel');
      const routes=await pilot.locator('.osm-routes a').evaluateAll(xs=>xs.map(x=>{const r=document.createRange();r.selectNodeContents(x);const b=x.getBoundingClientRect();return {text:x.textContent.trim(),width:b.width,height:b.height,lines:r.getClientRects().length,clipped:x.scrollWidth>x.clientWidth+1};}));
      assert.deepEqual(routes.map(x=>x.text),['Learn','Revise','Challenge']);
      assert(routes.every(x=>x.lines===1&&x.height>=44&&!x.clipped));
      assert(Math.max(...routes.map(x=>x.width))-Math.min(...routes.map(x=>x.width))<2);
      await audit(page,'#polymer-pilot',`Learn ${width}`);
      await page.screenshot({path:`/tmp/polymer-learn-${width}.png`,fullPage:true});
      await pilot.locator('#osmosis-answer').fill('4');
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      assert.match(await pilot.locator('.osm-feedback').innerText(),/not quite/i);
      await pilot.getByRole('button',{name:'Try again'}).press('Enter');
      await pilot.locator('#osmosis-answer').fill('3');
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      await pilot.getByRole('link',{name:/Continue: Branched or unbranched/}).press('Enter');
      await pilot.getByRole('heading',{name:'Branched or unbranched?'}).waitFor();
      await textFits(page,'#polymer-pilot .osm-choice','#polymer-pilot choices');
      await pilot.getByRole('radio',{name:/Molecule Y, because it has more chain ends/}).check();
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      await pilot.getByRole('link',{name:/Continue: Compare with a molecule/}).press('Enter');
      await pilot.getByRole('link',{name:/Back: Branched/}).press('Enter');
      assert(await pilot.getByRole('radio',{name:/Molecule Y, because it has more chain ends/}).isChecked(),'Back restores checked answer');
      assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'correct');

      // Polysaccharides Challenge: no active-site content; accessible start, then rising demand.
      const polyIds=['poly-challenge-monomer','poly-challenge-reaction','poly-challenge-water','poly-challenge-compare','poly-challenge-store','poly-challenge-branch','poly-challenge-rate','poly-challenge-evaluate'];
      for(const task of polyIds){
        await page.goto(app+`#polymer-polysac?route=challenge&task=${task}`);
        assert.equal(await pilot.locator('.osm-routes [aria-current="page"]').innerText(),'Challenge');
        assert.doesNotMatch(await pilot.locator('.osm-task').innerText(),/active site|enzyme–substrate|tertiary/i,`${task} uses only the polysaccharides lesson and earlier`);
      }
      await page.goto(app+'#polymer-polysac?route=challenge&task=poly-challenge-monomer');
      await loadFont(page);
      assert.equal(await pilot.locator('.osm-eyebrow').innerText(),'Challenge · 1 of 8');
      assert.equal(await pilot.locator('input[type=radio]').count(),4,'first Challenge question is multiple choice');
      await pilot.getByRole('radio',{name:'Fructose',exact:true}).check();
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'correct');
      await audit(page,'#polymer-pilot',`Challenge ${width}`);
      await page.goto(app+'#polymer-polysac?route=challenge&task=poly-challenge-water');
      await pilot.locator('#osmosis-answer').fill('30');
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      assert.match(await pilot.locator('.osm-feedback').innerText(),/Count bonds, not units/);
      await pilot.getByRole('button',{name:'Try again'}).press('Enter');
      await pilot.locator('#osmosis-answer').fill('29');
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'correct');
      await page.goto(app+'#polymer-polysac?route=challenge&task=poly-challenge-rate');
      const rows=await pilot.locator('table tbody tr').evaluateAll(xs=>xs.map(tr=>Array.from(tr.querySelectorAll('td'),x=>Number(x.textContent))));
      assert.deepEqual(rows,[[13,1],[31,1]]);
      assert.deepEqual(rows.map(([e,b])=>(e-b)/10),[1.2,3]);
      assert.match(await pilot.innerText(),/simulated/i);
      await pilot.locator('#osmosis-answer').fill('3.0');
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'correct');
      await textFits(page,'#polymer-pilot table th, #polymer-pilot table td, #polymer-pilot table caption',`Challenge table ${width}`);
      assert(await pilot.locator('.polymer-table-scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'table fits without clipping');
      await page.goto(app+'#polymer-polysac?route=challenge&task=poly-challenge-compare');
      await pilot.locator('textarea').fill('Inulin is fructose; starch is α-glucose. Inulin is unbranched.');
      await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
      assert.match(await pilot.locator('.osm-feedback').innerText(),/site has not marked your writing/i);
      assert.equal(await pilot.locator('.osm-feedback .osm-criteria li').count(),3,'mark points are listed one by one');
      await textFits(page,'#polymer-pilot .osm-feedback p, #polymer-pilot .osm-feedback li',`Challenge feedback ${width}`);
      await page.screenshot({path:`/tmp/polymer-challenge-${width}.png`,fullPage:true});
      assert.equal(await page.getByRole('link',{name:'Enzyme inhibition'}).getAttribute('href'),'#catchup-a1-enzfactors2');
      await pilot.locator('.osm-routes').getByRole('link',{name:'Learn',exact:true}).press('Enter');
      await pilot.getByRole('heading',{name:'Compare with a molecule you know'}).waitFor();
      await pilot.locator('.osm-routes').getByRole('link',{name:'Challenge',exact:true}).press('Enter');
      await pilot.getByRole('heading',{name:'Compare inulin with starch'}).waitFor();
      assert.match(await pilot.locator('textarea').inputValue(),/unbranched/,'route switch restores draft');

      // Enzymes lesson: its own Learn and Challenge; nothing from rates or inhibitors.
      await page.goto(app+'#polymer-enzymes?route=learn');
      await pilot.getByRole('heading',{name:'Explain specificity in exam wording'}).waitFor();
      assert.equal(await page.locator('h1#polymer-heading').innerText(),'Enzyme specificity');
      const enzIds=['enz-challenge-read','enz-challenge-control','enz-challenge-score','enz-challenge-explain','enz-challenge-fit','enz-challenge-related','enz-challenge-gut','enz-challenge-evaluate'];
      for(const task of enzIds){
        await page.goto(app+`#polymer-enzymes?route=challenge&task=${task}`);
        assert.doesNotMatch(await pilot.locator('.osm-task').innerText(),/inhibit|denatur|initial rate|tangent/i,`${task} does not need later lessons`);
      }
      await page.goto(app+'#polymer-enzymes?route=challenge');
      await pilot.getByRole('heading',{name:'Read the results'}).waitFor();
      await pilot.getByRole('radio',{name:'Enzyme A',exact:true}).check();
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'correct');
      assert(await pilot.locator('.polymer-table-scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'enzyme results table fits without clipping');
      await audit(page,'#polymer-pilot',`Enzyme Challenge ${width}`);
      await page.goto(app+'#polymer-enzymes?route=challenge&task=enz-challenge-related');
      assert.match(await pilot.locator('figure.polymer-diagram svg[role=img]').getAttribute('aria-label'),/Sucrose.*Inulin/);
      await page.goto(app+'#polymer-enzymes?route=learn&task=enz-learn-related');
      await pilot.getByRole('button',{name:'Hint',exact:true}).press('Enter');
      assert.equal(await pilot.getByRole('button',{name:/Show answer/}).count(),0);
      await page.clock.fastForward(10001);
      await pilot.getByRole('button',{name:/Show answer/}).press('Enter');
      assert.match(await pilot.locator('.osm-hints').innerText(),/not complementary to the active site/i);
      assert.equal(await pilot.getByText('Reteach',{exact:true}).count(),1);
      for(const concept of ['polysac','enzymes']){
        const first=concept==='polysac'?'Read the diagram':'Read the results';
        const learnFirst=concept==='polysac'?'Read an unfamiliar carbohydrate':'Explain specificity in exam wording';
        await page.goto(app+`#challenge-a1-${concept}`);
        await pilot.getByRole('heading',{name:first}).waitFor();
        await page.goto(app+`#lesson-a1-${concept}`);
        if(await page.locator('#go').count())await page.locator('#go').press('Enter');
        const choice=page.locator('#qf input[type=radio]').first();
        await choice.focus(); await page.keyboard.press('Space');
        const value=await choice.inputValue(),prompt=await page.locator('#qf legend').first().innerText();
        await page.locator('.learning-routes').getByRole('link',{name:'Learn',exact:true}).press('Enter');
        await page.getByRole('link',{name:concept==='polysac'?/Continue: unfamiliar polymer structures/:/Continue: enzyme specificity/}).press('Enter');
        await pilot.getByRole('heading',{name:learnFirst}).waitFor();
        await page.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
        assert.equal(await page.locator('#qf legend').first().innerText(),prompt);
        assert.equal(await page.locator('#qf input[type=radio]:checked').inputValue(),value,'unchecked draft survives Learn detour');
        assert(await page.locator('#fb').isHidden(),'draft remains unchecked');
      }
      await page.goto(base+'/alevel/independent-practice/polymer-evidence/');
      await loadFont(page);
      assert.match(await page.locator('main').innerText(),/25–45 minutes/);
      assert.equal(await page.locator('details.answer').count(),10);
      assert.equal(await page.locator('details.answer[open]').count(),0);
      const ipRows=await page.locator('#time-course table tbody tr').evaluateAll(xs=>xs.map(tr=>[Number(tr.querySelector('th').textContent),...Array.from(tr.querySelectorAll('td'),x=>Number(x.textContent))]));
      assert.deepEqual(ipRows,[[0,100,100,100],[5,99,80,95],[10,98,65,90],[15,97,55,86]]);
      assert.equal((ipRows[0][2]-ipRows[1][2])/5,4,'X decreases by four percentage points per minute over 0–5 min');
      assert.equal((ipRows[2][2]-ipRows[3][2])/5,2,'X decreases by two percentage points per minute over 10–15 min');
      const bufferLoss=ipRows[0][1]-ipRows[3][1];
      assert.deepEqual([ipRows[0][2]-ipRows[3][2]-bufferLoss,ipRows[0][3]-ipRows[3][3]-bufferLoss],[42,11],'background-corrected decreases');
      assert.match(await page.locator('#time-course').innerText(),/large-fragment fraction.*does not identify the smaller products/is);
      assert.match(await page.locator('#interpret').textContent(),/assay estimates M remaining in large fragments, not free xylose/i);
      assert.match(await page.locator('#design').innerText(),/untreated X, heat-treated X and a buffer control.*60%, 94% and 97%/is);
      for(let i=1;i<=10;i++){
        const review=page.getByLabel(`Review answer ${i}`,{exact:true});
        assert.equal(await review.count(),1);
        await review.press('Enter');
        assert.equal(await page.locator('details.answer[open]').count(),1,'reviews open independently');
        assert.match(await review.locator('..').innerText(),/Model answer/s);
        await review.press('Enter');
      }
      await page.getByLabel('Review answer 4',{exact:true}).press('Enter');
      assert.match(await page.locator('details.answer[open]').innerText(),/4 percentage points min⁻¹.*2 percentage points min⁻¹/s);
      await page.getByLabel('Review answer 4',{exact:true}).press('Enter');
      await page.getByLabel('Review answer 5',{exact:true}).press('Enter');
      assert.match(await page.locator('details.answer[open]').innerText(),/42 percentage points.*11 percentage points/s);
      await textFits(page,'#time-course table th, #time-course table td, #time-course table caption',`Assignment table ${width}`);
      assert(await page.locator('#time-course .table-scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'assignment table fits without clipping');
      await audit(page,'main',`Independent Practice ${width}`);
      await page.screenshot({path:`/tmp/polymer-practice-${width}.png`,fullPage:true});
      for(const hash of ['#lesson-a1-pass1','#lesson-a1-ctx1','#exam-causal','#practical-1']){
        await page.goto(app+hash);
        assert((await page.locator('main').innerText()).length>100,`${hash} remains available`);
      }
    } finally {await page.close();}
  }
  const dark=await browser.newPage({viewport:{width:320,height:850},colorScheme:'dark',reducedMotion:'reduce'});
  try{
    for(const hash of ['#polymer-polysac?route=learn&task=poly-learn-branch','#polymer-polysac?route=challenge&task=poly-challenge-branch','#polymer-enzymes?route=challenge&task=enz-challenge-read']){
      await dark.goto(app+hash);
      await audit(dark,'#polymer-pilot',`dark ${hash}`);
    }
    await dark.screenshot({path:'/tmp/polymer-dark-320.png',fullPage:true});
  } finally {await dark.close();}
  const unavailable=await browser.newPage({viewport:{width:320,height:850}});
  try{
    await unavailable.addInitScript(()=>{Object.defineProperty(window,'sessionStorage',{get(){throw new DOMException('Unavailable','SecurityError');}})});
    await unavailable.goto(app+'#polymer-polysac?route=challenge&task=poly-challenge-store');
    assert.match(await unavailable.locator('#polymer-pilot .osm-storage').innerText(),/kept on this page only/i);
    await unavailable.locator('#polymer-pilot textarea').fill('Unsaved A');
    await unavailable.goto(app+'#polymer-polysac?route=challenge&task=poly-challenge-compare');
    await unavailable.goto(app+'#polymer-polysac?route=challenge&task=poly-challenge-store');
    assert.equal(await unavailable.locator('#polymer-pilot textarea').inputValue(),'Unsaved A','draft kept while the page stays open');
    await unavailable.reload();
    assert.equal(await unavailable.locator('#polymer-pilot textarea').inputValue(),'','unavailable storage does not claim reload persistence');
  } finally {await unavailable.close();}
  assert.deepEqual(errors,[],'no runtime errors');
  console.log('Polymer and enzyme-specificity Learn, Challenge and Independent Practice: desktop/320px, lesson scope, diagrams, calculations, support, returns, axe and reflow passed.');
} finally {await browser.close();await new Promise(resolve=>server.close(resolve));}
