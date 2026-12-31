import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
import {existsSync} from 'node:fs';
const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
const browser=await chromium.launch(systemChromium?{executablePath:'/usr/bin/chromium'}:{});
try{for(const width of [295,320,390,768,1280])for(const colorScheme of ['light','dark']){
const p=await browser.newPage({viewport:{width,height:1000},colorScheme,reducedMotion:'reduce'});await p.addInitScript(()=>window.name='kstest');await p.goto(base+'/gcse/');
const count=await p.evaluate(()=>window.__k.ev(`var found=[];Object.keys(DATA).forEach(t=>(DATA[t].concepts||[]).forEach(c=>(c.qs||[]).forEach(q=>{if(['rateGraph','gasCurve','rateTwo'].includes(q.fig)&&q.t!=='short')found.push([t,c,q])})));found.length`));assert.equal(count,9);
for(let i=0;i<count;i++){
const q=await p.evaluate(i=>window.__k.ev(`var found=[];Object.keys(DATA).forEach(t=>(DATA[t].concepts||[]).forEach(c=>(c.qs||[]).forEach(q=>{if(['rateGraph','gasCurve','rateTwo'].includes(q.fig)&&q.t!=='short')found.push([t,c,q])})));var [t,c,q]=found[${i}];startLesson(t,c);L.queue=[q,DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();L.cur.q`),i);
assert.equal(await p.locator('#act').evaluate(b=>getComputedStyle(b.closest('.actions')).position),'static','Question controls follow the graph and answers');
const caption=p.locator('.gcse-graph-caption');assert.equal(await caption.isVisible(),false,'the axis names are on the graph, so they are not repeated under it');assert.deepEqual(await caption.locator('span').allTextContents(),[q.fig==='gasCurve'?'Horizontal axis: Time (minutes)':'Horizontal axis: Time (s)','Vertical axis: Volume of gas (cm³)']);
const svg=p.locator('figure.fig svg');await svg.scrollIntoViewIfNeeded();
const metrics=await svg.evaluate(s=>{const r=s.getBoundingClientRect();return {min:Math.min(...[...s.querySelectorAll('text')].map(t=>parseFloat(getComputedStyle(t).fontSize)*Math.hypot(t.getScreenCTM().a,t.getScreenCTM().b))),inside:[...s.querySelectorAll('text')].filter(t=>t.getClientRects().length).every(t=>{const b=t.getBoundingClientRect();return b.left>=r.left-.5&&b.right<=r.right+.5&&b.top>=r.top-.5&&b.bottom<=r.bottom+.5}),reflow:document.documentElement.scrollWidth<=innerWidth+2}});assert.ok(metrics.inside&&metrics.reflow,JSON.stringify({width,colorScheme,i,...metrics}));
const scale=svg.locator('.rate-graph-scale text');
assert.equal(await scale.count(),q.fig==='gasCurve'?11:14);
assert.ok(await scale.evaluateAll(labels=>labels.every(t=>parseFloat(getComputedStyle(t).fontSize)*t.getScreenCTM().a>=14)), 'Readable numerical scales');
if(q.fig==='rateTwo'){
 const labels=svg.locator('.rate-series-label');
 assert.deepEqual(await labels.allTextContents(),['Experiment 1','Experiment 2']);
 assert.ok(await labels.evaluateAll(es=>es.every(e=>parseFloat(getComputedStyle(e).fontSize)*e.getScreenCTM().a>=14)));
 const table=p.locator('figure.fig details');await table.locator('summary').press('Enter');
 assert.deepEqual(await table.locator('tbody tr').last().locator('th,td').allTextContents(),['100','60','60']);
 await table.locator('summary').press('Enter');
}
if(width<=390){const readable=await caption.evaluate(e=>{const r=e.getBoundingClientRect();return [...e.querySelectorAll('span')].every(s=>{const b=s.getBoundingClientRect();return parseFloat(getComputedStyle(s).fontSize)>=14&&b.left>=r.left-.5&&b.right<=r.right+.5})});assert.ok(readable,'Axis captions readable and inside figure');}
if(q.t==='tap'){
if(width<=390){
 const origin=await p.locator('.tgt[data-k="0"]').boundingBox();
 const zeros=await scale.filter({hasText:/^0$/}).evaluateAll(es=>es.map(e=>e.getBoundingClientRect().toJSON()));
 assert.equal(zeros.length,2);
 assert.ok(zeros.every(r=>r.right<origin.x||r.top>origin.y+origin.height),'Scale zeros clear of origin ring');
}
const targets=await p.locator('.tapwrap .tgt').evaluateAll(es=>es.map(e=>{const r=e.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}}));const marks=await svg.locator('path.f-ink').evaluateAll(es=>es.map(e=>{const r=e.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}}));assert.equal(targets.length,6);for(let k=0;k<6;k++)assert.ok(Math.hypot(targets[k].x-marks[k].x,targets[k].y-marks[k].y)<1);await p.locator(`.tgt[data-k="${q.a}"]`).focus();await p.keyboard.press('Space');
}else if(q.t==='num')await p.locator('#numin').fill(String(q.a));else if(q.t==='two'){await p.locator(`#p1 input[value="${q.a}"]`).press('Space');await p.locator('#act').press('Enter');await p.locator(`#p2 input[value="${q.a2}"]`).press('Space');}else{await p.locator(`.opt[data-i="${q.a}"]`).focus();await p.keyboard.press('Space');}
if(await p.locator('#act').isEnabled()){await p.locator('#act').focus();await p.keyboard.press('Enter');}assert.match(await p.locator('#fb').innerText(),/Correct/i);
}await p.close();}
console.log('GCSE rate graph: nine assessment uses at five widths/two themes, readable scales and narrow captions, unchanged tap alignment and keyboard feedback passed.');
}finally{await browser.close();await new Promise(r=>server.close(r))}
