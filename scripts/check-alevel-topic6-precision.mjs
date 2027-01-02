import {alevelSource} from './alevel-source.mjs';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
import {findQuestion} from './alevel-pairs-route-checks.mjs';

// Preserve the keyed positions while checking all related variants, not just
// whichever question the rotating lesson happens to display during a run.
const source=alevelSource();
function questions(start,end){
 const fragment=source.slice(source.indexOf(`{id:"${start}"`),source.indexOf(`{id:"${end}"`));
 assert(fragment.length>0,`${start}: source section exists`);
 return fragment.split('\n').map(line=>line.trim()).filter(line=>line.startsWith('{"t":')).map(line=>JSON.parse(line.replace(/,$/,'')));
}
function question(list,text){const found=list.filter(q=>q.q===text);assert.equal(found.length,1,text);return found[0];}
const speed=questions('speed','synapse'), synapse=questions('synapse','summation'), summation=questions('summation','muscle');
const actionKey=source.slice(source.indexOf('{id:"actionpot"'),source.indexOf('\n  qs:[',source.indexOf('{id:"actionpot"')));
assert.match(actionKey,/voltage-gated K⁺ channels close.*potential returns towards rest.*pump maintains the ion gradients/i);
assert.doesNotMatch(actionKey,/pump restores the resting potential/i);
const synapseKey=source.slice(source.indexOf('{id:"synapse"'),source.indexOf('\n  qs:[',source.indexOf('{id:"synapse"')));
assert.match(synapseKey,/acetylcholine is released from the presynaptic knob and binds to receptors on the postsynaptic membrane/i);
assert.doesNotMatch(synapseKey,/receptors only|vesicles are only/i);
const directionPrompt='Why does the signal cross this cholinergic synapse in one direction?';
const direction=question(synapse,directionPrompt);
assert.equal(direction.opts[direction.a],'Acetylcholine is released from the presynaptic terminal');
assert.equal(direction.opts2[direction.a2],'Acetylcholine binds to receptors on the postsynaptic membrane');
assert.match(direction.why,/In this model.*presynaptic.*postsynaptic/i);

