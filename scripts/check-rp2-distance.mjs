import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});
try{const p=await browser.newPage({viewport:{width:1280,height:900}});const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(base+'/alevel/root-tip-mitosis/');
 await p.getByRole('button',{name:/Investigate further/}).first().click();await p.locator('.vcard').filter({hasText:'Distance from the tip'}).getByRole('button',{name:'Open'}).click();
 await p.locator('#task-d1 input[value="0"]').check();await p.locator('#task-d1 [data-act="check"]').click();assert.match(await p.locator('#task-d1').innerText(),/Correct/);await p.locator('#task-d1 [data-act="adv"]').click();
 await p.locator('input[name="d2o"][value="0"]').check();await p.locator('input[name="d2r"][value="0"]').check();await p.locator('#task-d2 [data-act="lock"]').click();
 for(const k of ['tip','d1','d2','d5']){await p.locator(`#task-d2 [data-a="mk:${k}"]`).click();const id=await p.evaluate(k=>{const z=window.__rp2;return z.runs.findLast(r=>r.s.samp===k).id},k);await p.locator(`#task-d2 [data-a="ct:${id}"]`).click();}
 assert.match(await p.locator('#task-d2').innerText(),/Observed/);await p.reload();assert.match(await p.locator('#task-d2').innerText(),/Observed/);await p.locator('#task-d2 [data-act="adv"]').click();
 for(const id of ['d4','d5']){await p.locator(`#task-${id} input[value="0"]`).check();await p.locator(`#task-${id} [data-act="check"]`).click();assert.match(await p.locator(`#task-${id}`).innerText(),/Correct/);await p.locator(`#task-${id} [data-act="adv"]`).click();}
 assert.match(await p.locator('#tasks').innerText(),/complete/);assert.deepEqual(errors,[]);await p.close();console.log('RP2 distance card: prediction, four simulated samples, automatic counts, saved observations and feedback passed.');
}finally{await browser.close();await new Promise(r=>server.close(r));}
