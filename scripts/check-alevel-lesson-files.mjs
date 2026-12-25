// Each A-level lesson opens with only the files its topic needs (data-for in public/alevel/index.html). This check opens every
// lesson that way and again with every file loaded, and compares them. If a lesson differs, add its topic to data-for on the
// file it is missing, or remove data-for from that file.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const source=readFileSync('public/alevel/index.html','utf8');
for(const m of source.matchAll(/data-stage="[23]"[^>]*data-for="([^"]*)"[^>]*src="([^"]+)"/g))assert.match(m[1],/^(other|a[1-8]|exam|rp([1-9]|1[0-2]))( (a[1-8]|exam|rp([1-9]|1[0-2])))*$/,m[2]+': data-for lists topics such as "a2 a4", "exam" or "rp3"');
const site=await servePublic(),browser=await chromium.launch(),app=site.base+'/alevel/';
/* Options are shuffled each time, so compare the words and drawings, not their order. */
const read=page=>page.evaluate(()=>{const main=document.querySelector('main').cloneNode(true);return main.innerHTML.replace(/<([a-z0-9-]+)[^>]*>/g,' <$1> ').split(/[\s⁠]+/).sort().join(' ');});
async function visit(page,hash){
 await page.evaluate(h=>{location.hash=h;},hash);
 await page.waitForFunction(()=>!document.querySelector('main .start-opening')&&document.querySelector('main h1,main h2'));
 let text='';for(let i=0;i<20;i++){await page.waitForTimeout(120);const now=await read(page);if(now===text)break;text=now;}
 return text;
}
let count=0;const problems=[],moved=[];
try{
 await Promise.all([1,2,3,4,5,6,7,8].map(async n=>{
  const topic='a'+n,early=await browser.newPage(),full=await browser.newPage();
  // The same question is drawn each time, and pages on other sites are left out.
  for(const page of [early,full]){await page.addInitScript(()=>{Math.random=()=>0.37;});await page.route(url=>url.hostname!=='127.0.0.1',route=>route.abort());}
  for(const page of [early,full])page.on('pageerror',e=>problems.push(topic+': '+e.message));
  let release;const gate=new Promise(done=>release=done);
  const own=new Set([...source.matchAll(/<script type="text\/plain" data-stage="[23]"(?: data-for="([^"]*)")? src="([^"]+)"/g)].filter(m=>!m[1]||m[1].split(' ').includes(topic)).map(m=>m[2]));
  const others=new Set([...source.matchAll(/data-stage="[23]"[^>]* src="([^"]+)"/g)].map(m=>m[1]).filter(u=>!own.has(u)));
  assert(own.size>10&&others.size>50,topic+': files are divided by topic');
  await early.route(url=>others.has(url.pathname),async route=>{await gate;await route.continue().catch(()=>{});});
  await Promise.all([early.goto(app+'#topic-'+topic,{waitUntil:'commit'}),full.goto(app+'#topic-'+topic)]);
  await full.waitForFunction(()=>window.ALevelStart?.stage===3);await early.locator('main .lesson-row').first().waitFor();
  const hashes=await full.evaluate(t=>{const out=new Set();document.querySelectorAll('main a[href^="#"]').forEach(a=>{const h=a.getAttribute('href');if(window.ALevelStart.scope(h.slice(1)).topic===t&&!/^#topic-/.test(h))out.add(h);const m=/^#lesson-(a\d-[a-z0-9]+)$/.exec(h);if(m)out.add('#catchup-'+m[1]);});return [...out];},topic);
  assert(hashes.length>8,topic+': lessons were found');
  // Older and unlinked addresses too: every lesson id in the course, on each route.
  const part=source.split(/\n title:"[^"]*",(?:full:"[^"]*",)?code:"/).find(text=>text.startsWith(`Topic ${n}"`));
  for(const [,id] of part.matchAll(/\{id:"([a-z0-9]+)",(?:practiceLabel:"[^"]*",)?title:"/g))for(const route of ['catchup','lesson','challenge','theory']){const hash=`#${route}-${topic}-${id}`;if(!hashes.includes(hash))hashes.push(hash);}
  for(const hash of hashes){
   if(/^#challenge-a6-(muscle|sliding)/.test(hash))continue; // these open the muscle contraction page instead
   if(/^#practical-/.test(hash))continue; // practicals are compared further down, with the files their address needs
   const b=await visit(full,hash);
   // The root-tip practical and the pages that draw on several topics wait for every file.
   if(await full.evaluate(t=>window.ALevelStart.scope(location.hash.slice(1)).topic!==t,topic)){moved.push(hash);continue;}
   const a=await visit(early,hash).catch(e=>'('+e.message.split('\n')[0]+')');count++;
   if(a!==b){
    const left=(x,y)=>{const n=new Map();for(const w of y.split(' '))n.set(w,(n.get(w)||0)+1);return x.split(' ').filter(w=>{const k=n.get(w)||0;n.set(w,k-1);return k<1;}).slice(0,12).join(' ');};
    problems.push(`${hash} differs with only its topic's files. Missing: ${left(b,a)}. Extra: ${left(a,b)}`);
   }
  }
  assert.equal(await early.evaluate(()=>window.ALevelStart.stage),1,topic+': the other files were still held back');
  release();await early.close();await full.close();
 }));
 // Practical and Exam Skills pages open the same way, with the files their address needs (topic, "rp3" or "exam" in data-for).
 {
  const tags=[...source.matchAll(/<script type="text\/plain" data-stage="([23])"(?: data-for="([^"]*)")? src="([^"]+)"/g)].map(m=>({two:m[1]==='2',names:(m[2]||'').split(' ').filter(Boolean),src:m[3]}));
  const full=await browser.newPage();await full.goto(app);await full.waitForFunction(()=>window.ALevelStart?.stage===3);
  const hashes=['#practicals','#exam','#exam-p1','#exam-p2','#exam-p3'];
  for(let n=1;n<=12;n++)hashes.push('#practical-'+n,'#practical-'+n+'?route=revise','#practical-'+n+'?route=challenge');
  for(const hub of ['#exam','#exam-p1','#exam-p2','#exam-p3']){await visit(full,hub);for(const h of await full.locator('main a[href^="#exam-"]').evaluateAll(all=>all.map(a=>a.getAttribute('href'))))if(!hashes.includes(h))hashes.push(h);}
  assert(hashes.length>60,'practical and exam pages were found');
  let pages=0;
  await Promise.all(Array.from({length:4},async()=>{for(let hash;(hash=hashes.shift());){
   const scope=await full.evaluate(h=>window.ALevelStart.scope(h),hash.slice(1));
   if(!scope.home&&!scope.topic&&!scope.tag)continue;
   const need=new Set(scope.home?[]:tags.filter(f=>(f.two||!scope.page)&&(!f.names.length||f.names.includes(scope.topic)||f.names.includes(scope.tag))).map(f=>f.src));
   const held=new Set(tags.map(f=>f.src).filter(u=>!need.has(u)));
   const sides=[];
   for(const early of [false,true]){
    const context=await browser.newContext(),page=await context.newPage();await page.addInitScript(()=>{Math.random=()=>0.37;});
    page.on('pageerror',e=>problems.push(hash+': '+e.message));
    await page.route(url=>url.hostname!=='127.0.0.1'||early&&held.has(url.pathname),route=>new URL(route.request().url()).hostname!=='127.0.0.1'?route.abort():new Promise(()=>{}));
    await page.goto(app+hash,{waitUntil:'commit'});
    if(!early)await page.waitForFunction(()=>window.ALevelStart?.stage===3);
    else await page.waitForFunction(()=>window.ALevelStart?.stage>0&&window.ALevelStart.can(location.hash.slice(1)));
    await page.locator('main h1,main h2').first().waitFor();
    let text='';for(let i=0;i<20;i++){await page.waitForTimeout(150);const now=(await read(page)).replace(/--p: [0-9.]+;?/g,'');if(now===text)break;text=now;}
    sides.push(text);await context.close();
   }
   pages++;if(sides[0]!==sides[1])problems.push(hash+' differs with only the files its address needs. Add "exam" or "rp…" to data-for on the file it is missing.');
  }}));
  await full.close();
  console.log(`A-level lesson files: ${pages} practical and Exam Skills pages are complete with only their own files.`);
 }
 assert.deepEqual(problems,[]);
 console.log(`A-level lesson files: ${count} lesson pages are complete with only their own topic's files. ${moved.length} more wait for every file.`);
}finally{await browser.close();site.server.close();}