// The exam-trap lesson is retired: its questions now sit in the lessons they apply to (speed of conduction, summation).
const traps=[...speed,...summation], ctx=questions('ctx6','pass6');
const summationKey=source.slice(source.indexOf('{id:"summation"'),source.indexOf('\n  qs:[',source.indexOf('{id:"summation"')));
assert.match(summationKey,/if Cl⁻ enters or K⁺ leaves.*can become.*hyperpolarised.*depends on the gradients/is);
const inhibitionPrompt='In a model inhibitory synapse, opening chloride channels makes the inside more negative. What happens to the postsynaptic membrane?';
const inhibition=question(summation,inhibitionPrompt);
assert.equal(inhibition.opts[inhibition.a],'It is hyperpolarised');
assert.equal(inhibition.opts2[inhibition.a2],'Cl⁻ moves into the cell');
assert.match(inhibition.why,/In this model.*chloride entry.*hyperpolarises/i);
const synapseMatch=synapse.find(q=>q.t==='pairs'&&q.pairs.some(pair=>pair[0]==='Inhibitory synapse'));
assert.equal(synapseMatch.pairs.find(pair=>pair[0]==='Inhibitory synapse')[1],'Makes an action potential in the postsynaptic neurone less likely');
const inhibitionCloze=question(summation,'Complete the sentences about summation.');
assert.match(inhibitionCloze.text,/Some inhibitory synapses cause \{hyperpolarisation\}/);
const correctedPick=summation.find(q=>q.t==='pick'&&q.asks[0][1]==='sodium');
assert.match(correctedPick.q,/model.*an ion moves into.*more negative/i);
assert.match(correctedPick.why,/In this model.*chloride ions enter/i);
const chlorideQuestion=question(summation,'In a model inhibitory synapse, chloride ions enter and make the inside more negative. Why does this make an action potential less likely?');
assert.match(chlorideQuestion.opts[chlorideQuestion.a],/hyperpolarised/i);
const essayKey=source.slice(source.indexOf('{id:"ewhy"'),source.indexOf('\n  qs:[',source.indexOf('{id:"ewhy"')));
assert.match(essayKey,/acetylcholinesterase is inhibited after acetylcholine is released.*potentially prolonging postsynaptic stimulation/is);
assert.doesNotMatch(essayKey,/keeps being depolarised/i);
const essayQuestions=questions('ewhy','elink');
const essayMatch=question(essayQuestions,'Match each Why? prompt to an example.');
assert.match(essayMatch.pairs.find(pair=>pair[0]==='What would happen if it stopped?')[1],/After acetylcholine is released.*inhibiting acetylcholinesterase can prolong postsynaptic stimulation/i);
const essayMechanism=question(essayQuestions,'How: “Acetylcholinesterase hydrolyses acetylcholine in the synaptic cleft.” Which Why? uses prompt 2 (what if it stopped)?');
assert.match(essayMechanism.opts[essayMechanism.a],/After acetylcholine is released.*inhibiting the enzyme can prolong postsynaptic stimulation/i);
const junctionSort=question(summation,'Sort each feature: neuromuscular junction, cholinergic synapse between neurones, or both?');
assert.equal(junctionSort.why,'Both are cholinergic; the neuromuscular junction links a motor neurone to a muscle.');
const muscleFigures=readFileSync('public/alevel/catchup-muscle-figures.js','utf8');
assert.match(muscleFigures,/In this model, chloride enters and potassium leaves.*depend on the ion gradients/is);
const cardiacKey=source.slice(source.indexOf('{id:"heartrate"'),source.indexOf('\n  qs:[',source.indexOf('{id:"heartrate"')));
assert.match(cardiacKey,/ventricles contract from the apex upwards/);
assert.doesNotMatch(cardiacKey,/base \(apex\)/);
const fibres=questions('fibres','homeo');
const fibrePrompt='A question asks: “Compare structural adaptations of fast and slow skeletal muscle fibres for supplying ATP.” (2 marks) Which answer would score more marks?';
const fibreComparison=question(fibres,fibrePrompt);
assert.equal(fibres.length,12);assert.equal(fibres[8],fibreComparison);
assert.equal(fibreComparison.a,0);assert.equal(fibreComparison.a2,0);
assert.match(fibreComparison.cards[0],/mitochondria.*myoglobin.*glycogen.*phosphocreatine/);
assert.match(fibreComparison.why,/B describes properties and uses.*does not identify structural adaptations/);
assert.doesNotMatch(fibreComparison.why,/5%|GCSE level/);
const fibreEnergy=question(fibres,'Which feature is the odd one out?');
assert.match(fibreEnergy.opts2[fibreEnergy.a2],/relatively large store/);
assert.match(fibreEnergy.why,/Both fibre types contain phosphocreatine/);
const fibreGroups=fibres.find(q=>q.t==='sort'&&q.venn);
assert.equal(fibreGroups.cats[fibreGroups.items.find(([text])=>text==='Store of phosphocreatine')[1]],'Shared');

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
const propagation=question(speed,'A question asks: “Explain why action potentials travel in one direction along an axon.” (2 marks) Which answer would score more marks?');
assert.match(propagation.cards[propagation.a],/sodium ion channels cannot open.*local current can spread in both directions/i);
const myelinComparison=question(speed,'Explain why impulses travel faster along a myelinated axon than along a non-myelinated axon of the same diameter.');
assert.match(myelinComparison.marks.join(' '),/current spreads beneath the myelin and depolarises the next node to threshold/i);
assert.doesNotMatch(myelinComparison.marks.join(' '),/depolarisation cannot happen/i);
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
assert.match(inhibitorTwo.opts2[inhibitorTwo.a2],/stays in the cleft.*keeps binding/i);
const insectPrompt='An insecticide inhibits acetylcholinesterase at a neuromuscular junction. After acetylcholine is released, how can this prolong stimulation of the muscle fibre?';
const insect=question(ctx,insectPrompt);
assert.equal(insect.a,0);assert.match(insect.why,/available in the cleft longer.*continue to bind/is);
const fastPrompt='In a simplified model, a fasting person releases no glucagon. Assume other influences on blood glucose are unchanged compared with the usual response. Suggest how their blood glucose could differ and explain why.';
const fasting=question(ctx,fastPrompt);
assert.equal(fasting.t,'short');assert.equal(fasting.marks.length,4);
assert.match(fasting.marks.join(' '),/could fall lower.*glucagon response.*glycogen.*gluconeogenesis/is);
assert.doesNotMatch(fasting.marks.join(' '),/would fall below normal/i);
const passSource=source.slice(source.indexOf('{id:"pass6"'),source.indexOf('{id:"pass6b"'));
const passage=JSON.parse(passSource.match(/passage:(\{[^\n]+\}),st:/)[1]);
assert.equal(passage.lines.length,12);
assert.match(passage.src,/trial results.*hypothetical/i);
assert.match(passage.lines[10],/hypothetical trial.*60 patients/i);
assert.match(passage.lines[11],/41 of them.*pain was less severe/i);
const pass=questions('pass6','pass6b'),percentages=pass.filter(q=>q.alt==='p6pct');
assert.equal(percentages.length,2);
assert.equal(pass[4],percentages[0]);assert.equal(pass[5],percentages[1]);
assert.equal(percentages[0].a,68.3);assert(Math.abs(41/60*100-percentages[0].a)<.06);
assert.match(percentages[0].q,/Lines 11–12/);assert.match(percentages[0].why,/⟦41\|60⟧ × 100% = 68\.3%/);
assert.equal(percentages[1].a,75);assert.equal(36/48*100,percentages[1].a);
assert.match(percentages[1].q,/second hypothetical trial.*36 of 48/i);
assert.match(percentages[1].why,/⟦36\|48⟧ × 100% = 75%/);
const evaluation=question(pass,'The company says the trial in lines 11–12 proves that the toxin relieves neck pain. Which is the best evaluation?');
assert.equal(pass[7],evaluation);
assert.equal(evaluation.a,0);assert.match(evaluation.opts[evaluation.a],/does not report a placebo group/i);
assert.match(evaluation.why,/does not say whether a placebo group was used/i);
assert.doesNotMatch(evaluation.opts[0]+' '+evaluation.why,/no group was given|without a placebo group|self-reported.*invalid/i);
assert.match(evaluation.fb[1],/does not show the toxin caused/i);
assert.match(evaluation.fb[2],/could reduce pain/i);
const beyond=source.slice(source.indexOf('{id:"ebeyond"'),source.indexOf('\nvar MNEM='));
const beyondKey=beyond.slice(0,beyond.indexOf('\n  qs:['));
assert.match(beyondKey,/Organophosphates.*inhibit acetylcholinesterase.*hydrolysed more slowly.*can remain available longer.*prolong stimulation/is);
assert.match(beyondKey,/severe exposure.*can cause.*may lead/is);
assert.doesNotMatch(beyondKey,/acetylcholine is not hydrolysed|membrane stays depolarised/i);
const beyondQuestions=beyond.split('\n').map(line=>line.trim()).filter(line=>line.startsWith('{"t":')).map(line=>JSON.parse(line.replace(/,$/,'')));
const nervePrompt='Using card 1: how can nerve agents prolong stimulation at a neuromuscular junction?';
const nerve=question(beyondQuestions,nervePrompt);
assert.equal(beyondQuestions[2],nerve);
assert.equal(nerve.a,0);assert.match(nerve.opts[nerve.a],/hydrolysed more slowly.*stimulate receptors for longer/i);
assert.match(nerve.why,/available longer.*continue to bind receptors.*prolong depolarising stimulation/is);
assert.match(nerve.why,/effect on contraction depends on the conditions/i);
assert.match(nerve.fb[1],/receptor blocking.*not inhibition/i);
assert.match(nerve.fb[2],/reduced transmitter release.*not inhibition/i);
assert.match(nerve.fb[3],/slows.*acetylcholine hydrolysis/i);

