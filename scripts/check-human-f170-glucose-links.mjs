import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic();
const browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
const root=`${base}/human-biology/`;
const key=scope=>`narajos-human-challenge-v2-session-revise-f170/${scope}`;
const saved=(page,scope)=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key(scope));

async function openPair(page,section,scope,origin,label){
  await page.goto(`${root}#${origin}`);
  await page.locator('.k-catchup-concept').waitFor();
  const routes=page.getByRole('navigation',{name:'Learning routes'});
  assert.equal(await routes.getByText('Learn',{exact:true}).getAttribute('aria-current'),'page');
  const revise=routes.getByRole('link',{name:/Revise/i});
  assert.match(await revise.innerText(),label,`${section} identifies its objective`);
  await revise.focus(); await page.keyboard.press('Enter');
  await page.locator('.k-question-view').waitFor();
  const state=await saved(page,scope);
  assert.equal(state.returnTo,origin,'Revise keeps its original Learn step');
  assert.equal(await page.getByRole('navigation',{name:'Learning routes'}).getByText('Revise',{exact:true}).getAttribute('aria-current'),'page');
  return state;
}

async function showTeachingAndReturn(page,origin,target,teaching,returnPath){
  await page.getByRole('link',{name:'Reteach',exact:true}).press('Enter');
  await page.locator('#leave-confirm').press('Enter');
  await page.locator('.k-catchup-concept').waitFor();
  assert.equal(new URL(page.url()).hash,`#${target}`,'Reteach opens the question-specific explanation');
  await page.getByText(teaching).first().waitFor({state:'visible'});
  const grouped=page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:/Revise/i});
  const dedicated=page.locator('[data-hb-resume]');
  await dedicated.waitFor({state:'visible'});
  assert.equal(await grouped.getAttribute('href'),await dedicated.getAttribute('href'),'both links return to the same session');
  await (returnPath==='grouped'?grouped:dedicated).press('Enter');
  await page.locator('.k-question-view').waitFor();
  const learn=page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Learn',exact:true});
  assert.equal(await learn.getAttribute('href'),`#${origin}`,'return retains the original Learn step');
}

