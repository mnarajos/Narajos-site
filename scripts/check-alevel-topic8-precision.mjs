import {alevelSource} from './alevel-source.mjs';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
import {findQuestion,checkQuestionReturns} from './alevel-pairs-route-checks.mjs';

// Assert the original question positions and keyed answers as well as every
// corrected distractor and explanation, independent of the shuffled UI order.
const source=alevelSource();
function section(start,end){
 const from=source.indexOf(`{id:"${start}"`),to=source.indexOf(`{id:"${end}"`,from);
 assert(from>=0&&to>from,`${start} source section exists`);
 return source.slice(from,to);
}
function questions(start,end){return section(start,end).split('\n').map(x=>x.trim()).filter(x=>x.startsWith('{"t":')).map(x=>JSON.parse(x.replace(/,$/,'')));}
const fragments=questions('fragments','invivo'),invivo=questions('invivo','probes');
const fingerprint=questions('fingerprint','endtx'),endtx=questions('endtx','linkp2'),ctx=questions('ctx8','pass8');
assert.equal(fragments.length,16);assert.equal(invivo.length,16);assert.equal(fingerprint.length,16);assert.equal(ctx.length,15);assert.equal(endtx.length,10);
assert(readFileSync('public/alevel/catchup-promoter-terminator.js','utf8').includes('href="#catchup-a8-endtx">(beyond spec)</a>'),'terminator caption links to the Beyond Spec lesson');
assert.match(section('fragments','invivo'),/DNA polymerase<\/b> extend the primers at their 3′ ends/i);
assert.match(section('invivo','probes'),/marker genes<\/b> can show which cells.*taken up the vector or gene.*depending on their design.*additional insert-specific check/is);
assert.match(section('fragments','invivo'),/ideal model.*copies doubles each cycle.*Real PCR efficiency can differ/is);
assert.match(section('ctx8','pass8'),/ideal doubling is assumed in PCR.*Real PCR efficiency can differ/is);
const graph=fragments[12],fixedPCR=ctx.filter(q=>q.alt==='c8pcr');
assert.equal(graph.a,0);assert.deepEqual(graph.graphs,['expo','lin','plat','flat']);
assert.match(graph.q,/assume.*doubles in every cycle/i);
assert.match(graph.fb[2],/question assumes doubling.*Real PCR can later level off/i);
assert.match(graph.why,/ideal doubling.*starting copies.*Real PCR efficiency can differ/is);
assert.deepEqual(fixedPCR.map(q=>q.a),[5120,12288]);
for(const q of fixedPCR){assert.match(q.q,/assume.*copies doubles in each PCR cycle/i);assert.match(q.why,/stated doubling/i);}
assert.equal(fixedPCR[0].a,5*2**10);assert.equal(fixedPCR[1].a,3*2**12);
const warmFingerprint=fingerprint[0],gel=fingerprint[3],vntr=fingerprint[4],comparison=fingerprint[8],deletion=fingerprint[9];
assert.equal(warmFingerprint.a,0);assert.match(warmFingerprint.opts[0],/DNA varies between people/i);
assert.match(warmFingerprint.why,/number and frequencies of tested loci.*sample quality/i);
assert.match(section('fingerprint','linkp2'),/comparing several informative loci.*frequencies and sample quality/is);
assert.match(section('fingerprint','linkp2'),/strength of a profile comparison.*loci tested.*quality of the samples/is);
assert.equal(gel.a,1);assert.equal(gel.fig,'gelFig');assert.match(gel.q,/reliably detected.*displayed pattern/i);
assert.match(gel.why,/few matching bands alone do not uniquely identify/i);
assert.equal(vntr.a,0);assert.match(vntr.why,/more informative VNTR loci.*shared profile remains possible/i);
assert.match(vntr.fb[1],/repeat numbers vary.*not because they code for proteins found in blood/i);assert.doesNotMatch(vntr.fb[1],/VNTRs are non-coding/i);
assert.equal(comparison.a,1);assert.equal(comparison.a2,0);assert.equal(comparison.fig,'gelFig');
assert.match(comparison.why,/consistent with matching fragment lengths.*do not establish identity or presence.*sample quality/is);
assert.equal(deletion.a,0);assert.equal(deletion.a2,0);assert.doesNotMatch(deletion.why,/2025/i);

