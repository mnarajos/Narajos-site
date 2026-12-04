import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
import {findQuestion} from './alevel-pairs-route-checks.mjs';

// Preserve the keyed positions while checking all related variants, not just
// whichever question the rotating lesson happens to display during a run.
const source=readFileSync('public/alevel/index.html','utf8');
function questions(start,end){
 const fragment=source.slice(source.indexOf(`{id:"${start}"`),source.indexOf(`{id:"${end}"`));
 assert(fragment.length>0,`${start}: source section exists`);
 return fragment.split('\n').map(line=>line.trim()).filter(line=>line.startsWith('{"t":')).map(line=>JSON.parse(line.replace(/,$/,'')));
}
function question(list,text){const found=list.filter(q=>q.q===text);assert.equal(found.length,1,text);return found[0];}
const speed=questions('speed','synapse'), synapse=questions('synapse','summation'), summation=questions('summation','muscle');
const traps=questions('traps6','ctx6'), ctx=questions('ctx6','pass6');
const two=question(speed,'Why does myelination increase the speed of conduction?');
assert.equal(two.opts[two.a],'Action potentials are regenerated at nodes');
assert.equal(two.opts2[two.a2],'Local current spreads beneath myelin to the next node');
assert.match(two.why,/local current spreads beneath.*threshold.*action potential is regenerated/i);
const pick=question(speed,'A student wrote this about conduction.');
assert.match(pick.text,/action potentials are regenerated along the whole length/i);
assert.equal(pick.asks[0][1],'whole');
assert.match(pick.why,/regenerated at nodes.*local current spreads beneath/is);
const speedPairs=speed.find(q=>q.t==='pairs'&&q.pairs[0][0]==='Myelin sheath');
assert.match(speedPairs.pairs[2][1],/action potentials are regenerated at nodes.*local current/i);
assert.match(speedPairs.decoys[0],/action potentials are regenerated along the whole/i);
const quickSpeed=question(speed,'Why does myelination increase the speed?');
assert.match(quickSpeed.opts[quickSpeed.a],/action potentials are regenerated at nodes.*local current/i);
assert.match(quickSpeed.why,/local current spreads beneath myelin/i);
for(const text of ['In multiple sclerosis, myelin is damaged. A patient’s reflexes are tested. What would you expect?','Same idea, new context: in multiple sclerosis, myelin is damaged. What happens to impulses in the affected neurones?']){
 const q=question(speed,text);assert.equal(q.a,0);assert.match(q.why,/may|can/i);assert.match(q.why,/slow/i);
}
const mixed=question(traps,'Sort each statement about action potentials: correct, or a common mistake?');
assert.deepEqual(mixed.items[2],['In myelinated axons, action potentials are regenerated at nodes of Ranvier',0]);
const block=question(traps,'A drug blocks the receptors for acetylcholine at the neuromuscular junction. What is the effect on the muscle?');
assert.equal(block.a,0);assert.match(block.fb[1],/does not guarantee continuous contraction/i);
const synapsePrompt='An inhibitor acts only on acetylcholinesterase at a cholinergic synapse. What can happen after acetylcholine is released?';
const inhibitor=question(synapse,synapsePrompt);
assert.equal(inhibitor.a,0);assert.match(inhibitor.opts[inhibitor.a],/stimulation may last longer/i);
assert.match(inhibitor.why,/slows hydrolysis.*available in the cleft longer.*continue binding.*depolarising stimulation can last longer/is);
assert.doesNotMatch(inhibitor.why,/keeps firing|stays bound/i);
const summationPrompt='A drug inhibits acetylcholinesterase. After acetylcholine is released, what can happen to stimulation of the postsynaptic membrane?';
const inhibitorTwo=question(summation,summationPrompt);
assert.equal(inhibitorTwo.a,0);assert.equal(inhibitorTwo.a2,0);
assert.equal(inhibitorTwo.opts[inhibitorTwo.a],'It lasts longer');
assert.match(inhibitorTwo.opts2[inhibitorTwo.a2],/available in the cleft.*continue binding/i);
const insectPrompt='An insecticide inhibits acetylcholinesterase at a neuromuscular junction. After acetylcholine is released, how can this prolong stimulation of the muscle fibre?';
const insect=question(ctx,insectPrompt);
assert.equal(insect.a,0);assert.match(insect.why,/available in the cleft longer.*continue to bind/is);
const fastPrompt='In a simplified model, a fasting person releases no glucagon. Assume other influences on blood glucose are unchanged compared with the usual response. Suggest how their blood glucose could differ and explain why.';
const fasting=question(ctx,fastPrompt);
assert.equal(fasting.t,'short');assert.equal(fasting.marks.length,4);
assert.match(fasting.marks.join(' '),/could fall lower.*glucagon response.*glycogen.*gluconeogenesis/is);
assert.doesNotMatch(fasting.marks.join(' '),/would fall below normal/i);

