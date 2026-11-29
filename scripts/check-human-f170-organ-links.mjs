import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { chromium } from "playwright";
import { servePublic } from "./browser-test-site.mjs";

const { server, base } = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync("/usr/bin/chromium") ? { executablePath: "/usr/bin/chromium" } : {});
const root = `${base}/human-biology/`;
const key = scope => `narajos-human-challenge-v2-session-revise-f170/${scope}`;
const cases = [
  {section:"2.1.1",scope:"p-f170-physiology-function",label:/anatomy.*physiology/i,origin:"catchup/f170/2.1.1/1",target:"catchup/f170/2.1.1",text:/Anatomy describes structure; physiology investigates function/i},
  {section:"2.1.2",scope:"p-phys-heart-septum",label:/cardiac septum/i,origin:"catchup/f170/2.1.2/1",target:"catchup/f170/2.1.2?explain=septum",text:/septum/i},
  {section:"2.1.3",scope:"p-phys-bone-dexa",label:/DEXA/i,origin:"catchup/f170/2.1.3/1",target:"catchup/f170/2.1.3/2",text:/Bone mineral density describes mineral content.*DEXA scans estimate it and help assess osteoporosis/i},
  {section:"2.1.4",scope:"p-phys-transplant",label:/rejection/i,origin:"catchup/f170/2.1.4/1",target:"catchup/f170/2.1.4",text:/immune system.*recognise donor antigens.*rejection/i}
];
const saved = (page, scope) => page.evaluate(k => JSON.parse(localStorage.getItem(k)), key(scope));

async function openPair(page, item) {
  await page.goto(`${root}#${item.origin}`);
  await page.locator('.k-catchup-concept').waitFor();
  const nav = page.getByRole('navigation',{name:'Learning routes'});
  assert.equal(await nav.getByText('Learn',{exact:true}).getAttribute('aria-current'),'page');
  const link = nav.getByRole('link',{name:/Revise/i});
  assert.match(await link.innerText(),item.label,`Revise label names the focused objective in ${item.section}`);
  await link.focus(); await page.keyboard.press('Enter');
  await page.locator('.k-question-view').waitFor();
  const state = await saved(page,item.scope);
  assert.equal(state.returnTo,item.origin,'opening Revise preserves the Learn step');
  const point = await page.evaluate(id=>window.KeystoneHumanProgressions.get(id),item.scope);
  assert.equal(state.queue[0],point.foundation); assert.equal(state.queue[1],point.diagnostic); assert.equal(state.queue.at(-1),point.challenge);
  assert.equal(await page.getByRole('navigation',{name:'Learning routes'}).getByText('Revise',{exact:true}).getAttribute('aria-current'),'page');
  return state;
}

