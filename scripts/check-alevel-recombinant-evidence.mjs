import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
import {findQuestion,checkQuestionReturns} from './alevel-pairs-route-checks.mjs';

const {server,base}=await servePublic();
const browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
const app=base+'/alevel/',ip=base+'/alevel/independent-practice/recombinant-evidence/';
const errors=[];
const fontCSS=[600,700].map(w=>`@font-face{font-family:Poppins;src:url(data:font/woff2;base64,${readFileSync(`scripts/fixtures/poppins/Poppins-${w}-latin.woff2`).toString('base64')}) format('woff2');font-weight:${w}}`).join('\n');
async function loadFont(page){await page.addStyleTag({content:fontCSS});await page.evaluate(async()=>{await document.fonts.load('700 16px Poppins');await document.fonts.ready;});}
async function audit(page,scope,label){
 await page.addScriptTag({content:axe.source});
 const violations=await page.evaluate(async target=>(await window.axe.run(target,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(({id,nodes})=>[id,nodes.map(({target})=>target)]),scope);
 assert.deepEqual(violations,[],`${label}: axe`);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`${label}: page fits viewport`);
}
async function choicesFit(page,label){
 const issues=await page.locator('#recombinant-pilot .osm-choice,#recombinant-pilot .osm-feedback').evaluateAll(els=>els.flatMap(el=>{
  if(!el.getClientRects().length)return [];
  const box=el.getBoundingClientRect(),walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),bad=[];let n;
  while((n=walk.nextNode()))for(const m of n.data.matchAll(/\S+/g)){
   const range=document.createRange();range.setStart(n,m.index);range.setEnd(n,m.index+m[0].length);
   for(const r of range.getClientRects())if(r.width&&(r.left<box.left-2||r.right>box.right+2||r.left< -2||r.right>innerWidth+2))bad.push(n.data.trim());
  }return bad;
 }));assert.deepEqual(issues,[],`${label}: choices and feedback fit`);
}
async function select(page,name){const input=page.getByRole('radio',{name,exact:true});await input.focus();await page.keyboard.press('Space');assert(await input.isChecked());}
const reviewTasks=[
 ['challenge-evidence',/matching G insert.*16 units above.*close to background.*does not establish variation/is],
 ['challenge-control',/contamination or a non-specific product.*should not be treated as proof.*repeat with fresh reagents/is],
 ['challenge-compare',/18 − 2 = 16 units.*10 − 2 = 8 units.*does not measure transcription directly/is],
 ['challenge-design',/independently prepared replicate cultures.*newly made G RNA.*plasmid copy number/is]
];
try{
 for(const width of [320,1280]){
  const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
  page.on('pageerror',e=>errors.push(e.message));
  await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,r=>r.abort());await page.clock.install();
  const pilot=page.locator('#recombinant-pilot');
  try{
   await page.goto(app+'#topic-a8');
   for(const concept of ['fragments','invivo']){
    const card=page.locator('.concept').filter({has:page.locator(`h3 a[href="#catchup-a8-${concept}"]`)});
    assert.equal(await card.count(),1);
    assert.equal(await card.getByRole('link',{name:/^Challenge/}).getAttribute('href'),`#recombinant-${concept}?route=challenge`);
    assert.equal(await card.getByRole('link',{name:/^Independent Practice/}).getAttribute('href'),'/alevel/independent-practice/recombinant-evidence/');
    await card.getByRole('link',{name:'Recombinant evidence: Learn'}).press('Enter');
    await pilot.getByRole('heading',{name:'Make and amplify the DNA'}).waitFor();
    assert.equal(await pilot.locator('.osm-routes [aria-current="page"]').innerText(),'Learn');
    assert.equal(await pilot.locator('.osm-routes').getByRole('link',{name:'Revise',exact:true}).getAttribute('href'),`#lesson-a8-${concept}`);
    await page.goto(app+`#catchup-a8-${concept}-1`);
    assert(await page.getByRole('link',{name:'Continue: recombinant-DNA evidence'}).isVisible());
    await page.goto(app+'#topic-a8');
   }
   await page.goto(app+'#recombinant-fragments?route=learn&task=learn-primer');await loadFont(page);
   assert.match(await pilot.innerText(),/5′–CTGA–3′.*3′–GACT–5′/s);
   assert.match(await pilot.innerText(),/second primer.*opposite template strand.*towards it/is);
   assert(await pilot.locator('svg[role="img"]').count(),'existing restriction figure reused');
   const routes=await pilot.locator('.osm-routes a').evaluateAll(xs=>xs.map(x=>({text:x.textContent.trim(),height:x.getBoundingClientRect().height,clipped:x.scrollWidth>x.clientWidth+1})));
   assert.deepEqual(routes.map(x=>x.text),['Learn','Revise','Challenge']);assert(routes.every(x=>x.height>=44&&!x.clipped));
   await audit(page,'#recombinant-pilot',`Learn ${width}`);await choicesFit(page,`Learn ${width}`);
   await page.screenshot({path:`/tmp/recombinant-learn-${width}.png`,fullPage:true});
   await select(page,'The primer’s 5′ end');await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
   assert.match(await pilot.locator('.osm-feedback').innerText(),/not quite/i);
   await pilot.getByRole('button',{name:'Try again'}).press('Enter');assert(await pilot.getByRole('radio',{name:'The primer’s 5′ end',exact:true}).isChecked());
   await select(page,'The primer’s 3′ end');await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
   assert.match(await pilot.locator('.osm-feedback').innerText(),/primer’s 3′ end.*5′ to 3′/is);
   await pilot.getByRole('link',{name:/Continue: Select vector-bearing/}).press('Enter');
   await pilot.getByRole('heading',{name:'Select vector-bearing cells'}).waitFor();
   assert.match(await pilot.innerText(),/no contamination.*new resistant mutants.*susceptible colonies.*without the desired insert/is);
   assert(await pilot.locator('svg[role="img"]').count(),'existing vector figure reused');
   await choicesFit(page,`Vector control ${width}`);await audit(page,'#recombinant-pilot',`Vector control ${width}`);
   await page.screenshot({path:`/tmp/recombinant-vector-${width}.png`,fullPage:true});
   await select(page,'To show whether each selected plasmid contains gene G');await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
   assert.match(await pilot.locator('.osm-feedback').innerText(),/without added vector.*does not establish the insert or measure enzyme G/is);
   await pilot.getByRole('button',{name:'Try again'}).press('Enter');await select(page,'To check whether starting bacteria form colonies under selection without added plasmid');await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
   await pilot.getByRole('link',{name:/Continue: Check the insert/}).press('Enter');
   await select(page,'The tested plasmid contains the intended insert in the stated orientation');await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
   await pilot.getByRole('link',{name:/Continue: Look for expression/}).press('Enter');
   await pilot.locator('textarea').fill('Protein reading exceeds control, but activity is not established.');await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
   assert.match(await pilot.locator('.osm-feedback').innerText(),/site has not marked your writing.*does not establish that it is active/is);
   await pilot.getByRole('link',{name:/Back: Check the insert/}).press('Enter');
   assert(await pilot.getByRole('radio',{name:'The tested plasmid contains the intended insert in the stated orientation',exact:true}).isChecked());
   assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'correct');
   await page.goto(app+'#recombinant-invivo?route=challenge&task=challenge-compare');await loadFont(page);
   const values=await pilot.locator('table tbody tr').evaluateAll(rows=>rows.map(row=>Number(row.querySelector('td').textContent)));
   assert.deepEqual(values,[2,18,10]);assert.deepEqual([values[1]-values[0],values[2]-values[0]],[16,8]);
   await pilot.locator('textarea').fill('16 and 8; protein is not a direct measure of transcription.');await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
   assert.match(await pilot.locator('.osm-feedback').innerText(),/18 − 2 = 16 units.*10 − 2 = 8 units.*does not measure transcription directly/is);
   assert(await pilot.locator('.recomb-table-scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'challenge data fit without horizontal scrolling');
   await audit(page,'#recombinant-pilot',`Challenge ${width}`);await choicesFit(page,`Challenge ${width}`);
   await page.screenshot({path:`/tmp/recombinant-challenge-${width}.png`,fullPage:true});
   await pilot.locator('.osm-routes').getByRole('link',{name:'Learn',exact:true}).press('Enter');await pilot.getByRole('heading',{name:'Look for expression'}).waitFor();
   await pilot.locator('.osm-routes').getByRole('link',{name:'Challenge',exact:true}).press('Enter');await pilot.getByRole('heading',{name:'Compare protein readings'}).waitFor();
   assert.match(await pilot.locator('textarea').inputValue(),/16 and 8/);assert.match(await pilot.locator('.osm-feedback').innerText(),/site has not marked/i);
   for(const [id,model] of reviewTasks){
    await page.goto(app+`#recombinant-fragments?route=challenge&task=${id}`);
    if(id==='challenge-control')assert.match(await pilot.innerText(),/no-template control contains all PCR reagents, including DNA primers, but no added template DNA/i);
    if(id==='challenge-evidence'){
     const observations=await pilot.locator('table tbody tr').evaluateAll(rows=>rows.map(row=>Array.from(row.querySelectorAll('td'),x=>x.textContent.trim())));
     assert.deepEqual(observations,[['No G insert','2'],['Matches G','18'],['Does not match G','3']]);
    }
    await pilot.locator('textarea').fill('A reasoned answer.');await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
    assert.match(await pilot.locator('.osm-feedback').innerText(),model);await choicesFit(page,`${id} ${width}`);
   }
   await page.goto(app+'#recombinant-fragments?route=learn&task=learn-primer');
   await pilot.getByRole('button',{name:'Hint',exact:true}).press('Enter');
   assert.equal(await pilot.getByRole('button',{name:/Help \(shows answer explanation\)/}).count(),0);
   await page.clock.fastForward(10001);await pilot.getByRole('button',{name:/Help \(shows answer explanation\)/}).press('Enter');
   assert.match(await pilot.locator('.osm-hints').innerText(),/3′/i);assert.equal(await pilot.getByText('Reteach',{exact:true}).count(),1);
   for(const concept of ['fragments','invivo']){
    await page.goto(app+`#challenge-a8-${concept}`);await pilot.getByRole('heading',{name:'Join the lines of evidence'}).waitFor();
    const prompt=concept==='invivo'?'What is the purpose of an antibiotic-resistance marker carried separately from the desired insert on a plasmid?':'Why is Taq polymerase used in PCR?';
    await page.evaluate(()=>{localStorage.clear();sessionStorage.clear();});
    await findQuestion(page,app+`#lesson-a8-${concept}`,page.locator('#qf legend').filter({hasText:prompt}));
    const option=page.locator('#qf label.opt input').first();
    await checkQuestionReturns(page,{
     answer:async()=>{await option.focus();await page.keyboard.press('Space');},readAnswer:()=>option.isChecked(),
     detours:[async()=>{
      await page.locator('.learning-routes').getByRole('link',{name:'Learn',exact:true}).press('Enter');
      await page.getByRole('link',{name:'Continue: recombinant-DNA evidence'}).press('Enter');
      await pilot.getByRole('heading',{name:'Make and amplify the DNA'}).waitFor();
      await page.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
     },async()=>{
      await page.locator('.learning-routes').getByRole('link',{name:'Challenge',exact:true}).press('Enter');
      await pilot.getByRole('heading',{name:'Join the lines of evidence'}).waitFor();
      await page.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
     }]
    });
   }
   // The mixed-PCR question can open the old recap, then the new sequence,
   // and still return to its own checked or unchecked response.
   await page.evaluate(()=>{localStorage.clear();sessionStorage.clear();});
   await findQuestion(page,app+'#lesson-a8-ctx8',page.locator('#qf legend').filter({hasText:'In standard PCR using two primers'}));
   const mixedOption=page.locator('#qf label.opt input').first();
   await checkQuestionReturns(page,{
    answer:async()=>{await mixedOption.focus();await page.keyboard.press('Space');},readAnswer:()=>mixedOption.isChecked(),
    detours:[async()=>{
     await page.getByRole('link',{name:'Reteach: PCR',exact:true}).press('Enter');
     await page.getByRole('link',{name:'Continue: recombinant-DNA evidence'}).press('Enter');
     await pilot.getByRole('heading',{name:'Make and amplify the DNA'}).waitFor();
     await page.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
    }]
   });
   await page.goto(ip);await loadFont(page);
   assert.match(await page.locator('main').innerText(),/25–45 minutes/);assert.match(await page.locator('main').innerText(),/hypothetical or simulated/i);
   assert.equal(await page.locator('details.answer').count(),10);assert.equal(await page.locator('details.answer[open]').count(),0);
   const rows=await page.locator('#protein table tbody tr').evaluateAll(xs=>xs.map(tr=>Array.from(tr.querySelectorAll('td'),x=>Number(x.textContent))));
   assert.deepEqual(rows,[[2,1],[22,2],[10,14]]);
   const adjusted=rows.slice(1).map(r=>r.map((n,i)=>n-rows[0][i]));assert.deepEqual(adjusted,[[20,1],[8,13]]);
   assert.deepEqual(adjusted.map(r=>r[0]+r[1]),[21,21]);assert.deepEqual(adjusted.map(r=>+(r[1]/(r[0]+r[1])*100).toFixed(1)),[4.8,61.9]);assert.equal(9/12*100,75);
   const complement=x=>[...x].map(c=>({A:'T',T:'A',G:'C',C:'G'})[c]).join('');
   assert.equal(complement('ACGA'),'TGCT');assert.equal(complement('TGCC'),'ACGG');assert.equal([...'ACGG'].reverse().join(''),'GGCA');
   assert.match(await page.locator('#dna').innerText(),/Left flank.*target to the right.*Upper: 5′–ACGA–.*Lower: 3′–TGCT–.*Right flank.*target to the left.*Upper: –TGCC–3′.*Lower: –ACGG–5′/is);
   for(let i=1;i<=10;i++){
    const review=page.getByLabel(`Review answer ${i}`,{exact:true});assert.equal(await review.count(),1);
    await review.press('Enter');assert.equal(await page.locator('details.answer[open]').count(),1);assert.match(await review.locator('..').innerText(),/Check:.*Model:/s);await review.press('Enter');
   }
   assert.match(await page.locator('#selection').innerText(),/12 selected colonies.*9 match/is);
   await page.getByLabel('Review answer 4',{exact:true}).press('Enter');assert.match(await page.locator('details.answer[open]').innerText(),/9 ÷ 12 × 100 = 75%.*viable yeast cells after treatment.*does not measure the proportion of viable treated cells/is);await page.getByLabel('Review answer 4',{exact:true}).press('Enter');
   await page.getByLabel('Review answer 6',{exact:true}).press('Enter');assert.match(await page.locator('details.answer[open]').innerText(),/21 units.*4\.8%.*61\.9%/is);await page.getByLabel('Review answer 6',{exact:true}).press('Enter');
   for(const id of [7,9]){
    const review=page.getByLabel(`Review answer ${id}`,{exact:true});await review.press('Enter');
    assert.match(await page.locator('details.answer[open]').innerText(),/In a real experiment,.*unequal recovery/is);await review.press('Enter');
   }
   assert.match(await page.locator('#investigate').innerText(),/among yeast cells viable after treatment.*each vector-bearing colony-forming unit also forms a colony on selective medium/is);
   await page.getByLabel('Review answer 10',{exact:true}).press('Enter');
   assert.match(await page.locator('details.answer[open]').innerText(),/same treated suspension.*non-selective.*selective.*fraction of viable colony-forming units after treatment.*not give the fraction of cells before treatment/is);
   await page.getByLabel('Review answer 10',{exact:true}).press('Enter');
   assert.match(await page.locator('#protein').innerText(),/one culture.*simulated/is);
   assert.match(await page.locator('#investigate').textContent(),/does not by itself show the molecular route of release/i);
   for(const region of await page.locator('.table-scroll').all())assert.equal(await region.getAttribute('tabindex'),'0');
   assert(await page.locator('#protein .table-scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'assignment data fit without horizontal scrolling');
   await audit(page,'main',`Independent Practice ${width}`);await page.screenshot({path:`/tmp/recombinant-practice-${width}.png`,fullPage:true});
   for(const hash of ['#catchup-a8-fragments','#catchup-a8-invivo','#theory-a8-probes?route=learn','#exam-regulation']){await page.goto(app+hash);assert((await page.locator('main').innerText()).length>100,`${hash} remains available`);}
  }finally{await page.close();}
 }
 const dark=await browser.newPage({viewport:{width:320,height:850},colorScheme:'dark',reducedMotion:'reduce'});
 try{
  await dark.goto(app+'#recombinant-fragments?route=learn&task=learn-primer');await audit(dark,'#recombinant-pilot','dark Learn');
  await dark.goto(app+'#recombinant-fragments?route=challenge&task=challenge-evidence');await audit(dark,'#recombinant-pilot','dark Challenge');
  await dark.screenshot({path:'/tmp/recombinant-challenge-dark-320.png',fullPage:true});
 }finally{await dark.close();}
 // The worked DNA strands must pair base by base without clipping or
 // horizontal scrolling, including at intermediate phone width.
 for(const width of [320,375,1280]){
  const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
  try{
   await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,r=>r.abort());
   await page.goto(app+'#recombinant-fragments?route=learn&task=learn-primer');await loadFont(page);
   const group=page.getByRole('img',{name:'Primer: 5 prime C T G A 3 prime, with an arrow pointing right from the 3 prime end. Template: 3 prime G A C T 5 prime. Each base is paired with its complement.',exact:true});
   const figure=page.locator('.recomb-figure');assert.equal(await group.count(),1);
   const data=await group.evaluate(el=>{
    const box=el.getBoundingClientRect();
    const strands=[...el.querySelectorAll('.recomb-strand')].map(strand=>{
     const text=strand.querySelector('.recomb-bases').firstChild,letters=[];
     for(let i=0;i<text.length;i++){const range=document.createRange();range.setStart(text,i);range.setEnd(text,i+1);const r=range.getBoundingClientRect();letters.push({base:text.data[i],x:r.x+r.width/2,top:r.top,bottom:r.bottom});}
     const r=strand.getBoundingClientRect();return {text:strand.textContent.replaceAll('\u2060',''),left:r.left,right:r.right,top:r.top,bottom:r.bottom,letters};
    });
    return {left:box.left,right:box.right,width:el.clientWidth,scrollWidth:el.scrollWidth,font:getComputedStyle(el).fontFamily,strands};
   });
   assert.match(data.font,/mono/i);assert(data.scrollWidth<=data.width+1,`alignment fits ${width}`);
   assert.deepEqual(data.strands.map(s=>s.text),['5′–CTGA–3′ →','3′–GACT–5′']);
   assert.equal(data.strands[0].letters.map(x=>x.base).join(''),'CTGA');
   assert.equal(data.strands[1].letters.map(x=>x.base).join(''),'GACT');
   assert(data.strands[0].bottom<=data.strands[1].top,`strands do not overlap ${width}`);
   for(let i=0;i<4;i++)assert(Math.abs(data.strands[0].letters[i].x-data.strands[1].letters[i].x)<1,`base ${i+1} lines up at ${width}`);
   assert(data.strands.every(s=>s.left>=data.left-1&&s.right<=data.right+1),`strands stay inside figure at ${width}`);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`page reflows at ${width}`);
   await figure.scrollIntoViewIfNeeded();await page.screenshot({path:`/tmp/recombinant-primer-${width}.png`});
  }finally{await page.close();}
 }
 // Both entrances address one activity and share its newest in-tab draft.
 for(const storageAvailable of [true,false]){
  const page=await browser.newPage({viewport:{width:320,height:850}});
  try{
   if(!storageAvailable)await page.addInitScript(()=>{Object.defineProperty(window,'sessionStorage',{get(){throw new DOMException('Unavailable','SecurityError');}})});
   const left=app+'#recombinant-fragments?route=challenge&task=challenge-control',right=app+'#recombinant-invivo?route=challenge&task=challenge-control';
   await page.goto(left);if(!storageAvailable)assert.match(await page.locator('#recombinant-pilot .osm-storage').innerText(),/kept on this page only/i);
   await page.locator('#recombinant-pilot textarea').fill('Draft A');await page.getByRole('button',{name:'Review answer'}).press('Enter');
   await page.goto(right);assert.equal(await page.locator('#recombinant-pilot textarea').inputValue(),'Draft A');assert.match(await page.locator('#recombinant-pilot .osm-feedback').innerText(),/site has not marked/i);
   await page.locator('#recombinant-pilot textarea').fill('Draft B');await page.goto(left);assert.equal(await page.locator('#recombinant-pilot textarea').inputValue(),'Draft B');
   assert.equal(await page.locator('#recombinant-pilot .osm-feedback').innerText(),'');await page.locator('#recombinant-pilot textarea').fill('Draft C');await page.goto(right);assert.equal(await page.locator('#recombinant-pilot textarea').inputValue(),'Draft C');
   await page.reload();assert.equal(await page.locator('#recombinant-pilot textarea').inputValue(),storageAvailable?'Draft C':'');
  }finally{await page.close();}
 }
 assert.deepEqual(errors,[],'no browser runtime errors');
 console.log('Recombinant evidence: Learn, Challenge, independent review, 320/desktop, controls, numbers, keyboard, returns, shared drafts and axe passed.');
}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