try {
  // An incorrect checked insulin answer and its feedback survive both routes back from teaching.
  for(const returnPath of ['grouped','dedicated']){
    const page=await browser.newPage({viewport:{width:390,height:844}});
    try {
      const scope='p-endo-insulin-loop', origin='catchup/f170/3.1.1/1';
      const state=await openPair(page,'3.1.1',scope,origin,/insulin|blood glucose/i);
      const point=await page.evaluate(id=>window.KeystoneHumanProgressions.get(id),scope);
      assert.equal(state.queue[0],point.foundation);assert.equal(state.queue[1],point.diagnostic);assert.equal(state.queue.at(-1),point.challenge);
      state.index=1;await page.evaluate(([k,v])=>localStorage.setItem(k,JSON.stringify(v)),[key(scope),state]);await page.reload();
      const id=state.queue[state.index],q=await page.evaluate(id=>window.KeystoneHumanChallenges.questions.find(q=>q.id===id),id);
      const wrong=(q.correct+1)%q.options.length,choice=page.locator(`input[name="kchoice"][value="${wrong}"]`);
      await choice.focus();await page.keyboard.press('Space');await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
      await page.locator('.k-feedback.incorrect').waitFor();
      const before=await saved(page,scope),feedback=await page.locator('.k-feedback').innerText(),question=await page.locator('.k-question-paper h1').innerText();
      assert.deepEqual(before.answers[id].selected,[wrong]);
      await showTeachingAndReturn(page,origin,'catchup/f170/3.1.1?review=3',/insulin promotes glycogen synthesis/i,returnPath);
      await page.locator('.k-feedback.incorrect').waitFor();
      const after=await saved(page,scope);
      assert.equal(after.phase,'feedback');assert.equal(after.index,state.index);assert.deepEqual(after.answers[id],before.answers[id]);
      assert.equal(await page.locator('.k-question-paper h1').innerText(),question);assert.equal(await page.locator('.k-feedback').innerText(),feedback);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3),'the insulin journey fits phone width');
    } finally {await page.close();}
  }

  // The worked glucose curve and a second series support a comparison, not a diagnosis.
  for(const returnPath of ['grouped','dedicated']){
    const page=await browser.newPage({viewport:{width:390,height:844}});
    try {
      const scope='focus-glucose-tolerance',origin='catchup/f170/3.1.2/1';
      const state=await openPair(page,'3.1.2',scope,origin,/glucose.tolerance/i);
      assert.deepEqual(state.queue,['learn-glucose-guided','learn-glucose-followup','learn-glucose-apply'],'the sequence reuses the three matching teaching tasks');
      await page.getByRole('img',{name:/glucose.*time/i}).waitFor();
      await page.getByText('Graph values in a table',{exact:true}).press('Enter');
      const graph=page.getByRole('table',{name:/fictional glucose data/i});
      await graph.waitFor();assert.match(await graph.innerText(),/8\.8/);assert.match(await graph.innerText(),/5\.3/);
      assert.match(await page.locator('.k-reading-prompt').innerText(),/5\.0.*8\.8.*7\.2/i,'the second series is supplied with the graph');
      const wrong=page.getByRole('radio',{name:/proves.*pancreas.*no insulin/i});
      await wrong.focus();await page.keyboard.press('Space');await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
      await page.locator('.k-feedback.incorrect').waitFor();
      const before=await saved(page,scope),feedback=await page.locator('.k-feedback').innerText(),question=await page.locator('.k-question-paper h1').innerText();
      await showTeachingAndReturn(page,origin,'catchup/f170/3.1.2?review=3',/cannot identify.*secretion.*sensitivity/i,returnPath);
      await page.locator('.k-feedback.incorrect').waitFor();
      const after=await saved(page,scope);
      assert.equal(after.phase,'feedback');assert.equal(after.index,0);assert.deepEqual(after.answers[state.queue[0]],before.answers[state.queue[0]]);
      assert.equal(await page.locator('.k-question-paper h1').innerText(),question);assert.equal(await page.locator('.k-feedback').innerText(),feedback);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3),'the glucose journey fits phone width');
    } finally {await page.close();}
  }

  // The final written comparison remains an editable draft through targeted Reteach,
  // and is self-reviewed rather than claimed to be automatically marked.
  {
    const page=await browser.newPage({viewport:{width:390,height:844}});
    try {
      const scope='focus-glucose-tolerance',origin='catchup/f170/3.1.2/2';
      const state=await openPair(page,'3.1.2',scope,origin,/glucose.tolerance/i);
      const id=state.queue.at(-1);assert.equal(id,'learn-glucose-apply');state.index=state.queue.length-1;
      await page.evaluate(([k,v])=>localStorage.setItem(k,JSON.stringify(v)),[key(scope),state]);await page.reload();
      const table=page.getByRole('table',{name:/fictional blood glucose concentrations/i});await table.waitFor();
      const values=await table.innerText();for(const value of ['4.8','8.0','5.5','6.2','9.3','6.6'])assert(values.includes(value),`table contains ${value}`);
      const draft='B starts higher; compare each fall and baseline before inferring a mechanism.';
      await page.locator('#k-written').fill(draft);
      await showTeachingAndReturn(page,origin,'catchup/f170/3.1.2?review=3',/cannot identify.*secretion.*sensitivity/i,'dedicated');
      const restored=page.locator('#k-written');await restored.waitFor({state:'visible'});
      assert.equal(await restored.inputValue(),draft);assert(await restored.isEditable());
      await page.getByRole('button',{name:'Review answer',exact:true}).press('Enter');
      assert.equal(await page.locator('[data-learning-feedback="correct"]').count(),0,'written review is not marked correct');
      const review=await page.locator('[data-review-criterion]').count();assert(review>0,'question-specific criteria are available');
      assert.match(await page.locator('.k-question-paper').innerText(),/further|evidence|comparable|measurements/i);
      for(const select of await page.locator('[data-review-criterion]').all())await select.selectOption('met');
      await page.getByRole('button',{name:'Finish review',exact:true}).press('Enter');
      await page.getByText('Self-reviewed',{exact:true}).waitFor();
      const current=await saved(page,scope);assert.equal(current.outcomes[state.index],'reviewed');assert.equal(current.answers[id].text,draft);
      const finish=page.locator('[data-k-action="next"]');assert.match(await finish.innerText(),/^Finish\b/);await finish.press('Enter');
      await page.locator('.k-done').waitFor();
      assert.equal(await page.locator('.k-outcome-stats div').filter({has:page.getByText('self-reviewed',{exact:true})}).locator('dd').innerText(),'1');
      assert.match(await page.locator('.k-done').innerText(),/No objective first submissions were recorded/i);
    } finally {await page.close();}
  }

  // A slower fall is an observation; the activity must not claim that the
  // curve alone establishes receptor dysfunction or another mechanism.
  {
    const page=await browser.newPage({viewport:{width:390,height:844}});
    try {
      const scope='focus-glucose-tolerance',origin='catchup/f170/3.1.2/1';
      const state=await openPair(page,'3.1.2',scope,origin,/glucose.tolerance/i);state.index=1;
      await page.evaluate(([k,v])=>localStorage.setItem(k,JSON.stringify(v)),[key(scope),state]);await page.reload();
      assert.match(await page.locator('.k-reading-prompt').innerText(),/curve.*falls slowly/i);
      const answer=page.getByRole('radio',{name:/describes a slower fall in recorded glucose/i});
      await answer.focus();await page.keyboard.press('Space');await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
      await page.locator('[data-learning-feedback="correct"]').waitFor();
      assert.match(await page.locator('.k-feedback').innerText(),/additional evidence.*mechanism/i);
    } finally {await page.close();}
  }

  // Existing broader activities and direct links stay available.
  for(const scope of ['3.1.1','3.1.2','p-endo-insulin-loop','p-endo-type1']){
    const page=await browser.newPage();
    try {
      await page.goto(`${root}#challenge/f170/${scope}`);await page.locator('.k-question-view').waitFor();
      const state=await page.evaluate(()=>JSON.parse(localStorage.getItem('narajos-human-challenge-v2-session')));
      assert.equal(state.scope,scope,`existing ${scope} stays reachable`);
      if(scope.startsWith('3.1.'))assert(state.queue.length>1,'broader section practice remains available');
    } finally {await page.close();}
  }
  // The retained type-1 practice returns to its diabetes explanation, not the
  // glucose-curve worked example, and returns the learner's checked response.
  {
    const page=await browser.newPage({viewport:{width:390,height:844}});
    try {
      await page.goto(`${root}#challenge/f170/p-endo-type1`);await page.locator('.k-question-view').waitFor();
      const k='narajos-human-challenge-v2-session',state=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),k);
      state.index=1;await page.evaluate(([k,v])=>localStorage.setItem(k,JSON.stringify(v)),[k,state]);await page.reload();
      const id=state.queue[1],q=await page.evaluate(id=>window.KeystoneHumanChallenges.questions.find(q=>q.id===id),id);
      const wrong=(q.correct+1)%q.options.length;await page.locator(`input[name="kchoice"][value="${wrong}"]`).check();
      await page.getByRole('button',{name:'Check',exact:true}).press('Enter');await page.locator('.k-feedback.incorrect').waitFor();
      const before=await page.locator('.k-feedback').innerText();
      await page.getByRole('link',{name:'Reteach',exact:true}).press('Enter');await page.locator('#leave-confirm').press('Enter');
      await page.locator('.k-catchup-concept').waitFor();assert.equal(new URL(page.url()).hash,'#catchup/f170/3.1.2?explain=diabetes');
      const teaching=page.locator('[data-hb-explanation="diabetes"]');await teaching.waitFor({state:'visible'});
      assert(await teaching.evaluate(el=>document.activeElement===el));
      const text=await teaching.innerText();assert.match(text,/insulin replacement/i);assert.match(text,/monitoring/i);assert.match(text,/curve alone does not identify/i);
      await page.locator('[data-hb-resume]').press('Enter');await page.locator('.k-feedback.incorrect').waitFor();
      const after=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),k);assert.deepEqual(after.answers[id].selected,[wrong]);assert.equal(await page.locator('.k-feedback').innerText(),before);
    } finally {await page.close();}
  }
  console.log('F170 insulin and glucose-tolerance Learn/Revise links, teaching return, and phone keyboard passed.');
} finally {await browser.close();server.close();}
