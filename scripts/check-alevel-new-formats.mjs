// Punnett-square, flow-diagram and complete-the-table questions: every one in the A-level bank marks a
// right answer correct and a wrong answer wrong at phone width, with no axe violations or sideways scroll.
import {readFileSync} from 'node:fs';
import {alevelSource} from './alevel-source.mjs';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';

const html=alevelSource();
const found=[];let topic=null,concept=null;
for(const line of html.split('\n')){
 const t=line.match(/^DATA\.(\w+)=\{/);if(t)topic=t[1];
 const c=line.match(/^ \{id:"([^"]+)"/);if(c)concept=c[1];
 const s=line.trim();if(/^\{"t":"(punnett|flow|table)"/.test(s))found.push({topic,concept,q:JSON.parse(s.replace(/,$/,''))});
}
for(const t of ['punnett','flow','table'])assert(found.some(x=>x.q.t===t),`bank has a ${t} question`);
const key=x=>[...x].sort().join('');
const gaps=a=>a.flatMap(x=>[...String(x).matchAll(/\{([^}]+)\}/g)].map(m=>m[1]));
for(const {q} of found){
 if(q.t==='punnett'&&q.opts)for(const a of q.g1)for(const b of q.g2)assert.equal(q.opts.filter(o=>key(o)===key(a+b)).length,1,`${q.q}: one option for ${a}${b}`);
 if(q.t==='flow')assert(gaps(q.steps).length>=3,'flow has 3+ gaps');
 if(q.t==='table')q.rows.forEach(r=>assert.equal(r.length,q.cols.length,'row length'));
}
const P3G={controls:'practical',methods:'practical',investwords:'practical',measwords:'practical',uncert:'practical',graphs:'graphstats',bstats:'graphstats',dilutions:'graphstats',usedata:'evidence',stock:'evidence',evidwords:'evidence',conclude:'evidence',echecks:'drills',efix1:'drills',efix2:'drills',erel:'drills',edepth:'drills',eacc:'drills',ewhw:'paragraph',ewhy:'paragraph',elink:'paragraph',etopic:'paragraph',etitle:'paragraph',eareas:'planning',eplan:'planning',eplan2:'planning',espo:'planning',epara:'writing',emini2:'writing',epick:'writing',efull:'writing'};
const lessonOf=f=>(f.topic==='p3s'||f.topic==='p3e'||f.topic==='p3w')&&P3G[f.concept]?P3G[f.concept]:f.concept;
// The questions arrive in their own file, so leave only the one under test once they have been added.
const inject=f=>`;(function(){var add=window.ALevelAddQuestions;window.ALevelAddQuestions=function(t,sets){add(t,sets);if(t!==${JSON.stringify(f.topic)})return;var c=DATA[t].concepts.find(function(x){return x.id===${JSON.stringify(lessonOf(f))}});c.qs=c.qs.filter(function(x){return x.q===${JSON.stringify(f.q.q)}});};})();\n`;
const pageSource=readFileSync('public/alevel/index.html','utf8');
function served(f){const pos=pageSource.indexOf('/* ---------- Prepare data ---------- */');assert(pos>0,'prepare-data marker');return pageSource.slice(0,pos)+inject(f)+pageSource.slice(pos);}
const {server,base}=await servePublic();
const browser=await chromium.launch();
try{
 for(const f of found)for(const wrong of [false,true]){
  const page=await browser.newPage({viewport:{width:375,height:800}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/alevel/',r=>r.fulfill({body:served(f),contentType:'text/html'}));
  await page.goto(`${base}/alevel/#lesson-${f.topic}-${lessonOf(f)}`);
  await page.locator('#qf, #go').first().waitFor();if(!await page.locator('#qf').count())await page.locator('#go').click();
  await page.locator('#qf').waitFor();
  const q=f.q;
  await page.locator('#act').click();assert.match(await page.locator('#msg').innerText(),/first/,`${q.t}: asks for every answer first`);
  if(q.t==='punnett'){
   const cells=page.locator('td[data-r]');const n=await cells.count();assert.equal(n,q.g1.length*q.g2.length);
   for(let i=0;i<n;i++){const td=cells.nth(i),r=+await td.getAttribute('data-r'),c=+await td.getAttribute('data-c'),want=q.g1[r]+q.g2[c];
    if(q.opts){const right=q.opts.find(o=>key(o)===key(want)),other=q.opts.find(o=>o!==right);await td.locator('select').selectOption(wrong&&i===0?other:right);}
    else await td.locator('input').fill(wrong&&i===0?'zz':[...want].reverse().join(''));}
  }else{
   const ans=gaps(q.t==='flow'?q.steps:q.rows.flat());const els=page.locator('.fgap');assert.equal(await els.count(),ans.length);
   for(let i=0;i<ans.length;i++){const el=els.nth(i),a=ans[i];
    if(a[0]==='#')await el.fill(wrong&&i===0?String(+a.slice(1)*2+1):a.slice(1));
    else{const opts=await el.locator('option').evaluateAll(o=>o.map(x=>x.value).filter(Boolean));assert(opts.includes(a),`${a} is offered`);
     await el.selectOption(wrong&&i===0?opts.find(o=>o!==a):a);}}
  }
  if(!wrong){await page.addScriptTag({content:axe.source});const res=await page.evaluate(async()=>(await axe.run('#qf',{rules:{'color-contrast':{enabled:false}}})).violations.map(v=>v.id));assert.deepEqual(res,[],`${q.t} axe`);}
  await page.locator('#act').click();
  const fb=page.locator('#fb');await fb.waitFor();const text=await fb.innerText();
  if(wrong)assert.match(text,/of \d+ (boxes|gaps) correct/,`${q.t} wrong answer marked wrong`);else assert.match(text,/Correct/,`${q.t} right answer marked right`);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),375,`${q.q}: no sideways scroll`);
  if(!wrong&&process.env.SHOTS)await page.screenshot({path:`${process.env.SHOTS}/${f.concept}-${q.t}.png`,fullPage:true});
  assert.deepEqual(errors,[]);await page.close();
 }
 console.log(`New formats: ${found.length} Punnett, flow and table questions marked right and wrong; axe clean at 375 px.`);
}finally{await browser.close();server.close();}
