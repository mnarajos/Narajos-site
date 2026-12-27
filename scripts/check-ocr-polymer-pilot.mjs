import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
import {readPracticeContent} from './independent-practice-content.mjs';

const {server,base}=await servePublic();
const browser=readPracticeContent(await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {}));
const app=base+'/ocr-biology-a/module2/polysaccharides/polymer/';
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
    await page.addInitScript(()=>sessionStorage.setItem('narajos.alevel.polymer-evidence.v2.polysac.sentinel','untouched'));
    await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,r=>r.abort());
    await page.clock.install();
    const pilot=page.locator('#polymer-pilot');
    try{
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
      await pilot.locator('.osm-routes').getByRole('link',{name:'Learn',exact:true}).press('Enter');
      await pilot.getByRole('heading',{name:'Compare with a molecule you know'}).waitFor();
      await pilot.locator('.osm-routes').getByRole('link',{name:'Challenge',exact:true}).press('Enter');
      await pilot.getByRole('heading',{name:'Compare inulin with starch'}).waitFor();
      assert.match(await pilot.locator('textarea').inputValue(),/unbranched/,'route switch restores draft');

      assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'),'noindex, nofollow');
      assert.equal(await page.evaluate(()=>sessionStorage.getItem('narajos.alevel.polymer-evidence.v2.polysac.sentinel')),'untouched');
      assert(await page.evaluate(()=>Object.keys(sessionStorage).some(k=>k.startsWith('narajos.ocr-a.biology.polymer-evidence.v1.polysac.'))));
      console.log(`OCR copied polymer Learn and Challenge passed at ${width}px.`);
    } finally {await page.close();}
  }
  assert.deepEqual(errors,[]);
} finally {await browser.close();server.close();}
