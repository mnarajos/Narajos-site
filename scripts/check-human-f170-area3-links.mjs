import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { returnToHumanQuestion, waitWithReturnState } from "./human-learning-route-checks.mjs";

const {server,base}=await servePublic();
const browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
const root=`${base}/human-biology/`;
const key=scope=>`narajos-human-challenge-v2-session-revise-f170/${scope}`;
const saved=(page,scope)=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key(scope));
const cases=[
  {section:'3.2.1',scope:'p-endo-reflex-arc',label:/reflex pathways/i,origin:'catchup/f170/3.2.1/1',target:'catchup/f170/3.2.1?explain=reflex',teaching:/motor neurone.*muscle/i},
  {section:'3.2.2',scope:'p-endo-brain',label:/brain regions.*functions/i,origin:'catchup/f170/3.2.2',target:'catchup/f170/3.2.2?review=2',teaching:/cerebellum.*coordination/i},
  {section:'3.3.1',scope:'cell-testis-photo-evidence',label:/recognis.*testicular tissue/i,origin:'catchup/f170/3.3.1/1',target:'catchup/f170/3.3.1?explain=testis',teaching:/layers.*germ cells/i},
  {section:'3.3.2',scope:'p-endo-repro-hormones',label:/reproductive hormones.*ovulation/i,origin:'catchup/f170/3.3.2/1',target:'catchup/f170/3.3.2?explain=reproductive-hormones',teaching:/surge.*ovulation/i},
  {section:'3.3.3',scope:'p-endo-menopause',label:/ovarian ageing.*menopause/i,origin:'catchup/f170/3.3.3',target:'catchup/f170/3.3.3?review=1',teaching:/function of the ovarian follicles/i}
];

async function openPair(page,item){
  await page.goto(`${root}#${item.origin}`); await page.locator('.k-catchup-concept').waitFor();
  const routes=page.getByRole('navigation',{name:'Learning routes'});
  assert.equal(await routes.getByText('Learn',{exact:true}).getAttribute('aria-current'),'page');
  const revise=routes.getByRole('link',{name:/Revise/i});
  assert.equal(await revise.innerText(),'Revise');
  const focused=item.section==='3.3.1';
  if(focused)assert.equal(await revise.getAttribute('href'), '#challenge/f170/'+item.section+'?from='+item.origin);
  else assert.match(await revise.getAttribute('aria-label'),item.label);
  const activity=focused?page.getByRole('link',{name:item.label}).filter({visible:true}):revise;
  await activity.focus();await page.keyboard.press('Enter');await page.locator('.k-question-view').waitFor();
  const state=await saved(page,item.scope);assert.equal(state.scope,item.scope);assert.equal(state.returnTo,item.origin);
  assert.equal(await page.getByRole('navigation',{name:'Learning routes'}).getByText('Revise',{exact:true}).getAttribute('aria-current'),'page');
  if(item.scope.startsWith('p-')){
    const point=await page.evaluate(id=>window.KeystoneHumanProgressions.get(id),item.scope);
    assert.equal(state.queue[0],point.foundation);assert.equal(state.queue[1],point.diagnostic);assert.equal(state.queue.at(-1),point.challenge);
  }else assert.deepEqual(state.queue,['cell-testis-photo-evidence']);
  return state;
}