try {
  for(const item of cases){
    for(const returnPath of ['grouped','dedicated']){
      const page=await browser.newPage({viewport:{width:390,height:844}});
      try {
        const state=await openPair(page,item);
        // Test the question about the named idea, not merely the introductory foundation.
        state.index=1;
        await page.evaluate(([k,v])=>localStorage.setItem(k,JSON.stringify(v)),[key(item.scope),state]);
        await page.reload(); await page.locator('.k-question-view').waitFor();
        const id=state.queue[1], q=await page.evaluate(id=>window.KeystoneHumanChallenges.questions.find(q=>q.id===id),id);
        const wrong=(q.correct+1)%q.options.length, choice=page.locator(`input[name="kchoice"][value="${wrong}"]`);
        await choice.focus(); await page.keyboard.press('Space');
        await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
        await page.locator('.k-feedback.incorrect').waitFor();
        const before=await saved(page,item.scope);
        assert.equal(before.phase,'feedback'); assert.deepEqual(before.answers[id].selected,[wrong]);
        const prompt=await page.locator('.k-question-paper h1').innerText();
        const feedback=await page.locator('.k-feedback').innerText();
        await page.getByRole('link',{name:'Reteach',exact:true}).press('Enter'); await page.locator('#leave-confirm').press('Enter');
        await page.locator('.k-catchup-concept').waitFor();
        assert.equal(new URL(page.url()).hash,`#${item.target}`,`${item.section} opens targeted teaching`);
        const teaching=page.getByText(item.text).first(); await teaching.waitFor({state:'visible'});
        if(item.section==='2.1.2'){
          const septum=page.locator('[data-hb-explanation="septum"]'); await septum.waitFor({state:'visible'}); assert(await septum.evaluate(el=>document.activeElement===el),'Reteach focuses the septum explanation');
          const text=await septum.innerText(); assert.match(text,/septum/i); assert.match(text,/higher.pressure|pressure.*higher/i); assert.match(text,/left.*right/i);
        }
        const routes=page.getByRole('navigation',{name:'Learning routes'}), grouped=routes.getByRole('link',{name:/Revise/i}), dedicated=page.locator('[data-hb-resume]');
        await dedicated.waitFor({state:'visible'}); assert.equal(await grouped.getAttribute('href'),await dedicated.getAttribute('href'),'both links return to the same session');
        await (returnPath==='grouped'?grouped:dedicated).press('Enter'); await page.locator('.k-feedback.incorrect').waitFor();
        const after=await saved(page,item.scope);
        assert.equal(after.returnTo,item.origin,'return retains original Learn step'); assert.equal(after.index,1); assert.equal(after.phase,'feedback');
        assert.deepEqual(after.answers[id].selected,[wrong]);
        assert.equal(await page.locator('.k-question-paper h1').innerText(),prompt); assert.equal(await page.locator('.k-feedback').innerText(),feedback);
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3),'phone viewport fits');
        const learn=page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Learn',exact:true});
        assert.equal(await learn.getAttribute('href'),`#${item.origin}`); await learn.press('Enter'); await page.locator('#leave-confirm').press('Enter');
        await page.locator('.k-catchup-concept').waitFor(); assert.equal(new URL(page.url()).hash,`#${item.origin}`,'Learn returns to the actual originating step');
      } finally {await page.close();}
    }
  }
  // A completed written DEXA review remains self-review and names the next action accurately.
  for (const hasNext of [false, true]) {
    const page=await browser.newPage();
    const item=cases[2];
    try {
      const state=await openPair(page,item);
      const questionId=state.queue.at(-1);
      assert.equal(questionId,'p-phys-bone-dexa-challenge');
      if(hasNext)state.queue.push(state.queue[0]);
      state.index=hasNext?state.queue.length-2:state.queue.length-1;
      await page.evaluate(([k,v])=>localStorage.setItem(k,JSON.stringify(v)),[key(item.scope),state]);
      await page.reload();
      const draft='A DEXA result measures bone mineral density, but pain has several possible causes.';
      await page.locator('#k-written').fill(draft);
      await page.getByRole('button',{name:'Review answer',exact:true}).press('Enter');
      assert.equal(await page.locator('[data-learning-feedback="correct"]').count(),0,'written review is not marked correct');
      for(const select of await page.locator('[data-review-criterion]').all())await select.selectOption('met');
      await page.getByRole('button',{name:'Finish review',exact:true}).press('Enter');
      await page.getByText('Self-reviewed',{exact:true}).waitFor();
      const reviewed=await saved(page,item.scope);
      assert.equal(reviewed.answers[questionId].text,draft);
      assert.equal(reviewed.outcomes[state.index],'reviewed');
      assert.equal(await page.locator('[data-learning-feedback="correct"]').count(),0,'finished self-review is not praised as checked success');
      const next=page.locator('[data-k-action="next"]');
      assert.match(await next.innerText(),hasNext?/^Continue\b/:/^Finish\b/);
      assert(await next.evaluate(el=>el.classList.contains('primary')),'next action is prominent');
      await next.press('Enter');
      if(hasNext){
        await page.locator('.k-question-view').waitFor();
        const current=await saved(page,item.scope);
        assert.equal(current.index,state.index+1,'Continue opens the next question');
        assert.equal(current.queue[current.index],state.queue.at(-1));
      }else{
        await page.locator('.k-done').waitFor();
        assert.equal(await page.locator('.k-outcome-stats div').filter({has:page.getByText('self-reviewed',{exact:true})}).locator('dd').innerText(),'1','completion reports self-review');
        assert.match(await page.locator('.k-done').innerText(),/No objective first submissions were recorded/i);
      }
    } finally {await page.close();}
  }
  // Keep existing direct question links, individual progression routes and broader section queues.
  for(const scope of ['p-f170-physiology-function','p-phys-heart-septum','p-phys-bone-dexa','p-phys-transplant','2.1.1','2.1.2','2.1.3','2.1.4']){
    const page=await browser.newPage();
    try {
      await page.goto(`${root}#challenge/f170/${scope}`); await page.locator('.k-question-view').waitFor();
      const state=await page.evaluate(()=>JSON.parse(localStorage.getItem('narajos-human-challenge-v2-session')));
      assert.equal(state.scope,scope,`existing ${scope} remains directly reachable`);
      if(scope.startsWith('2.1.'))assert(state.queue.length>1,'broader section queue remains available');
    } finally {await page.close();}
  }
  console.log('F170 organ-system Learn/Revise pairs, targeted Reteach, both return links, direct routes and phone keyboard passed.');
} finally {await browser.close();server.close();}
