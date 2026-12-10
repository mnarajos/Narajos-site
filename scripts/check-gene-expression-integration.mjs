import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
import {findQuestion} from './alevel-pairs-route-checks.mjs';
const source=readFileSync('public/alevel/index.html','utf8');
assert.match(source,/In eukaryotic cells, <b>transcription<\/b> happens in the nucleus/);
assert.match(source,/A DNA template strand reads 3′–TAC AAA CCG–5′.*mRNA sequence 5′ → 3′/);
assert.match(source,/3′–TAC AAA CCG–5′ gives 5′–AUG UUU GGC–3′/);
const {server,base}=await servePublic();const browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});const errors=[];
try{for(const width of [320,1280]){const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});page.on('pageerror',e=>errors.push(e.message));
 for(const id of ['code','transcription','translation','mutation']){
  await page.goto(`${base}/alevel/#catchup-a4-${id}`);await page.getByRole('link',{name:'Worked example: DNA to protein'}).waitFor();
  await page.getByRole('link',{name:'Worked example: DNA to protein'}).press('Enter');await page.getByRole('heading',{name:'From DNA to mRNA'}).waitFor();assert.match(page.url(),new RegExp(`#gene-expression-${id}\\?route=learn`));if(id==='code'){await page.addScriptTag({content:axe.source});const violations=await page.evaluate(async()=>(await window.axe.run('.gene-expression',{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id));assert.deepEqual(violations,[],'gene expression Learn has no scoped axe violations');await page.screenshot({path:`/tmp/gene-spa-learn-${width}.png`,fullPage:true});}
  await page.locator('.osm-routes').getByRole('link',{name:'Challenge',exact:true}).press('Enter');await page.getByRole('heading',{name:'Read the strands'}).waitFor();assert.match(page.url(),new RegExp(`#gene-expression-${id}\\?route=challenge`));
  assert.equal(await page.locator('.osm-routes a[aria-current="page"]').innerText(),'Challenge');assert.equal(await page.locator('.osm-routes').getByRole('link',{name:'Revise'}).getAttribute('href'),`#lesson-a4-${id}`);assert.equal(await page.getByRole('link',{name:'Open molecular biology simulation (opens in a new tab)'}).getAttribute('href'),'/teaching/simulations/molecular-biology/');
 }
 await page.goto(`${base}/alevel/#challenge-a4-code`);await page.getByRole('heading',{name:'Read the strands'}).waitFor();
 await page.goto(`${base}/alevel/gene-expression-learn/#gene-expression-learn?route=learn&task=learn-transfer`);await page.getByRole('heading',{name:'Your turn: use the template'}).waitFor();await page.locator('textarea').fill('AUG GCU UUA GAA GGU UAA');await page.getByRole('button',{name:'Review answer'}).press('Enter');
 await page.goto(`${base}/alevel/#gene-expression-code?route=learn&task=learn-transfer`);await page.getByRole('heading',{name:'Your turn: use the template'}).waitFor();assert.equal(await page.locator('textarea').inputValue(),'AUG GCU UUA GAA GGU UAA');assert.match(await page.locator('.osm-feedback').innerText(),/Met–Ala–Leu–Glu–Gly/);
 const prompt='A human gene is inserted into a bacterium, which then makes the human protein. Which property of the genetic code makes this possible?';
 await page.goto(`${base}/alevel/`);await page.evaluate(()=>{sessionStorage.clear();localStorage.clear()});await findQuestion(page,`${base}/alevel/#lesson-a4-code`,page.locator('#qf legend').filter({hasText:prompt}));
 const chosen=page.locator('#qf').getByText('It is universal',{exact:true}).locator('..').locator('input');await chosen.focus();await page.keyboard.press('Space');await page.locator('#act').press('Enter');await page.locator('#fb').waitFor({state:'visible'});const feedback=await page.locator('#fb').innerText();
 await page.locator('.learning-routes').getByRole('link',{name:'Learn',exact:true}).press('Enter');await page.getByRole('link',{name:'Worked example: DNA to protein'}).waitFor();await page.getByRole('link',{name:'Worked example: DNA to protein'}).press('Enter');await page.getByRole('heading',{name:'From DNA to mRNA'}).waitFor();
 await page.getByRole('link',{name:'Return to your question'}).press('Enter');assert(await chosen.isChecked());assert.equal(await page.locator('#fb').innerText(),feedback);
 await page.locator('.learning-routes').getByRole('link',{name:'Challenge',exact:true}).press('Enter');await page.getByRole('heading',{name:'Read the strands'}).waitFor();await page.getByRole('link',{name:'Return to your question'}).press('Enter');assert(await chosen.isChecked());assert.equal(await page.locator('#fb').innerText(),feedback);
 // A code question links to mutation teaching: the cross-concept detour must still return to it.
 const cross='A sequence of DNA is ATG TTT GGC. One base is added after the first triplet. What happens to the triplets that follow?';
 await findQuestion(page,`${base}/alevel/#lesson-a4-code`,page.locator('#qf legend').filter({hasText:cross}));
 let answer=page.locator('#qf').getByText('The reading frame shifts',{exact:true}).locator('..').locator('input');await answer.check();await page.locator('#act').press('Enter');await page.locator('#p2').waitFor({state:'visible'});
 let reason=page.locator('#qf').getByText('The code is read in threes without overlapping, so the grouping of later bases shifts',{exact:true}).locator('..').locator('input');await reason.check();await page.locator('#act').press('Enter');await page.locator('#fb').waitFor({state:'visible'});const crossFeedback=await page.locator('#fb').innerText();
 await page.locator('a[href="#catchup-a4-mutation"]').press('Enter');await page.getByRole('link',{name:'Worked example: DNA to protein'}).waitFor();await page.getByRole('link',{name:'Worked example: DNA to protein'}).press('Enter');await page.getByRole('heading',{name:'From DNA to mRNA'}).waitFor();await page.getByRole('link',{name:'Return to your question'}).press('Enter');assert(await answer.isChecked());assert(await reason.isChecked());assert.equal(await page.locator('#fb').innerText(),crossFeedback);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));await page.screenshot({path:`/tmp/gene-integration-${width}.png`,fullPage:true});await page.close();
}assert.deepEqual(errors,[]);console.log('Topic 4 gene routes: all four concepts, route switches and exact checked-question returns at 320/1280px passed.');}finally{await browser.close();await new Promise(r=>server.close(r));}
