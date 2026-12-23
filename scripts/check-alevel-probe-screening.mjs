import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import {readPracticeContent} from './independent-practice-content.mjs';

// The package is intentionally not wired into the shared course router yet.
// Exercise the real pilot and site styles in a fixture on the same origin.
const fixture = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Probe pilot fixture</title><link rel="stylesheet" href="/assets/site.css"><link rel="stylesheet" href="/assets/home-link.css"><link rel="stylesheet" href="/alevel/learning-pilot.css"><link rel="stylesheet" href="/alevel/probe-screening-pilot.css"></head><body><main id="main" class="wrap"><h1 id="probe-screening-heading">DNA probes and genetic screening</h1><div id="probe-screening-pilot"></div></main><script src="/assets/fractions.js"></script><script src="/alevel/learning-pilot.js"></script><script src="/alevel/catchup-gene-control-figures.js"></script><script src="/alevel/probe-screening-pilot.js"></script><script>
let stop;
function show(){ const host=document.getElementById('probe-screening-pilot'); const pieces=location.hash.slice(1).split('?'); const p=new URLSearchParams(pieces[1]||''); if(stop)stop(); if(pieces[0].startsWith('lesson-')){host.textContent='Existing Revise question set';return;} stop=window.ALevelProbePilot.mount(host,{route:p.get('route')||'learn',task:p.get('task'),returnTask:p.get('return'),modeFrom:p.get('from'),modeOverview:p.has('overview')}); }
addEventListener('hashchange',show);show();</script></body></html>`;

const {server,base}=await servePublic(); let browser;
try {
  const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
  browser=readPracticeContent(await chromium.launch({headless:true,...(systemChromium?{executablePath:'/usr/bin/chromium'}:{})}));
  for (const width of [320,1280]) {
    const page=await browser.newPage({viewport:{width,height:880},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',error=>errors.push(error.message));
    await page.route('**/__probe-fixture',route=>route.fulfill({status:200,contentType:'text/html',body:fixture}));
    await page.clock.install();
    const at=(route,task)=>`${base}/__probe-fixture#theory-a8-probes?route=${route}&task=${task}`;
    const pilot=page.locator('#probe-screening-pilot');
    await page.goto(at('learn','learn-binding'));
    await pilot.getByRole('heading',{name:'How does a probe find DNA?'}).waitFor();
    assert.deepEqual(await pilot.locator('.osm-routes a').allTextContents(),['Learn','Revise','Challenge']);
    assert.equal(await pilot.getByRole('link',{name:'Revise',exact:true}).getAttribute('href'),'#lesson-a8-probes');
    assert(await pilot.locator('figure svg[aria-label]').count(), 'the existing probe figure is reused');
    assert.match(await pilot.innerText(),/only short parts of the strands/i);
    await page.screenshot({path:`/tmp/probe-learn-${width}.png`,fullPage:true});
    await pilot.getByRole('radio',{name:'3′–AGTC–5′'}).check();
    await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
    assert.match(await pilot.locator('.osm-feedback').innerText(),/not quite/i);
    await page.waitForTimeout(30);
    assert.equal(await pilot.getByText('Reteach',{exact:true}).count(),1,'only one quiet Reteach access');
    await pilot.locator('.osm-teaching summary').press('Enter');
    assert.match(await pilot.locator('.osm-teaching').innerText(),/complementary sequence/i);
    assert(await pilot.getByRole('radio',{name:'3′–AGTC–5′'}).isChecked());
    await pilot.locator('.osm-teaching summary').press('Enter');
    await pilot.getByRole('radio',{name:'3′–TCAG–5′'}).check();
    await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
    assert.match(await pilot.locator('.osm-feedback').innerText(),/TCAG/);
    await pilot.getByRole('link',{name:/Continue: From binding/}).press('Enter');
    await pilot.getByRole('link',{name:/Back: How does a probe/}).press('Enter');
    assert(await pilot.getByRole('radio',{name:'3′–TCAG–5′'}).isChecked());
    assert.match(await pilot.locator('.osm-feedback').innerText(),/TCAG/,'Back restores checked feedback');
    await page.goto(at('learn','learn-signal'));
    await pilot.getByRole('radio',{name:'Label on bound probe from label on probe that did not bind'}).check();
    await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
    assert.match(await pilot.locator('.osm-feedback').innerText(),/unbound probe/i);
    await page.goto(at('learn','learn-control'));
    await pilot.getByRole('radio',{name:'Its target result is uncertain because the sample control failed'}).check();
    await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
    assert.match(await pilot.locator('.osm-feedback').innerText(),/common-DNA control/i);
    await page.goto(at('learn','learn-interpret'));
    await pilot.locator('textarea').fill('The test did not detect the named variant; other variants or causes may still affect risk.');
    await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
    assert.match(await pilot.locator('.osm-feedback').innerText(),/has not marked your writing/i);
    assert.match(await pilot.locator('.osm-feedback').innerText(),/risk is zero/i);
    await page.goto(at('challenge','challenge-controls'));
    assert(await pilot.getByRole('table',{name:'Results for two samples'}).isVisible());
    assert.equal(await pilot.getByRole('columnheader').count(),3);
    assert.equal(await pilot.getByRole('rowheader').count(),4);
    assert.equal(await pilot.locator('.probe-table-scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1),true,'all control data fit on screen');
    await page.screenshot({path:`/tmp/probe-controls-${width}.png`,fullPage:true});
    await pilot.getByRole('radio',{name:'Sample M, because its common-DNA control failed'}).check();
    await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
    assert.match(await pilot.locator('.osm-feedback').innerText(),/common-DNA signal/i);
    await page.goto(at('challenge','challenge-method'));
    await pilot.getByRole('radio',{name:'Investigate the failed reference and repeat with valid controls'}).check();
    await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
    assert.match(await pilot.locator('.osm-feedback').innerText(),/positive reference failed/i);
    await page.goto(at('challenge','challenge-rate'));
    await pilot.getByRole('button',{name:'Hint',exact:true}).press('Enter');
    assert.equal(await pilot.getByRole('button',{name:/Show answer/}).count(),0);
    await page.clock.fastForward(10000);
    await pilot.getByRole('button',{name:/Show answer/}).waitFor();
    await pilot.getByRole('button',{name:/Show answer/}).press('Enter');
    assert.match(await pilot.locator('.osm-hints').innerText(),/36\s*(?:÷\s*)?40/);
    assert.doesNotMatch(await pilot.locator('.osm-feedback').innerText(),/correct|independent/i,'viewing Help is neutral');
    await pilot.locator('input#osmosis-answer').fill('90');
    await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
    assert.match(await pilot.locator('.osm-feedback').innerText(),/90%/);
    await pilot.getByRole('link',{name:'Learn',exact:true}).press('Enter');
    await pilot.getByRole('heading',{name:'How does a probe find DNA?'}).waitFor();
    await pilot.getByRole('link',{name:'Challenge',exact:true}).press('Enter');
    await pilot.getByRole('heading',{name:'Choose the denominator'}).waitFor();
    assert.equal(await pilot.locator('input#osmosis-answer').inputValue(),'90');
    assert.match(await pilot.locator('.osm-feedback').innerText(),/90%/,'switching routes restores checked feedback');
    await pilot.getByRole('link',{name:/Continue: Genetic counselling/}).press('Enter');
    await pilot.getByRole('heading',{name:'Genetic counselling'}).waitFor();
    await pilot.getByRole('radio',{name:/higher risk/}).check();await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
    await pilot.getByRole('link',{name:/Continue: Personalised medicine/}).press('Enter');
    await pilot.getByRole('heading',{name:'Personalised medicine'}).waitFor();
    await pilot.locator('textarea').fill('People with the allele convert less of the drug, so choose another drug.');
    await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
    assert.match(await pilot.locator('.osm-criteria').innerText(),/does not depend on this activation step/);
    assert.match(await pilot.locator('.osm-feedback').innerText(),/has not marked your writing/i);
    await pilot.getByRole('link',{name:/Continue: Evaluate the claim/}).press('Enter');
    await pilot.getByRole('heading',{name:'Evaluate the claim'}).waitFor();
    assert.match(await pilot.innerText(),/Challenge · 7 of 8/);
    assert.equal(await pilot.locator('textarea').inputValue(),'','the new question has its own response key');
    await pilot.locator('textarea').fill('A negative result does not exclude other causes.');
    await pilot.getByRole('button',{name:'Review answer',exact:true}).press('Enter');
    assert.match(await pilot.locator('.osm-feedback').innerText(),/false negative is possible/);
    await page.goto(base+'/alevel/#theory-a8-probes?route=challenge&task=challenge-evidence');
    await pilot.getByRole('heading',{name:'What can the screen tell us?'}).waitFor();
    await pilot.locator('textarea').fill('18 of 27 probe-positive samples contain P.');
    await page.reload();
    assert.match(await pilot.locator('textarea').inputValue(),/18 of 27/);
    await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
    assert.match(await pilot.locator('.osm-feedback').innerText(),/66\.7%/);
    await page.goto(base+'/alevel/#theory-a8-probes?route=challenge&task=challenge-rate');
    await pilot.getByRole('heading',{name:'Choose the denominator'}).waitFor();
    assert.equal(await pilot.locator('input#osmosis-answer').inputValue(),'90');
    assert.match(await pilot.locator('.osm-feedback').innerText(),/90%/);
    await pilot.getByRole('link',{name:'Learn',exact:true}).press('Enter');
    await pilot.getByRole('heading',{name:'How does a probe find DNA?'}).waitFor();
    await pilot.getByRole('link',{name:'Challenge',exact:true}).press('Enter');
    await pilot.getByRole('heading',{name:'Choose the denominator'}).waitFor();
    assert.equal(await pilot.locator('input#osmosis-answer').inputValue(),'90');
    assert.match(await pilot.locator('.osm-feedback').innerText(),/90%/,'switching routes restores checked feedback');
    await page.goto(base+'/alevel/#theory-a8-probes?route=challenge&task=challenge-personal');
    await pilot.getByRole('heading',{name:'Personalised medicine'}).waitFor();
    assert.match(await pilot.locator('textarea').inputValue(),/convert less/);
    assert.match(await pilot.locator('.osm-feedback').innerText(),/has not marked your writing/i);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'no page-wide horizontal scrolling');
    await page.screenshot({path:`/tmp/probe-pilot-${width}.png`,fullPage:true});
    await page.goto(base+'/alevel/independent-practice/probe-screening/');
    assert(await page.getByRole('heading',{name:'DNA probes and screening evidence'}).isVisible());
    assert.equal(await page.locator('details[open]').count(),0,'independent models start concealed');
    assert.equal(await page.locator('.homework details.answer').count(),10,'each question has a separate self-review');
    assert.deepEqual(await page.locator('.homework details.answer summary').evaluateAll(nodes=>nodes.map(node=>node.getAttribute('aria-label'))),Array.from({length:10},(_,i)=>`Review answer ${i+1}`),'each review control has a distinct accessible name');
    const review7=page.getByLabel('Review answer 7');
    const review8=page.getByLabel('Review answer 8');
    await review7.press('Enter');
    assert.match(await review7.locator('..').innerText(),/20%/);
    assert.equal(await review8.locator('..').getAttribute('open'),null,'reviewing question 7 does not expose question 8');
    assert.doesNotMatch(await review7.locator('..').innerText(),/75%/);
    await review8.press('Enter');
    assert.match(await review8.locator('..').innerText(),/75%/);
    assert.equal(await page.getByRole('columnheader').count(),6);
    for(const table of await page.locator('.table-scroll').all()) assert.equal(await table.evaluate(el=>el.scrollWidth<=el.clientWidth+1),true,'all independent table columns fit on screen');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'independent activity reflows');
    await page.screenshot({path:`/tmp/probe-independent-${width}.png`,fullPage:true});
    assert.deepEqual(errors,[]);
    await page.close();
  }
  // Match the repository’s real Poppins weights as well as a blocked-font
  // fallback. Check individual words and route controls, not just page width.
  const fontCSS=[600,700].map(weight=>`@font-face{font-family:Poppins;src:url(data:font/woff2;base64,${readFileSync(`scripts/fixtures/poppins/Poppins-${weight}-latin.woff2`).toString('base64')}) format('woff2');font-weight:${weight}}`).join('\n');
  for (const mode of ['fallback','poppins']) {
    const page=await browser.newPage({viewport:{width:320,height:880},reducedMotion:'reduce'});
    await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,route=>route.abort());
    await page.route('**/__probe-fixture',route=>route.fulfill({status:200,contentType:'text/html',body:fixture}));
    await page.goto(`${base}/__probe-fixture#theory-a8-probes?route=challenge&task=challenge-controls`);
    if(mode==='poppins')await page.addStyleTag({content:fontCSS});
    await page.evaluate(()=>document.fonts.ready);
    if(mode==='poppins')assert(await page.evaluate(()=>[...document.fonts].some(f=>/Source Sans 3/.test(f.family)&&f.weight==='700'&&f.status==='loaded')),'Poppins fixture loaded');
    const checkCells=async selector=>{
      const cells=await page.locator(selector).evaluateAll(elements=>elements.map(el=>{
        const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT); const broken=[];
        for(let node;node=walker.nextNode();){for(const match of node.textContent.matchAll(/[A-Za-z]{2,}/g)){
          const range=document.createRange();range.setStart(node,match.index);range.setEnd(node,match.index+match[0].length);
          if(range.getClientRects().length>1)broken.push(match[0]);
        }}
        return {text:el.innerText,clipped:el.scrollWidth>el.clientWidth+1,size:parseFloat(getComputedStyle(el).fontSize),broken};
      }));
      assert(cells.length&&cells.every(c=>!c.clipped&&c.size>=16&&c.broken.length===0),`${mode}: table text must remain legible: ${JSON.stringify(cells)}`);
    };
    await checkCells('.probe-table th,.probe-table td');
    const nav=page.locator('#probe-screening-pilot .osm-routes');
    const links=await nav.locator('a').evaluateAll(els=>els.map(el=>{const range=document.createRange();range.selectNodeContents(el);const box=el.getBoundingClientRect();return {name:el.textContent.trim(),lines:range.getClientRects().length,width:box.width,height:box.height,size:parseFloat(getComputedStyle(el).fontSize),clipped:el.scrollWidth>el.clientWidth+1};}));
    assert.deepEqual(links.map(l=>l.name),['Learn','Revise','Challenge']);
    assert(links.every(l=>l.lines===1&&l.height>=44&&l.size>=14&&!l.clipped),`${mode}: route labels fit and remain usable: ${JSON.stringify(links)}`);
    assert(Math.max(...links.map(l=>l.width))-Math.min(...links.map(l=>l.width))<2,`${mode}: route controls remain equal`);
    await page.screenshot({path:`/tmp/probe-controls-${mode}-320.png`,fullPage:true});
    await page.goto(base+'/alevel/independent-practice/probe-screening/');
    if(mode==='poppins')await page.addStyleTag({content:fontCSS});
    await page.evaluate(()=>document.fonts.ready);
    await checkCells('.data th,.data td');
    await page.screenshot({path:`/tmp/probe-independent-${mode}-320.png`,fullPage:true});
    await page.close();
  }
  console.log('Probe pilot fixture and independent practice: desktop, 320px, font, keyboard, controls, scoring, reviews and returns passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