try{
  for(const item of cases){
    for(const returnPath of ['grouped','dedicated']){
      const page=await browser.newPage({viewport:{width:390,height:844}});
      try{
        const state=await openPair(page,item);state.index=item.scope.startsWith('p-')?1:0;
        await page.evaluate(([k,v])=>localStorage.setItem(k,JSON.stringify(v)),[key(item.scope),state]);await page.reload();await page.locator('.k-question-view').waitFor();
        const id=state.queue[state.index],q=await page.evaluate(id=>window.KeystoneHumanChallenges.questions.find(q=>q.id===id),id);
        const wrong=(q.correct+1)%q.options.length,choice=page.locator(`input[name="kchoice"][value="${wrong}"]`);
        await choice.focus();await page.keyboard.press('Space');await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
        await page.locator('.k-feedback.incorrect').waitFor();const before=await saved(page,item.scope),prompt=await page.locator('.k-question-paper h1').innerText(),feedback=await page.locator('.k-feedback').innerText();
        assert.deepEqual(before.answers[id].selected,[wrong]);
        await page.getByRole('link',{name:'Reteach',exact:true}).press('Enter');
        await page.locator('.k-catchup-concept').waitFor();assert.equal(new URL(page.url()).hash,`#${item.target}`);
        await page.locator('p, li, figcaption, h2, h3').filter({hasText:item.teaching}).first().waitFor({state:'visible'});
        if(item.scope==='cell-testis-photo-evidence'){
          const figure=page.locator('[data-hb-explanation="testis"]');
          await figure.locator('img[src="/assets/micrographs/hb-testis.webp"]').waitFor({state:'visible'});
          assert.equal(await figure.locator('img[src="/assets/micrographs/hb-endometrium.webp"]').count(),0);
        }
        await returnToHumanQuestion(page,returnPath);
        await waitWithReturnState(page, '.k-feedback.incorrect');
        const after=await saved(page,item.scope);assert.equal(after.index,state.index);assert.equal(after.phase,'feedback');assert.equal(after.returnTo,item.origin);assert.deepEqual(after.answers[id],before.answers[id]);
        assert.equal(await page.locator('.k-question-paper h1').innerText(),prompt);assert.equal(await page.locator('.k-feedback').innerText(),feedback);
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3),'phone width has no horizontal overflow');
        const learn=page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Learn',exact:true});assert.equal(await learn.getAttribute('href'),`#${item.origin}`);
        await learn.press('Enter');await page.locator('.k-catchup-concept').waitFor();assert.equal(new URL(page.url()).hash,`#${item.origin}`);
      }finally{await page.close();}
    }
  }
  // Written explanations remain editable through teaching and self-reviewed at completion.
  {
    const item=cases[0],page=await browser.newPage({viewport:{width:390,height:844}});
    try{
      const state=await openPair(page,item),id=state.queue.at(-1);assert.equal(id,'p-endo-reflex-arc-challenge');state.index=state.queue.length-1;
      await page.evaluate(([k,v])=>localStorage.setItem(k,JSON.stringify(v)),[key(item.scope),state]);await page.reload();
      const draft='A damaged sensory neurone can prevent the signal reaching the spinal cord.';
      await page.locator('#k-written').fill(draft);await page.getByRole('link',{name:'Reteach',exact:true}).press('Enter');
      await page.locator('.k-catchup-concept').waitFor();await page.locator('[data-hb-resume]').press('Enter');
      assert.equal(await page.locator('#k-written').inputValue(),draft);assert(await page.locator('#k-written').isEditable());
      await page.getByRole('button',{name:'Review answer',exact:true}).press('Enter');assert.equal(await page.locator('[data-learning-feedback="correct"]').count(),0);
      assert(await page.locator('[data-review-criterion]').count()>0,'question-specific review criteria are available');
      for(const select of await page.locator('[data-review-criterion]').all())await select.selectOption('met');
      await page.getByRole('button',{name:'Finish review',exact:true}).press('Enter');await page.getByText('Self-reviewed',{exact:true}).waitFor();
      const reviewed=await saved(page,item.scope);assert.equal(reviewed.outcomes[state.index],'reviewed');assert.equal(reviewed.answers[id].text,draft);
      const next=page.locator('[data-k-action="next"]');assert.match(await next.innerText(),/^Finish\b/);await next.press('Enter');await page.locator('.k-done').waitFor();
      assert.equal(await page.locator('.k-outcome-stats div').filter({has:page.getByText('self-reviewed',{exact:true})}).locator('dd').innerText(),'1');
      assert.match(await page.locator('.k-done').innerText(),/No objective first submissions were recorded/i);
    }finally{await page.close();}
  }
  // Related direct activities must open their own explanation, not a different
  // objective in the same section, and return the learner's work.
  for(const related of [
    {scope:'endo-ms-myelin',target:'catchup/f170/3.2.1?explain=myelin',teaching:/myelin insulates/i},
    {scope:'p-endo-gametes',target:'catchup/f170/3.3.1/1',teaching:/epididymis/i},
    {scope:'f170-gamete-contributions',target:'catchup/f170/3.3.1?explain=gamete-contributions',teaching:/flagellum propels/i,written:true}
  ]){
    const page=await browser.newPage({viewport:{width:390,height:844}});
    try{
      await page.goto(`${root}#challenge/f170/${related.scope}`);await page.locator('.k-question-view').waitFor();
      const k='narajos-human-challenge-v2-session',state=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),k);
      const id=state.queue[0],q=await page.evaluate(id=>window.KeystoneHumanChallenges.questions.find(q=>q.id===id),id);
      let feedback;
      if(related.written)await page.locator('#k-written').fill('The egg contributes cytoplasm as well as chromosomes.');
      else{
        const wrong=(q.correct+1)%q.options.length;await page.locator(`input[name="kchoice"][value="${wrong}"]`).check();
        await page.getByRole('button',{name:'Check',exact:true}).press('Enter');await page.locator('.k-feedback.incorrect').waitFor();feedback=await page.locator('.k-feedback').innerText();
      }
      const before=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),k);
      await page.getByRole('link',{name:'Reteach',exact:true}).press('Enter');
      await page.locator('.k-catchup-concept').waitFor();assert.equal(new URL(page.url()).hash,`#${related.target}`);await page.locator('p, li, figcaption, h2, h3').filter({hasText:related.teaching}).first().waitFor({state:'visible'});
      await page.locator('[data-hb-resume]').press('Enter');await page.locator('.k-question-view').waitFor();
      if(related.written)assert.equal(await page.locator('#k-written').inputValue(),'The egg contributes cytoplasm as well as chromosomes.');
      else{await page.locator('.k-feedback.incorrect').waitFor();assert.equal(await page.locator('.k-feedback').innerText(),feedback);assert.deepEqual((await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),k)).answers[id],before.answers[id]);}
    }finally{await page.close();}
  }
  // Existing broad section and focused direct routes remain available.
  for(const scope of ['3.2.1','3.2.2','3.3.1','3.3.2','3.3.3','p-endo-reflex-arc','p-endo-brain','p-endo-gametes','p-endo-repro-hormones','p-endo-menopause']){
    const page=await browser.newPage();
    try{
      await page.goto(`${root}#challenge/f170/${scope}`);await page.locator('.k-question-view').waitFor();
      const state=await page.evaluate(()=>JSON.parse(localStorage.getItem('narajos-human-challenge-v2-session')));assert.equal(state.scope,scope);
      if(/^3\./.test(scope))assert(state.queue.length>1,`${scope} retains the broader section queue`);
    }finally{await page.close();}
  }
  console.log('F170 Area 3 focused learning routes, Reteach returns and phone keyboard passed.');
}finally{await browser.close();server.close();}
