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
  if(p.t==='num')await page.fill(`${box} input`,right?String(p.a):Object.keys(p.slips)[0]);
  if(p.t==='gap'){const sel=page.locator(`${box} select`);for(let g=0;g<p.a.length;g++)await sel.nth(g).selectOption(right?p.a[g]:p.bank.find(b=>!p.a.includes(b)));}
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
    for(const q of qs){assert(M.lessons.some(l=>l[0]===q.l),`${q.id}: lesson ${q.l} is listed`);assert(q.tip,`${q.id}: has a next-time line`);
     if(!H)assert.notEqual(q.l,'limitht',`${q.id}: Foundation has no Higher-only lesson`);
     for(const p of q.parts){assert(['recall','practical','calc','graph'].includes(p.skill),`${q.id}: skill`);
      if(p.t==='mcq'||p.t==='multi'){const right=[].concat(p.a);p.opts.forEach((o,n)=>assert(right.includes(n)?!p.fb[n]:p.fb[n],`${q.id}: "${o}" ${right.includes(n)?'is right, so has no reason':'needs a reason'}`));
       const longest=Math.max(...p.opts.map(o=>o.length));if(p.t==='mcq'&&p.opts[p.a].length===longest&&longest>24)assert(p.opts.some((o,n)=>n!==p.a&&o.length>=longest-10),`${q.id}: the right answer does not stand out by length`);}
      if(p.t==='num'){assert(p.work&&Object.keys(p.slips).length,`${q.id}: working and slips`);assert(!(String(p.a) in p.slips),`${q.id}: the answer is not a slip`);}
      if(p.t==='gap'){p.a.forEach(a=>assert(p.bank.includes(a),`${q.id}: ${a} is in the word list`));assert.equal((p.text.match(/\[\d\]/g)||[]).length,p.a.length);}
     }}
   }
   for(const q of set.q)for(const x of [q,q.f].filter(Boolean)){
    for(const text of [x.id,...x.parts.map(p=>p.q)]){const k=id+'|'+text;assert(!seen.has(k)||seen.get(k)===set.id,`${id}: "${text}" is in sets ${seen.get(k)} and ${set.id}`);seen.set(k,set.id);}
   }
  }
 }

 // Time allowed: 75 minutes for 70 marks, to the nearest minute. 30 marks is 32 minutes; extra time is 8.
 await link.click();
 await page.getByRole('heading',{name:'Milestone: Photosynthesis'}).waitFor();
 assert.match(await page.locator('.ms-facts').innerText(),/30 marks · 16 questions · Higher[\s\S]*32 minutes/);
 await page.locator('#ms-go').click();
 assert.equal(await page.locator('#ms-clock').innerText(),'32:00');
 assert.equal(await page.locator('#question-help, #hint').count(),0,'no hints in a Milestone');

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
 }

 // Wrong answers: each gets its own reason; weak lessons lead to Learn, and the links open.
 await page.evaluate(k=>localStorage.removeItem(k),KEY);await page.goto(base+'/gcse/?tier=higher#milestone-b4-photo');await page.reload();
 await page.locator('#ms-go').click();
 for(const q of M.sets[0].q){await page.locator(`[data-k="${q.id}.0"]`).waitFor();await answer(page,q,false);await page.locator('#msf button[type=submit]').click();}
 await page.locator('.ms-score').waitFor();
 assert.match(await page.locator('.ms-score').innerText(),/^0 out of 30$/);
 assert.equal(await page.locator('.ms-qrev').count(),16);
 assert(await page.getByText('Mitochondria are where aerobic respiration happens.').isVisible(),'the reason for the chosen wrong option is shown');
 assert(await page.getByText('You included the anomalous result.').isVisible(),'a calculation slip is named');
 assert.equal(await page.locator('.ms-do li').count(),4,'three lessons and a retest');
 assert.equal(await page.locator('.ms-lessons a[href="#subtopic-b4-photo?route=learn"]').count(),1);
 await page.locator('.ms-lessons a[href="#lesson-b4-rate"]').click();await page.locator('#qf').waitFor();
 await page.goto(base+'/gcse/?tier=higher#subtopic-b4-glucose?route=learn');await page.getByRole('heading',{name:'Uses of glucose',level:1}).waitFor();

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
 await page.locator('.ms-map button[data-n="15"]').click();await page.locator('#msf button[type=submit]').click();
 await page.getByRole('heading',{name:/answers are blank/}).waitFor();await page.getByRole('button',{name:'Finish anyway'}).click();
 await page.locator('.ms-score').waitFor();
 assert.match(await page.locator('.ms-score').innerText(),/^4 out of 30$/);
 assert.equal(await page.locator('.ms-time').innerText(),'In the normal time: 1 · With 25% extra time: 4');

 // The first set has been sat; with no second set yet the pupil is told the questions repeat.
 await page.goto(base+'/gcse/?tier=higher#milestone-b4-photo');
 assert.equal(await page.locator('.ms-note').count(),M.sets.length>1?0:1);
 assert.match(await page.locator('.ms-last h2').innerText(),/^Last time: 4 out of 30$/);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Phone layout fits');
 assert.deepEqual(errors,[]);await context.close();
}finally{await browser?.close();server.close();}
console.log('GCSE Milestone sets, marking, timing, extra time and feedback passed.');
