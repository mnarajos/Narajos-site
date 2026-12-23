import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { completeInlineLesson } from './senior-lesson-helpers.mjs';

const pairs = [
  {id:'osmosis', learn:'osmosis', title:'Osmosis (part 1)', learnTitle:'Osmosis'},
  {id:'active', learn:'active-transport', title:'Active transport', learnTitle:'Active transport'}
];
// A lesson with its own written Learn page: the topic row, the Learn tab and Reteach open that page.
async function writtenLesson(page,base,topic,set,title){
  await page.goto(base+'/gcse/#topic-'+topic);
  assert.match(await page.locator(`[data-lesson="${topic}-${set}"] a.hub-row-title`).getAttribute('href'),new RegExp('generic=1&topic='+topic+'-'+set+'&'));
  await page.goto(base+'/gcse/#lesson-'+topic+'-'+set);
  const lessonLearn=page.locator('#lesson-learn');
  await lessonLearn.waitFor();
  assert.equal(await lessonLearn.getAttribute('aria-label'),'Reteach: '+title);
  assert.equal(await page.locator('#question-learn').count(),0,set+': no question is matched to a shared lesson');
  await lessonLearn.press('Enter');
  await page.frameLocator('#gcse-learn-dialog iframe').getByRole('heading',{name:title,exact:true}).waitFor();
  await page.getByRole('button',{name:'Return to question',exact:true}).press('Enter');
  await page.locator('#gcse-learn-dialog').waitFor({state:'detached'});
}
const {server,base} = await servePublic();
let browser;
try {
  browser = await chromium.launch({headless:true,...(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {})});
  const context = await browser.newContext({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'});
  await context.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());
  const page = await context.newPage();
  await page.addInitScript(() => { window.name='kstest'; });
  const errors=[];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(base+'/');
  await page.locator('main a[href="/gcse/"]').tap();
  const subjects=page.getByRole('navigation',{name:'GCSE Science subjects'});
  for(const [subject,count,lastTopic] of [
    ['Biology',7,'Ecology'],['Chemistry',10,'Using resources'],['Physics',7,'Magnetism and electromagnetism']
  ]){
    await subjects.getByRole('link',{name:subject+' '+count+' topics'}).press('Enter');
    await page.getByRole('heading',{name:subject+' topics',level:1}).waitFor();
    assert.equal(await page.locator('.topics .topic').count(),count);
    await page.locator('.topics').getByRole('link',{name:new RegExp(lastTopic)}).tap();
    await page.getByRole('heading',{name:new RegExp(lastTopic),level:1}).waitFor();
    await page.locator('.crumb').getByRole('link',{name:subject,exact:true}).press('Enter');
    await page.reload();
    await page.getByRole('heading',{name:subject+' topics',level:1}).waitFor();
    await page.getByRole('link',{name:'← GCSE Science',exact:true}).press('Enter');
    await page.getByRole('heading',{name:'Choose a subject',exact:true,level:1}).waitFor();
  }
  await page.getByRole('link',{name:'By paper',exact:true}).press('Enter');
  await page.getByRole('heading',{name:'Browse by paper',level:1}).waitFor();
  assert.equal(await page.locator('.hsci a').count(),6);
  await page.getByRole('link',{name:'Biology Paper 1',exact:true}).press('Enter');
  await page.locator('a[href="#topic-b1"]').first().press('Enter');
  assert.match(page.url(),/#topic-b1$/,'A GCSE student reaches Cell biology without a school-year choice');
  await page.locator('main h1').filter({hasText:'Cell biology'}).waitFor();
  assert.match(await page.locator('main h1').innerText(),/Cell biology/i);
  for (const pair of pairs) {
    const card=page.locator('.concept').filter({has:page.locator('h3', {hasText:pair.title})});
    assert.equal(await card.count(),1,`${pair.id}: topic card`);
    const learn=card.getByRole('link',{name:new RegExp('((^|\\. )Learn: |^)'+String(pair.learnTitle).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$')});
    const revise=card.getByRole('link',{name:`Revise: ${pair.title}`});
    assert.equal(await learn.getAttribute('href'),`/science-catch-up/lesson/?topic=${pair.learn}&from=gcse`);
    assert.equal(await revise.getAttribute('href'),`#lesson-b1-${pair.id}`);
    await learn.press('Enter');
    await page.waitForURL(`**/science-catch-up/lesson/?topic=${pair.learn}&from=gcse`);
    assert.match(await page.locator('h1').innerText(),new RegExp(pair.learnTitle,'i'));
    assert.equal(await page.locator('.resource-breadcrumb').getByRole('link',{name:'Cell biology'}).getAttribute('href'),'/gcse/#topic-b1');
    const backToRevise=page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:`Revise: ${pair.title}`});
    assert.equal(await backToRevise.getAttribute('href'),`/gcse/#lesson-b1-${pair.id}`);
    await backToRevise.press('Enter');
    await page.waitForURL(`**/gcse/#lesson-b1-${pair.id}`);
    await page.locator('#qf').waitFor();
    assert(await page.locator('#qf legend').isVisible(),`${pair.id}: Revise renders a question`);
    await page.goto(base+'/gcse/#topic-b1');
  }
  // The Year 9 route and its breadcrumb remain independent of the GCSE context.
  await page.goto(base+'/science-catch-up/?year=9&topic=B1');
  assert.match(await page.locator('main').innerText(),/Cell structures/i);
  for (const pair of pairs) {
    await page.goto(base+`/science-catch-up/lesson/?topic=${pair.learn}`);
    assert.equal(await page.locator('.school-breadcrumb').getAttribute('href'),'/science-catch-up/?year=9');
    assert.match(await page.locator('.school-breadcrumb').innerText(),/Year 9/);
    assert.equal(await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:`Revise: ${pair.title}`}).getAttribute('href'),`/gcse/#lesson-b1-${pair.id}`);
  }
  await page.goto(base+'/gcse/#lesson-b1-osmosis2');
  assert(await page.locator('#qf').isVisible(), 'Osmosis practical and data direct link still works');
  await page.goto(base+'/gcse/#topic-b1');
  assert.equal(await page.locator('.concept').filter({has:page.locator('a[href="#lesson-b1-osmosis2"]')}).locator('a.hub-row-title[href*="topic=osmosis&"], a.hub-row-also[href*="topic=osmosis&"]').count(),0,'Part 2 is not linked to introductory Learn');
  // Each actual question offers its corresponding teaching and returns to it.
  for (const pair of pairs) {
    await page.goto(base+`/gcse/#lesson-b1-${pair.id}`);
    const question=await page.locator('#qf legend').innerText();
    await page.getByRole('button',{name:`Reteach: ${pair.learnTitle}`}).press('Enter');
    const dialog=page.locator('#gcse-learn-dialog');
    await dialog.waitFor({state:'visible'});
    const frame=page.frameLocator('#gcse-learn-dialog iframe');
    await page.getByRole('button',{name:'Return to question',exact:true}).waitFor();
    await frame.getByRole('heading',{name:pair.learnTitle,exact:true}).waitFor();
    assert.match(await frame.locator('h1').innerText(),new RegExp(pair.learnTitle,'i'));
    await page.getByRole('button',{name:'Return to question',exact:true}).press('Enter');
    await dialog.waitFor({state:'hidden'});
    assert.equal(await page.locator('#qf legend').innerText(),question,`${pair.id}: returns to the same question`);
  }
  // Check the same selected answer, question, tier and feedback after leaving
  // for teaching, both before and after checking; use phone-width keyboard input.
  await page.goto(base+'/gcse/');
  await page.locator('#gear > summary').press('Enter');
  await page.getByRole('radio',{name:'Higher',exact:true}).check();
  await page.keyboard.press('Escape');
  await page.goto(base+'/gcse/#lesson-b1-osmosis');
  const response=page.locator('input[name=a]').first();
  await response.focus();
  await page.keyboard.press('Space');
  const selected=await response.inputValue();
  const prompt=await page.locator('#qf legend').innerText();
  const tier=await page.evaluate(() => window.__k.ev('L.tier'));
  assert.equal(tier,'FH','Question starts at the selected Higher tier');
  const openAndReturn=async()=>{
    await page.getByRole('button',{name:'Reteach: Osmosis'}).press('Enter');
    const dialog=page.locator('#gcse-learn-dialog');
    await dialog.waitFor({state:'visible'});
    await page.getByRole('button',{name:'Return to question',exact:true}).press('Enter');
    await dialog.waitFor({state:'hidden'});
    assert.equal(await page.locator('#qf legend').innerText(),prompt,'Return preserves exact question');
    assert(await page.locator(`input[name=a][value="${selected}"]`).isChecked(),'Return preserves response');
    assert.equal(await page.evaluate(() => window.__k.ev('L.tier')),tier,'Return preserves the active tier');
    assert.match(page.url(),/#lesson-b1-osmosis$/,'Return preserves direct question set URL');
  };
  await openAndReturn();
  assert(await page.locator('#fb').isHidden(),'Unchecked response stays unchecked');
  await page.getByRole('button',{name:'Reteach: Osmosis'}).press('Enter');
  await page.getByRole('button',{name:'Return to question',exact:true}).waitFor();
  await page.goBack();
  await page.locator('#gcse-learn-dialog').waitFor({state:'hidden'});
  assert(await page.locator(`input[name=a][value="${selected}"]`).isChecked(),'Browser Back from teaching preserves the draft');
  await page.locator('#act').press('Enter');
  assert(await page.locator('#fb').isVisible());
  const feedback=await page.locator('#fb').innerText();
  await openAndReturn();
  assert(await page.locator('#fb').isVisible(),'Checked feedback stays visible');
  assert.equal(await page.locator('#fb').innerText(),feedback,'Checked feedback is unchanged');
  assert.equal(await page.locator('#fb [data-feedback-animate]').count(),0,'Praise does not replay');
  // Animal and plant cells has its own written Learn page. The shared Cell structures lesson still links to its question set.
  await writtenLesson(page,base,'b1','cells','Animal and plant cells');
  // Complete a shared lesson through its real guided checks: Cell structures on
  // direct entry, and Osmosis from a suspended question. Broader pairs are checked below.
  const cellAnswers=['Ribosomes','Mitochondria','Its job is absorption, and it usually grows out of the light.','A'];
  async function completeLesson(surface,answers) {
    await completeInlineLesson(surface,answers);
    await surface.locator('.school-completion').waitFor();
  }
  await page.evaluate(() => localStorage.removeItem('narajos.catchup.v1.9.cell-structures'));
  await page.goto(base+'/science-catch-up/lesson/?topic=cell-structures&from=gcse');
  await completeLesson(page,cellAnswers);
  assert.equal(await page.locator('.school-completion').getByRole('link',{name:'Revise: Animal and plant cells'}).getAttribute('href'),'/gcse/#lesson-b1-cells','Real completed Learn opens matching Revise');
  await page.evaluate(() => localStorage.removeItem('narajos.catchup.v1.9.osmosis'));
  await page.goto(base+'/gcse/#lesson-b1-osmosis');
  const actualPrompt=await page.locator('#qf legend').innerText();
  await page.getByRole('button',{name:'Reteach: Osmosis'}).press('Enter');
  const realFrame=page.frameLocator('#gcse-learn-dialog iframe');
  await completeLesson(realFrame);
  await realFrame.locator('.school-completion').getByRole('button',{name:'Return to question'}).press('Enter');
  await page.locator('#gcse-learn-dialog').waitFor({state:'detached'});
  assert.equal(await page.locator('#qf legend').innerText(),actualPrompt,'Real completed embedded Learn returns to original question');
  // A completed Learn lesson leads to its matching set on direct entry, or
  // returns to the live question when it was opened from Revise.
  for (const pair of pairs) {
    await page.evaluate(learn => localStorage.setItem('narajos.catchup.v1.9.'+learn, JSON.stringify({step:3,done:true})), pair.learn);
    await page.goto(base+`/science-catch-up/lesson/?topic=${pair.learn}`);
    const completion=page.locator('.school-completion');
    await completion.waitFor();
    assert.equal(await page.locator('.school-breadcrumb').getAttribute('href'),'/science-catch-up/?year=9',`${pair.id}: completed Year 9 breadcrumb remains`);
    assert.equal(await completion.getByRole('link',{name:`Revise: ${pair.title}`}).getAttribute('href'),`/gcse/#lesson-b1-${pair.id}`,`${pair.id}: completion leads to matching Revise`);
    await page.goto(base+`/science-catch-up/lesson/?topic=${pair.learn}&from=gcse`);
    await page.locator('.school-completion').waitFor();
    assert.equal(await page.locator('.school-completion').getByRole('link',{name:`Revise: ${pair.title}`}).getAttribute('href'),`/gcse/#lesson-b1-${pair.id}`,`${pair.id}: direct GCSE Learn completion leads to matching Revise`);
    await page.goto(base+`/gcse/#lesson-b1-${pair.id}`);
    const promptBefore=await page.locator('#qf legend').innerText();
    await page.getByRole('button',{name:`Reteach: ${pair.learnTitle}`}).press('Enter');
    const completedFrame=page.frameLocator('#gcse-learn-dialog iframe');
    const done=completedFrame.locator('.school-completion');
    await done.waitFor();
    assert.equal(await done.locator('a[href^="/gcse/"]').count(),0,`${pair.id}: embedded completion does not open nested GCSE`);
    await done.getByRole('button',{name:'Return to question',exact:true}).press('Enter');
    await page.locator('#gcse-learn-dialog').waitFor({state:'detached'});
    assert.equal(await page.locator('#qf legend').innerText(),promptBefore,`${pair.id}: completion returns to live question`);
  }
  // An earlier idea can be explored within Learn while the original checked
  // Active transport response remains available in the outer question.
  await page.evaluate(() => localStorage.removeItem('narajos.catchup.v1.9.active-transport'));
  await page.goto(base+'/gcse/#lesson-b1-active');
  const activeInput=page.locator('input[name=a]').first();
  await activeInput.press('Space');
  const activeValue=await activeInput.inputValue();
  await page.locator('#act').press('Enter');
  const activePrompt=await page.locator('#qf legend').innerText();
  const activeFeedback=await page.locator('#fb').innerText();
  await page.getByRole('button',{name:'Reteach: Active transport'}).press('Enter');
  const earlierFrame=page.frameLocator('#gcse-learn-dialog iframe');
  await earlierFrame.getByRole('heading',{name:'Active transport',exact:true}).waitFor();
  assert.equal(await earlierFrame.locator('form#qf').count(),0,'Earlier idea does not open GCSE inside GCSE');
  await earlierFrame.locator('a[href="/gcse/"]').first().evaluate(link => link.click());
  assert(await page.locator('#gcse-learn-warning').isVisible(),'A GCSE navigation asks before leaving the saved question');
  assert.equal(await earlierFrame.locator('form#qf').count(),0,'GCSE is not nested in Learn');
  await page.getByRole('button',{name:'Stay in Learn'}).press('Enter');
  assert(await page.locator('#gcse-learn-warning').isHidden());
  await page.getByRole('button',{name:'Return to question',exact:true}).press('Enter');
  await page.locator('#gcse-learn-dialog').waitFor({state:'detached'});
  assert.equal(await page.locator('#qf legend').innerText(),activePrompt);
  assert(await page.locator(`input[name=a][value="${activeValue}"]`).isChecked(),'Earlier idea preserves checked selection');
  assert.equal(await page.locator('#fb').innerText(),activeFeedback,'Earlier idea preserves checked feedback');
  await page.goto(base+'/gcse/');
  assert.equal(await page.locator('#gcse-tier-summary').innerText(),'Higher','Higher tier is preserved');
  assert.deepEqual(errors,[]);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Phone page does not overflow');
  await context.close();
} finally {
  await browser?.close();
  server.close();
}
console.log('GCSE B1 Learn/Revise pairs, the written cells lesson and legacy links passed.');
