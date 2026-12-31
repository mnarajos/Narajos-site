import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { returnToHumanQuestion, waitWithReturnState } from "./human-learning-route-checks.mjs";

const { server, base } = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? { executablePath: '/usr/bin/chromium' } : {});
const root = `${base}/human-biology/`;
const key = scope => `narajos-human-challenge-v2-session-revise-f170/${scope}`;
const cases = [
  {section:'2.2.1', scope:'focus-system-hierarchy', label:/cells.*tissues.*organs.*systems/i, origin:'catchup/f170/2.2.1', target:'catchup/f170/2.2.1?review=1', teaching:/cells.*tissues.*organs.*systems/i},
  {section:'2.2.2', scope:'p-phys-homeostasis-cross', label:/oxygen.*working muscle/i, origin:'catchup/f170/2.2.2/1', target:'catchup/f170/2.2.2?review=3', teaching:/blood.*muscle/i},
  {section:'2.2.3', scope:'focus-ventilation', label:/calculat.*pulmonary ventilation/i, origin:'catchup/f170/2.2.3/1', target:'catchup/f170/2.2.3?review=2', teaching:/6\.0 L per minute/i}
];
const saved = (page, scope) => page.evaluate(k => JSON.parse(localStorage.getItem(k)), key(scope));

async function openPair(page, item) {
  await page.goto(`${root}#${item.origin}`);
  await page.locator('.k-catchup-concept').waitFor();
  const nav = page.getByRole('navigation', {name:'Learning routes'});
  assert.equal(await nav.getByText('Learn', {exact:true}).getAttribute('aria-current'), 'page');
  const link = nav.getByRole('link', {name:/Revise/i});
  assert.equal(await link.innerText(), 'Revise');
  const focused=['2.2.1','2.2.3'].includes(item.section);
  if(focused)assert.equal(await link.getAttribute('href'), '#challenge/f170/'+item.section+'?from='+item.origin);
  else assert.match(await link.getAttribute('aria-label'), item.label, `${item.section} names the selected objective accessibly`);
  const activity=focused?page.getByRole('link',{name:item.label}).filter({visible:true}):link;
  await activity.focus(); await page.keyboard.press('Enter');
  await page.locator('.k-question-view').waitFor();
  const state = await saved(page,item.scope);
  assert.equal(state.returnTo,item.origin,'opening Revise preserves the Learn step');
  assert.equal(await page.getByRole('navigation',{name:'Learning routes'}).getByText('Revise',{exact:true}).getAttribute('aria-current'),'page');
  if(item.section==='2.2.1') assert.deepEqual(state.queue,['p-phys-tissue-order-diagnostic'],'hierarchy practice is an exact singleton');
  if(item.section==='2.2.2') {
    const p=await page.evaluate(id=>window.KeystoneHumanProgressions.get(id),item.scope);
    const allowed=new Set([p.foundation,p.diagnostic,...p.core,p.challenge,
      'rx-hs-pulmonary','lp-f170-alveoli-features','lp-f170-alveolus-difference','lp-f170-thin-alveolus',
      'lp-f170-exercise-flow','rx-ex-stroke','rx-ex-calc','phys-ventilation','phys-ventilation-v2','phys-ventilation-v3']);
    assert(state.queue.every(id=>allowed.has(id)),'every oxygen-delivery question addresses the lesson');
    assert.equal(state.queue.length,12);
    assert.equal(state.queue.filter(id=>/^phys-ventilation(?:-v[23])?$/.test(id)).length,1,'one ventilation calculation per opening');
    assert.equal(state.queue[0],p.foundation); assert.equal(state.queue[1],p.diagnostic); assert.equal(state.queue.at(-1),p.challenge);
  }
  if(item.section==='2.2.3') {
    assert.equal(state.queue.length,3,'ventilation set contains the three authored questions');
    const families=await page.evaluate(ids=>ids.map(id=>window.KeystoneHumanChallenges.questions.find(q=>q.id===id)?.family),state.queue);
    assert(families.every(f=>f==='phys-ventilation'),'ventilation set contains only matching calculation questions');
  }
  return state;
}

