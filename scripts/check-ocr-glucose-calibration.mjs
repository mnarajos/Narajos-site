import { chromium, firefox, webkit } from 'playwright';
import assert from 'node:assert/strict';
import axe from 'axe-core';
import { mkdir } from 'node:fs/promises';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic();
const engineName=process.argv[2]||'chromium';
const capture=engineName==='chromium'&&process.env.RP11_CAPTURE_SCREENSHOTS==='1';
const engine={chromium,firefox,webkit}[engineName];
assert(engine,`Unsupported browser: ${engineName}`);
// Optional local override: RP11_CHROMIUM_EXECUTABLE=/usr/bin/chromium
// node scripts/check-rp11-simulation.mjs chromium
// Add RP11_INVESTIGATION_ONLY=1 to run just the new entry journey.
const executablePath=engineName==='chromium'?process.env.RP11_CHROMIUM_EXECUTABLE:undefined;
const browser=await engine.launch({headless:true,...(executablePath?{executablePath}: {})});
const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'});
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
const investigationUrl=base+'/ocr-biology-a/module2/tests/calibration/';
const url=investigationUrl+'?activity=practice';
await page.addInitScript(()=>{const seed=sessionStorage.getItem('rp11-test-seed');if(seed){if(seed==='clear')localStorage.clear();else localStorage.setItem('narajos.ocr-a.biology.tests.calibration.v1',seed);sessionStorage.removeItem('rp11-test-seed');}});
const state=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('narajos.ocr-a.biology.tests.calibration.v1')));
const fresh=async()=>{await page.evaluate(()=>sessionStorage.setItem('rp11-test-seed','clear'));await page.reload();};
const waitRun=async n=>page.waitForFunction(n=>JSON.parse(localStorage.getItem('narajos.ocr-a.biology.tests.calibration.v1')||'{}').runs?.length>=n,n,{timeout:15000});
const next=async()=>page.locator('#tasks [data-act="adv"]').click();
const choose=async(name,value)=>page.locator(`#tasks input[name="${name}"][value="${value}"]`).check();
const check=async()=>page.locator('#tasks [data-act="check"]').click();
const chooseSetting=async(p,name,value)=>{const input=p.locator(`input[name="${name}"][value="${value}"]`);await input.locator('..').click();assert(await input.isChecked(),`${name} should select ${value}`);};
async function seedTask(sectionIndex,taskIndex,variant=0){
 await page.evaluate(({sectionIndex,taskIndex,variant})=>{
  const d=JSON.parse(localStorage.getItem('narajos.ocr-a.biology.tests.calibration.v1'));
  const sections=window.__rp11.SECTIONS,sec=sections[sectionIndex];
  d.st={area:sec.area,sec:sectionIndex,res:{},adv:{},pick:{},vr:{},wr:{},lock:{},hint:{},txt:{},self:{},seen:{},bind:{},peek:{},rt:{},tried:{},lost:{}};
  d.runs=[];d.cid=0;d.ui={settings:window.__rp11.CSTD,speed:'fast',line:'none',axis:'A',guides:false};
  for(const t of sec.tasks.slice(0,taskIndex)){
   d.st.adv[t.id]=true;
   if(t.type==='predict'||t.type==='run'){
    const r=window.__rp11.simRun(t.need,91);r.id=++d.cid;d.runs.push(r);d.st.seen[t.id]=r;
   }
  }
  d.st.vr[sec.tasks[taskIndex].id]=variant;
  sessionStorage.setItem('rp11-test-seed',JSON.stringify(d));
 },{sectionIndex,taskIndex,variant});
 await page.reload();
}