const {server,base}=await servePublic();
const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
const browser=await chromium.launch(systemChromium?{executablePath:'/usr/bin/chromium'}:{});
const errors=[];
async function seek(page,id,prompt){
 await page.goto(`${base}/alevel/`);
 await page.evaluate(()=>{localStorage.clear();sessionStorage.clear();});
 await findQuestion(page,`${base}/alevel/#lesson-a6-${id}`,page.locator('#qf legend').filter({hasText:prompt}));
}
async function select(page,text){
 const input=page.locator('#qf').getByText(text,{exact:true}).locator('..').locator('input');
 await input.focus();await page.keyboard.press('Space');assert(await input.isChecked(),`${text} selected`);return input;
}
async function reflows(page){
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'page does not overflow horizontally');
 const clipped=await page.locator('#qf legend,#qf label,#fb').evaluateAll(nodes=>nodes.filter(n=>n.clientWidth&&n.scrollWidth>n.clientWidth+2).map(n=>n.innerText));
 assert.deepEqual(clipped,[],'question and feedback fit their containers');
}
async function detourAndReturn(page,selected,feedback){
 await page.getByRole('link',{name:'Learn',exact:true}).press('Enter');
 await page.getByRole('link',{name:'Return to your question'}).press('Enter');
 assert(await selected.isChecked(),'teaching return restores the checked response');
 assert.equal(await page.locator('#fb').innerText(),feedback,'teaching return restores feedback');
 await page.locator('#act').press('Enter');await page.locator('#qback').press('Enter');
 assert(await selected.isChecked(),'Back restores checked response');
 assert.equal(await page.locator('#fb').innerText(),feedback,'Back restores checked feedback');
}
try {
 for(const width of [320,1280]){
  const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
  page.on('pageerror',e=>errors.push(e.message));
  await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,route=>route.abort());
  try {
   // Wrong response: diagnose the chosen distractor and preserve it and its
   // feedback through both teaching and Back, using the real lesson controls.
   await seek(page,'synapse',synapsePrompt);
   const wrong=await select(page,'Acetylcholine is hydrolysed faster, so fewer action potentials are produced');
   await page.locator('#act').press('Enter');
   await page.locator('#fb').waitFor({state:'visible'});
   let fb=await page.locator('#fb').innerText();
   assert.match(fb,/inhibiting the enzyme slows hydrolysis/i);
   assert.match(fb,/remains available in the cleft longer.*continue binding/is);
   await reflows(page);
   if(width===320){
    const correct=page.locator('#qf label.opt.right');
    const positions=await correct.evaluate(el=>{const text=el.querySelector('.otext').getBoundingClientRect(),mark=el.querySelector('.mark').getBoundingClientRect(),box=el.getBoundingClientRect();return {textBottom:text.bottom,markTop:mark.top,markRight:mark.right,boxRight:box.right};});
    assert(positions.markTop>=positions.textBottom-1 && positions.markRight<=positions.boxRight, 'correct-answer label wraps below the option at narrow width');
   }
   await detourAndReturn(page,wrong,fb);
   await page.screenshot({path:`/tmp/narajos-a6-inhibition-wrong-${width}.png`,fullPage:true});

   await seek(page,'synapse',synapsePrompt);
   const right=await select(page,'Stimulation may last longer');
   await page.locator('#act').press('Enter');await page.locator('#fb').waitFor({state:'visible'});
   fb=await page.locator('#fb').innerText();
   assert(await page.locator('#fb [data-learning-feedback="correct"]').count(),'correct choice receives shared praise');
   assert.match(fb,/slows hydrolysis.*depolarising stimulation can last longer/is);
   assert.doesNotMatch(fb,/keeps firing|stays bound/i);
   await reflows(page);await detourAndReturn(page,right,fb);
   await page.screenshot({path:`/tmp/narajos-a6-inhibition-right-${width}.png`,fullPage:true});

   // The two-part myelination item keeps both keys and explains the local path.
   await seek(page,'speed',two.q);
   await select(page,'Action potentials are regenerated at nodes');await page.locator('#act').press('Enter');
   await select(page,'Local current spreads beneath myelin to the next node');await page.locator('#act').press('Enter');
   await page.locator('#fb').waitFor({state:'visible'});
   assert(await page.locator('#fb [data-learning-feedback="correct"]').count(),'both myelination choices accepted');
   assert.match(await page.locator('#fb').innerText(),/local current spreads beneath it.*next node to threshold.*action potential is regenerated/is);
   await reflows(page);await page.screenshot({path:`/tmp/narajos-a6-myelin-${width}.png`,fullPage:true});

   // The single-word correction now targets the overstatement about where
   // action potentials are regenerated, without misdescribing local current.
   await seek(page,'speed',pick.q);
   await page.locator('#qf .tok[data-w="whole"]').press('Enter');
   await page.locator('#act').press('Enter');await page.locator('#fb').waitFor({state:'visible'});
   assert(await page.locator('#fb [data-learning-feedback="correct"]').count(),'the original target word is accepted');
   assert.match(await page.locator('#fb').innerText(),/regenerated at nodes.*local current spreads beneath/is);
   await reflows(page);

   // Two-part AChE question checks prolonged availability rather than a longer
   // individual binding event; its answer feedback remains scientifically useful.
   await seek(page,'summation',summationPrompt);
   await select(page,'It lasts longer');await page.locator('#act').press('Enter');
   await select(page,'Acetylcholine remains available in the cleft and can continue binding to receptors');
   await page.locator('#act').press('Enter');await page.locator('#fb').waitFor({state:'visible'});
   assert(await page.locator('#fb [data-learning-feedback="correct"]').count(),'both inhibition choices accepted');
   assert.match(await page.locator('#fb').innerText(),/hydrolysed more slowly.*available in the cleft longer/is);
   await reflows(page);

   // The neuromuscular example must give the same qualified explanation for
   // both an incorrect and a correct answer in the mixed-practice journey.
   await seek(page,'ctx6',insectPrompt);
   await select(page,'Acetylcholine cannot be released, so the muscle fibre is stimulated over and over again');
   await page.locator('#act').press('Enter');await page.locator('#fb').waitFor({state:'visible'});
   assert.match(await page.locator('#fb').innerText(),/does not stop acetylcholine release/i);
   assert.match(await page.locator('#fb').innerText(),/remains available in the cleft longer.*continue to bind/is);
   await seek(page,'ctx6',insectPrompt);
   await select(page,'Acetylcholine remains available for longer and can continue to bind receptors');
   await page.locator('#act').press('Enter');await page.locator('#fb').waitFor({state:'visible'});
   assert(await page.locator('#fb [data-learning-feedback="correct"]').count(),'neuromuscular answer is accepted');
   assert.match(await page.locator('#fb').innerText(),/prolong depolarising stimulation/i);
   await reflows(page);

   // The existing embedded diagram retains its real checking interaction, now
   // with a scientifically qualified comparison point.
   await page.goto(`${base}/alevel/#catchup-a6-synapse`);
   const model=page.locator('diagram-practice[topic="synapse"]');await model.waitFor();
   await model.locator('img').first().scrollIntoViewIfNeeded();
   await page.waitForFunction(()=>{const image=document.querySelector('diagram-practice[topic="synapse"] img');return image?.complete&&image.naturalWidth>0;});
   const written=model.locator('details').filter({has:page.getByText('Explain why inhibiting acetylcholinesterase can prolong the response.',{exact:true})});
   await written.locator('summary').press('Enter');
   await written.locator('textarea').fill('Acetylcholine stays available, so receptors can continue to be stimulated.');
   await written.getByRole('button',{name:'Compare with explanation points'}).press('Enter');
   assert.match(await written.innerText(),/remains available in the cleft longer and can continue to bind receptors/i);
   assert.match(await written.innerText(),/depolarising stimulation may last longer/i);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'synapse Learn reflows');
   await model.screenshot({path:`/tmp/narajos-a6-synapse-model-${width}.png`});

   // Written fasting response remains a neutral, question-specific self-review.
   await seek(page,'ctx6',fastPrompt);
   await page.locator('#sa').fill('With no glucagon, less glycogen is broken down, so blood glucose could be lower.');
   await page.locator('#act').press('Enter');
   assert.match(await page.locator('#ms').innerText(),/blood glucose could fall lower than with the usual glucagon response/i);
   assert.match(await page.locator('#ms').innerText(),/gluconeogenesis from glycerol and amino acids/i);
   assert.equal(await page.locator('#ms input[name=mk]:checked').count(),0,'no self-review point is awarded automatically');
   await page.locator('#ms input[name=mk]').first().check();
   await page.locator('#act').press('Enter');await page.locator('#fb').waitFor({state:'visible'});
   assert.match(await page.locator('#fb').innerText(),/written response self-reviewed/i);
   assert.equal(await page.locator('#fb [data-learning-feedback="correct"]').count(),0,'self-review is not claimed as checked success');
   await reflows(page);await page.screenshot({path:`/tmp/narajos-a6-fasting-${width}.png`,fullPage:true});
  } finally {await page.close();}
 }
 assert.deepEqual(errors,[],'no page errors');
 console.log('Topic 6 precision: keyed variants, wrong/correct feedback, teaching/Back restoration, model self-review and 320/1280px passed.');
} finally {await browser.close();await new Promise(resolve=>server.close(resolve));}
