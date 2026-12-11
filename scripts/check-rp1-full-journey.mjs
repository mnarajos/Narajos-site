import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});
try{
 const page=await browser.newPage({viewport:{width:1280,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/alevel/enzyme-rate/');
 const next=()=>page.locator('#tasks button[data-act="adv"]').click();
 const mcq=async id=>{await page.locator(`#task-${id} input[value="0"]`).check();await page.locator(`#task-${id} button[data-act="check"]`).click();assert.match(await page.locator(`#task-${id}`).innerText(),/Correct/);await next();};
 const multi=async(id,indices)=>{const task=page.locator(`#task-${id}`),wrong=id==='c4'?4:3;await task.locator(`input[value="${indices[0]}"]`).check();await task.locator(`input[value="${wrong}"]`).check();await task.getByRole('button',{name:/Hint/}).press('Enter');assert(await task.locator(`input[value="${indices[0]}"]`).isChecked());await task.locator('[data-act="multi"]').click();assert.match(await task.locator('.fb.bad').innerText(),/Some correct choices are still missing/);assert.match(await task.locator('.fb.bad').innerText(),/Not this one/);assert.doesNotMatch(await page.locator('#announce').innerText(),/Missing:/);await task.locator(`input[value="${wrong}"]`).uncheck();for(const i of indices)await task.locator(`input[value="${i}"]`).check();await task.locator('[data-act="multi"]').click();assert.match(await task.innerText(),/Correct/);await next();};
 async function run(scenario){return page.evaluate(scenario=>{const x=window.__rp1;x.cApply({scen:scenario});const baths=scenario==='core'?x.BATHS:[40];for(const T of baths){const c=x.cr();c.sel=T;for(let i=0;i<3;i++){x.doStep();for(let j=0;j<50;j++)x.cStep(.05);}if(scenario==='practice'){for(let j=0;j<350;j++)x.cStep(.05);x.record(c.baths[T],c.baths[T].tubes[0],true);}else for(let j=0;j<2500&&!c.baths[T].tubes.filter(t=>t.kind==='rep').every(t=>t.done);j++)x.cStep(.05);}return x.runs().map(r=>r.s.ev);},scenario);}
 await next();await mcq('c2');await mcq('c3');await multi('c4',[0,1,2,3]);await mcq('c5');
 for(const [id,scenario] of [['c6','control'],['c7','noeq']]){
  await page.locator(`input[name="${id}o"][value="0"]`).check();await page.locator(`input[name="${id}r"][value="0"]`).check();await page.locator(`#task-${id} [data-act="lock"]`).click();
  assert.ok((await run(scenario)).includes(scenario));assert.match(await page.locator(`#task-${id}`).innerText(),/Your prediction and reason were right/);await next();
 }
 await run('practice');await page.evaluate(()=>window.__rp1.filmPick(window.__rp1.cr().film.tap));await page.locator('#fuse').click();assert.match(await page.locator('#task-c8').innerText(),/Your cut-off/);await next();
 assert.ok((await run('core')).includes('all15'));assert.match(await page.locator('#task-c9').innerText(),/All 15 tubes recorded/);await next();
 const rows=await page.evaluate(()=>window.__rp1.runs().findLast(r=>r.s.ev==='all15').d.rows);for(const row of rows){const a=row.times.filter(t=>t!==null);if(!a.length)continue;const m=a.reduce((x,y)=>x+y,0)/a.length;await page.locator(`[data-cell="${row.T}m"]`).fill(m.toFixed(1));await page.locator(`[data-cell="${row.T}r"]`).fill(String(1/m));}
 await page.locator('#dcheck').click();await page.locator('#task-c10 [data-act="ctl"]').click();assert.match(await page.locator('#task-c10').innerText(),/Correct/);await next();
 for(const id of ['c11','c12','c13','c14'])await mcq(id);await multi('c15',[0,1,2]);
 await page.locator('#wr-c16').fill('The data suggest a peak but the tested temperatures are widely spaced. Repeat and use smaller intervals around the highest observed rate.');await page.locator('#task-c16 [data-act="write"]').click();assert.match(await page.locator('#task-c16').innerText(),/not marked automatically/);await page.locator('#task-c16 [data-act="selfdone"]').click();await next();
 assert.match(await page.locator('#tasks').innerText(),/The AQA method: complete/);await page.reload();assert.match(await page.locator('#tasks').innerText(),/The AQA method: complete/);assert.deepEqual(errors,[]);
 const fresh=await browser.newPage();await fresh.goto(base+'/alevel/enzyme-rate/');await fresh.locator('#tasks [data-act="adv"]').click();await fresh.locator('#task-c2 input[value="1"]').check();await fresh.locator('#task-c2 [data-act="check"]').click();assert.match(await fresh.locator('#task-c2').innerText(),/Not quite/);await fresh.locator('#task-c2 [data-act="freshq"]').click();assert.match(await fresh.locator('#task-c2').innerText(),/Which bond/);await fresh.locator('#task-c2 input[value="0"]').check();await fresh.locator('#task-c2 [data-act="check"]').click();assert.match(await fresh.locator('#task-c2').innerText(),/Correct/);await fresh.close();
 console.log('RP1 core complete through questions, four simulated scenarios, results, review and reload (model time accelerated by test hook).');
}finally{await browser.close();await new Promise(r=>server.close(r));}
