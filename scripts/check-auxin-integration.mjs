import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const source=readFileSync('public/alevel/index.html','utf8');
assert.match(source,/More IAA is measured on the shaded side in light/);
assert.match(source,/endpoint measurements are consistent with redistribution but do not by themselves show movement/);
assert.match(source,/sufficiently high concentrations can inhibit it/);
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
import {findQuestion} from './alevel-pairs-route-checks.mjs';
const {server,base}=await servePublic(),browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
try{for(const width of [320,1280]){const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});try{
await page.goto(`${base}/alevel/#catchup-a6-tropisms`);await page.getByRole('link',{name:'Learn',exact:true}).first().click();const pilot=page.locator('#auxin-evidence-pilot');await pilot.getByRole('heading',{name:'Read the control'}).waitFor();await page.screenshot({path:`/tmp/narajos-auxin-integrated-${width}.png`,fullPage:true});await pilot.getByRole('link',{name:'Challenge',exact:true}).click();await pilot.getByRole('heading',{name:'Compare dose responses'}).waitFor();await pilot.getByRole('link',{name:'Revise',exact:true}).click();await findQuestion(page,`${base}/alevel/#lesson-a6-tropisms`,page.locator('#qf legend').filter({hasText:'A high concentration of IAA is applied to roots'}));const choice=page.locator('#qf').getByText('IAA has inhibited cell elongation in the roots',{exact:true}).locator('..').locator('input');await choice.check();await page.locator('#fb').waitFor({state:'visible'});const feedback=await page.locator('#fb').innerText();await page.getByRole('link',{name:'Challenge',exact:true}).first().click();await pilot.getByRole('heading',{name:'Compare dose responses'}).waitFor();await page.getByRole('link',{name:'Return to your question',exact:true}).click();assert(await choice.isChecked());await page.locator('#fb').waitFor({state:'visible'});assert.equal(await page.locator('#fb').innerText(),feedback);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
}finally{await page.close()}}console.log('Auxin course routes, selected question and checked feedback passed at 320/1280.')}finally{await browser.close();await new Promise(r=>server.close(r))}
