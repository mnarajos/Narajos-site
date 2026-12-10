// Punnett-square and plot-the-graph questions: every one in the A-level bank marks a right answer
// correct and a wrong answer wrong, at phone width, by tap and by keyboard, with no axe violations.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';

const html=readFileSync('public/alevel/index.html','utf8');
const found=[];let topic=null,concept=null;
for(const line of html.split('\n')){
 const t=line.match(/^DATA\.(\w+)=\{/);if(t)topic=t[1];
 const c=line.match(/^ \{id:"([^"]+)"/);if(c)concept=c[1];
 const s=line.trim();if(/^\{"t":"(punnett|plot)"/.test(s))found.push({topic,concept,q:JSON.parse(s.replace(/,$/,''))});
}
assert(found.some(x=>x.q.t==='punnett')&&found.some(x=>x.q.t==='plot'),'bank has both new formats');
for(const {q} of found){
 if(q.t==='punnett'){assert(q.g1.length&&q.g2.length);}
 else{for(const [x,y] of q.pts){
  assert(x>=q.x.min&&x<=q.x.max&&y>=q.y.min&&y<=q.y.max,`${q.q}: point inside the axes`);
  const steps=(y-q.y.min)/q.y.snap;assert(Math.abs(steps-Math.round(steps))<1e-6,`${q.q}: ${y} sits on the snap grid`);}}
}
const inject=f=>`;(function(){var c=DATA[${JSON.stringify(f.topic)}].concepts.find(function(x){return x.id===${JSON.stringify(f.concept)}});c.qs=c.qs.filter(function(x){return x.q===${JSON.stringify(f.q.q)}});})();\n`;
function served(f){const at=html.search(/\nDATA\.p3w=\{/)+1,rest=html.slice(at),m=/\n(function |var |const |let |\(function|window|document)/.exec(rest),pos=at+m.index+1;return html.slice(0,pos)+inject(f)+html.slice(pos);}
const {server,base}=await servePublic();
const browser=await chromium.launch();
try{
 for(const f of found)for(const wrong of [false,true]){
  const page=await browser.newPage({viewport:{width:375,height:800}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/alevel/',r=>r.fulfill({body:served(f),contentType:'text/html'}));
  await page.goto(`${base}/alevel/#lesson-${f.topic}-${f.concept}`);
  await page.locator('#qf, #go').first().waitFor();if(!await page.locator('#qf').count())await page.locator('#go').click();
  await page.locator('#qf').waitFor();
  const q=f.q;
  if(q.t==='punnett'){
   await page.locator('#act').click();assert.match(await page.locator('#msg').innerText(),/every box/);
   const cells=page.locator('td[data-r]');const n=await cells.count();assert.equal(n,q.g1.length*q.g2.length);
   for(let i=0;i<n;i++){const td=cells.nth(i),r=+await td.getAttribute('data-r'),c=+await td.getAttribute('data-c');
    const v=wrong&&i===0?'zz':(q.g1[r]+q.g2[c]).split('').reverse().join('');await td.locator('input').fill(v);}
  }else{
   await page.locator('#act').click();assert.match(await page.locator('#msg').innerText(),/every value/);
   for(let k=0;k<q.pts.length;k++){const [x,y]=q.pts[k],yy=wrong&&k===0?Math.min(q.y.max,y+q.y.step):y;
    if(k%2===0){const pos=await page.evaluate(({x,yy,q})=>{const svg=document.querySelector('#plotsvg'),W=320,H=250,l=46,r=12,t=12,b=40;
      const p=svg.createSVGPoint();p.x=l+(x-q.x.min)/(q.x.max-q.x.min)*(W-l-r);p.y=H-b-(yy-q.y.min)/(q.y.max-q.y.min)*(H-t-b);
      let m=p.matrixTransform(svg.getScreenCTM());window.scrollBy(0,m.y-250);m=p.matrixTransform(svg.getScreenCTM());return {x:m.x,y:m.y};},{x,yy,q});
     await page.mouse.click(pos.x,pos.y);}
    else{await page.locator(`#plotsvg .col[data-k="${k}"]`).focus();const steps=Math.round((yy-q.y.min)/q.y.snap);for(let i=0;i<=steps;i++)await page.keyboard.press('ArrowUp');
     assert.equal(+await page.locator(`#plotsvg .col[data-k="${k}"]`).getAttribute('aria-valuenow'),+yy.toFixed(6),'keyboard value');}}
  }
  if(!wrong){await page.addScriptTag({content:axe.source});const res=await page.evaluate(async()=>(await axe.run('#qf',{rules:{'color-contrast':{enabled:false}}})).violations.map(v=>v.id));assert.deepEqual(res,[],`${q.t} axe`);}
  await page.locator('#act').click();
  const fb=page.locator('#fb');await fb.waitFor();const text=await fb.innerText();
  if(wrong)assert.match(text,/of \d+ (boxes|crosses) correct/,`${q.t} wrong answer marked wrong`);else assert.match(text,/Correct/,`${q.t} right answer marked right`);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),375,'no sideways scroll');
  assert.deepEqual(errors,[]);await page.close();
 }
 console.log(`Punnett and plot: ${found.length} questions marked right and wrong by tap and keyboard; axe clean at 375 px.`);
}finally{await browser.close();server.close();}