assert.match(invivo[1].q,/Put these in order.*human insulin/i);
assert.deepEqual(invivo[1].items.slice(-2),['Mix the plasmid mixture with bacteria (transformation)','Use a marker to select bacteria carrying the vector, then check for the insulin gene']);
assert.match(invivo[1].why,/marker can identify cells carrying a vector.*check for the desired insert/is);
const marker=invivo[3],plate=invivo[7],primer=ctx[4],band=fingerprint[7];
for(const q of [marker,plate,primer,band]){assert.equal(q.t,'mcq');assert.equal(q.a,0);assert.equal(q.opts.length,4);assert.equal(q.fb.length,4);assert.equal(q.fb[0],null);assert(q.fb.slice(1).every(Boolean),'each distractor has feedback');}
assert.match(marker.opts[marker.a],/cells with the plasmid/i);
assert.match(marker.why,/does not by itself establish.*desired insert/is);
assert.match(marker.fb[1],/ligase/i);
assert.match(marker.fb[2],/does not make every host cell divide faster/i);
assert.match(marker.fb[3],/restriction endonuclease/i);
assert.equal(plate.staticActions,true);assert.match(plate.q,/attempts to insert a human gene into a plasmid carrying ampicillin resistance.*some plasmids may close without the gene/i);
assert.match(plate.q,/susceptible.*no new resistant mutants or contamination.*susceptible bacteria cannot grow beside resistant colonies/is);
assert.equal(plate.opts[plate.a],'These bacteria took up the plasmid');
assert.match(plate.fb[1],/without the gene.*insert-specific check/i);
assert.match(plate.fb[2],/mutations can arise.*excluded/i);
assert.match(plate.fb[3],/under these assumptions.*without the plasmid.*even beside resistant colonies/i);
assert.match(plate.why,/plasmid uptake.*not whether the desired gene.*resistant colonies can break down ampicillin nearby.*susceptible cells to grow/is);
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
// Test-only access to the existing closed-over question generators and shell.
// The shipped source is untouched; real route journeys below still use the UI.
async function installTestHooks(page){
 await page.route('**/alevel/',async route=>{
  const response=await route.fetch();let body=await response.text();
  const marker='if(window.name==="kstest")window.__k=';
  assert(body.includes(marker),'test-hook marker exists');
  const hook=`if(window.name==="kstest")window.__precision={GEN:GEN,getL:()=>L,setL:x=>{L=x},figHTML:figHTML,SKH:SKH,MNEM:MNEM,show:(id,index)=>{var c=DATA.a8.byId[id];startLesson('a8',c);L.queue=[c.qs[index]];L.i=0;L.total=1;L.first=new Map();L.retried=new Set();L.phase='q';showQ();},showGenerated:()=>{var sk=SKILLS.find(s=>s.id==='logs');startSlop(sk);L.lv=2;L.phase='q';var save=Math.random,seq=[.625,0];Math.random=()=>seq.shift();var q;try{q=GEN.logs(false);}finally{Math.random=save;}q.lv=2;L.queue=[q];L.i=0;L.first=new Map();L.retried=new Set();showQ();return {q:q.q,a:q.a};}};`;
  body=body.replace(marker,hook+marker);await route.fulfill({response,body});
 });
 await page.addInitScript(()=>{window.name='kstest';});
}
async function loadFont(page){await page.addStyleTag({content:fontCSS});await page.evaluate(async()=>{await document.fonts.load('700 16px "Source Sans 3"');await document.fonts.ready;});}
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
 {id:'invivo',key:plate,wrong:plate.opts[3],feedback:/without the plasmid cannot grow, even beside resistant colonies/i,route:'learn'},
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
 // Exercise every generated starting-count and cycle combination, including
 // both logarithm difficulty pools, against an independent integer calculation.
 const generated=await browser.newPage();
 try{
  await installTestHooks(generated);await generated.goto(app);
  const result=await generated.evaluate(()=>{
   const api=window.__precision,{GEN,figHTML,SKH,MNEM}=api;
   const oldRandom=Math.random,oldLesson=api.getL();let simple=0,logSimple=0,threshold=0;
   const run=(values,fn)=>{let i=0;Math.random=()=>{if(i>=values.length)throw Error('Unexpected random draw');return values[i++];};try{const q=fn();if(i!==values.length)throw Error('Unused random draw');return q;}finally{Math.random=oldRandom;}};
   const check=q=>{if(!/assume.*copies doubles in each cycle/i.test(q.q)||!/stated doubling/i.test(q.why))throw Error('Missing ideal-model wording: '+q.q);};
   try{
    for(let n=3;n<=10;n++)for(const h of [false,true]){
     const starts=h?[5,10,20,50]:[1];
     for(let i=0;i<starts.length;i++){
      const values=[(n-3+.5)/8];if(h)values.push((i+.5)/4);
      const q=run(values,()=>GEN.pcr(h));check(q);
      if(q.a!==starts[i]*2**n||q.unit!=='copies')throw Error('PCR copy key');simple++;
     }
    }
    for(const level of [1,2])for(let n=4;n<=10;n++){
     api.setL({slop:{id:'logs'},phase:'q',lv:level});
     const q=run([.625,(n-4+.5)/7],()=>GEN.logs(false));check(q);
     if(q.a!==2**n||q.fig!=='dblDNA'||q.unit!=='copies'||q.slip[0]!==2*n||q.slip[1]!==2**(n-1))throw Error('Log copy key');logSimple++;
    }
    for(const level of [3,4,5])for(let c=0;c<3;c++)for(let m=11;m<=99;m++)for(let e=5;e<=9;e++){
     api.setL({slop:{id:'logs'},phase:'q',lv:level});
     const pool=level>=5?(6+.5)/8:(4+.5)/6;
     const q=run([pool,(c+.5)/3,(m-11+.5)/89,(e-5+.5)/5],()=>GEN.logs(true));check(q);
     let copies=BigInt([1,10,100][c]),need=BigInt(m)*10n**BigInt(e-1),n=0;
     while(copies<need){copies*=2n;n++;}
     if(q.a!==n||q.unit!=='cycles')throw Error('Threshold key');threshold++;
    }
    const figure=document.createElement('div');figure.innerHTML=figHTML('dblDNA');
    const alt=figure.querySelector('svg').getAttribute('aria-label'),caption=figure.querySelector('figcaption').textContent;
    const recap=window.ALevelGeneTechniques.render('a8','fragments',2);
    if(!/ideal PCR model.*assuming each cycle doubles.*real efficiency can differ/i.test(alt)||!/ideal doubling.*real PCR efficiency can differ/i.test(caption)||!/perfect doubling.*real reaction efficiency can differ/i.test(recap))throw Error('Figure assumptions');
    if(!/ideal doubling.*real PCR efficiency can differ/i.test(SKH.pcr)||!/PCR copies double each cycle.*real PCR efficiency can differ/i.test(SKH.logs))throw Error('Hint assumptions');
    const mnemonic=MNEM.find(m=>m.s&&m.s.includes('pcr'));if(!/if PCR copies double each cycle.*real PCR efficiency can differ/i.test(mnemonic.m))throw Error('Mnemonic assumption');
    return {simple,logSimple,threshold};
   } finally{Math.random=oldRandom;api.setL(oldLesson);}
  });
  assert.deepEqual(result,{simple:40,logSimple:14,threshold:4005});
 } finally{await generated.close();}
 for(const width of [320,1280]){
  const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
  page.on('pageerror',e=>errors.push(e.message));
  await installTestHooks(page);
  await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,route=>route.abort());
  try{
   for(const c of cases){
    await seek(page,c);await loadFont(page);
    if(c===cases[1]){
     assert.equal(await page.locator('#qf > .actions').evaluate(el=>getComputedStyle(el).position),'static');
     if(width===320){
      await page.evaluate(()=>window.scrollTo(0,0));
      assert.equal(await page.evaluate(()=>{const a=document.querySelector('#qf > .actions').getBoundingClientRect();return [...document.querySelectorAll('#qf label.opt')].some(el=>{const r=el.getBoundingClientRect();return r.top<a.bottom&&r.bottom>a.top&&r.right>a.left&&r.left<a.right;});}),false,'ampicillin choices do not overlap the action bar');
      await page.screenshot({path:'/tmp/topic8-plate-live-fixed-320.png'});
     }
    }
    const option=page.locator('#qf label.opt').filter({hasText:c.wrong}).locator('input');
    await checkQuestionReturns(page,{answer:async()=>{await option.focus();await page.keyboard.press('Space');},readAnswer:()=>option.isChecked(),detours:[async()=>{await detour(page,c);if(c===cases[1])assert.equal(await page.locator('#qf > .actions').evaluate(el=>getComputedStyle(el).position),'static','static actions survive checked and unchecked returns');}]});
    assert.match(await page.locator('#fb').innerText(),c.feedback);
    await reflow(page,`${c.id} wrong ${width}`);await audit(page,`${c.id} wrong ${width}`);
    await page.screenshot({path:`/tmp/topic8-${c.id}-${cases.indexOf(c)}-${width}.png`,fullPage:true});
    await seek(page,c);const correct=await choose(page,c.key.opts[c.key.a]);
    await page.locator('#act').press('Enter');
    const result=await page.locator('#fb').innerText();
    assert.match(result,/correct|spot on|nailed it|lovely stuff|that’s the one|nicely done|that’s right|well done|academic weapon/i);
    if(c===cases[0])assert.match(result,/does not by itself establish.*desired insert/is);
    if(c===cases[1])assert.match(result,/plasmid uptake.*not whether the desired gene.*break down ampicillin nearby/is);
    if(c===cases[2])assert.match(result,/3′ end of each primer.*5′ to 3′/is);
    if(c===cases[3])assert.match(result,/real test.*mutation or a technical issue/is);
    await detour(page,c);assert(await correct.isChecked());assert.equal(await page.locator('#fb').innerText(),result);
    await reflow(page,`${c.id} correct ${width}`);
   }
   // Render both existing fixed PCR variants with their unchanged numeric keys.
   for(const [idx,answer] of [[6,5120],[7,12288]]){
    await page.goto(app);
    await page.evaluate(index=>window.__precision.show('ctx8',index),idx);
    assert.match(await page.locator('#qf legend').innerText(),/assume.*copies doubles in each PCR cycle/i);
    await page.locator('#numin').fill(String(answer));await page.locator('#act').press('Enter');
    assert.match(await page.locator('#fb').innerText(),/stated doubling/i);await reflow(page,`fixed PCR ${idx} ${width}`);
   }
   // Render a real logarithms-generated PCR task and inspect both the visible
   // caption and accessible figure description before checking its answer.
   await page.goto(app);
   const model=await page.evaluate(()=>window.__precision.showGenerated());
   assert.equal(model.a,16);assert.match(model.q,/assume.*copies doubles in each cycle/i);
   assert.match(await page.locator('#qf > figure svg').getAttribute('aria-label'),/ideal PCR model.*assuming each cycle doubles.*real efficiency can differ/i);
   assert.match(await page.locator('#qf > figure figcaption').innerText(),/ideal doubling.*real PCR efficiency can differ/i);
   await page.locator('#numin').fill('16');await page.locator('#act').press('Enter');
   assert.match(await page.locator('#fb').innerText(),/stated doubling/i);await reflow(page,`generated PCR ${width}`);await audit(page,`generated PCR ${width}`);
   await page.screenshot({path:`/tmp/topic8-pcr-${width}.png`,fullPage:true});
   // Render the revised fingerprint warm-up, VNTR item and two gel items at
   // their original positions, checking the existing keys and caveats.
   const renderFingerprint=async index=>{
    await page.goto(app);
    await page.evaluate(i=>window.__precision.show('fingerprint',i),index);
   };
   for(const index of [0,4]){
    await renderFingerprint(index);const q=fingerprint[index];await choose(page,q.opts[q.a]);await page.locator('#act').press('Enter');
    const feedback=await page.locator('#fb').innerText();assert.match(feedback,index===0?/sample quality/i:/shared profile remains possible/i);await reflow(page,`fingerprint ${index} ${width}`);
   }
   await renderFingerprint(3);
   assert.deepEqual(await page.locator('#qf .tgt.spot').evaluateAll(nodes=>nodes.map(el=>el.getAttribute('aria-label'))),gel.names);
   const suspect1=page.getByRole('button',{name:'Suspect 1',exact:true}),suspect2=page.getByRole('button',{name:'Suspect 2',exact:true});
   await suspect1.press('Enter');assert.equal(await suspect1.getAttribute('aria-pressed'),'true');
   await suspect2.press('Space');assert.equal(await suspect1.getAttribute('aria-pressed'),'false');assert.equal(await suspect2.getAttribute('aria-pressed'),'true');
   await page.locator('#act').press('Enter');
   assert.match(await page.locator('#fb').innerText(),/few matching bands alone do not uniquely identify/i);
   await reflow(page,`fingerprint gel ${width}`);await page.screenshot({path:`/tmp/topic8-gel-${width}.png`,fullPage:true});
   await renderFingerprint(8);await choose(page,'Answer B');await page.locator('#act').press('Enter');
   await choose(page,comparison.opts2[comparison.a2]);await page.locator('#act').press('Enter');
   assert.match(await page.locator('#fb').innerText(),/do not establish identity or presence.*sample quality/is);
   await reflow(page,`fingerprint comparison ${width}`);await audit(page,`fingerprint comparison ${width}`);
   await page.screenshot({path:`/tmp/topic8-gel-comparison-${width}.png`,fullPage:true});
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
   await page.locator('#act').press('Enter');assert.match(await page.locator('#fb').innerText(),/correct|spot on|nailed it|lovely stuff|that’s the one|nicely done|that’s right|well done|academic weapon/i);
   assert.match(await page.locator('#fb').innerText(),/marker can identify cells carrying a vector.*check for the desired insert/is);
   await reflow(page,`in vivo order ${width}`);
   await page.screenshot({path:`/tmp/topic8-order-${width}.png`,fullPage:true});
  } finally {await page.close();}
 }
 assert.deepEqual(errors,[],'no browser errors');
 console.log('Topic 8 precision: question positions and keys, distractors, keyboard, scoped axe and 320/1280px teaching returns passed.');
} finally {await browser.close();await new Promise(resolve=>server.close(resolve));}
