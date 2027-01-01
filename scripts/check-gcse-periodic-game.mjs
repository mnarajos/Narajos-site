import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// "Using the periodic table" is a game on a table laid out like AQA's sheet. Checks every question the six levels can
// make, the two-tap table on a phone, wrong taps, the repeat at the end of a round, stars, best time and the clock.
const KEY='narajos-gcse-periodic-game-v1';
const executablePath=process.env.CHROMIUM_PATH&&existsSync(process.env.CHROMIUM_PATH)?process.env.CHROMIUM_PATH:undefined;
const {server,base}=await servePublic();let browser;
const url=base+'/gcse/#practice-ptread';
try{
 browser=await chromium.launch({executablePath});
 const open=async width=>{const c=await browser.newContext({viewport:{width,height:844},hasTouch:width<700}),p=await c.newPage();p.errors=[];p.on('pageerror',e=>p.errors.push(e.message));await p.goto(url);await p.getByRole('heading',{name:'Using the periodic table',level:1}).waitFor();return p;};
 const page=await open(390);

 // Every question at every level, checked against the element data by a separate calculation.
 const all=await page.evaluate(()=>{const g=window.GcsePeriodicGame.create({esc:String,render(){},back(){return {}}}),o=[];
  g._levels.forEach((l,lv)=>{if(l.pool.length<l.n)throw Error('pool '+lv);l.pool.forEach(z=>{for(let i=0;i<12;i++)l.make(z,i).forEach((s,step)=>o.push({lv,z,step,s,e:PTZ[z]}));});});return o;});
 const groupOf=e=>e[5]<=2?e[5]:e[5]===18?0:e[5]>=13?e[5]-10:null;
 const text=s=>s.q.replace(/<[^>]+>/g,'');
 for(const {lv,z,step,s,e} of all){const g=groupOf(e),t=text(s),id=`level ${lv+1}, ${e[2]}: ${t}`;
  assert(s.clue&&s.ok,id);assert(!/÷/.test(t+s.clue+s.ok),id+' has no divide sign');
  if(s.z)assert.equal(s.z,z,id);
  if(s.opts){assert(s.opts.includes(s.a),id+' offers its answer');assert.equal(new Set(s.opts).size,s.opts.length,id+' has no repeated option');assert(s.opts.length>=4,id);}
  if(/Group (\d), Period (\d)/.test(t))assert.deepEqual([+RegExp.$1,+RegExp.$2],[g,e[4]],id);
  if(/Which group/.test(t)){assert.equal(s.a,String(g),id);assert.notEqual(z,1,'hydrogen has no group on the exam sheet');}
  if(/relative atomic mass/.test(t))assert.equal(s.a,e[3],id);else if(/What is the atomic number/.test(t))assert.equal(s.a,String(z),id);
  if(/outer shell/.test(t))assert.equal(s.a,z===2?'2':g===0?'8':String(g),id);
  if(lv===4){const n=g<=3?g:8-g;assert.equal(s.a,step?n+(g<=3?'+':'−'):(g<=3?'loses ':'gains ')+n,id);}
  if(lv===5){const A=+/mass number of (\d+)/.exec(t)[1];assert(Math.abs(A-parseFloat(e[3]))<=.5,id);assert.equal(+s.a,/neutrons/.test(t)?A-z:z,id);}
 }

 // The table: AQA's layout, inside the screen at every width.
 const layout=await page.evaluate(()=>({n:PT.length,og:PTZ[118]&&PTZ[118][1]}));assert.deepEqual(layout,{n:90,og:'Og'});

 // A phone: the first tap enlarges, the second chooses.
 const play=async(p,wrongFirst)=>{let guard=0;
  while(await p.locator('#pg-table').count()&&guard++<60){
   const now=await p.evaluate(()=>{const g=window.__pg._now();return g&&{z:g.step.z,a:g.step.a,q:g.step.q,at:g.at};});if(!now)break;
   if(now.z){if(wrongFirst&&!guard.wrong&&guard===1){const other=now.z===11?12:11;await tap(p,other);assert.match(await p.locator('#pg-msg').innerText(),/^That is /);}
    await tap(p,now.z);}
   else await p.locator('.pg-o').filter({hasText:new RegExp('^'+now.a.replace(/[+.]/g,'\\$&')+'$')}).click();
   await p.waitForFunction(q=>{const g=window.__pg._now();return !g||g.at!==q.at||g.step.q!==q.q;},now);
  }};
 const tap=async(p,z)=>{await p.locator(`#pg-table .pg-c[data-z="${z}"]`).click();const big=p.locator(`#pg-zoom .pg-c[data-z="${z}"]`);if(await big.count())await big.click();};
 assert.equal(await page.locator('.pg-level').count(),6);
 await page.locator('.pg-level').first().click();await page.locator('#pg-table').waitFor();
 assert.equal(await page.locator('#pg-zoom .pg-c').count(),0);
 const first=await page.evaluate(()=>window.__pg._now().step.z);
 await page.locator(`#pg-table .pg-c[data-z="${first}"]`).click();
 const box=await page.locator(`#pg-zoom .pg-c[data-z="${first}"]`).boundingBox();assert(box.width>=44&&box.height>=44,'the larger squares are big enough to tap');
 assert.equal(await page.evaluate(()=>window.__pg._now().at),0,'the first tap only enlarges');
 await play(page,true);
 await page.locator('.pg-score').waitFor();
 assert.match(await page.locator('.pg-score').innerText(),/^9 of 10 right first time/);
 assert.equal(await page.locator('.pg-miss li').count(),1,'the missed element is shown again');
 assert.equal(await page.locator('.pg-big .on').count(),2);
 assert.match(await page.locator('.pg-end .primary').innerText(),/^Next: Groups and periods$/);
 let saved=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),KEY);assert.equal(saved.best[0].stars,2);assert.equal(saved.best[0].time,undefined,'a best time needs all ten right first time');
 await page.locator('#pg-again').click();await play(page,false);await page.locator('.pg-score').waitFor();
 assert.match(await page.locator('h1').innerText(),/^You cooked!$/);assert.equal(await page.locator('.pg-big .on').count(),3);
 saved=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),KEY);assert(saved.best[0].time>0&&saved.best[0].time<67);
 for(let i=1;i<6;i++){await page.locator('.pg-end .primary').click();await play(page,false);await page.locator('.pg-score').waitFor();assert.equal(await page.locator('.pg-big .on').count(),3,'level '+(i+1));}
 await page.locator('.pg-end .primary').click();await page.waitForURL(/#practice-ions$/);
 await page.goto(url);assert.equal(await page.locator('.pg-level .on').count(),18);assert.match(await page.locator('.pg-level').first().innerText(),/Best time/);

 // Without the clock there is no timer and no added seconds.
 await page.locator('#pg-clock').uncheck();await page.locator('.pg-level').nth(3).click();assert(!(await page.locator('#pg-time').isVisible()));
 const a=await page.evaluate(()=>window.__pg._now().step);await page.locator('.pg-o').filter({hasText:new RegExp('^'+a.opts.find(o=>o!==a.a)+'$')}).click();
 assert.doesNotMatch(await page.locator('#pg-msg').innerText(),/\+3 s/);
 await page.locator('#pg-quit').click();await page.locator('.pg-level').first().waitFor();
 // Leaving stops the round.
 await page.locator('.pg-level').first().click();await page.evaluate(()=>{location.hash='practice';});await page.getByRole('heading',{level:1,name:/practice/i}).waitFor();assert.equal(await page.evaluate(()=>window.__pg.isActive()),false);
 assert.deepEqual(page.errors,[]);

 for(const width of [320,390,768,1280]){const p=await open(width);await p.locator('.pg-level').nth(1).click();
  const m=await p.evaluate(()=>{const t=document.querySelector('#pg-table').getBoundingClientRect(),h=document.querySelector('.pg-c[data-z="1"]').getBoundingClientRect(),fe=document.querySelector('.pg-c[data-z="26"]').getBoundingClientRect(),c=document.querySelector('#pg-table .pg-c');return {over:document.documentElement.scrollWidth-innerWidth,right:t.right-innerWidth,h:Math.abs(h.left-fe.left),clip:[...document.querySelectorAll('#pg-table .pg-s')].filter(s=>s.scrollWidth>s.parentElement.clientWidth+2).length,w:c.getBoundingClientRect().width}});
  assert(m.over<=0&&m.right<=0,`the table fits at ${width}px`);assert(m.h<1,'hydrogen sits in the middle');assert.equal(m.clip,0,`symbols fit at ${width}px`);
  if(width>=768){const z=await p.evaluate(()=>window.__pg._now().step.z);if(z){await p.locator(`#pg-table .pg-c[data-z="${z}"]`).click();assert.match(await p.locator('#pg-msg').innerText(),/^✓/,'one tap is enough on a wide screen');}}
  assert.deepEqual(p.errors,[]);await p.context().close();}
}finally{await browser?.close();server.close();}
console.log('GCSE periodic table game: questions, table, taps, stars, times and clock passed.');