// Exercise the default investigation separately from the older guided practice.
// Calculate the expected answer from the run actually shown, rather than from
// a fixed example or an independently generated simulation.
async function checkInvestigation(width,height){
 const p=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
 const pageErrors=[];p.on('pageerror',e=>pageErrors.push(e.message));
 const getState=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('narajos.ocr-a.biology.tests.calibration.v1')||'{}'));
 const shownRun=async()=>p.evaluate(()=>{
  const d=JSON.parse(localStorage.getItem('narajos.ocr-a.biology.tests.calibration.v1')||'{}');
  const r=d.runs?.find(x=>x.id===d.st?.investigation?.runId);
  if(!r)return null;
  const u=r.unk.find(x=>x.n==='Sam');
  return {id:r.id,method:r.s.ben,first:r.std[0].A,last:r.std.at(-1).A,
   expected:window.__rp11.readOff(r,u.A,'curve','A'),investigation:r.investigation};
 });
 try{
  await p.goto(investigationUrl);
  await p.addScriptTag({content:axe.source});
  const audit=async where=>{
   const violations=await p.evaluate(async()=>{
    const result=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa']}});
    return result.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}));
   });
   assert.deepEqual(violations,[],`${width}: ${where} accessibility`);
  };
  assert(await p.locator('#method').isVisible(),'The investigation is the default entry');
  assert(await p.locator('#prediction').isVisible());
  const fullLab = p.getByRole('link',{name:'Open full simulator',exact:true});
  const box = await fullLab.boundingBox();
  assert(box && box.y >= 0 && box.y+box.height <= height,'The lab shortcut is visible on first entry');
  await fullLab.press('Enter');
  await p.locator('#full-lab:focus').waitFor();
  assert(await p.locator('#csvg').isVisible());
  for (const [method, label, sample] of [
   ['quant', 'Quantitative', /white precipitate.*blue copper.*paler/],
   ['qual', 'Qualitative', /red-brown precipitate.*suspension/]
  ]) {
   await chooseSetting(p,'ben',method);
   assert.equal(await p.locator('#bench-method').innerText(), label+" Benedict's");
   assert.match(await p.locator('#bench-sample').innerText(), sample);
   assert.equal(await p.locator('#csvg text').filter({hasText:new RegExp('^'+label+'$')}).count(),1);
  }
  await p.locator('#cadvw summary').click();
  await chooseSetting(p,'filt','680');
  assert(await p.locator('input[name=filt][value="680"]').isChecked());
  await p.getByRole('link',{name:'Back to investigation'}).click();
  await p.addScriptTag({content:axe.source});
  assert(await p.locator('#activities').count(),'Other activities remain accessible');
  await p.locator('#activities summary').press('Enter');
  assert.equal(await p.getByRole('link',{name:'Rehearse the handbook method'}).getAttribute('href'),'?activity=core');
  await p.locator('#activities summary').press('Enter');
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`${width}: entry overflows`);
  await audit('entry');
  await p.locator('#method').selectOption('qual');
  await p.locator('#prediction').selectOption('fall');
  await p.locator('#run').focus();await p.keyboard.press('Enter');
  await p.locator('#calibration').waitFor({state:'visible',timeout:30000});
  await p.locator('#estimate').waitFor({state:'visible'});
  const first=await shownRun();
  assert(first&&first.method==='qual'&&Number.isFinite(first.expected),'The graph and question use a saved qualitative run');
  assert(first.last>first.first,'Qualitative Benedict’s absorbance should rise with glucose');
  const firstInterpretation=await p.locator('#interpretation').innerText();
  assert.match(firstInterpretation,/predict.*fall/i,'Feedback refers to the chosen prediction');
  assert.match(firstInterpretation,/rose/i,'Feedback reports the observed qualitative direction');
  assert(firstInterpretation.includes(first.first.toFixed(2))&&firstInterpretation.includes(first.last.toFixed(2)),
   'The explanation reports the actual endpoint readings');
  assert(await p.locator('#calibration svg').count(),'The saved run has a plotted calibration graph');
  assert(await p.locator('#support-hint').isVisible(),'A hint is available before an attempt');
  assert(!(await p.locator('#support-help').isVisible()),'Answer-revealing Help is initially hidden');
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`${width}: graph overflows`);
  await audit('calibration');
  if(capture){await p.locator('#calibration').scrollIntoViewIfNeeded();await p.screenshot({path:`docs/required-practicals/rp11-investigation-${width}.png`});}

  const outside=(first.expected<5?first.expected+.5:first.expected-.5).toFixed(1);
  const inside=(first.expected<5?first.expected+.2:first.expected-.2).toFixed(1);
  await p.locator('#estimate').fill('abc');await p.locator('#estimate').press('Enter');
  assert((await p.locator('#format-error').innerText()).trim(),'Invalid input gets a format instruction');
  assert.notEqual((await shownRun()).investigation.status,'correct','Invalid input is not marked correct');
  assert.doesNotMatch(await p.locator('#format-error').innerText(),new RegExp(first.expected.toFixed(1).replace('.','\\.')),'Invalid input must not disclose the answer');
  await p.locator('#estimate').fill(outside);
  await p.locator('#estimate').press('Enter');
  assert.equal((await shownRun()).investigation.status,'incorrect','An estimate beyond tolerance needs another try');
  assert((await p.locator('#estimate-feedback').innerText()).trim(),'An incorrect estimate receives feedback');
  // Restore a guided run saved under the preceding generation of sample names.
  await p.evaluate(()=>{
   const key='narajos.ocr-a.biology.tests.calibration.v1', data=JSON.parse(localStorage.getItem(key));
   const run=data.runs.find(r=>r.id===data.st.investigation.runId);
   run.unk.forEach(u=>{u.n=({Jo:'Katniss',Sam:'Arya',Liv:'Carrie'})[u.n];});
   localStorage.setItem(key,JSON.stringify(data));
  });
  await p.reload();await p.locator('#estimate').waitFor({state:'visible'});
  assert.match(await p.locator('#unknown-prompt').innerText(),/Sam/);
  assert.equal(await p.locator('#estimate').inputValue(),outside);
  assert((await p.locator('#estimate-feedback').innerText()).trim(),'Migrated draft restores its feedback');
  // Loading migrates in memory; an ordinary save writes the updated labels.
  await p.locator('#estimate').press('Enter');
  assert.deepEqual((await getState()).runs.find(r=>r.id===first.id).unk.map(u=>u.n),['Jo','Sam','Liv']);
  assert.equal((await shownRun()).id,first.id,'Reload restores the same run');
  await fullLab.click();
  await p.locator('#full-lab:focus').waitFor();
  await p.getByRole('link',{name:'Back to investigation'}).click();
  await p.locator('#estimate').waitFor({state:'visible'});
  assert.equal((await shownRun()).id,first.id,'Returning from the full lab restores the guided run');
  assert.equal(await p.locator('#estimate').inputValue(),outside,'Reload and lab return restore the draft');
  assert.equal((await shownRun()).investigation.status,'incorrect','Reload restores the review state');

  await p.clock.install();await p.clock.pauseAt((await p.evaluate(()=>Date.now()))+1000);
  await p.locator('#support-reteach').press('Enter');
  assert.match(await p.locator('#estimate-reteach').innerText(),/line of best fit/,'Reteach is there from the start');
  await p.locator('#estimate-reteach-back').press('Enter');
  assert(!(await p.locator('#estimate-reteach').isVisible()));assert.equal(await p.locator('#estimate').inputValue(),outside,'Reteach keeps the response');
  await p.locator('#support-hint').press('Enter');
  assert(!(await p.locator('#support-help').isVisible()),'Help follows Hint without a visible timer');
  await p.clock.fastForward(9999);assert(!(await p.locator('#support-help').isVisible()));
  await p.clock.fastForward(1);await p.locator('#support-help').waitFor({state:'visible'});
  await p.locator('#support-help').press('Enter');
  assert.notEqual((await shownRun()).investigation.status,'correct','Viewing Help alone is not a checked correct answer');
  assert.equal(await p.locator('#estimate-feedback [data-learning-feedback="correct"]').count(),0,'Help alone is not a checked success');
  await p.locator('#retry').press('Enter');
  assert.equal(await p.locator('#estimate').inputValue(),outside,'Try again keeps the earlier response');
  await p.locator('#estimate').fill(inside);
  await p.locator('#estimate').press('Enter');
  assert.equal((await shownRun()).investigation.status,'correct','An estimate within ±0.3 is accepted');
  const reviewed=await p.locator('#estimate-feedback').innerText();assert(reviewed.trim(),'A checked answer receives feedback');
  await p.reload();await p.locator('#estimate').waitFor({state:'visible'});
  assert.equal(await p.locator('#estimate').inputValue(),inside);
  assert.equal((await shownRun()).investigation.status,'correct');
  assert.equal(await p.locator('#estimate-feedback').innerText(),reviewed,'Reload restores the review');
  await p.clock.resume();

  await p.locator('#repeat').press('Enter');
  await p.locator('#method').selectOption('quant');
  await p.locator('#prediction').selectOption('rise');
  await p.locator('#run').press('Enter');
  await p.waitForFunction(id=>{
   const d=JSON.parse(localStorage.getItem('narajos.ocr-a.biology.tests.calibration.v1')||'{}');return d.st?.investigation?.runId!==id;
  },first.id,{timeout:30000});
  const second=await shownRun();
  assert(second&&second.method==='quant'&&second.last<second.first,'A new quantitative run has falling absorbance');
  const secondInterpretation=await p.locator('#interpretation').innerText();
  assert.match(secondInterpretation,/predict.*rise/i);
  assert.match(secondInterpretation,/fell/i,'Feedback reports the observed quantitative direction');
  assert(secondInterpretation.includes(second.first.toFixed(2))&&secondInterpretation.includes(second.last.toFixed(2)));
  assert(Number.isFinite(second.expected),'The quantitative run has a readable sample estimate');
  await p.locator('#estimate').fill(second.expected.toFixed(1));
  await p.locator('#estimate').press('Enter');
  assert.equal((await shownRun()).investigation.status,'correct','A correct independent estimate is checked');
  assert.equal(await p.locator('#estimate-feedback [data-learning-feedback="correct"]').count(),1);
  await p.locator('#history').selectOption(String(first.id));
  assert.equal((await shownRun()).id,first.id,'History returns to the selected run');
  assert.equal(await p.locator('#estimate').inputValue(),inside,'History restores the run’s own response');
  assert.equal((await shownRun()).investigation.status,'correct','History restores the run’s review');
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`${width}: history overflows`);
  assert.deepEqual(pageErrors,[]);
 }finally{await p.close();}
}
async function checkBenchPlayback(width,method){
 const p=await browser.newPage({viewport:{width,height:850},hasTouch:width<400,reducedMotion:'no-preference'});
 try{
  await p.goto(url+'#full-lab');
  const tabs=p.locator('#ptabs button'),labels=['Practical','Methods','Colorimetry','Mechanism'];
  assert.deepEqual(await tabs.allTextContents(),labels);
  const tops=await tabs.evaluateAll(items=>items.map(x=>x.getBoundingClientRect().top));
  assert.equal(tops[0],tops[1]);assert.equal(tops[2],tops[3]);
  assert.equal(tops[0]===tops[2],width>=1000);
  for(const [label,panel] of [['Methods','methods'],['Colorimetry','light'],['Mechanism','rx'],['Practical','lab']]){
   const button=p.locator('#ptabs').getByRole('button',{name:label,exact:true});
   await button.press('Enter');
   assert.equal(await button.getAttribute('aria-pressed'),'true');
   assert(await p.locator('#p-'+panel).isVisible());
  }
  assert.equal(await p.getByRole('button',{name:/magnify|enlarge|zoom/i}).count(),0,`No magnify or enlarge control at ${width}px`);
  assert(await p.locator('#csvg').evaluate(svg=>svg.getBoundingClientRect().right<=innerWidth+1),`Apparatus fits the screen at ${width}px`);
  await chooseSetting(p,'ben',method);
  await p.locator('#call').press('Enter');
  const toggle=p.locator('#play-pause'),forward=p.locator('#step-forward'),back=p.locator('#step-back');
  await toggle.press('Enter');
  assert.equal(await toggle.getAttribute('aria-label'),'Play');
  const paused=await p.locator('#csvg').innerHTML();
  // Run several animation frames while stopped; the syringe and liquid must stand still.
  await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))));
  assert.equal(await p.locator('#csvg').innerHTML(),paused);
  const step=p.locator('#stage-title');
  assert.match(await step.innerText(),/Prepare the standards/);
  await step.click();await forward.press('Enter');
  assert.match(await step.innerText(),/Add Benedict/);assert(!(await p.locator('#stage-why').isVisible()));
  await back.press('Enter');assert.match(await step.innerText(),/Prepare the standards/);
  await step.click();
  await forward.press('Enter');await forward.press('Enter');
  assert.match(await p.locator('#stage-why').innerText(),/90 °C/);
  await forward.press('Enter');assert.match(await p.locator('#stage-why').innerText(),method==='qual'?/suspension/:/remaining blue copper/);
  await forward.press('Enter');assert.match(await p.locator('#stage-why').innerText(),method==='qual'?/zero-glucose standard/:/distilled water/);
  await toggle.press('Enter');assert.equal(await toggle.getAttribute('aria-label'),'Pause');
  await p.emulateMedia({reducedMotion:'reduce'});
  await p.locator('#cstate').getByText('Finished',{exact:true}).waitFor();
  const runs=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('narajos.ocr-a.biology.tests.calibration.v1')).runs);
  const completed=await runs();assert.equal(completed.length,1);
  const reading=await p.locator('#csvg .t-dtxt').textContent();
  await back.press('Enter');assert.match(await step.innerText(),/Measure Liv/);
  await back.press('Enter');assert.match(await step.innerText(),/Measure Sam/);
  await forward.press('Enter');await forward.press('Enter');
  assert.equal(await p.locator('#csvg .t-dtxt').textContent(),reading);
  assert.deepEqual(await runs(),completed,'Replaying measurements keeps one identical result');
  await p.locator('#call').press('Enter');
  await p.locator('#cstate').getByText('Finished',{exact:true}).waitFor();
  assert.equal((await runs()).length,2,'Run again starts a separate investigation');
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 }finally{await p.close();}
}

