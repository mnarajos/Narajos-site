import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});
try {
 for(const [name,key] of [['enzyme-rate','nj-rp1-v1'],['root-tip-mitosis','kst-rp2-v1']]) {
  for(const width of [320,1280]){
   const page=await browser.newPage({viewport:{width,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto(`${base}/alevel/${name}/`);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,`${name} ${width} overflow`);
   assert.match(await page.locator('main').innerText(),/simulated/i);
   await page.getByRole('button',{name:'Next',exact:true}).first().click();
   assert.match(await page.locator('#tasks').innerText(),/Task 2 of/);
   await page.reload(); assert.match(await page.locator('#tasks').innerText(),/Task 2 of/);
   assert.ok(await page.evaluate(k=>localStorage.getItem(k),key));
   if(name==='enzyme-rate'){
    await page.locator('#task-c2 input[value="1"]').check();await page.locator('#task-c2 button[data-act=check]').click();
    assert.match(await page.locator('#task-c2').innerText(),/Not quite/);
    await page.getByRole('button',{name:'Try again'}).click();
    await page.locator('#task-c2 input[value="0"]').check();await page.locator('#task-c2 button[data-act=check]').click();
    assert.match(await page.locator('#task-c2').innerText(),/Correct|Well done|Excellent|Great|Nicely done|That’s right|Spot on|Academic weapon/);
   }
   assert.deepEqual(errors,[]);await page.close();
  }
 }
 const dataPage=await browser.newPage({viewport:{width:1280,height:900}});
 await dataPage.goto(`${base}/alevel/enzyme-rate/`);
 await dataPage.evaluate(()=>{const x=window.__rp1; x.runs().push({id:100,s:{ev:'all15'},d:{rows:[20,30,40,50,60].map((T,i)=>({T,times:i===4?[null,120,180]:[100,120,140],eye:[false,false,false]}))}}); x.setPanel('data');});
 assert.match(await dataPage.locator('#p-data').innerText(),/only tubes that cleared/);
 for(const T of [20,30,40,50,60]){const m=T===60?150:120;await dataPage.locator(`[data-cell="${T}m"]`).fill(String(m));await dataPage.locator(`[data-cell="${T}r"]`).fill(String(1/m));}
 await dataPage.locator('#dcheck').click();assert.match(await dataPage.locator('#p-data').innerText(),/All calculable rows correct/);
 await dataPage.reload();await dataPage.evaluate(()=>window.__rp1.setPanel('data'));assert.match(await dataPage.locator('#p-data').innerText(),/All calculable rows correct/);
 await dataPage.evaluate(()=>{const x=window.__rp1;x.runs().push({id:101,s:{ev:'all15'},d:{rows:[20,30,40,50,60].map(T=>({T,times:[40,50,60],eye:[false,false,false]}))}});x.setPanel('lab');x.setPanel('data');});
 assert.equal(await dataPage.locator('[data-cell="20m"]').inputValue(),'');

 await dataPage.evaluate(()=>{const x=window.__rp1,s=x.st();for(const t of x.SECTIONS[0].tasks){if(t.id==='c11')break;s.adv[t.id]=true;}s.vr.c11=1;x.renderTasks();});
 assert.match(await dataPage.locator('#tasks').innerText(),/140 s, 152 s and 61 s/);
 await dataPage.locator('#tasks label').filter({hasText:'Flag it as unusual'}).locator('input').check();await dataPage.locator('#tasks button[data-act="check"]').click();
 assert.match(await dataPage.locator('#tasks').innerText(),/rather than deleting it merely because it differs/);
 const model=await dataPage.evaluate(()=>{const x=window.__rp1;x.cApply({scen:'core'});for(const T of x.BATHS){const c=x.cr();c.sel=T;for(let i=0;i<3;i++){x.doStep();for(let j=0;j<50;j++)x.cStep(.05);}for(let j=0;j<700&&!c.baths[T].tubes.every(t=>t.done);j++)x.cStep(.05);}return x.coreRows();});
 assert.equal(model.length,5);assert.ok(model.every(row=>row.times.length===3));assert.ok(model.every(row=>row.times.every(t=>t===null||t>0)));
 // An immediate judgement is below the displayed timer resolution and must not produce 1/0.
 const premature=await dataPage.evaluate(()=>{const x=window.__rp1;x.cApply({scen:'core'});const b=x.cr().baths[20];x.cr().sel=20;for(let i=0;i<3;i++){x.doStep();for(let j=0;j<50;j++)x.cStep(.05);}const t=b.tubes[0];t.t=0;x.record(b,t,true);return {done:t.done,message:document.querySelector('#cap1').textContent};});
 assert.equal(premature.done,false);assert.match(premature.message,/Too soon/);
 await dataPage.evaluate(()=>{const x=window.__rp1;x.runs().push({id:102,s:{ev:'all15'},d:{rows:[20,30,40,50,60].map(T=>({T,times:[0,null,null],eye:[true,false,false]}))}});x.setPanel('lab');x.setPanel('data');});
 assert.match(await dataPage.locator('#p-data').innerText(),/below 0.5 s/);
 assert.equal(await dataPage.locator('#p-data input[data-cell]').count(),0);
 assert.doesNotMatch(await dataPage.locator('#p-data svg').last().innerHTML(),/NaN|Infinity/);
 await dataPage.close();
 const page=await browser.newPage({viewport:{width:1280,height:900},hasTouch:true});
 await page.goto(`${base}/alevel/root-tip-mitosis/`);await page.getByRole('button',{name:'Next',exact:true}).first().click();
 await page.getByLabel('Fast').click();await page.getByRole('button',{name:'All steps'}).click();
 await page.waitForFunction(()=>window.__rp2.runs.length===1,null,{timeout:25000});
 assert.match(await page.locator('#tasks').innerText(),/Slide 1 is on the microscope stage/);
 await page.reload();assert.equal(await page.evaluate(()=>window.__rp2.runs.length),1);
 await page.getByRole('button',{name:'Next',exact:true}).first().click();
 assert.match(await page.locator('#tasks').innerText(),/Why the acid/);
 for(const title of ['Why the acid','The stain']){
  assert.match(await page.locator('#tasks').innerText(),new RegExp(title));
  await page.locator('#tasks input[value="0"]').check();await page.locator('#tasks button[data-act="check"]').click();
  assert.match(await page.locator('#tasks').innerText(),/Correct|Well done|Excellent|Great|Nicely done|That’s right|Spot on|Academic weapon/);
  await page.getByRole('button',{name:'Next',exact:true}).first().click();
 }
 assert.match(await page.locator('#tasks').innerText(),/Find a suitable field/);
 for(let i=0;i<15 && !(await page.locator('#mstat').innerText()).includes('In focus');i++) await page.getByRole('button',{name:'Coarse focus down'}).click();
 assert.match(await page.locator('#mstat').innerText(),/In focus/);
 await page.locator('#mobj input[value="40"]').check();
 const field=await page.evaluate(()=>window.__rp2.findField(1));assert.ok(field);
 await page.evaluate(({x,y})=>window.__rp2.moveTo(x,y),field);await page.waitForTimeout(300);
 for(let i=0;i<80 && !(await page.locator('#mstat').innerText()).includes('In focus');i++) await page.getByRole('button',{name:'Fine focus up'}).click();
 if(!(await page.locator('#mstat').innerText()).includes('In focus')) for(let i=0;i<160 && !(await page.locator('#mstat').innerText()).includes('In focus');i++) await page.getByRole('button',{name:'Fine focus down'}).click();
 assert.match(await page.locator('#mstat').innerText(),/In focus/);
 await page.getByRole('button',{name:'Check my field'}).click();
 assert.match(await page.locator('#tasks').innerText(),/good field|suitable field/i);
 await page.getByRole('button',{name:'Next',exact:true}).first().click();
 assert.match(await page.locator('#tasks').innerText(),/Identify five cells/);
 if(process.env.SIM_SCREENSHOTS){await page.screenshot({path:process.env.SIM_SCREENSHOTS+"/rp2-keyboard-desktop.png",fullPage:true});await page.setViewportSize({width:320,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);await page.screenshot({path:process.env.SIM_SCREENSHOTS+"/rp2-keyboard-mobile.png",fullPage:true});await page.setViewportSize({width:1280,height:900});}

 await page.setViewportSize({width:320,height:900});await page.waitForTimeout(300);
 await page.locator("#mcv").scrollIntoViewIfNeeded();
 const touchCell=await page.evaluate(()=>{const x=window.__rp2,m=x.MS,id=m.guide[m.gi],c=x.slideOf(x.runs.find(r=>r.id===m.rid)).cells[id];return {pos:x.cellXY(id),stage:c.acc[0]};});
 await page.touchscreen.tap(...touchCell.pos);await page.locator(`#mtools [data-cat="${touchCell.stage}"]`).click();assert.match(await page.locator('#mnote').innerText(),/✓/);
 await page.locator('#mtools [data-mt="gnext"]').click();await page.setViewportSize({width:1280,height:900});
 for(let i=1;i<5;i++){
  await page.waitForTimeout(800);
  const cell=await page.evaluate(()=>{const x=window.__rp2,m=x.MS,id=m.guide[m.gi],c=x.slideOf(x.runs.find(r=>r.id===m.rid)).cells[id];return {pos:x.cellXY(id),stage:c.acc[0]};});
  await page.locator("#mic-cell").focus();await page.keyboard.press("Home");await page.keyboard.press("ArrowDown");await page.locator('[data-pick="mic-cell"]').focus();await page.keyboard.press("Enter");await page.locator(`#mtools [data-cat="${cell.stage}"]`).focus();await page.keyboard.press("Enter");
  assert.match(await page.locator('#mnote').innerText(),/✓/);
  await page.locator('#mtools [data-mt="gnext"]').click();
 }
 assert.match(await page.locator('#tasks').innerText(),/5 of 5 right first time/);
 await page.getByRole('button',{name:'Next',exact:true}).first().click();
 await page.locator('input[name="c7o"][value="0"]').check();await page.locator('input[name="c7r"][value="0"]').check();
 await page.getByRole('button',{name:'Lock prediction and reason'}).click();
 const field2=await page.evaluate(()=>window.__rp2.findField(1));assert.ok(field2);await page.evaluate(({x,y})=>window.__rp2.moveTo(x,y),field2);await page.waitForTimeout(400);
 const cells=await page.evaluate(()=>{const z=window.__rp2,m=z.MS,run=z.runs.find(r=>r.id===m.rid),sl=z.slideOf(run),p=m.pos[m.rid];return z.countable(sl,p.x,p.y).map(c=>({id:c.id,stage:c.acc[0]}));});
 for(const c of cells){await page.locator("#mic-cell").selectOption(String(c.id));await page.locator('[data-pick="mic-cell"]').focus();await page.keyboard.press("Enter");await page.locator(`#mtools [data-cat="${c.stage}"]`).focus();await page.keyboard.press("Enter");}
 await page.getByRole('button',{name:'Record this field'}).click();
 assert.equal(await page.evaluate(()=>window.__rp2.runs[0].fields.length),1);
 await page.reload();assert.equal(await page.evaluate(()=>window.__rp2.runs[0].fields.length),1);
 await page.getByRole('button',{name:'More',exact:true}).focus();await page.keyboard.press('Enter');
 const before=await page.evaluate(()=>{const m=window.__rp2.MS;return m.pos[m.rid].x;});
 await page.getByRole('button',{name:'Move right'}).focus();await page.keyboard.press('Enter');await page.waitForTimeout(600);
 assert.notEqual(await page.evaluate(()=>{const m=window.__rp2.MS;return m.pos[m.rid].x;}),before);

 await page.getByRole('button',{name:'Next',exact:true}).first().click();
 for(let f=0;f<2;f++){
  const target=await page.evaluate(()=>window.__rp2.findField(1));assert.ok(target);
  await page.evaluate(({x,y})=>window.__rp2.moveTo(x,y),target);await page.waitForTimeout(400);
  for(let j=0;j<100 && !(await page.locator('#mstat').innerText()).includes('In focus');j++) await page.getByRole('button',{name:j<50?'Fine focus up':'Fine focus down'}).click();
  if(!(await page.locator('#mstat').innerText()).includes('In focus')) for(let j=0;j<100 && !(await page.locator('#mstat').innerText()).includes('In focus');j++) await page.getByRole('button',{name:'Fine focus down'}).click();
  assert.match(await page.locator('#mstat').innerText(),/In focus/);
  const cc=await page.evaluate(()=>{const z=window.__rp2,m=z.MS,run=z.runs.find(r=>r.id===m.rid),sl=z.slideOf(run),p=m.pos[m.rid];return z.countable(sl,p.x,p.y).map(c=>({id:c.id,stage:c.acc[0]}));});
  for(const c of cc){await page.locator(`#mtools [data-cat="${c.stage}"]`).focus();await page.keyboard.press("Enter");await page.locator("#mic-cell").selectOption(String(c.id));await page.locator('[data-pick="mic-cell"]').focus();await page.keyboard.press("Enter");}
  await page.getByRole('button',{name:'Record this field'}).click();assert.equal(await page.evaluate(()=>window.__rp2.runs[0].fields.length),f+2);
 }
 assert.match(await page.locator('#tasks').innerText(),/3 fields recorded/);
 await page.getByRole('button',{name:'Next',exact:true}).first().click();
 await page.getByRole('button',{name:'Go to the microscope'}).first().click();
 await page.getByRole('button',{name:'Take a snapshot'}).click();
 await page.getByRole('button',{name:'Open Snapshots'}).first().click();
 const snapCells=await page.evaluate(()=>{const z=window.__rp2,s=z.ST.snaps.at(-1),sl=z.slideOf(z.runs.find(r=>r.id===s.rid));return z.countable(sl,s.x,s.y).filter(c=>c.acc.length===1).map(c=>({id:c.id,stage:c.acc[0],nx:c.nx,ny:c.ny,sx:s.x,sy:s.y}));});
 const dividing=snapCells.find(c=>c.stage!=='I');assert.ok(dividing);const selected=[dividing,...snapCells.filter(c=>c.id!==dividing.id).slice(0,2)];
 for(const c of selected){await page.locator("#snap-cell").selectOption(String(c.id));await page.locator('[data-pick="snap-cell"]').focus();await page.keyboard.press("Enter");await page.locator(`#p-snap [data-scat="${c.stage}"]`).focus();await page.keyboard.press("Enter");assert.match(await page.locator('#snote').innerText(),/✓/);}
 assert.match(await page.locator('#tasks').innerText(),/labelled snapshot is saved/);
 await page.getByRole('button',{name:'Next',exact:true}).first().click();
 const counts=await page.evaluate(()=>{const fields=window.__rp2.runs[0].fields;return fields.reduce((a,f)=>{for(const [k,v] of Object.entries(f.c))a[k]=(a[k]||0)+v;return a;},{})});
 const total=Object.values(counts).reduce((a,b)=>a+b,0), mit=counts.P+counts.M+counts.A+counts.T;
 await page.locator('#tasks input').first().fill((mit/total).toFixed(2));await page.locator('#tasks button[data-act="num"]').click();
 assert.match(await page.locator('#tasks').innerText(),/Correct|Well done|Excellent|Great|Nicely done|That’s right|Spot on|Academic weapon/);
 await page.locator('#task-c10 [data-act="adv"]').click();
 await page.locator('#task-c11 input[value="0"]').check();await page.locator('#task-c11 [data-act="check"]').click();await page.locator('#task-c11 [data-act="adv"]').click();
 const indexStage=Object.entries(counts).filter(([k])=>k!=='I').sort((a,b)=>b[1]-a[1])[0][1];
 await page.setViewportSize({width:320,height:900});
 assert.match(await page.locator('#task-c12').innerText(),/hypothetical calculation.*all counted cells are cycling.*similar 12\.8-hour cycle lengths.*uniformly distributed/is);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'RP2 stage-time question fits at 320px');
 await page.locator('#in-c12').focus();await page.keyboard.type(String(Math.round(indexStage/total*12.8*60)));
 await page.locator('#task-c12 [data-act="num"]').focus();await page.keyboard.press('Enter');
 assert.match(await page.locator('#task-c12').innerText(),/Correct/);
 assert.match(await page.locator('#task-c12').innerText(),/simulation includes non-cycling cells.*exponentially distributed ages.*not the assumed uniform distribution/is);
 assert.match(await page.locator('#task-c12').innerText(),/does not establish the model's true stage duration/i);
 await page.reload();assert.match(await page.locator('#task-c12').innerText(),/does not establish the model's true stage duration/i);
 await page.screenshot({path:'/tmp/rp2-stage-time-320.png',fullPage:true});
 await page.setViewportSize({width:1280,height:900});await page.screenshot({path:'/tmp/rp2-stage-time-1280.png',fullPage:true});
 await page.locator('#task-c12 [data-act="adv"]').click();
 await page.locator('#task-c13 input[value="0"]').check();await page.locator('#task-c13 [data-act="check"]').click();await page.locator('#task-c13 [data-act="adv"]').click();
 await page.getByRole('button',{name:'Put the stage micrometer on the stage'}).click();
 await page.getByRole('button',{name:'Line up the zero marks'}).click();await page.waitForTimeout(1200);
 // The previous field may be focused above or below the micrometer plane.
 // Sweep both sides of the starting point rather than returning to it.
 for(let i=0;i<100&&!(await page.locator('#mstat').innerText()).includes('In focus');i++)await page.getByRole('button',{name:'Fine focus up'}).click();
 for(let i=0;i<200&&!(await page.locator('#mstat').innerText()).includes('In focus');i++)await page.getByRole('button',{name:'Fine focus down'}).click();
 assert.match(await page.locator('#mstat').innerText(),/In focus/);
 await page.locator('#in-c14-d').fill('26');await page.locator('#in-c14-e').fill('2.6');await page.locator('#task-c14 [data-a="check"]').click();assert.match(await page.locator('#task-c14').innerText(),/Done/);await page.locator('#task-c14 [data-act="adv"]').click();
 await page.getByRole('button',{name:'Show the outlined cell under the scale'}).click();await page.waitForTimeout(800);
 const length=await page.evaluate(()=>{const z=window.__rp2,st=z.ST,run=z.runs.find(r=>r.id===st.mt.rid);return z.slideOf(run).cells[st.mt.id].h;});
 await page.locator('#in-c15-e').fill(String(length/2.6));await page.locator('#in-c15-u').fill(String(length));await page.locator('#task-c15 [data-a="check"]').click();assert.match(await page.locator('#task-c15').innerText(),/Done/);await page.locator('#task-c15 [data-act="adv"]').click();
 for(const i of [0,1,2,3])await page.locator(`#task-c16 input[value="${i}"]`).check();await page.locator('#task-c16 [data-act="multi"]').click();assert.match(await page.locator('#task-c16').innerText(),/Correct/);await page.locator('#task-c16 [data-act="adv"]').click();
 await page.getByRole('button',{name:'Open the snapshot'}).click();await page.locator('#snap-cell').selectOption(String(dividing.id));await page.locator('[data-pick="snap-cell"]').click();await page.getByRole('button',{name:'Use these cells'}).click();
 const drawing=await page.evaluate(()=>{const z=window.__rp2,s=z.ST.snaps.at(-1),c=z.slideOf(z.runs.find(r=>r.id===s.rid)).cells[z.ST.dr.ids[0]];return {ratio:2*c.r/c.w,real:Math.round(Math.max(c.w,c.h)),stage:c.ob,labels:z.drTargets(c).map(x=>x.n)};});
 await page.locator('#in-c17-ra').fill(String(drawing.ratio));await page.locator('#task-c17 [data-a="s2"]').click();
 for(let i=0;i<drawing.labels.length;i++)await page.locator(`#dl-${i}`).selectOption({label:drawing.labels[i]});
 await page.locator(`input[name="ann"][value="${['I','P','M','A','T'].indexOf(drawing.stage)}"]`).check();await page.locator('#task-c17 [data-a="s3"]').click();
 await page.locator('#in-c17-mm').fill('70');await page.locator('#in-c17-mg').fill(String(70000/drawing.real));await page.locator('#in-c17-bar').fill(String(700/drawing.real));await page.locator('#task-c17 [data-a="s4"]').click();
 assert.match(await page.locator('#task-c17').innerText(),/Check your paper drawing/);
 for(const [name,stage] of [['Next drawing stage',2],['Previous drawing stage',1]]){
  const button=page.getByRole('button',{name,exact:true});
  await button.focus();await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(()=>document.activeElement.getAttribute('aria-label')),name);
  assert.match(await page.locator('#announce').textContent(),new RegExp(`Drawing stage ${stage} of 4`));
 }
 await page.locator('#task-c17 [data-a="save"]').click();await page.locator('#task-c17 [data-act="adv"]').click();assert.match(await page.locator('#tasks').innerText(),/complete/);
 await page.reload();assert.match(await page.locator('#tasks').innerText(),/complete/);
 await page.getByRole('button',{name:'Apply',exact:true}).click();
 assert.match(await page.locator('#tasks').innerText(),/Unfamiliar cells/);
 await page.locator('#tasks label').filter({hasText:'Cell C'}).locator('input').check();
 await page.locator('#tasks button[data-act="check"]').click();
 assert.match(await page.locator('#tasks').innerText(),/Correct|Well done|Excellent|Great|Nicely done|That’s right|Spot on|Academic weapon/);
 await page.reload();assert.match(await page.locator('#tasks').innerText(),/Unfamiliar cells/);
 await page.locator('#task-a1 [data-act="adv"]').click();
 for(const id of ['a2','a3']){if(id==='a2'){await page.locator('#in-a2').fill('0.17');await page.locator('#task-a2 [data-act="num"]').click();assert.match(await page.locator('#task-a2').innerText(),/Not quite/);}const answer=await page.evaluate(id=>window.__rp2.SECTIONS.flatMap(s=>s.tasks).find(t=>t.id===id).v[0].ans(),id);await page.locator(`#in-${id}`).fill(id==='a2'?answer.toFixed(2):String(answer));await page.locator(`#task-${id} [data-act="num"]`).click();assert.match(await page.locator(`#task-${id}`).innerText(),/Correct/);await page.locator(`#task-${id} [data-act="adv"]`).click();}
 for(const id of ['a4','a5']){await page.locator(`#task-${id} input[value="0"]`).check();await page.locator(`#task-${id} [data-act="check"]`).click();assert.match(await page.locator(`#task-${id}`).innerText(),/Correct/);await page.locator(`#task-${id} [data-act="adv"]`).click();}
 await page.locator('#in-a6').fill('12.5');await page.locator('#task-a6 [data-act="num"]').click();await page.locator('#task-a6 [data-act="adv"]').click();
 for(const i of [0,1,2,3])await page.locator(`#task-a7 input[value="${i}"]`).check();await page.locator('#task-a7 [data-act="multi"]').click();await page.locator('#task-a7 [data-act="adv"]').click();
 await page.locator('#wr-a8').fill('A mitotic index is a proportion, not a rate. One field per root is not sufficient evidence to compare roots.');await page.locator('#task-a8 [data-act="write"]').click();assert.match(await page.locator('#task-a8').innerText(),/not marked automatically/);await page.locator('#task-a8 [data-act="selfdone"]').click();await page.locator('#task-a8 [data-act="adv"]').click();assert.match(await page.locator('#tasks').innerText(),/complete/);
 await page.close();
 console.log('RP1/RP2 focused checks passed: layouts, progress, RP1 data, RP2 complete core and Apply journeys (using model hooks).');
} finally {await browser.close();await new Promise(r=>server.close(r));}
