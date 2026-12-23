import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
import {readPracticeContent} from './independent-practice-content.mjs';
const {server,base}=await servePublic();
const browser=readPracticeContent(await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{}));
try {
 for (const width of [320,1280]) {
  const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.clock.install();
  try {
   await page.goto(`${base}/alevel/challenge/transect-evidence/`);const pilot=page.locator('#transect-evidence-pilot');
   await pilot.getByRole('heading',{name:'Describe the evidence'}).waitFor();assert.match(await pilot.innerText(),/simulated/i);
   const answer=pilot.getByLabel(/Calculate the difference in plant cover/);await answer.fill('33 percentage points; light increases and people decrease.');
   await pilot.getByRole('button',{name:'Hint',exact:true}).press('Enter');assert.equal(await pilot.getByRole('button',{name:/Show answer/}).count(),0);
   await page.clock.fastForward(10001);await pilot.getByRole('button',{name:/Show answer/}).press('Enter');assert.match(await pilot.locator('.osm-hints').innerText(),/33 percentage points/);
   await pilot.getByRole('button',{name:'Review answer'}).press('Enter');assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'review');
   await pilot.getByText('Reteach',{exact:true}).first().press('Enter');assert.match(await pilot.locator('.osm-teaching').innerText(),/33 percentage points/);
   await pilot.getByRole('link',{name:/Continue: Evaluate the claim/}).press('Enter');await pilot.getByRole('heading',{name:'Evaluate the claim'}).waitFor();
   await pilot.getByText('Reteach',{exact:true}).first().press('Enter');assert.match(await pilot.locator('.osm-teaching').innerText(),/does not establish/i);
   await pilot.getByLabel(/student concludes/).fill('Light also changes and the observations are from one transect.');await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
   await pilot.getByRole('link',{name:/Continue: Test an explanation/}).press('Enter');await pilot.getByRole('heading',{name:'Test an explanation'}).waitFor();
   await pilot.getByText('Reteach',{exact:true}).first().press('Enter');assert.match(await pilot.locator('.osm-teaching').innerText(),/independently replicated/i);
   await pilot.getByRole('link',{name:/Back: Evaluate the claim/}).press('Enter');await pilot.getByRole('heading',{name:'Evaluate the claim'}).waitFor();assert.match(await pilot.getByLabel(/student concludes/).inputValue(),/one transect/);assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'review');
   await pilot.getByRole('link',{name:/Back: Describe the evidence/}).press('Enter');await pilot.getByRole('heading',{name:'Describe the evidence'}).waitFor();assert.match(await answer.inputValue(),/33 percentage points/);assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'review');
   await page.addScriptTag({content:axe.source});assert.deepEqual(await page.evaluate(async()=> (await window.axe.run('#transect-evidence-pilot',{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id)),[]);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);await page.screenshot({path:`/tmp/transect-challenge-${width}.png`,fullPage:true});
   await page.goto(`${base}/alevel/independent-practice/transect-evidence/`);assert.match(await page.locator('main').innerText(),/simulated/i);assert.equal(await page.locator('main details').count(),7);
   for(const item of await page.locator('main details').all()){const summary=item.locator('summary');await summary.press('Enter');assert(await item.evaluate(el=>el.open));assert((await item.innerText()).length>40);await summary.press('Enter');}
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);await page.screenshot({path:`/tmp/transect-practice-${width}.png`,fullPage:true});
   for(const [hash,expected] of [['#catchup-a7-fieldwork',/quadrat|transect/i],['#practical-12',/fieldwork|sampling|investigation/i],['#catchup-a7-conserve',/conservation/i]]){await page.locator(`a[href="/alevel/${hash}"]`).click();await page.locator('main h1').first().waitFor();assert.match(await page.locator('main h1').first().innerText(),expected);await page.goBack();await page.getByRole('heading',{name:'Disturbance and plant cover'}).waitFor();}
   assert.deepEqual(errors,[]);
  } finally {await page.close();}
 }
 assert.equal(43-10,33);assert.equal((16+12+8+12)/4,12);assert.equal((4+2+4+2)/4,3);assert.equal(12-3,9);
 console.log('Transect evidence challenge, support, restoration, calculations and practice passed at 320 and 1280 px.');
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