try {
  for(const section of ['2.2.1','2.2.3','3.1.2','3.3.1']){
    const page=await browser.newPage({viewport:{width:390,height:844}});
    try{
      await page.goto(root+'#catchup/f170/'+section);
      const revise=page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Revise',exact:true});
      await revise.press('Enter');
      await page.locator('.k-question-view').waitFor();
      const storage='narajos-human-challenge-v2-session-topic-f170/'+section;
      const read=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),storage);
      const session=await read();
      assert.equal(session.scope,section);
      assert.equal(session.returnTo,'catchup/f170/'+section);
      assert.equal(session.queue.length,10);
      if(section==='2.2.3'){
        const respiratory=await page.evaluate(ids=>{
          const allowed=window.KeystoneHumanProgressions.tissueRoutes['2.2.3'].reviseQuestions;
          return ids.every(id=>allowed.includes(id)||allowed.includes(window.KeystoneHumanChallenges.questions.find(q=>q.id===id)?.family));
        },session.queue);
        assert(respiratory,'the breathing lesson opens only respiratory measurements and interpretations');
      }
      await page.reload();await page.locator('.k-question-view').waitFor();
      assert.deepEqual((await read()).queue,session.queue);
    }finally{await page.close();}
  }
  for(const item of cases){
    for(const returnPath of ['grouped','dedicated']){
      const page=await browser.newPage({viewport:{width:390,height:844}});
      try {
        const state=await openPair(page,item);
        if(item.section==='2.2.2'){
          state.index=1;
          await page.evaluate(([k,v])=>localStorage.setItem(k,JSON.stringify(v)),[key(item.scope),state]);
          await page.reload(); await page.locator('.k-question-view').waitFor();
        }
        const id=state.queue[state.index], q=await page.evaluate(id=>window.KeystoneHumanChallenges.questions.find(q=>q.id===id),id);
        if(q.type==='number') {
          await page.locator('#k-number').focus(); await page.keyboard.type('1');
        } else {
          const wrong=(q.correct+1)%q.options.length, choice=page.locator(`input[name="kchoice"][value="${wrong}"]`);
          await choice.focus(); await page.keyboard.press('Space');
        }
        await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
        await page.locator('.k-feedback.incorrect').waitFor();
        const before=await saved(page,item.scope);
        assert.equal(before.phase,'feedback');
        const prompt=await page.locator('.k-question-paper h1').innerText(), feedback=await page.locator('.k-feedback').innerText();
        await page.getByRole('link',{name:'Reteach',exact:true}).press('Enter');
        await page.locator('.k-catchup-concept').waitFor();
        assert.equal(new URL(page.url()).hash,`#${item.target}`,`${item.section} opens targeted teaching`);
        await page.getByText(item.teaching).first().waitFor({state:'visible'});
        await returnToHumanQuestion(page,returnPath);
        await waitWithReturnState(page, '.k-feedback.incorrect');
        const after=await saved(page,item.scope);
        assert.equal(after.returnTo,item.origin); assert.equal(after.index,state.index); assert.equal(after.phase,'feedback');
        assert.deepEqual(after.answers[id],before.answers[id],'response survives teaching');
        assert.equal(await page.locator('.k-question-paper h1').innerText(),prompt); assert.equal(await page.locator('.k-feedback').innerText(),feedback);
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3),'phone viewport fits');
        const learn=page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Learn',exact:true});
        assert.equal(await learn.getAttribute('href'),`#${item.origin}`); await learn.press('Enter');
        await page.locator('.k-catchup-concept').waitFor(); assert.equal(new URL(page.url()).hash,`#${item.origin}`,'Learn opens the originating step');
      } finally { await page.close(); }
    }
  }

  // The oxygen-delivery sequence ends in written self-review, not automatic marking.
  {
    const page=await browser.newPage(), item=cases[1];
    try {
      const state=await openPair(page,item), id=state.queue.at(-1);
      assert.equal(id,'p-phys-homeostasis-cross-challenge');
      state.index=state.queue.length-1;
      await page.evaluate(([k,v])=>localStorage.setItem(k,JSON.stringify(v)),[key(item.scope),state]);
      await page.reload();
      const draft='Ventilation renews alveolar air and blood carries oxygen to working muscle.';
      await page.locator('#k-written').fill(draft);
      await page.getByRole('link',{name:'Reteach',exact:true}).press('Enter');
      await page.locator('.k-catchup-concept').waitFor();
      assert.equal(new URL(page.url()).hash,'#catchup/f170/2.2.2?review=3','written question opens the worked explanation');
      const carbonDioxide=page.getByText(/Carbon dioxide produced by respiring muscle cells diffuses into the blood\./);
      await carbonDioxide.waitFor({state:'visible'});
      // 2.2.2 is a one-page lesson: Reteach focuses the teaching section for that worked step.
      const target=page.locator('.hb-seq-input[data-hb-review~="3"]');
      assert(await target.evaluate(el=>document.activeElement===el),'Reteach focuses the relevant teaching section');
      await page.locator('[data-hb-resume]').press('Enter');
      const restored=page.locator('#k-written'); await restored.waitFor({state:'visible'});
      assert.equal(await restored.inputValue(),draft,'Reteach restores the editable written draft');
      assert.equal(await restored.isEditable(),true,'the learner can still edit the draft after returning');
      await page.getByRole('button',{name:'Review answer',exact:true}).press('Enter');
      assert.equal(await page.locator('[data-learning-feedback="correct"]').count(),0,'written review is not marked correct');
      for(const select of await page.locator('[data-review-criterion]').all()) await select.selectOption('met');
      await page.getByRole('button',{name:'Finish review',exact:true}).press('Enter');
      await page.getByText('Self-reviewed',{exact:true}).waitFor();
      const review=await saved(page,item.scope); assert.equal(review.answers[id].text,draft); assert.equal(review.outcomes[state.index],'reviewed');
      const finish=page.locator('[data-k-action="next"]'); assert.match(await finish.innerText(),/^Finish\b/); await finish.press('Enter');
      await page.locator('.k-done').waitFor();
      assert.equal(await page.locator('.k-outcome-stats div').filter({has:page.getByText('self-reviewed',{exact:true})}).locator('dd').innerText(),'1');
      assert.match(await page.locator('.k-done').innerText(),/No objective first submissions were recorded/i);
    } finally {await page.close();}
  }

  // Existing section activities and direct progression/question URLs remain available.
  for(const scope of ['2.2.1','2.2.2','2.2.3','p-phys-tissue-order','p-phys-homeostasis-cross','p-phys-peakflow-technique','phys-ventilation']){
    const page=await browser.newPage();
    try {
      await page.goto(`${root}#challenge/f170/${scope}`); await page.locator('.k-question-view').waitFor();
      const state=await page.evaluate(()=>JSON.parse(localStorage.getItem('narajos-human-challenge-v2-session')));
      assert.equal(state.scope,scope,`existing ${scope} remains directly reachable`);
      if(scope.startsWith('2.2.')) assert(state.queue.length>1,'broader section queue remains available');
      if(scope==='phys-ventilation') {
        assert.deepEqual(state.queue,['phys-ventilation'],'direct question link opens the intended question');
        await page.getByRole('button',{name:'Hint',exact:true}).press('Enter');
        await page.locator('#k-number').fill('6.3');
        await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
        await page.locator('[data-learning-feedback="correct"]').waitFor();
        const guided=await page.evaluate(()=>JSON.parse(localStorage.getItem('narajos-human-challenge-v2-session')));
        assert.equal(guided.outcomes[0],'supported');
        assert(guided.queue.every(id=>id==='phys-ventilation'),'supported direct question may repeat but cannot add another objective');
      }
    } finally {await page.close();}
  }
  console.log('F170 systems Learn/Revise links, targeted Reteach, return, self-review and phone keyboard passed.');
} finally {await browser.close();server.close();}
