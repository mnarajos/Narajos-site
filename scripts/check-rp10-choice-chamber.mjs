import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});
try{
 for(const width of [320,1280]){
  const page=await browser.newPage({viewport:{width,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/alevel/choice-chamber/');
  assert.match(await page.locator('main').innerText(),/simulated/i);
  const overflow=await page.evaluate(()=>({width:document.documentElement.scrollWidth,viewport:innerWidth,offenders:[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1).slice(0,8).map(e=>({tag:e.tagName,cls:e.className?.baseVal||e.className,right:Math.round(e.getBoundingClientRect().right)}))}));
  assert.ok(overflow.width<=overflow.viewport,`overflow at ${width}: ${JSON.stringify(overflow)}`);
  await page.locator('#task-c1 button[data-act="hint"]').click();assert.match(await page.locator('#task-c1').innerText(),/Hint:/);
  assert.equal(await page.locator('#task-c1 button[data-act="explain"]').count(),0);
  await page.evaluate(()=>{const x=window.__rp10;x.st().hintAt['c1:0']-=10001;x.renderTasks();});
  await page.locator('#task-c1 button[data-act="explain"]').click();assert.match(await page.locator('#task-c1').innerText(),/Answer and explanation/);
  const right=await page.evaluate(()=>window.__rp10.find('c1').v[0].opts.findIndex(o=>o.ok));
  await page.locator(`#task-c1 input[value="${right}"]`).check();await page.locator('#task-c1 button[data-act="check"]').click();
  assert.match(await page.locator('#task-c1').innerText(),/Correct/);
  await page.getByRole('button',{name:'Next',exact:true}).first().click();
  await page.reload();assert.match(await page.locator('#tasks').innerText(),/Task 2 of/);
  await page.evaluate(()=>{let x=window.__rp10; x.cApply({scen:'core'});for(let r=0;r<5;r++){while(x.cr().step<5){let old=x.cr().step;x.doStep();while(x.cr().anim)x.cStep(old===3?2:4);}if(r<4)x.nextRep();}x.setPanel('data');});
  const result=await page.evaluate(()=>{let x=window.__rp10,r=x.runs().find(r=>r.s.ev==='all5');return {counts:r.d.reps,chi:x.chiOf(r)};});
  assert.equal(result.counts.length,5);assert.ok(result.counts.every(x=>x.dampN+x.dryN===10));
  assert.equal(result.chi.N,50);assert.equal(result.chi.E,25);assert.ok(Number.isFinite(result.chi.chi));
  await page.reload();assert.equal(await page.evaluate(()=>window.__rp10.runs().filter(r=>r.s.ev==='all5').length),1);
  await page.screenshot({path:`/tmp/rp10-${width}.png`,fullPage:true});assert.deepEqual(errors,[]);await page.close();
 }
 const journey=await browser.newPage();const journeyErrors=[];journey.on('pageerror',e=>journeyErrors.push(e.message));await journey.goto(base+'/alevel/choice-chamber/');
 for(let step=0;step<12;step++){
  const t=await journey.evaluate(()=>{const z=window.__rp10,t=z.at(),v=t.v?t.v[0]:t,r=t.m?z.latestRun(t.m,t.need):null;return {id:t.id,type:t.type,right:v.opts?.findIndex(o=>o.ok),multi:t.type==='multi'?t.opts.map((o,i)=>o.ok?i:-1).filter(i=>i>=0):[],wrong:t.type==='multi'?t.opts.findIndex(o=>!o.ok):null,answer:t.type==='num'?v.ans(r):null};});
  const box=journey.locator('#task-'+t.id);
  if(t.type==='mcq'){await box.locator(`input[value="${t.right}"]`).check();await box.locator('[data-act="check"]').click();assert.match(await box.innerText(),/Correct/);}
  else if(t.type==='multi'){await box.locator(`input[data-multi][value="${t.multi[0]}"]`).check();await box.locator(`input[data-multi][value="${t.wrong}"]`).check();await box.locator('[data-act="multi"]').click();assert.match(await box.locator('.fb.bad').innerText(),/Some correct choices are still missing/);assert.match(await box.locator('.fb.bad').innerText(),/Not this one/);assert.doesNotMatch(await journey.locator('#announce').innerText(),/Missing:/);await box.locator(`input[data-multi][value="${t.wrong}"]`).uncheck();for(const i of t.multi)await box.locator(`input[data-multi][value="${i}"]`).check();await box.locator('[data-act="multi"]').click();assert.match(await box.innerText(),/Correct/);}
  else if(t.type==='num'){if(t.id==='c10'){await box.locator('input[id^="in-"]').fill((Number(t.answer)+0.01).toFixed(2));await box.locator('[data-act="num"]').click();assert.match(await box.innerText(),/Not quite/);}await box.locator('input[id^="in-"]').fill(['c10','q4','a3'].includes(t.id)?Number(t.answer).toFixed(2):String(t.answer));await box.locator('[data-act="num"]').click();assert.match(await box.innerText(),/Correct/);}
  else if(t.type==='predict'){
   const choices=await journey.evaluate(()=>{const t=window.__rp10.at();return [t.out.findIndex(o=>o.ok),t.why.findIndex(o=>o.ok)];});
   await box.locator(`input[name="${t.id}o"][value="${choices[0]}"]`).check();await box.locator(`input[name="${t.id}r"][value="${choices[1]}"]`).check();await box.locator('[data-act="lock"]').click();
   await journey.evaluate(()=>{const z=window.__rp10;z.cApply({scen:'core'});while(z.cr().step<5){const old=z.cr().step;z.doStep();while(z.cr().anim)z.cStep(old===3?2:4);}});assert.match(await box.innerText(),/Compare your prediction/);
  }else if(t.type==='run')await journey.evaluate(()=>{const z=window.__rp10;z.cApply({scen:'core'});for(let i=0;i<5;i++){while(z.cr().step<5){const old=z.cr().step;z.doStep();while(z.cr().anim)z.cStep(old===3?2:4);}if(i<4)z.nextRep();}});
  await box.locator('[data-act="adv"]').click();
 }
 assert.match(await journey.locator('#tasks').innerText(),/complete/i);assert.deepEqual(journeyErrors,[]);await journey.close();
 const keyboard=await browser.newPage();await keyboard.goto(base+'/alevel/choice-chamber/');await keyboard.getByRole('tab',{name:'Practical'}).click();await keyboard.locator('#stepbox [data-step="0"]').focus();await keyboard.keyboard.press('Enter');await keyboard.waitForFunction(()=>window.__rp10.cr().step===1,null,{timeout:10000});await keyboard.close();
 const page=await browser.newPage();await page.goto(base+'/alevel/choice-chamber/');
 await page.evaluate(()=>{const z=window.__rp10,st=z.st(),sec=z.SECTIONS[0];st.adv={};for(const t of sec.tasks){if(t.id==='c7')break;st.adv[t.id]=true;}st.res={};st.wr={};st.vr={};st.pick={};st.rt={};st.hintAt={};z.goArea('core');});
 const trackTask=page.locator('#task-c7');await trackTask.locator('input[value="1"]').check();await trackTask.getByRole('button',{name:'Hint',exact:true}).press('Enter');
 assert.match(await trackTask.locator('.hint').innerText(),/distance travelled in equal times/);assert.equal(await trackTask.locator('input[value="1"]').isChecked(),true);
 await trackTask.locator('[data-act="check"]').click();await trackTask.getByRole('button',{name:'Try a fresh question'}).click();
 await trackTask.getByRole('button',{name:'Hint',exact:true}).press('Enter');assert.match(await trackTask.locator('.hint').innerText(),/track key to identify stop marks/);
 const values=await page.evaluate(()=>{const x=window.__rp10;const a=x.find('a2'),b=x.find('a3');return {speed:a.ans(),chi:b.ans(),q:x.find('q5').v[0].why};});
 assert.ok(Math.abs(values.speed-4.6666666667)<1e-8);assert.equal(values.chi,3);assert.match(values.q,/does not establish/);
 await page.getByRole('button',{name:/Investigate further/}).first().click();assert.equal(await page.locator('.vcard').count(),4);
 assert.equal(await page.evaluate(()=>document.querySelectorAll('[data-step]').length>0),true);
 const scenarios=await page.evaluate(()=>{const z=window.__rp10;return ['light','quad','vul','settle'].map(s=>{z.cApply({scen:s});for(let i=0;i<z.SCEN[s].reps;i++){while(z.cr().step<5){const old=z.cr().step;z.doStep();while(z.cr().anim)z.cStep(old===3?2:4);}if(i+1<z.SCEN[s].reps)z.nextRep();}const ev={light:'light',quad:'quad4',vul:'vul',settle:'settle'}[s],r=z.runs().findLast(r=>r.s.ev===ev);return {scenario:s,reps:r.d.reps,log:r.d.log};});});
 for(const sc of scenarios){assert.ok(sc.reps.length>0);for(const r of sc.reps){const count=sc.scenario==='quad'?r.dd+r.dl+r.yd+r.yl:sc.scenario==='light'?r.dark+r.light:r.dampN+r.dryN;assert.equal(count+r.rolled,10,sc.scenario);}}
 assert.equal(scenarios.find(s=>s.scenario==='settle').log.length,15);assert.equal(scenarios.find(s=>s.scenario==='vul').log.length,10);
 const cases=await page.evaluate(()=>window.__rp10.SECTIONS.flatMap((s,si)=>s.area==='explore'?s.tasks.flatMap((t,ti)=>t.type==='mcq'?t.v.map((v,vi)=>({si,ti,vi,id:t.id,right:v.opts.findIndex(o=>o.ok),wrong:v.opts.findIndex(o=>!o.ok)})):[]):[]));
 for(const c of cases){await page.evaluate(c=>{const z=window.__rp10,st=z.st();st.area='explore';st.sec=c.si;st.adv={};for(let i=0;i<c.ti;i++)st.adv[z.SECTIONS[c.si].tasks[i].id]=true;st.res={};st.pick={};st.wr={};st.rt={};st.vr={[c.id]:c.vi};z.renderTasks();},c);const task=page.locator('#task-'+c.id);await task.locator(`input[value="${c.wrong}"]`).check();await task.locator('[data-act="check"]').click();assert.match(await task.innerText(),/Not quite/,c.id);await task.getByRole('button',{name:'Try this one again'}).click();await task.locator(`input[value="${c.right}"]`).check();await task.locator('[data-act="check"]').click();assert.match(await task.innerText(),/Correct/,c.id);}


 await page.close();console.log('RP10: layouts, five simulated repeats, calculations, persistence and investigation entry points passed.');
}finally{await browser.close();await new Promise(r=>server.close(r));}
