import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';

const {server,base}=await servePublic();
const browser=await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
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
        await pilot.getByRole('heading',{name:'Read the structure'}).waitFor();
        assert.equal(await pilot.locator('.osm-routes [aria-current="page"]').innerText(),'Learn');
        assert.equal(await pilot.locator('.osm-routes').getByRole('link',{name:'Revise',exact:true}).getAttribute('href'),`#lesson-a1-${concept}`);
        await page.goto(app+`#catchup-a1-${concept}-1`);
        assert(await page.getByRole('link',{name:/Continue: unfamiliar polymer structure/}).isVisible(),'existing teaching links to new application');
        await page.goto(app+'#topic-a1');
      }
      await page.goto(app+'#polymer-polysac?route=learn&task=learn-structure');
      await loadFont(page);
      assert.match(await pilot.innerText(),/fructose.*β\(2→1\).*fructose/s);
      assert.match(await pilot.innerText(),/not molecular shapes/i);
      const routes=await pilot.locator('.osm-routes a').evaluateAll(xs=>xs.map(x=>{const r=document.createRange();r.selectNodeContents(x);const b=x.getBoundingClientRect();return {text:x.textContent.trim(),width:b.width,height:b.height,lines:r.getClientRects().length,clipped:x.scrollWidth>x.clientWidth+1};}));
      assert.deepEqual(routes.map(x=>x.text),['Learn','Revise','Challenge']);
      assert(routes.every(x=>x.lines===1&&x.height>=44&&!x.clipped));
      assert(Math.max(...routes.map(x=>x.width))-Math.min(...routes.map(x=>x.width))<2);
      await textFits(page,'#polymer-pilot .osm-choice','#polymer-pilot choices');
      await audit(page,'#polymer-pilot',`Learn ${width}`);
      await page.screenshot({path:`/tmp/polymer-learn-${width}.png`,fullPage:true});
      await pilot.getByRole('radio',{name:'Glucose units'}).check();
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      assert.match(await pilot.locator('.osm-feedback').innerText(),/not quite/i);
      await pilot.getByRole('button',{name:'Try again'}).press('Enter');
      assert(await pilot.getByRole('radio',{name:'Glucose units'}).isChecked());
      await pilot.getByRole('radio',{name:'Fructose units',exact:true}).check();
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      await pilot.getByRole('link',{name:/Continue: Connect structure/}).press('Enter');
      await pilot.getByRole('heading',{name:'Connect structure to enzyme action'}).waitFor();
      assert.match(await pilot.innerText(),/starch test.*no-enzyme tube.*blue-black iodine results.*could miss partial breakdown/is);
      await pilot.getByRole('radio',{name:/active site can be complementary/}).check();
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      await pilot.getByRole('link',{name:/Continue: Look beyond/}).press('Enter');
      await pilot.getByRole('heading',{name:'Look beyond the monomer'}).waitFor();
      await pilot.getByRole('radio',{name:/Both contain fructose, but/}).check();
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      await pilot.getByRole('link',{name:/Continue: Apply the comparison/}).press('Enter');
      await pilot.locator('textarea').fill('Different linkages may fit differently; P has not been tested.');
      await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
      assert.match(await pilot.locator('.osm-feedback').innerText(),/site has not marked your writing/i);
      await pilot.getByRole('link',{name:/Back: Look beyond/}).press('Enter');
      assert(await pilot.getByRole('radio',{name:/Both contain fructose, but/}).isChecked(),'Back restores checked answer');
      assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'correct');
      await page.goto(app+'#polymer-polysac?route=challenge&task=challenge-data');
      await loadFont(page);
      assert.match(await pilot.innerText(),/simulated/i);
      const rows=await pilot.locator('table tbody tr').evaluateAll(xs=>xs.map(tr=>Array.from(tr.querySelectorAll('td'),x=>Number(x.textContent))));
      assert.deepEqual(rows,[[18,1],[2,1]]);
      assert.deepEqual(rows.map(([active,blank])=>(active-blank)/5),[3.4,0.2]);
      await pilot.locator('textarea').fill('P 3.4; Q 0.2 µmol min−1.');
      await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
      assert.match(await pilot.locator('.osm-feedback').innerText(),/17 µmol.*3.4 µmol min⁻¹.*1 µmol.*0.2 µmol min⁻¹/s);
      assert.match(await pilot.locator('.osm-feedback').innerText(),/not necessarily initial rates/i);
      await textFits(page,'#polymer-pilot table th, #polymer-pilot table td, #polymer-pilot table caption',`Challenge table ${width}`);
      assert(await pilot.locator('.polymer-table-scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'assay table fits without clipping');
      assert.equal(await page.getByRole('link',{name:'Enzyme inhibition'}).getAttribute('href'),'#catchup-a1-enzfactors2');
      assert.equal(await page.getByRole('link',{name:'Enzyme inhibition'}).getAttribute('target'),'_blank');
      await audit(page,'#polymer-pilot',`Challenge ${width}`);
      await textFits(page,'#polymer-pilot .osm-feedback p',`Challenge feedback ${width}`);
      await page.screenshot({path:`/tmp/polymer-challenge-${width}.png`,fullPage:true});
      await pilot.locator('.osm-routes').getByRole('link',{name:'Learn',exact:true}).press('Enter');
      await pilot.getByRole('heading',{name:'Apply the comparison'}).waitFor();
      await pilot.locator('.osm-routes').getByRole('link',{name:'Challenge',exact:true}).press('Enter');
      await pilot.getByRole('heading',{name:'Compare the assay results'}).waitFor();
      assert.match(await pilot.locator('textarea').inputValue(),/P 3.4/,'route switch restores draft');
      assert.match(await pilot.locator('.osm-feedback').innerText(),/site has not marked/i,'route switch restores review');
      for(const task of ['challenge-predict','challenge-limits','challenge-design']){
        await page.goto(app+`#polymer-enzymes?route=challenge&task=${task}`);
        assert.equal(await pilot.locator('.osm-routes [aria-current="page"]').innerText(),'Challenge');
        await pilot.locator('textarea').fill('A considered response.');
        await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
        assert.match(await pilot.locator('.osm-feedback').innerText(),/site has not marked/i);
      }
      await page.goto(app+'#polymer-polysac?route=learn&task=learn-linkages');
      await pilot.getByRole('button',{name:'Hint',exact:true}).press('Enter');
      assert.equal(await pilot.getByRole('button',{name:/Show answer/}).count(),0);
      await page.clock.fastForward(10001);
      await pilot.getByRole('button',{name:/Show answer/}).press('Enter');
      assert.match(await pilot.locator('.osm-hints').innerText(),/fructose/i);
      assert.equal(await pilot.getByText('Reteach',{exact:true}).count(),1);
      for(const concept of ['polysac','enzymes']){
        await page.goto(app+`#challenge-a1-${concept}`);
        await pilot.getByRole('heading',{name:'Predict with incomplete evidence'}).waitFor();
        await page.goto(app+`#lesson-a1-${concept}`);
        if(await page.locator('#go').count())await page.locator('#go').press('Enter');
        const choice=page.locator('#qf input[type=radio]').first();
        await choice.focus(); await page.keyboard.press('Space');
        const value=await choice.inputValue(),prompt=await page.locator('#qf legend').first().innerText();
        await page.locator('.learning-routes').getByRole('link',{name:'Learn',exact:true}).press('Enter');
        await page.getByRole('link',{name:/Continue: unfamiliar polymer structure/}).press('Enter');
        await pilot.getByRole('heading',{name:'Read the structure'}).waitFor();
        await page.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
        assert.equal(await page.locator('#qf legend').first().innerText(),prompt);
        assert.equal(await page.locator('#qf input[type=radio]:checked').inputValue(),value,'unchecked draft survives Learn detour');
        assert(await page.locator('#fb').isHidden(),'draft remains unchecked');
        await page.locator('#act').press('Enter');
        const feedback=await page.locator('#fb').innerText();
        await page.locator('.learning-routes').getByRole('link',{name:'Challenge',exact:true}).press('Enter');
        await pilot.getByRole('heading',{name:'Predict with incomplete evidence'}).waitFor();
        await pilot.locator('.osm-routes').getByRole('link',{name:'Learn',exact:true}).press('Enter');
        await pilot.getByRole('heading',{name:'Look beyond the monomer'}).waitFor();
        await page.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
        assert.equal(await page.locator('#qf legend').first().innerText(),prompt);
        assert.equal(await page.locator('#qf input[type=radio]:checked').inputValue(),value);
        assert.equal(await page.locator('#fb').innerText(),feedback);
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
        assert.match(await review.locator('..').innerText(),/Check:.*Model:/s);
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
    await dark.goto(app+'#polymer-polysac?route=learn&task=learn-structure');
    await audit(dark,'#polymer-pilot','dark Learn');
    await dark.screenshot({path:'/tmp/polymer-learn-dark-320.png',fullPage:true});
    await dark.goto(app+'#polymer-polysac?route=challenge&task=challenge-data');
    await audit(dark,'#polymer-pilot','dark Challenge');
  } finally {await dark.close();}
  // Both concept entrances address the same task and must share the newest
  // draft in both directions while the same application document stays open.
  const shared=await browser.newPage({viewport:{width:320,height:850}});
  try{
    const polysac=app+'#polymer-polysac?route=challenge&task=challenge-data';
    const enzymes=app+'#polymer-enzymes?route=challenge&task=challenge-data';
    await shared.goto(polysac);
    await shared.evaluate(()=>{window.polymerDraftSentinel=true;});
    await shared.locator('#polymer-pilot textarea').fill('Draft A from polysaccharides');
    await shared.getByRole('button',{name:'Review answer'}).press('Enter');
    await shared.goto(enzymes);
    assert(await shared.evaluate(()=>window.polymerDraftSentinel),'concept switch retains the same document');
    assert.equal(await shared.locator('#polymer-pilot textarea').inputValue(),'Draft A from polysaccharides');
    assert.match(await shared.locator('#polymer-pilot .osm-feedback').innerText(),/site has not marked/i,'review follows the shared draft');
    await shared.locator('#polymer-pilot textarea').fill('Draft B from enzymes');
    await shared.goto(polysac);
    assert.equal(await shared.locator('#polymer-pilot textarea').inputValue(),'Draft B from enzymes','enzyme edit appears through polysaccharides');
    assert.equal(await shared.locator('#polymer-pilot .osm-feedback').innerText(),'','editing clears the old review in both entrances');
    await shared.getByRole('button',{name:'Review answer'}).press('Enter');
    await shared.locator('#polymer-pilot textarea').fill('Draft C from polysaccharides');
    await shared.goto(enzymes);
    assert.equal(await shared.locator('#polymer-pilot textarea').inputValue(),'Draft C from polysaccharides','polysaccharide edit appears through enzymes');
    assert.equal(await shared.locator('#polymer-pilot .osm-feedback').innerText(),'','reverse edit also clears the old review');
    await shared.reload();
    assert.equal(await shared.locator('#polymer-pilot textarea').inputValue(),'Draft C from polysaccharides','latest shared draft survives reload with session storage');
  } finally {await shared.close();}
  const unavailable=await browser.newPage({viewport:{width:320,height:850}});
  try{
    await unavailable.addInitScript(()=>{Object.defineProperty(window,'sessionStorage',{get(){throw new DOMException('Unavailable','SecurityError');}})});
    const polysac=app+'#polymer-polysac?route=challenge&task=challenge-data';
    const enzymes=app+'#polymer-enzymes?route=challenge&task=challenge-data';
    await unavailable.goto(polysac);
    assert.match(await unavailable.locator('#polymer-pilot .osm-storage').innerText(),/kept on this page only/i);
    await unavailable.locator('#polymer-pilot textarea').fill('Unsaved A');
    await unavailable.goto(enzymes);
    assert.equal(await unavailable.locator('#polymer-pilot textarea').inputValue(),'Unsaved A');
    await unavailable.locator('#polymer-pilot textarea').fill('Unsaved B');
    await unavailable.goto(polysac);
    assert.equal(await unavailable.locator('#polymer-pilot textarea').inputValue(),'Unsaved B');
    await unavailable.locator('#polymer-pilot textarea').fill('Unsaved C');
    await unavailable.goto(enzymes);
    assert.equal(await unavailable.locator('#polymer-pilot textarea').inputValue(),'Unsaved C');
    await unavailable.reload();
    assert.equal(await unavailable.locator('#polymer-pilot textarea').inputValue(),'','unavailable storage does not claim reload persistence');
  } finally {await unavailable.close();}
  assert.deepEqual(errors,[],'no runtime errors');
  console.log('Polymer Learn, Challenge and Independent Practice: desktop/320px, calculations, support, returns, axe and reflow passed.');
} finally {await browser.close();await new Promise(resolve=>server.close(resolve));}
