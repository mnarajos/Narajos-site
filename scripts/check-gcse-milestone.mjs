import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// GCSE Milestone: a timed 30-mark topic test. Checks the question sets, the marking,
// the countdown at the GCSE papers' pace, 25% extra time and the feedback page.
const KEY='narajos-gcse-milestone-v1';
const executablePath=process.env.CHROMIUM_PATH&&existsSync(process.env.CHROMIUM_PATH)?process.env.CHROMIUM_PATH:undefined;
const {server,base}=await servePublic();let browser;
async function answer(page,q,right){
 for(let i=0;i<q.parts.length;i++){const p=q.parts[i],box=`[data-k="${q.id}.${i}"]`;
  if(p.t==='mcq')await page.check(`${box} input[value="${right?p.a:(p.a+1)%p.opts.length}"]`);
  if(p.t==='multi')for(const v of right?p.a:p.opts.map((_,n)=>n).filter(n=>!p.a.includes(n)).slice(0,p.pick))await page.check(`${box} input[value="${v}"]`);
  if(p.t==='num')await page.fill(`${box} input`,right?String(p.a):Object.keys(p.slips).find(k=>typeof p.slips[k]==='string'));
  if(p.t==='word')await page.fill(`${box} input`,right?p.a[0]:Object.keys(p.slips||{})[0]||'chlorophyll');
  if(p.t==='gap'){const boxes=page.locator(`${box} input`);for(let g=0;g<p.a.length;g++)await boxes.nth(g).fill(right?p.a[g]:'nitrogen');}
 }
}
try{
 browser=await chromium.launch({executablePath});
 const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/gcse/?tier=higher#topic-b4');
 const link=page.locator('a[href="#milestone-b4-photo"]');await link.waitFor();
 const data=await page.evaluate(()=>window.GcseMilestoneData);

 // Every set: 30 marks at each tier, a reason for every wrong option, and no question shared between sets.
 const seen=new Map();
 for(const [id,M] of Object.entries(data)){
  for(const set of M.sets){
   for(const H of [true,false]){
    const qs=set.q.map(q=>q.tier==='H'&&!H?q.f:q);assert(qs.every(Boolean),`${id} ${set.id}: every Higher-only question has a Foundation partner`);
    const total=qs.reduce((n,q)=>n+q.parts.reduce((m,p)=>m+(p.marks||1),0),0);assert.equal(total,30,`${id} set ${set.id} ${H?'Higher':'Foundation'} is 30 marks`);
    // The mix of marks follows the GCSE papers: about 40% recall, 40% application, 20% analysis and evaluation.
    const mix=[0,0,0,0];qs.forEach(q=>q.parts.forEach(p=>{assert([1,2,3].includes(p.ao),`${q.id}: assessment objective`);mix[p.ao]+=p.marks||1;}));
    assert(mix[1]>=9&&mix[1]<=13&&mix[2]>=10&&mix[2]<=14&&mix[3]>=5&&mix[3]<=8,`${id} set ${set.id} ${H?'Higher':'Foundation'} mix of marks is ${mix.slice(1).join(' : ')}`);
    for(const q of qs){assert(M.lessons.some(l=>l[0]===q.l),`${q.id}: lesson ${q.l} is listed`);assert(q.tip,`${q.id}: has a next-time line`);
     if(q.cras)assert(q.cras.length===4&&q.cras.every(n=>[1,2,3].includes(n)),`${q.id}: demand ratings`);
     if(!H)assert.notEqual(q.l,'limitht',`${q.id}: Foundation has no Higher-only lesson`);
     for(const p of q.parts){assert(['recall','practical','calc','graph','apply'].includes(p.skill),`${q.id}: skill`);
      if(p.t==='mcq'||p.t==='multi'){const right=[].concat(p.a);p.opts.forEach((o,n)=>assert(right.includes(n)?!p.fb[n]:p.fb[n],`${q.id}: "${o}" ${right.includes(n)?'is right, so has no reason':'needs a reason'}`));
       const longest=Math.max(...p.opts.map(o=>o.length));if(p.t==='mcq'&&p.opts[p.a].length===longest&&longest>24)assert(p.opts.some((o,n)=>n!==p.a&&o.length>=longest-10),`${q.id}: the right answer does not stand out by length`);}
      if(p.t==='num'){assert(p.work&&Object.keys(p.slips).length,`${q.id}: working and slips`);assert(!(String(p.a) in p.slips),`${q.id}: the answer is not a slip`);}
      if(p.t==='gap'){assert.equal((p.text.match(/\[\d\]/g)||[]).length,p.a.length);assert(p.why,`${q.id}: why`);if(p.link)assert.equal(p.marks,1,`${q.id}: a linked question is one mark`);}
      if(p.t==='word'){assert(p.a.length&&p.why,`${q.id}: accepted answers and a reason`);for(const k of Object.keys(p.slips||{}))assert(!p.a.includes(k),`${q.id}: a slip is not also an answer`);}
     }}
   }
   for(const q of set.q)for(const x of [q,q.f].filter(Boolean)){
    for(const text of [x.id,...x.parts.map(p=>p.q)]){const k=id+'|'+text;assert(!seen.has(k)||seen.get(k)===set.id,`${id}: "${text}" is in sets ${seen.get(k)} and ${set.id}`);seen.set(k,set.id);}
   }
  }
 }

 // A Chemistry Milestone links to AQA's whole periodic table in a new tab; Biology has no data sheet.
 await page.goto(base+'/gcse/?tier=higher#milestone-c2-ionic');await page.locator('#ms-go').click();
 const sheet=page.locator('.ms-top a.ms-sheet');assert.equal(await sheet.getAttribute('target'),'_blank');assert.match(await sheet.getAttribute('href'),/^https:\/\/filestore\.aqa\.org\.uk\/.+PT\.PDF$/);
 assert.match(await sheet.innerText(),/^Periodic table/);await page.getByRole('button',{name:'Pause'}).click();
 await page.evaluate(k=>localStorage.removeItem(k),KEY);await page.goto(base+'/gcse/?tier=higher#topic-b4');await page.reload();await link.waitFor();

 // Typed words need the right spelling; linked gaps are all or nothing; a named slip can earn part marks.
 const marks=await page.evaluate(()=>{const g=window.GcseMilestone.create({esc:String,rich:String,say(){},render(){},getTier:()=>'FH'}),q=id=>window.GcseMilestoneData['b4-photo'].sets[0].q.find(x=>x.id===id).parts;
  const eq=q('a2')[0],cell=q('a10')[0],inv=q('a14')[0],ins=q('a4')[0];
  return [g._mark(eq,['Water ','glucose','oxygen']),g._mark(eq,['water','oxygen','glucose']),g._mark(eq,['water','glucos','oxygen']),g._mark(eq,['water','glucose','glucose']),
   g._mark(cell,['cellulose','wall']),g._mark(cell,['cellulose','walls']),g._mark(cell,['cellulose','membrane']),g._mark(cell,['celulose','wall']),
   g._mark(inv,'100'),g._mark(inv,'100 units'),g._mark(inv,'200'),g._mark(inv,'1600'),g._mark(ins,'Insoluble'),g._mark(ins,'insolible')];});
 assert.deepEqual(marks,[3,3,2,2, 1,1,0,0, 2,2,0,0, 1,0]);
 const chem=await page.evaluate(()=>{const g=window.GcseMilestone.create({esc:String,rich:String,say(){},render(){},getTier:()=>'FH'}),q=id=>window.GcseMilestoneData['c2-ionic'].sets[0].q.find(x=>x.id===id).parts;
  const f=q('a12')[0],ch=q('a4')[0],es=q('a2')[0];
  return [g._mark(f,'MgCl2'),g._mark(f,'MgCl₂'),g._mark(f,'mgcl2'),g._mark(f,'MgCl'),g._mark(ch,'2+'),g._mark(ch,'+2'),g._mark(ch,'2−'),g._mark(es,'2, 8, 2'),g._mark(es,'2,8,8')];});
 assert.deepEqual(chem,[1,1,0,0, 1,1,0, 1,0]);

 // Time allowed: 75 minutes for 70 marks, to the nearest minute. 30 marks is 32 minutes; extra time is 8.
 await link.click();
 await page.getByRole('heading',{name:'Milestone: Photosynthesis'}).waitFor();
 assert.match(await page.locator('.ms-facts').innerText(),/30 marks · 17 questions · Higher[\s\S]*32 minutes/);
 await page.locator('#ms-go').click();
 assert.equal(await page.locator('#ms-clock').innerText(),'32:00');
 assert.equal(await page.locator('#question-help, #hint').count(),0,'no hints in a Milestone');assert.equal(await page.locator('.ms-sheet').count(),0);

 // All right, at each tier, is 30 out of 30; nothing is marked until the end.
 const M=data['b4-photo'];
 for(const tier of ['higher','foundation']){
  await page.evaluate(k=>localStorage.removeItem(k),KEY);await page.goto(base+'/gcse/?tier='+tier+'#milestone-b4-photo');await page.reload();
  await page.locator('#ms-go').click();
  const qs=M.sets[0].q.map(q=>q.tier==='H'&&tier==='foundation'?q.f:q);
  for(const q of qs){await page.locator(`[data-k="${q.id}.0"]`).waitFor();await answer(page,q,true);assert.equal(await page.locator('.right, .wrong, .ms-why').count(),0,'no feedback during the test');await page.locator('#msf button[type=submit]').click();}
  await page.locator('.ms-score').waitFor();
  assert.match(await page.locator('.ms-score').innerText(),/^30 out of 30$/,tier+' all right');
  assert.equal(await page.locator('.ms-lessons .band2').count(),tier==='higher'?4:3);
  assert.equal(await page.locator('.ms-stretch a').count(),3,'a high score is sent to harder work');
 }

 // Every other Milestone: all right is 30 out of 30, and a set rated for demand starts low and ends high.
 for(const [id,X] of Object.entries(data)){if(id==='b4-photo')continue;
  const rated=X.sets[0].q.filter(q=>q.cras),sum=q=>q.cras.reduce((a,b)=>a+b,0);
  if(rated.length){assert(sum(rated[0])<=5,`${id}: the first question is low demand`);assert(sum(rated[rated.length-1])>=10,`${id}: the last question is high demand`);}
  await page.evaluate(k=>localStorage.removeItem(k),KEY);await page.goto(base+'/gcse/?tier=higher#milestone-'+id);await page.reload();
  await page.locator('#ms-go').click();
  for(const q of X.sets[0].q){await page.locator(`[data-k="${q.id}.0"]`).waitFor();await answer(page,q,true);await page.locator('#msf button[type=submit]').click();}
  await page.locator('.ms-score').waitFor();assert.match(await page.locator('.ms-score').innerText(),/^30 out of 30$/,id+' all right');
  for(const href of await page.locator('.ms-stretch a, .ms-lessons a').evaluateAll(a=>a.map(x=>x.getAttribute('href')))){await page.goto(base+'/gcse/?tier=higher'+href);await page.locator('#qf, main h1').first().waitFor();}
 }

 // Wrong answers: each gets its own reason; weak lessons lead to Learn, and the links open.
 await page.evaluate(k=>localStorage.removeItem(k),KEY);await page.goto(base+'/gcse/?tier=higher#milestone-b4-photo');await page.reload();
 await page.locator('#ms-go').click();
 for(const q of M.sets[0].q){await page.locator(`[data-k="${q.id}.0"]`).waitFor();await answer(page,q,false);await page.locator('#msf button[type=submit]').click();}
 await page.locator('.ms-score').waitFor();
 assert.match(await page.locator('.ms-score').innerText(),/^0 out of 30$/);
 assert.equal(await page.locator('.ms-qrev').count(),17);
 assert.equal(await page.locator('.ms-stretch').count(),0,'no stretch signpost for a low score');
 assert(await page.getByText('Mitochondria are where aerobic respiration happens.').isVisible(),'the reason for the chosen wrong option is shown');
 assert(await page.getByText('You included the anomalous result.').isVisible(),'a calculation slip is named');
 assert.equal(await page.locator('.ms-todo li').count(),3,'three things to do, weakest lesson first');
 assert.match(await page.locator('.ms-do').innerText(),/Take this Milestone again from \d+ [A-Z][a-z]+/);
 assert.equal(await page.locator('.ms-lessons a[href="#subtopic-b4-photo?route=learn"]').count(),1);
 await page.locator('.ms-lessons a[href="#lesson-b4-rate"]').click();await page.locator('#qf').waitFor();
 await page.goto(base+'/gcse/?tier=higher#subtopic-b4-glucose?route=learn');await page.getByRole('heading',{name:'Uses of glucose',level:1}).waitFor();

 // The Milestones page: what is next, the saved to-do list with ticks, and a retest a week later.
 await page.goto(base+'/gcse/?tier=higher#milestone-b4-photo-feedback');await page.locator('.ms-todo input').first().check();
 await page.goto(base+'/gcse/?tier=higher');await page.getByRole('link',{name:/^Milestones/}).click();
 await page.getByRole('heading',{name:'Milestones',level:1}).waitFor();
 assert.equal(await page.locator('.ms-list li').count(),Object.keys(data).length);
 assert.match(await page.locator('.ms-list li').first().innerText(),/Photosynthesis\s+Last time: 0 out of 30 on \d+ [A-Z][a-z]+ · Take it again from \d+ [A-Z][a-z]+\s+My feedback · 2 to do/);
 assert.match(await page.locator('.ms-up').innerText(),/Photosynthesis\s+Finish your Do next list first\./);
 await page.locator('.ms-up a').click();assert(await page.locator('.ms-todo input').first().isChecked(),'the tick was kept');
 for(const box of await page.locator('.ms-todo input').all())await box.check();
 await page.goto(base+'/gcse/?tier=higher#milestones');assert.match(await page.locator('.ms-up').innerText(),/You have not tried this one yet\./);
 await page.evaluate(k=>{const s=JSON.parse(localStorage.getItem(k));s.last['b4-photo'].when-=8*24*3600*1000;localStorage.setItem(k,JSON.stringify(s));},KEY);await page.reload();
 assert.match(await page.locator('.ms-list li').first().innerText(),/Ready to take again/);
 assert.match(await page.locator('.ms-up').innerText(),/Photosynthesis\s+It is a week since you took this\./);

 // Pausing keeps the answers and the time. When time runs out the pupil chooses: 25% extra time, or finish.
 await page.evaluate(k=>localStorage.removeItem(k),KEY);await page.goto(base+'/gcse/?tier=higher#milestone-b4-photo');await page.reload();
 await page.locator('#ms-go').click();await answer(page,M.sets[0].q[0],true);
 await page.getByRole('button',{name:'Pause'}).click();
 assert.match(await page.locator('.lead').innerText(),/in progress, with 3[12]:\d\d left/);
 await page.evaluate(k=>{const s=JSON.parse(localStorage.getItem(k));s.cur.left=2;localStorage.setItem(k,JSON.stringify(s));},KEY);await page.reload();
 await page.locator('#ms-go').click();
 assert(await page.locator('[data-k="a1.0"] input[value="0"]').isChecked(),'the answer was kept');
 await page.getByRole('heading',{name:'Time is up'}).waitFor({timeout:8000});
 await page.getByRole('button',{name:'Yes: add 25% (8 minutes)'}).click();
 assert.equal(await page.locator('#ms-clock').innerText(),'8:00');
 await page.locator('#msf button[type=submit]').click();await answer(page,M.sets[0].q[1],true);
 await page.locator('.ms-map button[data-n="16"]').click();await page.locator('#msf button[type=submit]').click();
 await page.getByRole('heading',{name:/answers are blank/}).waitFor();await page.getByRole('button',{name:'Finish anyway'}).click();
 await page.locator('.ms-score').waitFor();
 assert.match(await page.locator('.ms-score').innerText(),/^4 out of 30$/);
 assert.equal(await page.locator('.ms-time').innerText(),'In the normal time: 1 · With 25% extra time: 4');

 // The first set has been sat; with no second set yet the pupil is told the questions repeat.
 await page.goto(base+'/gcse/?tier=higher#milestone-b4-photo');
 assert.equal(await page.locator('.ms-note').count(),M.sets.length>1?1:2);
 assert.match(await page.locator('.ms-last h2').innerText(),/^Last time: 4 out of 30$/);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Phone layout fits');
 // Printing: a teacher gets every set at both tiers, as a paper and as a mark scheme that agrees with it.
 for(const [id,M] of Object.entries(data)){
  await page.goto(base+'/gcse/?tier=higher#milestone-'+id+'-print');await page.locator('.ms-ptitle').waitFor();
  for(const set of M.sets)for(const tier of ['H','F']){
   await page.check(`input[name=ms-set][value="${set.id}"]`);await page.check(`input[name=ms-tier][value="${tier}"]`);
   const qs=set.q.map(q=>tier==='F'&&q.tier==='H'?q.f:q);
   await page.check('input[name=ms-doc][value="p"]');
   assert.equal(await page.locator('.ms-pqn').count(),qs.length,`${id} ${set.id} ${tier}: every question is printed`);
   const boxes=await page.locator('.ms-po').evaluateAll(l=>l.map(u=>[...u.querySelectorAll('li')].map(li=>li.querySelector('.ms-ot').innerText.trim())));
   const choice=qs.flatMap(q=>q.parts).filter(p=>p.t==='mcq'||p.t==='multi');assert.equal(boxes.length,choice.length);
   await page.check('input[name=ms-doc][value="m"]');
   assert.equal(await page.locator('.ms-kp').count(),qs.reduce((n,q)=>n+q.parts.length,0),'one mark scheme entry for each part');
   // The marks beside the answer lines add up to the total (a part-mark line is an alternative, not extra).
   const sum=await page.locator('.ms-kline').evaluateAll(l=>l.filter(e=>!e.innerText.includes('(part marks)')).reduce((n,e)=>n+Number(e.querySelector('.ms-km').innerText.replace('½','.5')),0));
   assert.equal(sum,30,`${id} ${tier}: every mark has its own line`);
   assert.match(await page.locator('.ms-paper .ms-end').innerText(),/^Total: 30 marks$/);
   // The box named in the mark scheme is the box on the paper that holds the right answer.
   const named=await page.locator('.ms-kans').evaluateAll(l=>l.flatMap(td=>[...td.querySelectorAll('b')].map(b=>({n:'abcdefgh'.indexOf(b.innerText.trim())+1,text:b.nextSibling.textContent.trim()}))));
   const right=choice.flatMap(p=>p.t==='mcq'?[1]:p.a);assert.equal(named.length,right.length);
   let k=0;choice.forEach((p,i)=>{for(let j=0;j<(p.t==='mcq'?1:p.a.length);j++){const x=named[k++];assert(boxes[i][x.n-1].startsWith(x.text),`${id} ${tier}: box ${x.n} matches "${x.text}"`);}});
  }
 }
 await page.emulateMedia({media:'print'});
 assert(await page.locator('.ms-noprint').isHidden(),'the controls are not printed');
 assert(await page.locator('header').first().isHidden(),'the site header is not printed');
 // No question is taller than one A4 sheet (so none is ever cut), and no diagram takes more than 40% of it.
 const SHEET=(297-28)/25.4*96;await page.setViewportSize({width:Math.round((210-28)/25.4*96),height:1000});
 for(const id of Object.keys(data)){await page.goto(base+'/gcse/?tier=higher#milestone-'+id+'-print');await page.locator('.ms-ptitle').waitFor();
  const size=await page.evaluate(()=>({q:[...document.querySelectorAll('.ms-pqn')].map(e=>e.getBoundingClientRect().height),f:[...document.querySelectorAll('.ms-paper .ms-fig, .ms-paper img')].map(e=>e.getBoundingClientRect().height),wide:document.documentElement.scrollWidth>innerWidth+2}));
  assert(size.q.every(h=>h<SHEET),id+': every question fits on one sheet');assert(size.f.every(h=>h<SHEET*.4),id+': diagrams leave room for the questions');assert(!size.wide,id+': nothing runs off the side of the sheet');}
 await page.setViewportSize({width:390,height:844});
 await page.emulateMedia({media:'screen'});
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Print page fits a phone');
 assert.deepEqual(errors,[]);await context.close();
}finally{await browser?.close();server.close();}
console.log('GCSE Milestone sets, marking, timing, extra time, feedback and printing passed.');
