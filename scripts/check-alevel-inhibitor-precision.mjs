import {alevelSource} from './alevel-source.mjs';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
import {findQuestion} from './alevel-pairs-route-checks.mjs';
const src=alevelSource();assert.match(src,/graph alone does not prove a binding mechanism/);assert.match(src,/Inhibition can affect binding or catalysis/);assert.match(src,/Rate patterns alone do not prove the binding mechanism/);assert.doesNotMatch(src,/Inhibitors stop enzyme-substrate complexes forming; they do not change the activation energy/);
const {server,base}=await servePublic(),browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
try{for(const width of [320,1280]){const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});try{await findQuestion(page,`${base}/alevel/#lesson-a1-enzfactors`,page.locator('#qf legend').filter({hasText:'Which line shows the reaction with a competitive inhibitor'}));const input=page.locator('#qf').getByText('Line C',{exact:true}).locator('..').locator('input');await input.check();await page.locator('#act').click();await page.locator('#fb').waitFor({state:'visible'});assert.match(await page.locator('#fb').innerText(),/graph alone does not prove a binding mechanism/);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));}finally{await page.close()}}console.log('Inhibitor precision, feedback and narrow/desktop layouts passed.')}finally{await browser.close();await new Promise(r=>server.close(r))}
