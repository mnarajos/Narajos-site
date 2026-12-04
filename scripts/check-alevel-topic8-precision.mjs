import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
import {findQuestion,checkQuestionReturns} from './alevel-pairs-route-checks.mjs';

// Assert the original question positions and keyed answers as well as every
// corrected distractor and explanation, independent of the shuffled UI order.
const source=readFileSync('public/alevel/index.html','utf8');
function section(start,end){
 const from=source.indexOf(`{id:"${start}"`),to=source.indexOf(`{id:"${end}"`,from);
 assert(from>=0&&to>from,`${start} source section exists`);
 return source.slice(from,to);
}
function questions(start,end){return section(start,end).split('\n').map(x=>x.trim()).filter(x=>x.startsWith('{"t":')).map(x=>JSON.parse(x.replace(/,$/,'')));}
const fragments=questions('fragments','invivo'),invivo=questions('invivo','probes');
const fingerprint=questions('fingerprint','traps8'),ctx=questions('ctx8','pass8');
assert.equal(fragments.length,13);assert.equal(invivo.length,10);assert.equal(fingerprint.length,10);assert.equal(ctx.length,12);
assert.match(section('fragments','invivo'),/DNA polymerase<\/b> extend the primers at their 3′ ends/i);
assert.match(section('invivo','probes'),/marker genes<\/b> can help identify cells carrying a vector.*depending on their design.*additional insert-specific check/is);
assert.match(invivo[1].q,/Put these in order.*human insulin/i);
assert.deepEqual(invivo[1].items.slice(-2),['Mix the plasmid mixture with bacteria (transformation)','Use marker genes to identify transformed bacteria and check for the insulin gene']);
assert.match(invivo[1].why,/marker can identify cells carrying a vector.*check for the desired insert/is);
const marker=invivo[3],plate=invivo[7],primer=ctx[4],band=fingerprint[7];
for(const q of [marker,plate,primer,band]){assert.equal(q.t,'mcq');assert.equal(q.a,0);assert.equal(q.opts.length,4);assert.equal(q.fb.length,4);assert.equal(q.fb[0],null);assert(q.fb.slice(1).every(Boolean),'each distractor has feedback');}
assert.match(marker.opts[marker.a],/cells with the plasmid/i);
assert.match(marker.why,/does not by itself establish.*desired insert/is);
assert.match(marker.fb[1],/ligase/i);
assert.match(marker.fb[2],/does not make every host cell divide faster/i);
assert.match(marker.fb[3],/restriction endonuclease/i);
assert.match(plate.q,/susceptible.*no new resistant mutants or contamination/i);
assert.equal(plate.opts[plate.a],'These bacteria took up the plasmid');
assert.match(plate.fb[1],/without the gene.*insert-specific check/i);
assert.match(plate.fb[2],/mutations can arise.*excluded/i);
assert.match(plate.fb[3],/under these assumptions.*without the plasmid/i);
assert.match(plate.why,/plasmid uptake.*does not establish.*desired gene/is);
assert.match(primer.opts[primer.a],/copying towards the target on opposite strands/i);
assert.match(primer.why,/opposite template strands.*3′ end of each primer.*5′ to 3′ towards the target/is);
assert.doesNotMatch(primer.why,/3′ end of one strand/i);
assert.match(primer.fb[1],/DNA polymerase joins nucleotides.*heating separates/i);
assert.match(primer.fb[2],/both primers bind DNA templates, not mRNA/i);
assert.match(primer.fb[3],/do not simply double the speed/i);
assert.equal(primer.teaching,'#catchup-a8-fragments');
assert.match(band.q,/autosomal nuclear DNA.*inherited allele.*accurate detection.*no new mutation/is);
assert.equal(band.opts[band.a],'The biological father');
assert.match(band.fb[1],/new mutation.*matching neither parent.*excluded/i);
assert.match(band.fb[2],/autosomal nuclear DNA.*not mitochondrial/i);
assert.match(band.fb[3],/probe binds to existing DNA.*does not create/i);
assert.match(band.why,/in this model.*real test.*mutation or a technical issue/is);