const {server,base}=await servePublic();
const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
const browser=await chromium.launch(systemChromium?{executablePath:'/usr/bin/chromium'}:{});
const errors=[];
async function seek(page,id,prompt,topic='a6'){
 await page.goto(`${base}/alevel/`);
 await page.evaluate(()=>{localStorage.clear();sessionStorage.clear();});
 await findQuestion(page,`${base}/alevel/#lesson-${topic}-${id}`,page.locator('#qf legend').filter({hasText:prompt}));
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
async function detourAndReturn(page,selected,feedback,advance=true){
 await page.getByRole('link',{name:'Learn',exact:true}).press('Enter');
 await page.getByRole('link',{name:'Return to your question'}).press('Enter');
 assert(await selected.isChecked(),'teaching return restores the checked response');
 assert.equal(await page.locator('#fb').innerText(),feedback,'teaching return restores feedback');
 if(!advance)return;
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
   await page.goto(`${base}/alevel/#catchup-a6-heartrate`);
   assert.match(await page.locator('main').innerText(),/ventricles contract from the apex upwards/);
   assert.doesNotMatch(await page.locator('main').innerText(),/base \(apex\)/);
   await seek(page,'speed',propagation.q);
   const forward=await select(page,propagation.opts[propagation.a]);
   await page.locator('#act').press('Enter');
   await page.locator('#p2').waitFor({state:'visible'});
   await select(page,propagation.opts2[propagation.a2]);
   await page.locator('#act').press('Enter');
   const propagationFeedback=page.locator('#fb.good');
   await propagationFeedback.waitFor();
   assert.match(await propagationFeedback.innerText(),/current can spread both ahead of and behind.*have not recovered/i);
   await reflows(page);
   await detourAndReturn(page,forward,await propagationFeedback.innerText(),false);
   await page.screenshot({path:`/tmp/narajos-a6-propagation-${width}.png`});
   await seek(page,'fibres',fibrePrompt);
   await select(page,fibreComparison.opts[1]);await page.locator('#act').press('Enter');
   await page.locator('#p2').waitFor({state:'visible'});
   await select(page,fibreComparison.opts2[1]);await page.locator('#act').press('Enter');
   await page.locator('#fb').waitFor({state:'visible'});
   assert.match(await page.locator('#fb').innerText(),/B describes properties and uses/);
   assert.equal(await page.locator('#fb [data-learning-feedback="correct"]').count(),0);
   await reflows(page);
   await seek(page,'fibres',fibrePrompt);
   const structural=await select(page,fibreComparison.opts[0]);await page.locator('#act').press('Enter');
   await page.locator('#p2').waitFor({state:'visible'});
   await select(page,fibreComparison.opts2[0]);await page.locator('#act').press('Enter');
   await page.locator('#fb').waitFor({state:'visible'});
   assert.equal(await page.locator('#fb [data-learning-feedback="correct"]').count(),1);
   await reflows(page);await detourAndReturn(page,structural,await page.locator('#fb').innerText());
   await page.locator('#fb').scrollIntoViewIfNeeded();
   const fibreFeedbackBox=await page.locator('#fb').boundingBox(),continueBox=await page.locator('#act').boundingBox();
   assert(fibreFeedbackBox.y+fibreFeedbackBox.height<=continueBox.y+2,'reviewed fibre feedback can be read above Continue');
   await page.screenshot({path:`/tmp/narajos-a6-fibre-comparison-${width}.png`});
   await seek(page,'fibres',fibreEnergy.q);
   await select(page,fibreEnergy.opts[fibreEnergy.a]);
   await page.locator('#act').press('Enter');
   await page.locator('#p2').waitFor({state:'visible'});
   await select(page,fibreEnergy.opts2[fibreEnergy.a2]);
   await page.locator('#act').press('Enter');
   await page.locator('#fb.good').filter({hasText:/Both fibre types contain phosphocreatine/}).waitFor();

   await page.goto(`${base}/alevel/#catchup-a6-fibres`);
   const practicePath='/alevel/independent-practice/muscle-fibre-evidence/';
   await page.locator(`.lesson-more a[href="${practicePath}"]`).press('Enter');
   await page.waitForURL(base+practicePath);
   await page.getByRole('heading',{name:'Muscle contraction and fibre types',exact:true}).waitFor();
   assert.equal(await page.locator('.ip-q').count(),3);
   assert.equal(await page.locator('main .model-answer').count(),0);
   for(let number=1;number<=3;number++){
    const answer=page.locator('#q'+number);
    await answer.getByRole('button',{name:"I've written my answers",exact:true}).press('Enter');
    if(number===1)assert.match(await answer.innerText(),/25%.*60%/s);
    if(number===2)assert.match(await answer.innerText(),/tropomyosin to move[\s\S]*detaches from actin/);
    if(number===3)assert.match(await answer.innerText(),/62%/);
    await reflows(page);
    await answer.getByRole('button',{name:number<3?'Continue to Q'+(number+1):'Finish',exact:true}).press('Enter');
   }
   await page.screenshot({path:`/tmp/narajos-muscle-fibre-evidence-${width}.png`,fullPage:true});
   await page.goto(`${base}/alevel/#catchup-a6-fibres`);
   await page.waitForURL(`${base}/alevel/#catchup-a6-fibres`);
   // Read the two corrected Learn explanations, and exercise both parts of
   // the existing synapse question with the keyboard at both widths.
   await page.goto(`${base}/alevel/#catchup-a6-actionpot`);
   await page.getByText(/As voltage-gated K⁺ channels close/).waitFor();
   assert.match(await page.locator('main').innerText(),/pump maintains the ion gradients/i);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'action potential Learn reflows');
   await page.screenshot({path:`/tmp/narajos-a6-action-recovery-${width}.png`,fullPage:true});
   await page.goto(`${base}/alevel/#catchup-a6-synapse`);
   await page.getByText(/At this synapse, acetylcholine is released/).waitFor();
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'synapse Learn reflows');
   await page.screenshot({path:`/tmp/narajos-a6-synapse-direction-${width}.png`,fullPage:true});
   await page.goto(`${base}/alevel/#catchup-a6-summation`);
   await page.getByText(/The direction of ion movement depends on the gradients/).waitFor();
   assert.match(await page.locator('main').innerText(),/In this model, chloride enters and potassium leaves/i);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'summation Learn reflows');
   await page.screenshot({path:`/tmp/narajos-a6-inhibition-model-${width}.png`,fullPage:true});
   await seek(page,'summation',inhibitionPrompt);
   await select(page,inhibition.opts[inhibition.a]);
   await page.locator('#act').press('Enter');await page.locator('#p2').waitFor({state:'visible'});
   await select(page,inhibition.opts2[inhibition.a2]);
   await page.locator('#act').press('Enter');await page.locator('#fb').waitFor({state:'visible'});
   assert.match(await page.locator('#fb').innerText(),/In this model.*chloride entry.*hyperpolarises/is);
   assert(await page.locator('#fb [data-learning-feedback="correct"]').count(),'inhibitory model answer is accepted');
   await reflows(page);
   await seek(page,'synapse',directionPrompt);
   await select(page,direction.opts[direction.a]);
   await page.locator('#act').press('Enter');
   await page.locator('#p2').waitFor({state:'visible'});
   await select(page,direction.opts2[direction.a2]);
   await page.locator('#act').press('Enter');
   await page.locator('#fb').waitFor({state:'visible'});
   assert.match(await page.locator('#fb').innerText(),/presynaptic terminal.*postsynaptic membrane/is);
   assert(await page.locator('#fb [data-learning-feedback="correct"]').count(),'correct synapse direction is accepted');
   await reflows(page);

   // Wrong response: diagnose the chosen distractor and preserve it and its
   // feedback through both teaching and Back, using the real lesson controls.
   await seek(page,'synapse',synapsePrompt);
   const wrong=await select(page,'Acetylcholine is hydrolysed faster, so fewer action potentials are produced');
   await page.locator('#act').press('Enter');
   await page.locator('#fb').waitFor({state:'visible'});
   let fb=await page.locator('#fb').innerText();
   assert.match(fb,/inhibiting the enzyme slows hydrolysis/i);
   // The correct option and its explanation stay concealed until a corrected attempt.
   assert.doesNotMatch(fb,/remains available in the cleft longer/i);
   assert.equal(await page.locator('#qf label.opt.right').count(),0,'correct option stays hidden');
   await reflows(page);
   if(width===320){
    const correct=page.locator('#qf label.opt.wrong');
    const positions=await correct.evaluate(el=>{const text=el.querySelector('.otext').getBoundingClientRect(),mark=el.querySelector('.mark').getBoundingClientRect(),box=el.getBoundingClientRect();return {textBottom:text.bottom,markTop:mark.top,markRight:mark.right,boxRight:box.right};});
    assert(positions.markTop>=positions.textBottom-1 && positions.markRight<=positions.boxRight, 'answer label wraps below the option at narrow width');
   }
   await detourAndReturn(page,wrong,fb,false);
   await page.screenshot({path:`/tmp/narajos-a6-inhibition-wrong-${width}.png`,fullPage:true});
   await page.getByRole('button',{name:'Try again',exact:true}).press('Enter');
   const corrected=await select(page,'Stimulation may last longer');
   await page.locator('#act').press('Enter');await page.locator('#fb [data-learning-feedback]').waitFor();
   fb=await page.locator('#fb').innerText();
   assert.match(fb,/remains available in the cleft longer.*continue binding/is);
   await detourAndReturn(page,corrected,fb);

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
   await select(page,'Acetylcholine stays in the cleft and keeps binding to receptors');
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
   assert.doesNotMatch(await page.locator('#fb').innerText(),/remains available in the cleft longer/i);
   await page.getByRole('button',{name:'Try again',exact:true}).press('Enter');
   await select(page,'Acetylcholine remains available for longer and can continue to bind receptors');
   await page.locator('#act').press('Enter');await page.locator('#fb [data-learning-feedback]').waitFor();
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

   // The essay card and its real question retain the key and explain the
   // direct effect without claiming a guaranteed contraction outcome.
   await seek(page,'ebeyond',nervePrompt,'p3w');
   await select(page,'Nerve agents block acetylcholine receptors, so no depolarisation can occur at all');
   await page.locator('#act').press('Enter');await page.locator('#fb').waitFor({state:'visible'});
   assert.match(await page.locator('#fb').innerText(),/receptor blocking.*not inhibition of acetylcholinesterase/is);
   assert.doesNotMatch(await page.locator('#fb').innerText(),/available longer.*prolong depolarising stimulation/is);
   await reflows(page);
   await page.getByRole('button',{name:'Try again',exact:true}).press('Enter');
   await select(page,'Acetylcholine is hydrolysed more slowly, so it can stimulate receptors for longer');
   await page.locator('#act').press('Enter');await page.locator('#fb [data-learning-feedback]').waitFor();
   assert.match(await page.locator('#fb').innerText(),/available longer.*prolong depolarising stimulation/is);
   await seek(page,'ebeyond',nervePrompt,'p3w');
   await select(page,'Acetylcholine is hydrolysed more slowly, so it can stimulate receptors for longer');
   await page.locator('#act').press('Enter');await page.locator('#fb').waitFor({state:'visible'});
   assert(await page.locator('#fb [data-learning-feedback="correct"]').count(),'nerve-agent answer is accepted');
   const nerveFeedback=await page.locator('#fb').innerText();
   assert.match(nerveFeedback,/effect on contraction depends on the conditions/i);
   await reflows(page);
   await page.screenshot({path:`/tmp/narajos-a6-nerve-agent-${width}.png`,fullPage:true});
   await page.locator('#act').press('Enter');await page.locator('#qf legend').waitFor();

   // The hypothetical passage does not establish whether a control existed.
   await seek(page,'pass6','The company says the trial');
   assert.match(await page.locator('#psg').textContent(),/hypothetical trial.*60 patients.*41 of them/is);
   assert.match(await page.locator('#psg .psrc').innerText(),/trial results.*hypothetical/i);
   await select(page,'41 of 60 is over two thirds of the patients, so this proves the toxin works');
   await page.locator('#act').press('Enter');await page.locator('#fb').waitFor({state:'visible'});
   assert.match(await page.locator('#fb').innerText(),/high proportion does not show the toxin caused the improvement/i);
   assert.doesNotMatch(await page.locator('#fb').innerText(),/does not say whether a placebo group was used/i);
   await reflows(page);
   await page.getByRole('button',{name:'Try again',exact:true}).press('Enter');
   await select(page,'The passage does not report a placebo group, so the result alone cannot show the cause');
   await page.locator('#act').press('Enter');await page.locator('#fb [data-learning-feedback]').waitFor();
   assert.match(await page.locator('#fb').innerText(),/does not say whether a placebo group was used/i);
   await seek(page,'pass6','The company says the trial');
   await select(page,'The passage does not report a placebo group, so the result alone cannot show the cause');
   await page.locator('#act').press('Enter');await page.locator('#fb').waitFor({state:'visible'});
   assert(await page.locator('#fb [data-learning-feedback="correct"]').count(),'evidence evaluation is accepted');
   const evaluationFeedback=await page.locator('#fb').innerText();
   assert.match(evaluationFeedback,/does not say whether a placebo group was used/i);
   assert.match(evaluationFeedback,/suitable control group would help test/i);
   assert.doesNotMatch(evaluationFeedback,/self-reported.*invalid|without a placebo group/i);
   await reflows(page);
   await page.screenshot({path:`/tmp/narajos-a6-trial-evaluation-${width}.png`,fullPage:true});
   await page.locator('#act').press('Enter');await page.locator('#qf legend').waitFor();

   // Each rotating percentage version is rendered and checked in its actual
   // lesson, using separate pages to select the two existing variants.
   for(const [index,q] of percentages.entries()){
    const variant=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
    variant.on('pageerror',e=>errors.push(e.message));
    await variant.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,route=>route.abort());
    try{
     await variant.addInitScript(value=>{Math.random=()=>value;},index===0?0:.999);
     const prompt=index===0?'calculate the percentage of patients whose pain was less severe':'In a second hypothetical trial, 36 of 48 patients';
     await findQuestion(variant,`${base}/alevel/#lesson-a6-pass6`,variant.locator('#qf legend').filter({hasText:prompt}));
     assert.match(await variant.locator('#psg').textContent(),/hypothetical trial/i);
     assert.match(await variant.locator('#psg .psrc').innerText(),/trial results.*hypothetical/i);
     await variant.locator('#numin').fill(String(q.a));await variant.locator('#act').press('Enter');
     await variant.locator('#fb').waitFor({state:'visible'});
     assert(await variant.locator('#fb [data-learning-feedback="correct"]').count(),`percentage variant ${index+1} is accepted`);
     assert.match(await variant.locator('#fb').innerText(),index===0?/41\s+60\s*× 100% = 68\.3%/:/36\s+48\s*× 100% = 75%/);
     await reflows(variant);
     await variant.screenshot({path:`/tmp/narajos-a6-trial-percent-${index+1}-${width}.png`,fullPage:true});
    }finally{await variant.close();}
   }
  } finally {await page.close();}
 }
 assert.deepEqual(errors,[],'no page errors');
 console.log('Topic 6 precision: keyed variants, wrong/correct feedback, synapse teaching/Back restoration, model self-review and 320/1280px passed.');
} finally {await browser.close();await new Promise(resolve=>server.close(resolve));}
