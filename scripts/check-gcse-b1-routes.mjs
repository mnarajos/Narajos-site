import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const pairs = [
  {id:'cells', learn:'cell-structures', title:'Animal and plant cells', learnTitle:'Cell structures'},
  {id:'mitosis', learn:'mitosis', title:'Mitosis and the cell cycle', learnTitle:'Mitosis'},
  {id:'osmosis', learn:'osmosis', title:'Osmosis (part 1)', learnTitle:'Osmosis'},
  {id:'active', learn:'active-transport', title:'Active transport', learnTitle:'Active transport'}
];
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
  // An existing stable direct GCSE question link must still enter the set.
  await page.goto(base+'/gcse/');
  await page.getByRole('link',{name:'Biology Paper 1',exact:true}).press('Enter');
  await page.locator('a[href="#topic-b1"]').first().press('Enter');
  assert.match(page.url(),/#topic-b1$/,'A GCSE student reaches Cell biology without a school-year choice');
  await page.locator('main h1').filter({hasText:'Cell biology'}).waitFor();
  assert.match(await page.locator('main h1').innerText(),/Cell biology/i);
  for (const pair of pairs) {
    const card=page.locator('.concept').filter({has:page.locator('h3', {hasText:pair.title})});
    assert.equal(await card.count(),1,`${pair.id}: topic card`);
    const learn=card.getByRole('link',{name:`Learn: ${pair.learnTitle}`});
    const revise=card.getByRole('link',{name:`Revise: ${pair.title}`});
    assert.equal(await learn.getAttribute('href'),`/science-catch-up/lesson/?topic=${pair.learn}&from=gcse`);
    assert.equal(await revise.getAttribute('href'),`#lesson-b1-${pair.id}`);
    await learn.press('Enter');
    await page.waitForURL(`**/science-catch-up/lesson/?topic=${pair.learn}&from=gcse`);
    assert.match(await page.locator('h1').innerText(),new RegExp(pair.learnTitle,'i'));
    assert.equal(await page.locator('.resource-breadcrumb').getByRole('link',{name:'Cell biology'}).getAttribute('href'),'/gcse/#topic-b1');
    const backToRevise=page.getByRole('link',{name:`Revise: ${pair.title}`});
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
    assert.equal(await page.getByRole('link',{name:`Revise: ${pair.title}`}).getAttribute('href'),`/gcse/#lesson-b1-${pair.id}`);
  }
  await page.goto(base+'/gcse/#lesson-b1-osmosis2');
  assert(await page.locator('#qf').isVisible(), 'Osmosis practical and data direct link still works');
  await page.goto(base+'/gcse/#topic-b1');
  assert.equal(await page.locator('.concept').filter({has:page.locator('a[href="#lesson-b1-osmosis2"]')}).locator('.b1-routes').count(),0,'Part 2 is not linked to introductory Learn');
  // Each actual question offers its corresponding teaching and returns to it.
  for (const pair of pairs) {
    await page.goto(base+`/gcse/#lesson-b1-${pair.id}`);
    const question=await page.locator('#qf legend').innerText();
    await page.getByRole('button',{name:`Learn: ${pair.learnTitle}`}).press('Enter');
    const dialog=page.locator('#gcse-learn-dialog');
    await dialog.waitFor({state:'visible'});
    const frame=page.frameLocator('#gcse-learn-dialog iframe');
    await frame.getByRole('button',{name:'Return to question',exact:true}).waitFor();
    assert.match(await frame.locator('h1').innerText(),new RegExp(pair.learnTitle,'i'));
    await frame.getByRole('button',{name:'Return to question',exact:true}).press('Enter');
    await dialog.waitFor({state:'hidden'});
    assert.equal(await page.locator('#qf legend').innerText(),question,`${pair.id}: returns to the same question`);
  }
  // Check the same selected answer, question, tier and feedback after leaving
  // for teaching, both before and after checking; use phone-width keyboard input.
  await page.goto(base+'/gcse/');
  await page.locator('#study-tier').selectOption('FH');
  await page.goto(base+'/gcse/#lesson-b1-cells');
  const response=page.locator('input[name=a]').first();
  await response.focus();
  await page.keyboard.press('Space');
  const selected=await response.inputValue();
  const prompt=await page.locator('#qf legend').innerText();
  const tier=await page.evaluate(() => window.__k.ev('L.tier'));
  assert.equal(tier,'FH','Question starts at the selected Higher tier');
  const openAndReturn=async()=>{
    await page.getByRole('button',{name:'Learn: Cell structures'}).press('Enter');
    const dialog=page.locator('#gcse-learn-dialog');
    await dialog.waitFor({state:'visible'});
    await page.frameLocator('#gcse-learn-dialog iframe').getByRole('button',{name:'Return to question',exact:true}).press('Enter');
    await dialog.waitFor({state:'hidden'});
    assert.equal(await page.locator('#qf legend').innerText(),prompt,'Return preserves exact question');
    assert(await page.locator(`input[name=a][value="${selected}"]`).isChecked(),'Return preserves response');
    assert.equal(await page.evaluate(() => window.__k.ev('L.tier')),tier,'Return preserves the active tier');
    assert.match(page.url(),/#lesson-b1-cells$/,'Return preserves direct question set URL');
  };
  await openAndReturn();
  assert(await page.locator('#fb').isHidden(),'Unchecked response stays unchecked');
  await page.getByRole('button',{name:'Learn: Cell structures'}).press('Enter');
  await page.frameLocator('#gcse-learn-dialog iframe').getByRole('button',{name:'Return to question',exact:true}).waitFor();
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
  await page.goto(base+'/gcse/');
  assert.equal(await page.locator('#study-tier').inputValue(),'FH','Higher tier is preserved');
  assert.deepEqual(errors,[]);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Phone page does not overflow');
  await context.close();
} finally {
  await browser?.close();
  server.close();
}
console.log('GCSE B1 four Learn/Revise pairs and legacy links passed.');