const {server,base}=await servePublic();
const browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
const app=base+'/alevel/';const errors=[];
const fontCSS=[600,700].map(weight=>`@font-face{font-family:Poppins;src:url(data:font/woff2;base64,${readFileSync(`scripts/fixtures/poppins/Poppins-${weight}-latin.woff2`).toString('base64')}) format('woff2');font-weight:${weight}}`).join('\n');
async function loadFont(page){await page.addStyleTag({content:fontCSS});await page.evaluate(async()=>{await document.fonts.load('700 16px Poppins');await document.fonts.ready;});}
async function reflow(page,label){
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`${label}: page fits viewport`);
 const bad=await page.locator('#qf legend,#qf label,#qf .oitem,#fb').evaluateAll(nodes=>nodes.filter(el=>{
   if(!el.getClientRects().length)return false;
   if(el.clientWidth&&el.scrollWidth>el.clientWidth+2)return true;
   const box=el.getBoundingClientRect(),walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;
   while((n=walk.nextNode())){
    const parent=n.parentElement,style=getComputedStyle(parent);
    if(style.display==='none'||style.visibility==='hidden'||parent.closest('.sr-only'))continue;
    for(const m of n.data.matchAll(/\S+/g)){
      const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);
      for(const rect of r.getClientRects())if(rect.width&&(rect.left < box.left-2 || rect.right > box.right+2 || rect.left < -2 || rect.right > innerWidth+2))return true;
    }
   }
   return false;
 }).map(x=>x.innerText));
 assert.deepEqual(bad,[],`${label}: question, choices and feedback fit their containers`);
}
async function audit(page,label){
 await page.addScriptTag({content:axe.source});
 const issues=await page.evaluate(async()=>(await window.axe.run('#qf',{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(({id,nodes})=>[id,nodes.map(({target})=>target)]));
 assert.deepEqual(issues,[],`${label}: scoped axe`);
}
const cases=[
 {id:'invivo',key:marker,wrong:marker.opts[2],feedback:/does not make every host cell divide faster/i,route:'learn'},
 {id:'invivo',key:plate,wrong:plate.opts[2],feedback:/mutations can arise.*excluded/i,route:'learn'},
 {id:'ctx8',key:primer,wrong:primer.opts[3],feedback:/do not simply double the speed/i,route:'targeted'},
 {id:'fingerprint',key:band,wrong:band.opts[1],feedback:/new mutation.*matching neither parent.*excluded/i,route:'learn'}
];
async function seek(page,c){
 await page.goto(app);await page.evaluate(()=>{localStorage.clear();sessionStorage.clear();});
 await findQuestion(page,app+`#lesson-a8-${c.id}`,page.locator('#qf legend').filter({hasText:c.key.q}));
}
async function choose(page,text){const opt=page.locator('#qf label.opt').filter({hasText:text}).locator('input');await opt.focus();await page.keyboard.press('Space');assert(await opt.isChecked());return opt;}
async function detour(page,c){
 const link=c.route==='targeted'?page.getByRole('link',{name:'Reteach: PCR',exact:true}):page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Learn',exact:true});
 await link.press('Enter');
 await page.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
}
try{
 for(const width of [320,1280]){
  const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
  page.on('pageerror',e=>errors.push(e.message));
  await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,route=>route.abort());
  try{
   for(const c of cases){
    await seek(page,c);await loadFont(page);
    const option=page.locator('#qf label.opt').filter({hasText:c.wrong}).locator('input');
    await checkQuestionReturns(page,{answer:async()=>{await option.focus();await page.keyboard.press('Space');},readAnswer:()=>option.isChecked(),detours:[()=>detour(page,c)]});
    assert.match(await page.locator('#fb').innerText(),c.feedback);
    await reflow(page,`${c.id} wrong ${width}`);await audit(page,`${c.id} wrong ${width}`);
    await page.screenshot({path:`/tmp/topic8-${c.id}-${cases.indexOf(c)}-${width}.png`,fullPage:true});
    await seek(page,c);const correct=await choose(page,c.key.opts[c.key.a]);
    await page.locator('#act').press('Enter');
    const result=await page.locator('#fb').innerText();
    assert.match(result,/correct|spot on|nailed it|lovely stuff|that’s the one|nicely done/i);
    if(c===cases[0])assert.match(result,/does not by itself establish.*desired insert/is);
    if(c===cases[1])assert.match(result,/plasmid uptake.*does not establish.*desired gene/is);
    if(c===cases[2])assert.match(result,/3′ end of each primer.*5′ to 3′/is);
    if(c===cases[3])assert.match(result,/real test.*mutation or a technical issue/is);
    await detour(page,c);assert(await correct.isChecked());assert.equal(await page.locator('#fb').innerText(),result);
    await reflow(page,`${c.id} correct ${width}`);
   }
   // The existing sequence remains keyboard-orderable and names a separate
   // insert check after selection instead of claiming selection proves it.
   await page.goto(app);await page.evaluate(()=>{localStorage.clear();sessionStorage.clear();});
   await findQuestion(page,app+'#lesson-a8-invivo',page.locator('#qf legend').filter({hasText:invivo[1].q}));
   for(let desired=0;desired<invivo[1].items.length;desired++){
    const text=invivo[1].items[desired];let index=await page.locator('#ord .otext').allInnerTexts().then(a=>a.indexOf(text));
    assert(index>=desired);
    while(index>desired){await page.getByRole('button',{name:'Move up: '+text,exact:true}).press('Enter');index--;}
   }
   assert.deepEqual(await page.locator('#ord .otext').allInnerTexts(),invivo[1].items);
   await page.locator('#act').press('Enter');assert.match(await page.locator('#fb').innerText(),/correct|spot on|nailed it|lovely stuff|that’s the one|nicely done/i);
   assert.match(await page.locator('#fb').innerText(),/marker can identify cells carrying a vector.*check for the desired insert/is);
   await reflow(page,`in vivo order ${width}`);
   await page.screenshot({path:`/tmp/topic8-order-${width}.png`,fullPage:true});
  } finally {await page.close();}
 }
 assert.deepEqual(errors,[],'no browser errors');
 console.log('Topic 8 precision: question positions and keys, distractors, keyboard, scoped axe and 320/1280px teaching returns passed.');
} finally {await browser.close();await new Promise(resolve=>server.close(resolve));}
