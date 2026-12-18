import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
import {findQuestion} from './alevel-pairs-route-checks.mjs';
const {server,base}=await servePublic(),browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
try{for(const width of [320,1280]){const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});try{
const target=page.locator('#qf legend').filter({hasText:'which piece of equipment is used to sample plants'});await findQuestion(page,`${base}/alevel/#lesson-a7-fieldwork`,target);const answer=page.locator('#qf').getByText('A quadrat',{exact:true}).locator('..').locator('input');await answer.check();await page.locator('#fb').waitFor({state:'visible'});const feedback=await page.locator('#fb').innerText();await page.getByRole('link',{name:'Challenge',exact:true}).first().click();const pilot=page.locator('#transect-evidence-pilot');await pilot.getByRole('heading',{name:'Placing the quadrats'}).waitFor();assert.equal(await pilot.locator('.osm-eyebrow').innerText(),'Challenge · 1 of 8');await pilot.getByRole('radio',{name:/random number generator/}).check();await pilot.getByRole('button',{name:'Check answer'}).click();assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'correct');await pilot.getByRole('link',{name:/Continue: Enough quadrats/}).click();await pilot.getByRole('heading',{name:'Enough quadrats?'}).waitFor();assert(await pilot.locator('.lesson-challenge-figure svg').evaluate(el=>el.getBoundingClientRect().width<=innerWidth&&/running mean number of daisies/i.test(el.querySelector('title').textContent)),'running-mean graph fits and is described');await page.getByRole('link',{name:'Return to your question',exact:true}).first().click();assert(await answer.isChecked());await page.locator('#fb').waitFor({state:'visible'});assert.equal(await page.locator('#fb').innerText(),feedback);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));

 const savedDesignResponse='Previously saved design response.';
 await page.evaluate((answer)=>sessionStorage.setItem('narajos.alevel.transect-evidence.v1.challenge-design',JSON.stringify({answer})),savedDesignResponse);
 await page.goto(`${base}/alevel/#challenge-a7-fieldwork?route=challenge&task=challenge-design`);
 const savedTask=page.locator('.osm-task');
 await savedTask.getByRole('heading',{name:'Test an explanation',exact:true}).waitFor();
 assert.equal(await savedTask.getByRole('textbox').inputValue(),savedDesignResponse);
 await savedTask.getByRole('button',{name:'Review answer',exact:true}).press('Enter');
 assert.equal(await savedTask.locator('.osm-feedback').getAttribute('data-outcome'),'review');
}finally{await page.close()}}console.log('Transect course navigation, checked answer and feedback passed at 320/1280.')}finally{await browser.close();await new Promise(r=>server.close(r))}
