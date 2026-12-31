// A number stays with its unit (docs/visual-conventions.md, "Numbers and units"; owner decision, 19 December 2026).
// assets/units-together.js wraps "190 µmol/L", "60–110 µmol/L", "37 °C" and similar in a span that cannot break across
// lines. This check proves it on its own cases, on content added after the page loads, at narrow widths against a control
// that is allowed to break, and on two real Human Biology questions. check-site.mjs requires the script on every page.
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const site=await servePublic();
const browser=await chromium.launch({executablePath:!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined});
const plain=text=>text.replace(/\u00a0/g,' ').replace(/\u2060/g,'');
try{
 // A value can overflow a narrow card without overflowing the viewport. It
 // should wrap only when the complete value cannot fit that card.
 const cardPage=await browser.newPage({viewport:{width:390,height:800}});
 await cardPage.setContent(`<base href="${site.base}/"><div class="exam-traps" id="narrow" style="width:240px;font:32px sans-serif">520 beats per minute</div><div class="exam-traps" id="wide" style="width:360px;font:16px sans-serif">75 beats per minute</div><div class="exam-traps" id="zoom" style="width:240px;font:1rem sans-serif">520 beats per minute</div><script src="/assets/units-together.js"></script>`);
 await cardPage.waitForFunction(()=>document.querySelector('#narrow .units-together')&&document.querySelector('#wide .units-together'));
 await cardPage.waitForTimeout(200);
 const cards=await cardPage.evaluate(()=>Object.fromEntries(['narrow','wide'].map(id=>{const el=document.getElementById(id),u=el.querySelector('.units-together');return [id,{width:el.clientWidth,scroll:el.scrollWidth,white:getComputedStyle(u).whiteSpace}]})));
 assert(cards.narrow.scroll<=cards.narrow.width+1,'An oversized value must not overflow its exam card');
 assert.equal(cards.wide.white,'nowrap','A value that fits remains together');
 assert.equal(await cardPage.locator('#zoom .units-together').evaluate(el=>getComputedStyle(el).whiteSpace),'nowrap');
 await cardPage.evaluate(()=>{document.documentElement.style.fontSize='200%';});
 await cardPage.waitForFunction(()=>{const el=document.getElementById('zoom');return el.scrollWidth<=el.clientWidth+1;},{},{timeout:3000});
 assert.equal(await cardPage.locator('#zoom .units-together').evaluate(el=>getComputedStyle(el).whiteSpace),'normal','The safety valve follows text-size changes');
 await cardPage.close();
 const page=await browser.newPage({viewport:{width:390,height:844}});
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto(site.base+'/');
 await page.waitForFunction(()=>window.NarajosUnitsTogether);

 // 1. What is joined, and what is left alone. The text itself never changes.
 const cases=[
  ['A patient had 190 µmol/L and then 95 µmol/L.',['190 µmol/L','95 µmol/L']],
  ['The reference range is 60–110 µmol/L.',['60–110 µmol/L']],
  ['Peak flow was 430 L/min, blood pressure 165/100 mmHg and temperature 37 °C.',['430 L/min','165/100 mmHg','37 °C']],
  ['It took 2 hours and 15 min, and 95 % of the cells survived.',['2 hours','15 min','95 %']],
  ['Kidney function was 90 mL/min/1.73 m² or higher, from 1,190 µmol/L.',['90 mL/min/1.73 m²','1,190 µmol/L']],
  ['Already joined: 190\u00a0µmol/L and 60–\u2060110\u00a0µmol/L.',['190\u00a0µmol/L','60–\u2060110\u00a0µmol/L']],
  // Compound units, units with exponents and spelled-out units are joined whole (GCSE, A-level and catch-up wording).
  ['Gravity is 9.8 N/kg or 9.8 m/s², density 2 g/cm³, latent heat 334,000 J/kg and energy 20 kJ/mol.',['9.8 N/kg','9.8 m/s²','2 g/cm³','334,000 J/kg','20 kJ/mol']],
  ['It made 3 cm³ s⁻¹ at 0.5 mol dm⁻³, or 4.2 µL g⁻¹ min⁻¹, or 3 U mg⁻¹, or 10 U/L.',['3 cm³ s⁻¹','0.5 mol dm⁻³','4.2 µL g⁻¹ min⁻¹','3 U mg⁻¹','10 U/L']],
  ['It was 24 centimetres, 3 grams, 5 newtons, 0 degrees Celsius, 75 beats per minute and 50 percentage points.',['24 centimetres','3 grams','5 newtons','0 degrees Celsius','75 beats per minute','50 percentage points']],
  ['The band was 70 bp (2.5 × 10⁶ bp), the reading 5.2 ± 0.3 mm, 48 Bq, 1 mm per hour and 20 arbitrary units.',['70 bp','2.5 × 10⁶ bp','5.2 ± 0.3 mm','48 Bq','1 mm per hour','20 arbitrary units']],
  ['A 30 Ω resistor, 500 lux, 18 breaths/min, 20 pixels and an angle of 45 degrees.',['30 Ω','500 lux','18 breaths/min','20 pixels','45 degrees']],
  ['The map has 25 hectares of rough grass, and 1 hectare is a square 100 m by 100 m.',['25 hectares','1 hectare','100 m','100 m']],
  ['Relative atomic masses: N = 14, H = 1, Cl = 35.5, O = 16 and v = 5 m/s.',['N = 14','H = 1','Cl = 35.5','O = 16','v = 5 m/s']],
  ['Left alone: 10 men, 3 samples, 2 groups, version 2 of the form, room 12, 5 mgs, 3 Unit tests, Level 3 and H2O.',[]]
 ];
 const joined=await page.evaluate(async cases=>{
  const boxes=cases.map(([text])=>{const p=document.createElement('p');p.setAttribute('data-no-frac','');p.textContent=text;document.body.append(p);return p;});
  const skipped=document.createElement('div');
  skipped.innerHTML='<textarea>190 µmol/L</textarea><code>190 µmol/L</code><div data-units-together="off">190 µmol/L</div><svg width="10" height="10"><text>190 µmol/L</text></svg>';
  document.body.append(skipped);
  await new Promise(done=>setTimeout(done,150));
  return {
   rows:boxes.map(p=>({text:p.textContent,spans:[...p.querySelectorAll('span.units-together')].map(s=>s.textContent)})),
   skipped:skipped.querySelectorAll('.units-together').length
  };
 },cases);
 joined.rows.forEach((row,i)=>{
  assert.equal(row.text,cases[i][0],'The words on the page must not change: '+cases[i][0]);
  assert.deepEqual(row.spans,cases[i][1],'Joined values differ for: '+cases[i][0]);
 });
 assert.equal(joined.skipped,0,'Text areas, code, opted-out blocks and SVG text must be left alone');

 // 1b. Inside a flex row (answer options are laid out that way) the sentence must lay out exactly as it does without the
 // script: loose text next to the joined span would become separate items, with the row's gap and a lost space.
 const flex=await page.evaluate(async()=>{
  const make=off=>{const l=document.createElement('label');l.style.cssText='display:inline-flex;gap:12px;font:17px sans-serif';if(off)l.setAttribute('data-units-together','off');l.textContent='It stays at 5 cm³ per minute.';document.body.append(l);return l;};
  const treated=make(false),control=make(true);
  await new Promise(done=>setTimeout(done,150));
  return {treated:treated.getBoundingClientRect().width,control:control.getBoundingClientRect().width,spans:treated.querySelectorAll('span.units-together').length,items:treated.childNodes.length};
 });
 assert.equal(flex.spans,1,'The pair in a flex row is joined');
 assert.equal(flex.items,1,'The text in a flex row stays one item');
 assert(Math.abs(flex.treated-flex.control)<0.5,'A flex row must lay out the same with and without the script ('+flex.treated+' against '+flex.control+')');

 // 1c. Exponents the page draws as <sup> elements ("mol dm^-3" becomes "mol dm<sup>−3</sup>"): the number, the units and the
 // exponent are joined across the element. In a flex or grid box that is not done (it would split the row into items).
 const sups=[
  ['<p>A 10 mmol dm<sup>−3</sup> glucose solution and 4 mol dm<sup>-3</sup> s<sup>-1</sup> too.</p>',['10 mmol dm−3','4 mol dm-3 s-1']],
  ['<p>Radius 1 × 10<sup>−10</sup> m, and 1 nm = 10<sup>−9</sup> m, rate 5 m<sup>2</sup>.</p>',['1 × 10−10 m','1 nm','10−9 m','5 m2']],
  ['<p>Aluminium has A<sub>r</sub> = 27 and M<sub>r</sub> of 102.</p>',[' = 27']],
  ['<p>Left alone: Mg<sup>2+</sup>, vitamin B<sup>12</sup>, 3 groups<sup>2</sup> and 10<sup>3</sup> cells.</p>',[]],
  ['<label style="display:flex">Mass 10 mmol dm<sup>−3</sup> end</label>',['10 mmol']]
 ];
 const supRows=await page.evaluate(async sups=>{
  const boxes=sups.map(([html])=>{const d=document.createElement('div');d.setAttribute('data-no-frac','');d.innerHTML=html;document.body.append(d);return d;});
  await new Promise(done=>setTimeout(done,150));
  return boxes.map(d=>({text:d.textContent,spans:[...d.querySelectorAll('span.units-together')].map(s=>s.textContent)}));
 },sups);
 supRows.forEach((row,i)=>assert.deepEqual(row.spans,sups[i][1],'Joined values differ for: '+sups[i][0]));

 // 2. Content added after load (lessons, questions and feedback are drawn by script) and text changed in place.
 const later=await page.evaluate(async()=>{
  const box=document.createElement('div');document.body.append(box);
  box.innerHTML='<p>New feedback: the value was 120 mmHg.</p>';
  const note=document.createElement('p');note.textContent='Nothing yet.';box.append(note);
  await new Promise(done=>setTimeout(done,100));
  note.firstChild.nodeValue='Now 6 mm across.';
  await new Promise(done=>setTimeout(done,100));
  return [...box.querySelectorAll('span.units-together')].map(s=>s.textContent);
 });
 assert.deepEqual(later,['120 mmHg','6 mm'],'Values added or changed after the page loads must be joined');

 // 3. At narrow widths a value never splits, while the same text with the script switched off does (so the test can fail).
 const widths=[];for(let w=110;w<=400;w+=7)widths.push(w);
 const split=await page.evaluate(async widths=>{
  const sentence='The level was 190 µmol/L in one patient, 95 µmol/L in another and 60–110 µmol/L in the lab range, with 37 °C, 430 L/min and 165/100 mmHg, then 9.8 m/s², 3 cm³ s⁻¹, 0 degrees Celsius and 20 kJ/mol.';
  const make=off=>{const d=document.createElement('div');if(off)d.setAttribute('data-units-together','off');d.style.cssText='font:17px sans-serif';d.textContent=sentence;document.body.append(d);return d;};
  const treated=make(false),control=make(true);
  await new Promise(done=>setTimeout(done,150));
  const values=['190 µmol/L','95 µmol/L','60–110 µmol/L','37 °C','430 L/min','165/100 mmHg','9.8 m/s²','3 cm³ s⁻¹','0 degrees Celsius','20 kJ/mol'];
  const lineBreaks=(box,value)=>{ // true when the value starts on one line and ends on another
   const walker=document.createTreeWalker(box,4);let node,offset=0,found=false;
   const nodes=[];while((node=walker.nextNode()))nodes.push(node);
   const text=nodes.map(n=>n.nodeValue).join('');const at=text.indexOf(value);
   const locate=position=>{let left=position;for(const n of nodes){if(left<n.nodeValue.length)return [n,left];left-=n.nodeValue.length;}return null;};
   const a=locate(at),b=locate(at+value.length-1);
   const rect=([n,o])=>{const r=document.createRange();r.setStart(n,o);r.setEnd(n,o+1);return r.getClientRects()[0];};
   return Math.abs(rect(a).top-rect(b).top)>3;
  };
  let treatedSplits=0,controlSplits=0;
  for(const w of widths){treated.style.width=control.style.width=w+'px';
   for(const v of values){if(lineBreaks(treated,v))treatedSplits++;if(lineBreaks(control,v))controlSplits++;}}
  return {treatedSplits,controlSplits};
 },widths);
 assert(split.controlSplits>0,'The control should split a value at some narrow width, otherwise this test proves nothing');
 assert.equal(split.treatedSplits,0,'A joined value must never split across lines');

 // 4. Real Human Biology questions: one written with ordinary spaces in its data, one that may carry non-breaking characters.
 // Each is opened as a one-question session (the same stored session the Challenge page itself writes).
 for(const [id,unit,area,expected] of [
  ['xp-f171-compare-range','f171',4,['190 µmol/L','95 µmol/L','60–110 µmol/L']],
  ['error-f171-peakflow','f171',4,['430 L/min']]
 ]){
  await page.goto(site.base+'/human-biology/');
  await page.evaluate(([id,unit,area])=>localStorage.setItem('narajos-human-challenge-v2-session',JSON.stringify({unit,scope:'a'+area,route:'challenge/'+unit+'/a'+area,queue:[id],index:0,first:{},correctFirst:0,guidedFirst:0,phase:'ask',answers:{},retries:{},hintsUsed:{},quickCheckIds:{},quickCheckLinks:{},quickChecksPassed:0,quickChecksSeen:0,complete:false,started:Date.now()})),[id,unit,area]);
  await page.goto(site.base+'/human-biology/#challenge/'+unit+'/a'+area);
  await page.reload();
  await page.waitForFunction(values=>{
   const joined=[...document.querySelectorAll('main span.units-together')].map(s=>s.textContent.replace(/\u00a0/g,' ').replace(/\u2060/g,''));
   return values.every(v=>joined.includes(v));
  },expected,{timeout:8000}).catch(()=>{});
  const found=(await page.locator('main span.units-together').allTextContents()).map(plain);
  for(const value of expected)assert(found.includes(value),id+' should show "'+value+'" joined; found '+JSON.stringify(found));
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+' should not scroll sideways at 390 px');
 }
 // 4. Safety valve: a pair that cannot fit must not make the page scroll sideways, and a box that scrolls by itself keeps its pairs joined.
 await page.setViewportSize({width:110,height:600});
 await page.goto(site.base+'/');
 await page.waitForFunction(()=>window.NarajosUnitsTogether);
 await page.evaluate(()=>{
  document.body.innerHTML='<main style="font:16px sans-serif"><button id="tight" style="padding:0 28px;margin:0">Value 190 µmol/L</button>'+
   '<div id="scroller" style="overflow-x:auto;width:70px"><p style="margin:0">Range 60–110 µmol/L</p></div></main>';
 });
 await page.waitForFunction(()=>document.querySelectorAll('span.units-together').length===2);
 await page.waitForFunction(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1,null,{timeout:4000});
 const valve=await page.evaluate(()=>({
  tight:document.querySelector('#tight span.units-together').hasAttribute('data-units-relaxed'),
  scroller:document.querySelector('#scroller span.units-together').hasAttribute('data-units-relaxed')
 }));
 assert.equal(valve.tight,true,'A pair that makes the page scroll sideways should be allowed to wrap');
 assert.equal(valve.scroller,false,'A pair inside a box that scrolls by itself stays joined');
 await page.setViewportSize({width:390,height:600});
 await page.waitForFunction(()=>!document.querySelector('[data-units-relaxed]'),null,{timeout:4000});
 assert.deepEqual(errors,[],'No script errors');
 console.log('Number-and-unit checks passed: '+cases.length+' wording cases, skipped areas, a flex row, exponents in sup tags, late content, '+widths.length+' narrow widths against a control ('+split.controlSplits+' splits without the script, 0 with it), two real questions, and the overflow safety valve.');
}finally{
 await browser.close();
 await site.server.close();
}