try {
 await checkBenchPlayback(1280,"qual");
 await checkBenchPlayback(320,"quant");
 if(capture)await mkdir('docs/required-practicals',{recursive:true});
 await checkInvestigation(1280,900);
 await checkInvestigation(320,820);
 if(process.env.RP11_INVESTIGATION_ONLY!=='1'){
 await page.goto(url);await fresh();
 const dilutionPrompt=await page.evaluate(()=>window.__rp11.SECTIONS.flatMap(section=>section.tasks).find(task=>task.id==='h5').v[0].q);assert.match(dilutionPrompt,/cover concentrations up to about 40/i);
 // A previously saved run keeps its readings and assessment evidence under the new labels.
 const oldReadings=await page.evaluate(()=>{
  const d=JSON.parse(localStorage.getItem('narajos.ocr-a.biology.tests.calibration.v1')),r=window.__rp11.simRun(window.__rp11.CSTD,27),old={Jo:'Tom',Sam:'Dick',Liv:'Harry'};
  r.id=7;r.unk.forEach(u=>{u.n=old[u.n]||u.n;});d.runs=[r];d.cid=7;d.st.area='core';d.st.sec=0;
  for(const id of ['c1','c2','c3','c4','c5'])d.st.adv[id]=true;
  d.st.res.c3='sup';d.st.seen.c3=structuredClone(r);d.st.refs={h3:structuredClone(r)};d.st.bind.c6=7;
  d.st.txt['c6:0']='4.2';d.st.txt.a9='Dick is a name in my own draft.';d.st.wr['c6:0']="That is Harry's sample.";
  sessionStorage.setItem('rp11-test-seed',JSON.stringify(d));return JSON.parse(JSON.stringify(r.unk.map(({c,A,df})=>({c,A,df}))));
 });
 await page.reload();let migrated=await state();
 assert.deepEqual(migrated.runs[0].unk.map(u=>u.n),['Jo','Sam','Liv']);
 assert.deepEqual(migrated.runs[0].unk.map(({c,A,df})=>({c,A,df})),oldReadings);
 assert.deepEqual(migrated.st.seen.c3.unk.map(u=>u.n),['Jo','Sam','Liv']);assert.deepEqual(migrated.st.refs.h3.unk.map(u=>u.n),['Jo','Sam','Liv']);
 assert.equal(migrated.st.bind.c6,7);assert.equal(migrated.st.txt['c6:0'],'4.2');assert.equal(migrated.st.txt.a9,'Dick is a name in my own draft.');assert.equal(migrated.st.wr['c6:0'],"That is Liv's sample.");
 assert.match(await page.locator('#task-c6').innerText(),/Sam/);assert.match(await page.locator('#results').innerText(),/Jo/);assert.match(await page.locator('#results').innerText(),/Liv/);
 await fresh();
 const names=await page.evaluate(()=>window.__rp11.simRun(window.__rp11.CSTD,1).unk.map(({n,c})=>[n,c]));assert.deepEqual(names,[['Jo',0],['Sam',5],['Liv',8]]);
 // Sample names fit the rack and have distinct initials for the miniature graphs.
 assert.equal(new Set(names.map(([name])=>name[0])).size,names.length);
 const labels=await page.locator('#csvg .t-lab').evaluateAll(nodes=>nodes.slice(6,9).map(n=>{const b=n.getBBox();return {x:b.x,y:b.y,w:b.width,h:b.height}}));
 for(let i=0;i<labels.length;i++)for(let j=i+1;j<labels.length;j++){const a=labels[i],b=labels[j];assert(a.x+a.w<=b.x||b.x+b.w<=a.x||a.y+a.h<=b.y||b.y+b.h<=a.y,'Sample labels overlap on the apparatus');}
 assert.match(await page.locator('#tasks').innerText(),/Task 1 of 8/);
 assert.equal(await page.locator('#cadvw').evaluate(el=>el.open),false);
 await next();
 await page.locator('#in-c2').fill('0.8');await page.locator('[data-act="num"]').click();
 assert.match(await page.locator('#tasks').innerText(),/volume of water/);
 await page.locator('#in-c2').fill('1.2');await page.locator('[data-act="num"]').click();
 assert.equal((await state()).st.res.c2,'sup');await next();
 await choose('c3o',2);await choose('c3r',0);await page.locator('[data-act="lock"]').click();
 await page.locator('#call').click();await waitRun(1);
 assert.match(await page.locator('#tasks').innerText(),/Correct your prediction/);
 assert.equal(await page.locator('#tasks [data-act="adv"]').count(),0);
 await choose('c3co',0);await page.locator('[data-act="corr"]').click();
 assert.equal((await state()).st.res.c3,'sup');await next();
 for(let i=0;i<6;i++)await page.locator(`#tasks input[data-multi="c4"][value="${i}"]`).check();
 await page.locator('[data-act="multi"]').click();assert.equal((await state()).st.res.c4,'ind');await next();
 await page.locator('#task-c5 [data-act="hint"]').focus();await page.keyboard.press('Enter');
 assert.match(await page.locator('#task-c5 .hint').innerText(),/constant rate of change/);
 await chooseSetting(page,'gline','curve');await page.reload();assert(await page.locator('input[name="gline"][value="curve"]').isChecked());
 await page.getByRole('link',{name:'Glucose calibration theory',exact:true}).click();await page.waitForURL('**/ocr-biology-a/module2/tests/');await page.goBack();
 assert(await page.locator('input[name="gline"][value="curve"]').isChecked());await page.locator('[data-act="ctl"]').click();
 assert.match(await page.locator('#task-c5').innerText(),/Correct/);await next();
 let s=await state(),first=s.st.bind.c6;assert.equal(first,1);
 const oldQuestion=await page.locator('#task-c6').innerText();
 await page.emulateMedia({reducedMotion:'no-preference'});await chooseSetting(page,'speed','fast');await page.locator('#call').click();
 await page.waitForFunction(()=>document.querySelector('#cstate')?.textContent==='Measuring',null,{timeout:25000});assert.match(await page.locator('#gnote').innerText(),/graph remains linked to the current question/);assert.match(await page.locator('#gnote').innerText(),/Showing run 1/);
 await page.emulateMedia({reducedMotion:'reduce'});await waitRun(2);
 assert.equal((await state()).st.bind.c6,first);
 assert.match(await page.locator('#task-c6').innerText(),/Using run 1/);
 assert((await page.locator('#task-c6').innerText()).includes(oldQuestion.split('Read Sam\'s glucose concentration')[1].split('Your answer')[0]));
 assert.equal(await page.locator('#runsel').isDisabled(),true);
 if(capture){
  await page.locator('#gfig').scrollIntoViewIfNeeded();await page.screenshot({path:'docs/required-practicals/rp11-graph-desktop.png'});
  await page.setViewportSize({width:390,height:844});await page.locator('#tasks').scrollIntoViewIfNeeded();await page.screenshot({path:'docs/required-practicals/rp11-question-phone.png'});await page.setViewportSize({width:1280,height:900});
 }
 await page.locator('#gguide').click();await page.locator('#gguide').click();assert.equal((await state()).st.peek.c6,1);await page.locator('[data-act="rebind"]').click();assert.equal((await state()).st.tried.c6,1);assert.equal((await state()).st.bind.c6,2);
 const answer=await page.evaluate(()=>{const d=JSON.parse(localStorage.getItem('narajos.ocr-a.biology.tests.calibration.v1'));const r=d.runs.find(x=>x.id===d.st.bind.c6),u=r.unk.find(x=>x.n==='Sam');return window.__rp11.readOff(r,u.A,'curve','A').toFixed(1)});
 await page.locator('#in-c6').fill(answer);await page.locator('[data-act="num"]').click();assert.equal((await state()).st.res.c6,'sup');
 const feedback=await page.locator('#task-c6 .fb.good').innerText();await page.locator('#call').click();await waitRun(3);await page.reload();
 assert.equal((await state()).st.bind.c6,2);assert.equal(await page.locator('#task-c6 .fb.good').innerText(),feedback);
 // Pinned evidence is kept when older unbound runs are trimmed.
 await page.evaluate(()=>{const d=JSON.parse(localStorage.getItem('narajos.ocr-a.biology.tests.calibration.v1')),r=d.runs[0];for(let id=4;id<=35;id++)d.runs.push({...r,id});d.cid=35;sessionStorage.setItem('rp11-test-seed',JSON.stringify(d));});
 await page.reload();await page.locator('#call').click();await page.waitForFunction(()=>JSON.parse(localStorage.getItem('narajos.ocr-a.biology.tests.calibration.v1')).cid>=36);
 s=await state();assert(s.runs.some(r=>r.id===2));assert(s.runs.length<=30);assert.equal(s.st.bind.c6,2);await page.reload();assert.equal(await page.locator('#task-c6 .fb.good').innerText(),feedback);await next();
 await choose('c7:0',0);await check();await next();await choose('c8:0',0);await check();await next();
 assert.match(await page.locator('#tasks').innerText(),/complete/i);
 assert(!/all sections complete/i.test(await page.locator('#tasks').innerText()));

 // The mathematical model: independently calculated volume and concentration expectations.
 const facts=await page.evaluate(()=>{
  const m=window.__rp11,base=m.CSTD,q=m.QSTD;
  const run=(o,seed=44)=>m.simRun({...base,...o},seed);
  const normal=run({}),serial=run({dil:'serial'}),spill=run({dil:'serial',pip:'slip'}),mistake=run({pip:'slip'}),narrow=run({dil:'custom',urine:'yz'}),quant=m.simRun(q,44),orange=m.simRun({...q,filt:'600'},44),zero=m.simRun({...q,blank:'zero'},44),water=run({blank:'water'}),bad=m.simRun({...q,tech:'bad'},44),late=run({heat:'late'}),high=run({urine:'x'}),x2=run({urine:'x2'}),z4=run({urine:'yz4'});
  const poor=structuredClone(normal);poor.std[2].A+=.6;const sample=normal.unk.find(x=>x.n==='Sam');return {normal,serial,spill,mistake,narrow,quant,orange,zero,water,bad,late,high,x2,z4,T:m.gT(.3),poorResult:m.readOff(poor,sample.A,'curve','A'),straightResult:m.readOff(normal,sample.A,'straight','A'),readA:m.readOff(normal,sample.A,'curve','A'),readT:m.readOff(normal,sample.A,'curve','T'),highResult:m.readOff(high,high.unk.find(x=>x.n==='X').A,'curve','A'),badResult:m.readOff(bad,bad.unk[1].A,'curve','A'),xResult:m.readOff(x2,x2.unk.find(x=>x.n==='X (1 in 2)').A,'curve','A'),zResult:m.readOff(z4,z4.unk.find(x=>x.n==='Z (1 in 4)').A,'curve','A')};
 });
 const close=(a,b,t=1e-6)=>assert(Math.abs(a-b)<=t,`${a} not close to ${b}`);
 facts.normal.std.forEach(p=>{close(p.conc,p.c);close(p.vol,2)});
 facts.serial.std.forEach(p=>{close(p.conc,p.c);close(p.vol,2)});
 close(facts.mistake.std[1].conc,1.111111,1e-5);close(facts.mistake.std[1].vol,1.8);
 close(facts.spill.std[3].conc,1.6666667,1e-5);close(facts.spill.std[3].vol,1);
 close(facts.spill.std[2].conc,.8333333,1e-5);close(facts.spill.std[1].conc,.4166667,1e-5);
 facts.narrow.std.forEach((p,i)=>{close(p.c,i*.5);close(p.conc,p.c);close(p.vol,2)});
 assert(facts.normal.std[5].A>facts.normal.std[0].A);assert(facts.quant.std[5].A<facts.quant.std[0].A);
 assert(facts.quant.std[0].A>facts.orange.std[0].A);assert(facts.zero.std[5].A<0);
 assert(facts.water.std[0].A>facts.normal.std[0].A);assert(facts.bad.std[5].A>facts.quant.std[5].A+.1);assert(facts.late.unk[1].A<facts.normal.unk[1].A);assert(facts.badResult===null);assert(facts.highResult===null);assert(facts.poorResult===null);assert(facts.straightResult===null);close(facts.readA,facts.readT,1e-5);
 close(facts.T,50.1187,.001);close(facts.xResult*2,15,2);close(facts.zResult*4,17,2);

 // Joined points are ambiguous when the same absorbance crosses more than
 // once or coincides with a flat segment. A shared vertex is one crossing.
 const joined=await page.evaluate(()=>{
  const make=values=>({std:values.map((A,c)=>({c,A})),unk:[]});
  const read=(values,A)=>window.__rp11.readOff(make(values),A,'dots','A');
  return {between:read([0,.5,1],.25),vertex:read([0,.5,1],.5),
   crossing:read([0,.8,.2],.5),flat:read([0,.5,.5,1],.5),outside:read([0,.5,1],1.1)};
 });
 close(joined.between,.5);close(joined.vertex,1);
 assert.equal(joined.crossing,null,'Multiple crossings cannot give one concentration');
 assert.equal(joined.flat,null,'A matching flat segment cannot give one concentration');
 assert.equal(joined.outside,null,'Do not extrapolate beyond the standards');

 // Independent Explore and Apply, including interrupted settings and a written draft.
 await fresh();
 await page.locator('[data-area="explore"]').click();assert.equal(await page.locator('.vcard').count(),9);assert.equal(await page.locator('.col-app').isVisible(),false);
 await page.locator('[data-area="apply"]').click();assert.match(await page.locator('#tasks').innerText(),/Task 1 of 9/);
 for(const id of ['a1','a3']){
  if(id==='a3'){await choose('a2:0',0);await check();await next();}
  const answer=await page.evaluate(id=>window.__rp11.SECTIONS[10].tasks.find(t=>t.id===id).v[0].ans(),id);
  await page.locator(`#in-${id}`).fill(String(answer));await page.locator('[data-act="num"]').click();await next();
 }
 await page.locator('#tasks input[data-multi="a4"][value="0"]').check();
 await page.getByRole('button',{name:'Hint',exact:true}).focus();await page.keyboard.press('Enter');
 assert.match(await page.locator('#tasks').innerText(),/standards and samples/);assert(await page.locator('#tasks input[data-multi="a4"][value="0"]').isChecked());
 await page.locator('#tasks input[data-multi="a4"][value="4"]').check();await page.locator('[data-act="multi"]').click();
 assert.match(await page.locator('#tasks .fb.bad').innerText(),/Some correct choices are still missing/);assert.match(await page.locator('#tasks .fb.bad').innerText(),/Not this one/);assert.doesNotMatch(await page.locator('#announce').innerText(),/Missing:/);
 await page.locator('#tasks input[data-multi="a4"][value="4"]').uncheck();
 for(let i=0;i<4;i++)await page.locator(`#tasks input[data-multi="a4"][value="${i}"]`).check();
 await page.locator('[data-act="multi"]').click();await next();await page.locator('#in-a5').fill('0.02');await page.locator('[data-act="num"]').click();await next();
 for(const id of ['a6','a7']){await choose(`${id}:0`,0);await check();await next();}
 for(let i=0;i<4;i++)await page.locator(`#tasks input[data-multi="a8"][value="${i}"]`).check();await page.locator('[data-act="multi"]').click();await next();
 await page.locator('#wr-a9').fill('This is a partly written response about uncertainty.');await page.reload();assert.equal(await page.locator('#wr-a9').inputValue(),'This is a partly written response about uncertainty.');
 await page.getByRole('button',{name:'Hint',exact:true}).click();assert.match(await page.locator('#tasks').innerText(),/urine test measure/);assert.equal(await page.locator('#wr-a9').inputValue(),'This is a partly written response about uncertainty.');
 await page.locator('[data-act="write"]').click();assert.match(await page.locator('#tasks').innerText(),/not marked automatically/);await page.locator('[data-self="a9"]').first().check();await page.locator('[data-act="selfdone"]').click();await next();
 assert.match(await page.locator('#tasks').innerText(),/complete/i);assert(!/all sections complete/i.test(await page.locator('#tasks').innerText()));assert.equal((await state()).runs.length,0);assert.equal((await state()).st.adv.c1,undefined);

 // A learner with older practice can open the new entry and resume the saved
 // activity through its generic route, without discarding its progress.
 await page.goto(investigationUrl);
 const resumePractice=page.locator('#resume-practice');
 assert(await resumePractice.isVisible(),'Existing practice progress offers a resume link');
 assert.equal(await resumePractice.getAttribute('href'),'?activity=practice');
 await resumePractice.click();
 // The link loads the practice page. Read at once, the task list was still empty in 8 of 40 WebKit tries
 // (23 December 2026) and filled every time a moment later, so wait for it before reading.
 await page.locator('#tasks').filter({hasText:/complete/i}).waitFor({timeout:10000});
 assert.match(await page.locator('#tasks').innerText(),/complete/i);
 assert.equal((await state()).st.adv.a9,true,'Resuming keeps the previous practice result');

 // A real interruption preserves selected conditions and does not invent readings. The apparatus follows the live run.
 const live=await browser.newPage({viewport:{width:1000,height:850},reducedMotion:'no-preference'});const liveErrors=[];live.on('pageerror',e=>liveErrors.push(e.message));
 await live.goto(url);await live.bringToFront();await live.locator('#cadvw summary').click();await chooseSetting(live,'ben','quant');await chooseSetting(live,'dil','serial');
 await live.locator('#call').click();const before=await live.locator('#csvg').innerHTML();
 await live.waitForFunction(previous=>{const svg=document.querySelector('#csvg');return svg&&svg.innerHTML!==previous;},before,{timeout:5000});
 await live.reload();assert.match(await live.locator('#cnote').innerText(),/interrupted/);const interrupted=await live.evaluate(()=>JSON.parse(localStorage.getItem('narajos.ocr-a.biology.tests.calibration.v1')));assert.equal(interrupted.runs.length,0);assert.equal(interrupted.ui.settings.ben,'quant');assert.equal(interrupted.ui.settings.dil,'serial');assert.deepEqual(liveErrors,[]);await live.close();

 // All authored MCQ distractors must show their own option-specific feedback, in every variant.
 const questions=await page.evaluate(()=>window.__rp11.SECTIONS.flatMap((s,si)=>s.tasks.flatMap((t,ti)=>t.type==='mcq'?t.v.map((v,vi)=>({si,ti,vi,id:t.id,opts:v.opts.map(o=>({ok:o.ok,fb:o.fb}))})):[])));
 const lengthAudit=await page.evaluate(()=>window.__rp11.SECTIONS.flatMap(s=>s.tasks.flatMap(t=>t.type==='mcq'?t.v.map(v=>v.opts):t.type==='predict'?[t.out,t.why]:[])).map(opts=>({correct:opts.find(o=>o.ok).t.length,lengths:opts.map(o=>o.t.length)})));
 const longest=lengthAudit.filter(x=>x.correct===Math.max(...x.lengths)&&x.lengths.filter(n=>n===x.correct).length===1).length;
 assert(longest/lengthAudit.length<.35,'Correct options must not systematically be the longest');
 let paths=0;
 for(const q of questions){for(let i=0;i<q.opts.length;i++)if(!q.opts[i].ok){
  assert(q.opts[i].fb,`Missing feedback ${q.id} ${q.vi} ${i}`);await seedTask(q.si,q.ti,q.vi);await choose(`${q.id}:${q.vi}`,i);await check();
  assert((await page.locator('#tasks .fb.bad').innerText()).includes(q.opts[i].fb),`Wrong feedback ${q.id} ${q.vi} ${i}`);paths++;
 }}
 // Numerical misconception paths are evaluated against the selected question variant and its bound run.
 const numbers=await page.evaluate(()=>window.__rp11.SECTIONS.flatMap((sec,si)=>sec.tasks.flatMap((t,ti)=>{
  if(t.type!=='num')return [];const run=t.m?window.__rp11.simRun(t.need,61):null;
  return (t.v||[t]).map((v,vi)=>({si,ti,vi,id:t.id,run,answer:v.ans(run),tol:t.rel?Math.abs(v.ans(run))*t.rel:t.tol,errs:v.errs?v.errs(run):[]}));
 })));
 let numericPaths=0;
 for(const q of numbers)for(const [value,expected] of q.errs){
  if(value==null||!Number.isFinite(value)||q.answer==null||Math.abs(value-q.answer)<=q.tol+1e-12)continue;
  const first=q.errs.find(([x])=>x!=null&&Math.abs(value-x)<=Math.max(q.tol,Math.abs(x)*.02)+1e-12);
  if(first[1]!==expected)continue;
  await seedTask(q.si,q.ti,q.vi);
  if(q.run)await page.evaluate(q=>{const d=JSON.parse(localStorage.getItem('narajos.ocr-a.biology.tests.calibration.v1'));const r={...q.run,id:++d.cid};d.runs.push(r);d.st.bind[q.id]=r.id;d.ui.settings=r.s;sessionStorage.setItem('rp11-test-seed',JSON.stringify(d));},q);
  if(q.run)await page.reload();await page.locator(`#in-${q.id}`).fill(String(value));await page.locator('[data-act="num"]').click();
  const flat=t=>t.replace(/⟦([^|⟧]+)\|([^⟧]+)⟧/g,'$1 $2').replace(/\s*÷\s*/g,' ').replace(/\s+/g,' ').replace(/ ([.,;:])/g,'$1').trim();
  assert(flat(await page.locator('#tasks .fb.bad').innerText()).includes(flat(expected)),`Wrong numerical feedback ${q.id} ${q.vi}: ${value}`);numericPaths++;
 }
 // Prediction distractors are observed before a checked correction can count.
 const predictions=await page.evaluate(()=>window.__rp11.SECTIONS.flatMap((s,si)=>s.tasks.flatMap((t,ti)=>t.type==='predict'?[{si,ti,id:t.id,out:t.out.map(o=>({ok:o.ok,fb:o.fb})),why:t.why.map(o=>({ok:o.ok,fb:o.fb}))}]:[])));
 let predictionPaths=0;
 for(const q of predictions)for(const kind of ['out','why'])for(let i=0;i<q[kind].length;i++)if(!q[kind][i].ok){
  await seedTask(q.si,q.ti);await page.evaluate(({q,kind,i})=>{const d=JSON.parse(localStorage.getItem('narajos.ocr-a.biology.tests.calibration.v1')),t=window.__rp11.SECTIONS[q.si].tasks[q.ti],r=window.__rp11.simRun(t.need,123);r.id=++d.cid;d.runs.push(r);d.st.seen[t.id]=r;d.st.lock[t.id]=0;d.st.pick[t.id+'o']=kind==='out'?i:0;d.st.pick[t.id+'r']=kind==='why'?i:0;sessionStorage.setItem('rp11-test-seed',JSON.stringify(d));},{q,kind,i});
  await page.reload();assert((await page.locator('#tasks .fb.bad').innerText()).includes(q[kind][i].fb),`Wrong prediction feedback ${q.id} ${kind} ${i}`);
  assert.equal(await page.locator('#tasks [data-act="adv"]').count(),0);await choose(q.id+(kind==='out'?'co':'cr'),0);await page.locator('[data-act="corr"]').click();assert.equal((await state()).st.res[q.id],'sup');predictionPaths++;
 }
 // Custom ranges use real preparation volumes and survive a reload.
 await fresh();await page.locator('#cadvw summary').click();await chooseSetting(page,'dil','custom');
 for(const bad of ['1,2,3,4,5,6','0,1,1,2,3,4','0,0.03,1,2,3,4','0,2,4,6,8,11']){await page.locator('#custom-values').fill(bad);await page.locator('#custom-apply').click();assert.match(await page.locator('#custom-error').innerText(),/six increasing values/);}
 await page.locator('#custom-values').fill('0,0.4,0.8,1.2,1.6,2');await page.locator('#custom-apply').click();await page.reload();
 assert.equal((await state()).ui.settings.cst,'0,0.4,0.8,1.2,1.6,2');
 const custom=await page.evaluate(()=>window.__rp11.simRun({...window.__rp11.CSTD,dil:'custom',cst:JSON.parse(localStorage.getItem('narajos.ocr-a.biology.tests.calibration.v1')).ui.settings.cst},17));
 custom.std.forEach((point,i)=>{close(point.c,i*.4);close(point.conc,point.c);close(point.vol,2)});

 // A diagram that already displays construction lines cannot earn an independent badge.
 await seedTask(7,0);const guided=await page.evaluate(()=>window.__rp11.SECTIONS[7].tasks[0].v[0].ans());await page.locator('#in-l1').fill(String(guided));await page.locator('[data-act="num"]').click();assert.equal((await state()).st.res.l1,'sup');

 // Variant-specific calculation help must refer to the actual dilution.
 await seedTask(2,0,1);await page.locator('#in-s1').fill('4');await page.locator('[data-act="num"]').click();assert.match(await page.locator('#tasks').innerText(),/divides the concentration by 10/);

 // Layout, focus and automated accessibility in representative independent areas.
 await fresh();
 await mkdir('docs/required-practicals',{recursive:true});
 for(const [width,height,name] of [[1280,900,'desktop'],[320,820,'phone']]){
  await page.setViewportSize({width,height});await page.emulateMedia({colorScheme:'light',reducedMotion:'reduce'});await fresh();
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`${name}: horizontal overflow`);
  if(capture)await page.screenshot({path:`docs/required-practicals/rp11-simulation-${name}.png`,fullPage:true});
  await page.locator('[data-area="explore"]').click();assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`${name}: hub overflow`);
 }
 await page.emulateMedia({colorScheme:'dark',reducedMotion:'reduce'});await page.reload();assert(await page.evaluate(()=>getComputedStyle(document.body).backgroundColor!=='rgb(248, 247, 243)'));
 await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.classList.contains('skip')),true);
 await page.addScriptTag({content:axe.source});const accessibility=await page.evaluate(async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa']}});return r.violations.map(v=>({id:v.id,impact:v.impact,targets:v.nodes.map(n=>n.target)}));});
 assert.deepEqual(accessibility,[]);
 await fresh();await page.addScriptTag({content:axe.source});const coreA11y=await page.evaluate(async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa']}});return r.violations.map(v=>v.id)});assert.deepEqual(coreA11y,[]);
 await page.locator('[data-area="apply"]').click();const applyA11y=await page.evaluate(async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa']}});return r.violations.map(v=>v.id)});assert.deepEqual(applyA11y,[]);
 assert.deepEqual(errors,[]);
 console.log(`RP11 Core journey, independent Explore and Apply, model calculations, persistence, ${paths} MCQ, ${numericPaths} numerical and ${predictionPaths} prediction distractors, responsive layout and accessibility passed (${engineName}).`);
 }else console.log(`RP11 investigation entry, results, support, repeat and history passed at desktop and 320px (${engineName}).`);
  const isolated=await browser.newPage({viewport:{width:390,height:844}});
  await isolated.goto(investigationUrl);
  assert.equal(await isolated.getAttribute('meta[name="robots"]','content'),'noindex, nofollow');
  assert.doesNotMatch(await isolated.locator('main').innerText(),/In development/);
  await isolated.evaluate(()=>localStorage.setItem('kst-rp11-v3','{"sentinel":true}'));
  await isolated.locator('#prediction').selectOption('rise');
  await isolated.reload();
  assert.equal(await isolated.evaluate(()=>localStorage.getItem('kst-rp11-v3')),'{"sentinel":true}');
  assert(await isolated.evaluate(()=>localStorage.getItem('narajos.ocr-a.biology.tests.calibration.v1')));
  await isolated.close();
} finally {await browser.close();server.close();}
