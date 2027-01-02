import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// "Using the periodic table" is a game on a table laid out like AQA's sheet. Checks every question the seven levels can
// make, instructions and countdown, one-tap table, wrong taps, the repeat of missed elements, the 67-second round, stars and best scores.
const KEY='narajos-gcse-periodic-game-v3';
const executablePath=process.env.CHROMIUM_PATH&&existsSync(process.env.CHROMIUM_PATH)?process.env.CHROMIUM_PATH:undefined;
const {server,base}=await servePublic();let browser;
const url=base+'/gcse/#practice-ptread';
try{
 browser=await chromium.launch({executablePath});
 const open=async width=>{const c=await browser.newContext({viewport:{width,height:844},hasTouch:width<700}),p=await c.newPage();p.errors=[];p.on('pageerror',e=>p.errors.push(e.message));await p.goto(url);await p.getByRole('heading',{name:'Using the periodic table',level:1}).waitFor();return p;};
 const page=await open(390);

 // Every question at every level, checked against the element data by a separate calculation.
 const all=await page.evaluate(()=>{const g=window.GcsePeriodicGame.create({esc:String,render(){},back(){return {}}}),o=[];
  g._levels.forEach((l,lv)=>{l.pool.forEach(z=>{for(let i=0;i<12;i++)l.make(z,i).forEach((s,step)=>o.push({lv,z,step,s,e:PTZ[z]}));});});return o;});
 const groupOf=e=>e[5]<=2?e[5]:e[5]===18?0:e[5]>=13?e[5]-10:null;
 const text=s=>s.q.replace(/<[^>]+>/g,'');
 for(const {lv,z,step,s,e} of all){const g=groupOf(e),t=text(s),id=`level ${lv+1}, ${e[2]}: ${t}`;
  assert(s.clue&&s.ok,id);assert(!/÷/.test(t+s.clue+s.ok),id+' has no divide sign');
  if(s.z)assert.equal(s.z,z,id);
  if(s.opts){assert(s.opts.includes(s.a),id+' offers its answer');assert.equal(new Set(s.opts).size,s.opts.length,id+' has no repeated option');assert(s.opts.length>=(lv===1?3:4),id);}
  if(/Group (\d), Period (\d)/.test(t))assert.deepEqual([+RegExp.$1,+RegExp.$2],[g,e[4]],id);
  if(/Which group/.test(t)){assert.equal(s.a,String(g),id);assert.notEqual(z,1,'hydrogen has no group on the exam sheet');}
  if(/relative atomic mass/.test(t))assert.equal(s.a,e[3],id);else if(/What is the atomic number/.test(t))assert.equal(s.a,String(z),id);
  if(/outer shell/.test(t))assert.equal(s.a,z===2?'2':g===0?'8':String(g),id);
  if(lv===4){const n=g<=3?g:8-g;assert.equal(s.a,step?n+(g<=3?'+':'−'):(g<=3?'loses ':'gains ')+n,id);}
  if(lv===1){assert.equal(s.a,[3,4,11,12,13,19,20,26,29,30,47,82].includes(z)?'Metal':g===0?'Monatomic':'Diatomic',id);assert(![5,6,14,15,16].includes(z),id+' is left out');}
  if(lv===6){const half=[17,29].includes(z);assert.equal(t.startsWith('An isotope of'),half,id);if(half)assert(s.opts.includes(String(+/mass number of (\d+)/.exec(t)[1]+1)),id+' offers the other whole number');}
  if(lv===6){const A=+/mass number of (\d+)/.exec(t)[1];assert(Math.abs(A-parseFloat(e[3]))<=.5,id);assert.equal(+s.a,/neutrons/.test(t)?A-z:z,id);}
 }


 // Before Go, number choices are blurred; the buttons do not move at Go or between questions.
 for(const width of [320,390,1280]){const p=await open(width);
  for(let i=0;i<7;i++){await p.locator('.pg-level').nth(i).click();
   const top=()=>p.evaluate(()=>{const b=document.querySelector('.pg-o')||document.querySelector('.pg-table');return Math.round(b.getBoundingClientRect().top+scrollY);});
   if(i===5||i===6)assert.equal(await p.locator('.pg-o .pg-blur').count(),4,'number choices are hidden');
   await p.waitForTimeout(700);assert(await p.evaluate(()=>{const c=document.querySelector('#pg-card').getBoundingClientRect(),a=document.querySelector('.pg-pad').getBoundingClientRect(),q=document.querySelector('.pg-q').getBoundingClientRect();return c.top>=a.bottom-1&&c.top>=q.bottom&&c.right<=innerWidth+1;}),`level ${i+1} at ${width}: the instructions sit below the question and buttons`);const before=await top();await p.locator('#pg-start').click();await p.locator('#pg-q').waitFor();await p.waitForTimeout(700);assert.equal(await top(),before,`level ${i+1} at ${width}: nothing moves at Go`);
   const tall=await p.evaluate(i=>{const g=window.__pg._levels[i],q=document.querySelector('#pg-q'),h=q.offsetHeight,o=[];g.pool.forEach(z=>{for(let k=0;k<12;k++)g.make(z,k).forEach(s=>{q.innerHTML=s.q;if(q.offsetHeight>h&&!o.includes(s.q))o.push(s.q);});});return o.map(x=>x.replace(/<[^>]+>/g,''));},i);
   assert.deepEqual(tall,[],`level ${i+1} at ${width}: every question fits the same space`);
   await p.locator('#pg-quit').click();}
  assert.deepEqual(p.errors,[]);await p.context().close();}

 // The table: AQA's layout, inside the screen at every width.
 const layout=await page.evaluate(()=>({n:PT.length,og:PTZ[118]&&PTZ[118][1]}));assert.deepEqual(layout,{n:90,og:'Og'});

 // A phone: the first tap enlarges, the second chooses.
 const tap=async(p,z)=>{await p.locator(`#pg-table .pg-c[data-z="${z}"]`).click();};
 const now=p=>p.evaluate(()=>{const g=window.__pg._now();return g&&{z:g.step.z,a:g.step.a,q:g.step.q,opts:g.step.opts,at:g.at,score:g.score,left:g.end-Date.now()};});
 const pad=(p,v)=>p.locator('.pg-o').filter({hasText:new RegExp('^'+v.replace(/[+.]/g,'\\$&')+'$')}).click();
 const right=async p=>{const n=await now(p);if(n.z)await tap(p,n.z);else await pad(p,n.a);await p.waitForFunction(m=>{const g=window.__pg._now();return !g||g.at!==m.at||g.step.q!==m.q;},n);return n;};
 const wrong=async p=>{const n=await now(p);if(n.z)await tap(p,n.z===11?12:11);else await pad(p,n.opts.find(o=>o!==n.a));return n;};
 const timeUp=async p=>{await p.clock.fastForward(68000);await p.locator('.pg-score').waitFor();};
 // A level opens on its instructions; Start gives 3, 2, 1, Go.
 const counted=async p=>{for(let k=0;k<12&&!(await p.locator('#pg-q').count());k++)await p.clock.runFor(500);await p.locator('#pg-q').waitFor();};
 const start=async(p,i)=>{await p.locator('.pg-level').nth(i).click();await p.locator('#pg-start').click();await counted(p);};
 const again=async p=>{await p.locator('#pg-again').click();await counted(p);};
 const saved=p=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),KEY);
 await page.clock.install();await page.reload();await page.locator('.pg-level').first().waitFor();
 assert.equal(await page.locator('.pg-level').count(),7);
 await page.locator('.pg-level').first().click();assert.equal(await page.locator('#pg-q').count(),0,'nothing to look for before Go');assert(await page.locator('.pg-q .pg-v.pg-blur').count()>0,'the element is blurred before Go');assert(await page.locator('#pg-start').isVisible());
 await page.locator('#pg-start').click();assert.equal(await page.locator('#pg-count').innerText(),'3');assert.equal(await page.locator('#pg-table').count(),0);await counted(page);assert.match(await page.locator('#pg-time').innerText(),/^6[67]$/,'67 seconds');
 let n=await now(page);
 assert(!(await page.locator('header.top').isVisible())&&!(await page.locator('footer').isVisible()),'the round fills the screen');
 await page.locator(`#pg-table .pg-c[data-z="${n.z}"]`).click();assert.match(await page.locator('#pg-msg').innerText(),/^✓/,'one tap answers on a phone');
 await page.waitForTimeout(50);await page.clock.fastForward(600);await page.waitForFunction(()=>window.__pg._now().at===1);
 await page.locator('#pg-quit').click();assert(await page.locator('header.top').isVisible(),'the header returns');await start(page,0);n=await now(page);
 // Each level asks for one kind of action: levels 1 and 2 are taps, the rest are buttons.
 assert.deepEqual(await page.evaluate(()=>window.__pg._levels.map((l,i)=>{const kinds=new Set();l.pool.forEach((z,k)=>[0,1].forEach(j=>l.make(z,k*2+j).forEach(s=>kinds.add(s.z?'tap':'button'))));return [...kinds].join();})),['tap','button','tap','button','button','button','button']);
 // Phone squares carry no numbers, so every question about them shows the element's square.
 assert(await page.evaluate(()=>[1,5,6].every(i=>window.__pg._levels[i].pool.every((z,k)=>window.__pg._levels[i].make(z,k)[0].tile))),'numbers are shown');
 await page.locator('#pg-quit').click();await start(page,5);assert(!(await page.locator('#pg-table').isVisible()),'no table to tap');
 assert.deepEqual(await page.evaluate(()=>[5,6].map(i=>{const l=window.__pg._levels[i],z=l.pool[0],n=i===5?6:9;return [...Array(n).keys()].map(k=>/atomic number/.test(l.make(z,k)[0].q)&&i===5?'A':/relative/.test(l.make(z,k)[0].q)?'M':/protons<\/b>/.test(l.make(z,k)[0].q)?'p':/neutrons<\/b>/.test(l.make(z,k)[0].q)?'n':'e').join('');})),['AAAMMM','pppnnneee'],'three of each before mixing');
 assert(await page.locator('#pg-tile .pt-z').isVisible()&&await page.locator('#pg-tile .pt-ar').isVisible());
 await page.locator('#pg-quit').click();await start(page,0);n=await now(page);
 // A wrong tap: no point for that element, 3 seconds off, and it comes back after three more.
 const before=(await now(page)).left,missed=n.z;await wrong(page);n=await now(page);
 assert(before-n.left>=3000,'3 seconds come off');assert.match(await page.locator('#pg-msg').innerText(),/^That is .+\(−3 s\)$/);
 await right(page);assert.equal((await now(page)).score,0,'only right first time scores');
 for(let i=0;i<3;i++){assert.notEqual((await now(page)).z,missed);await right(page);}
 n=await now(page);assert.equal(n.z,missed,'the missed element comes back');assert.equal(n.score,3);await right(page);
 for(let i=0;i<9;i++)await right(page);
 assert.match(await page.locator('#pg-prog').innerText(),/^13 right/);
 await timeUp(page);
 assert.match(await page.locator('.pg-score').innerText(),/^13 right in 67 seconds$/);assert.equal(await page.locator('.pg-big .on').count(),2);
 assert.equal(await page.locator('.pg-miss li').count(),1);assert.match(await page.locator('main').innerText(),/5 more for three stars\./);
 assert.match(await page.locator('.pg-end .primary').innerText(),/^Next: Metal, diatomic, or monatomic\?$/);
 assert.deepEqual((await saved(page)).best[0],{score:13,stars:2});
 // A lower score keeps the best; a low score makes another go the main button.
 await again(page);assert.match(await page.locator('#pg-prog').innerText(),/Best 13/);await right(page);await timeUp(page);
 assert.match(await page.locator('main').innerText(),/Your best is 13\./);assert.match(await page.locator('.pg-end .primary').innerText(),/^Beat my score$/);assert.deepEqual((await saved(page)).best[0],{score:13,stars:2});assert.equal(await page.locator('.pg-big .on').count(),1,'one right answer earns a star');
 // More questions than the level has elements never run out, and no element follows itself.
 const round=async count=>{let last=null;for(let i=0;i<count;i++){const q=await right(page);assert.notEqual(q.z,last);last=q.z;}await timeUp(page);};
 // Three stars sit just under the teacher's score; equalling it is not enough for blue.
 await again(page);await round(26);
 assert.equal(await page.locator('h1').innerText(),'You cooked!');assert.equal(await page.locator('.pg-big .pg-stars.blue').count(),0);assert.match(await page.locator('main').innerText(),/Dr Narajos’s top score: 26\. Get 27 to turn your stars blue\./);
 await again(page);await round(27);
 assert.equal(await page.locator('h1').innerText(),'You beat Dr Narajos!');assert.equal(await page.locator('.pg-big .pg-stars.blue .on').count(),3);
 await page.locator('#pg-home').click();assert.match(await page.locator('.pg-level').first().innerText(),/You beat Dr Narajos!/);assert.equal(await page.locator('.pg-level .pg-stars.blue').count(),1);assert.match(await page.locator('.pg-level').nth(2).innerText(),/Dr Narajos’s top score: 14/);
 for(let i=1;i<7;i++){await page.locator('.pg-level, .pg-end').first().waitFor();await page.goto(url.replace('#practice-ptread','#practice'));await page.goto(url);await start(page,i);for(let k=0;k<10;k++)await right(page);await timeUp(page);assert.match(await page.locator('.pg-score').innerText(),/^10 right in 67 seconds$/,'level '+(i+1));}
 await page.locator('.pg-end .primary').click();await page.waitForURL(/#practice-ions$/);
 await page.goto(url);assert.match(await page.locator('.pg-level').nth(2).innerText(),/Your best: 10/);

 // Without the clock: ten questions, no timer, no seconds lost, and no best score.
 await page.locator('#pg-clock').uncheck();await page.locator('.pg-level').nth(3).click();await page.locator('#pg-start').click();assert(!(await page.locator('#pg-time').isVisible()));
 await wrong(page);assert.doesNotMatch(await page.locator('#pg-msg').innerText(),/−3 s/);await page.clock.fastForward(90000);
 for(let i=0;i<10;i++)await right(page);await page.locator('.pg-score').waitFor();assert.match(await page.locator('.pg-score').innerText(),/^9 right first time$/);assert.equal((await saved(page)).best[3].score,10);
 await page.locator('#pg-home').click();
 // Leaving stops the round.
 await page.locator('.pg-level').first().click();await page.locator('#pg-start').click();await page.evaluate(()=>{location.hash='practice';});await page.getByRole('heading',{level:1,name:/practice/i}).waitFor();assert.equal(await page.evaluate(()=>window.__pg.isActive()),false);
 assert.deepEqual(page.errors,[]);

 for(const width of [320,390,768,1280]){const p=await open(width);await p.locator('.pg-level').nth(2).click();await p.locator('#pg-start').click();await p.locator('#pg-q').waitFor();
  const m=await p.evaluate(()=>{const t=document.querySelector('#pg-table').getBoundingClientRect(),h=document.querySelector('.pg-c[data-z="1"]').getBoundingClientRect(),fe=document.querySelector('.pg-c[data-z="26"]').getBoundingClientRect(),c=document.querySelector('#pg-table .pg-c');return {over:document.documentElement.scrollWidth-innerWidth,right:t.right-innerWidth,h:Math.abs(h.left-fe.left),clip:[...document.querySelectorAll('#pg-table .pg-s')].filter(s=>s.scrollWidth>s.parentElement.clientWidth+2).length,w:c.getBoundingClientRect().width}});
  assert(m.over<=0&&m.right<=0,`the table fits at ${width}px`);assert(m.h<1,'hydrogen sits in the middle');assert.equal(m.clip,0,`symbols fit at ${width}px`);
  {const z=await p.evaluate(()=>window.__pg._now().step.z);if(z){await p.locator(`#pg-table .pg-c[data-z="${z}"]`).click();assert.match(await p.locator('#pg-msg').innerText(),/^✓/,'one tap is enough');}}
  assert.deepEqual(p.errors,[]);await p.context().close();}
}finally{await browser?.close();server.close();}
console.log('GCSE periodic table game: questions, table, taps, 67-second rounds, stars and best scores passed.');
