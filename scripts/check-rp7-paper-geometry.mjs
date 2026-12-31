import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? {executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH} : {})});
try {
 const page=await browser.newPage({viewport:{width:1200,height:900}});
 await page.goto(base+'/alevel/chromatography/');
 await page.locator('input[name=prediction][value=no]').check();
 await page.locator('#cstart').click();
 await page.waitForFunction(()=>document.querySelector('#cstate').textContent==='Running');
 await page.waitForFunction(()=>parseFloat(document.querySelector('#cfront').textContent)>40);
 const geometry=()=>page.locator('#csvg .c-paper').evaluate(el=>{const m=el.getCTM();return {a:m.a,d:m.d,w:+el.getAttribute('width'),h:+el.getAttribute('height'),rig:el.closest('#crig').getAttribute('transform')};});
 const before=await geometry();
 await page.locator('#cremove').click();
 const frames=[];
 for(let i=0;i<4;i++){await page.waitForTimeout(220);frames.push(await geometry());}
 await page.waitForFunction(()=>document.querySelector('#cstate').textContent==='Removed');
 const after=await geometry();
 for(const p of [...frames,after]){assert.equal(p.a,before.a);assert.equal(p.d,before.d);assert.equal(p.w,40);assert.equal(p.h,240);} assert.notEqual(after.rig,before.rig); assert(frames.some(p=>p.rig!==before.rig && p.rig!==after.rig));
 await page.locator('#cmark').click();
 const dims=await page.locator('#msvg .c-paper').evaluate(el=>[...['width','height','y'].map(a=>+el.getAttribute(a))]);assert.deepEqual(dims,[50,300,30]);
 const measured=await page.locator('#msvg').evaluate(svg=>({origin:+svg.querySelector('.c-pencil').getAttribute('y1'), front:+svg.querySelectorAll('.c-pencil')[1].getAttribute('y1'), spots:[...svg.querySelectorAll('ellipse:not(.c-outline)')].map(e=>+e.getAttribute('cy'))}));
 const run=await page.evaluate(()=>JSON.parse(localStorage.getItem('kst-rp7-v2')).cRuns.at(-1));
 assert.equal((330-measured.origin)/2.5,20);
 assert.equal((measured.origin-measured.front)/2.5,run.front);
 assert.deepEqual(measured.spots,run.spots.filter(s=>s.visible).map(s=>280-s.d*2.5));
 await page.getByText('More simulation questions and saved work',{exact:true}).click();
 await page.getByRole('button',{name:'Compare Paired examples'}).click();
 for (const answer of [
  'The Rf is similar; the longer run separates these spots.',
  'Compare matched solvents and paper: partitioning affects Rf.',
  'B has a stronger chlorophyll b spot in these model specimens.',
  "In this model, poor solubility limits the red pigment's movement."
 ]) {
  await page.locator('.otext').getByText(answer,{exact:true}).click();
  await page.getByRole('button',{name:'Check',exact:true}).click();
  await page.getByRole('button',{name:'Next task'}).click();
 }
 const examples=page.locator('#p-task .pcard svg');
 assert.equal(await examples.count(),2);
 for (const [i,mm] of [67,64].entries()) {
  const plotted=await examples.nth(i).evaluate(svg=>({origin:+svg.querySelector('.c-pencil').getAttribute('y1'),guide:+svg.querySelector('.c-guide').getAttribute('y1'),centre:+svg.querySelectorAll('ellipse')[1].getAttribute('cy')}));
  assert.ok(Math.abs((plotted.origin-plotted.guide)/1.6-mm)<0.01,`Example ${i+1} guide must match its labelled distance`);
  if (i===1) assert.ok(Math.abs(plotted.guide-plotted.centre)<0.3,'Centre guide must meet the xanthophyll spot');
 }
 console.log('Paper geometry and comparison measurement guides verified.');
} finally {await browser.close();server.close();}
