import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// These are the reviewed Topic 1 mappings, not all available question sets.
const ids = ['monopoly','sugars','polysac','tests','lipids','proteins','enzymes','enzfactors','enzfactors2','nucleic','replication','atp','water'];
const {server,base} = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
try {
  const page = await browser.newPage({reducedMotion:'reduce'});
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(base+'/alevel/#topic-a1');
  const renderedIds = await page.locator('.concept-links a[href^="#catchup-a1-"]').evaluateAll(links => links.filter(a => a.textContent.trim().startsWith('Learn')).map(a => a.getAttribute('href').slice('#catchup-a1-'.length)).sort());
  assert.deepEqual(renderedIds,[...ids].sort(),'every rendered Learn mapping must be covered');
  for (const id of ids) {
    const learn = '#catchup-a1-'+id, revise = '#lesson-a1-'+id;
    const card = page.locator('.concept').filter({has:page.locator(`h3 a[href="${learn}"]`)});
    await card.waitFor();
    assert.equal(await card.count(),1,`${id}: concept card`);
    await card.locator('h3 a').waitFor({state:'attached'});
    const title = (await card.locator('h3 a').textContent()).trim();
    assert.equal(await card.locator(`.concept-links a[href="${learn}"]`).count(),1,`${id}: Learn link`);
    assert.equal(await card.locator(`.concept-links a[href="${revise}"]`).count(),1,`${id}: Revise link`);
    await page.goto(base+'/alevel/'+learn);
    await page.getByRole('heading',{name:title,level:1,exact:true}).waitFor();
    assert.equal((await page.locator('main h1').first().innerText()).trim(),title,`${id}: teaching title`);
    assert((await page.locator('main').innerText()).length > 120,`${id}: teaching content`);
    await page.goto(base+'/alevel/'+revise);
    assert(await page.locator('#qf, #go').count(),`${id}: direct question entry`);
    await page.goto(base+'/alevel/#topic-a1');
  }
  for (const [id,title] of [['pass1','Lactose intolerance']]) {
    const card = page.locator('.concept').filter({has:page.locator(`h3 a[href="#lesson-a1-${id}"]`)});
    assert.equal(await card.count(),1,`${id}: direct passage activity remains available`);
    assert.equal(await card.locator(`.concept-links a[href="#catchup-a1-${id}"]`).count(),1,`${id}: existing reading guidance remains accessible`);
    await page.goto(base+'/alevel/#catchup-a1-'+id);
    assert.match(await page.locator('main').innerText(),/read the whole passage once/i,`${id}: reading guidance`);
    assert.equal(await page.getByRole('link',{name:'Start questions'}).getAttribute('href'),`#lesson-a1-${id}`);
    await page.goto(base+'/alevel/#lesson-a1-'+id);
    assert.match(await page.locator('#psg summary').innerText(),new RegExp(title,'i'),`${id}: matching passage opens`);
    await page.locator('#go').click();
    assert(await page.locator('#qf').count(),`${id}: questions start`);
    await page.goto(base+'/alevel/#topic-a1');
  }
  assert.equal(await page.locator('.topic-exam-technique a[href="#lesson-a1-pass1b"]').count(),0,'spider silk is not listed twice');
  assert.equal(await page.locator('.concept-links a[href="#lesson-a1-pass1b"]').count(),1,'spider silk is a named proteins Challenge activity');
  await page.goto(base+'/alevel/#lesson-a1-pass1b');
  assert.match(await page.locator('#psg summary').innerText(),/spider silk/i,'old passage URL opens its maintained content');
  await page.goto(base+'/alevel/#lesson-a1-ctx1');
  assert(await page.locator('#qf, #go').count(),'mixed context legacy URL still opens');
  await page.goto(base+'/alevel/#topic-a1');
  // Older numbered teaching anchors still open the underlying teaching.
  await page.goto(base+'/alevel/#catchup-a1-monopoly-1');
  await page.locator('main h1').filter({hasText:/monomers/i}).waitFor();
  assert.match(await page.locator('main h1').first().innerText(),/monomers/i);
  assert.deepEqual(errors,[],'mapped destinations should not throw');
  await page.close();

  for (const viewport of [{width:1280,height:900},{width:375,height:812}]) {
    const p = await browser.newPage({viewport,reducedMotion:'reduce'});
    await p.goto(base+'/alevel/#topic-a1');
    await p.locator('a[href="#catchup-a1-monopoly"]').first().press('Enter');
    await p.waitForURL('**/#catchup-a1-monopoly');
    await p.locator('main h1').filter({hasText:/Monomers, polymers/}).waitFor();
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2),`Learn reflows at ${viewport.width}px`);
    await p.getByRole('link',{name:'Revise',exact:true}).first().press('Enter');
    await p.waitForURL('**/#lesson-a1-monopoly');
    await p.getByText('Glucose',{exact:true}).locator('..').locator('input').focus();
    await p.keyboard.press('Space');
    await p.getByRole('link',{name:'Learn',exact:true}).press('Enter');
    await p.getByRole('link',{name:'Return to your question',exact:true}).waitFor();
    await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
    await p.locator('#qf').waitFor();
    assert(await p.getByText('Glucose',{exact:true}).locator('..').locator('input').isChecked(),`Learn return restores draft at ${viewport.width}px`);
    assert(await p.locator('#fb').isHidden(), 'draft remains unchecked');
    await p.getByRole('link',{name:'Learn',exact:true}).press('Enter');
    await p.getByRole('link',{name:'Return to your question',exact:true}).waitFor();
    await p.goBack();
    await p.locator('#qf').waitFor();
    assert(await p.getByText('Glucose',{exact:true}).locator('..').locator('input').isChecked(),`Browser Back from Learn restores draft at ${viewport.width}px`);
    await p.locator('#act').press('Enter');
    await p.locator('#fb').getByText(/Starch is made of many glucose molecules/i).waitFor();
    assert.match(await p.locator('#fb').innerText(),/starch.*glucose/i);
    await p.locator('#act').press('Enter');
    await p.locator('#qback').press('Enter');
    await p.getByText('Glucose',{exact:true}).waitFor();
    assert(await p.getByText('Glucose',{exact:true}).locator('..').locator('input').isChecked(),`Back restores response at ${viewport.width}px`);
    assert.match(await p.locator('#fb').innerText(),/starch.*glucose/i,`Back restores feedback at ${viewport.width}px`);
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2),`Revise reflows at ${viewport.width}px`);
    await p.locator('#act').press('Enter');
    await p.goBack();
    await p.getByText('Glucose',{exact:true}).waitFor();
    assert(await p.getByText('Glucose',{exact:true}).locator('..').locator('input').isChecked(),`Browser Back restores response at ${viewport.width}px`);
    assert.match(await p.locator('#fb').innerText(),/starch.*glucose/i);
    // The second enzyme activity shares teaching but must return to its own question.
    await p.goto(base+'/alevel/#lesson-a1-enzfactors2');
    const part2Response = p.getByText('It is denatured',{exact:true}).locator('..').locator('input');
    await part2Response.focus();
    await p.keyboard.press('Space');
    const part2Prompt = await p.locator('#qf legend').innerText();
    await p.getByRole('link',{name:'Learn',exact:true}).press('Enter');
    await p.getByRole('link',{name:'Return to your question',exact:true}).waitFor();
    assert.match(p.url(),/#catchup-a1-enzfactors2$/);
    await p.getByRole('link',{name:/Explore the practical/}).first().press('Enter');
    await p.waitForURL('**/#practical-1');
    await p.goBack();
    await p.getByRole('link',{name:'Return to your question',exact:true}).waitFor();
    await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
    await p.locator('#qf').waitFor();
    assert.match(p.url(),/#lesson-a1-enzfactors2$/);
    assert.equal(await p.locator('#qf legend').innerText(),part2Prompt);
    assert(await part2Response.isChecked(),`Part 2 response restored at ${viewport.width}px`);
    assert(await p.locator('#fb').isHidden());
    await p.close();
  }
  // Pause before navigation so only the test advances time from question entry.
  async function pauseLessonClock(page) {
    await page.clock.install();
    await page.clock.pauseAt(Date.now() + 60000);
  }
  // Observe the normal assessment recorder to verify support accounting.
  for (const [returnMethod,elapsed] of [['link',5000],['browser',5000],['link',11000],['browser',11000]]) {
    const p = await browser.newPage();
    await pauseLessonClock(p);
    await p.goto(base+'/alevel/#lesson-a1-monopoly');
    await p.evaluate(() => {
      window.testOutcomes = [];
      const original = window.NarajosAssessment.recordLessonAnswer;
      window.NarajosAssessment.recordLessonAnswer = function(...args) {
        window.testOutcomes.push(args[2]); return original.apply(this,args);
      };
    });
    await p.getByText('Glucose',{exact:true}).locator('..').locator('input').focus();
    await p.keyboard.press('Space');
    await p.getByRole('link',{name:'Learn',exact:true}).click();
    await p.getByRole('link',{name:'Return to your question',exact:true}).waitFor();
    await p.clock.fastForward(elapsed);
    if (returnMethod === 'link') await p.getByRole('link',{name:'Return to your question',exact:true}).click();
    else await p.goBack();
    await p.locator('#qf').waitFor();
    if (elapsed < 10000) {
      assert(await p.locator('#hint').isDisabled(),`${returnMethod}: Hint stays locked before its deadline`);
      await p.clock.runFor(10000 - elapsed - 1);
      assert(await p.locator('#hint').isDisabled(), `${returnMethod}: Hint stays locked just before ten seconds`);
      // Cross the deadline and deliver the next 150 ms refresh.
      await p.clock.runFor(151);
    }
    assert(await p.locator('#hint').isEnabled(),`${returnMethod} after ${elapsed} ms in Learn: Hint unlocks at the original deadline`);
    if (returnMethod === 'link') {
      await p.locator('#hint').click();
      assert(await p.locator('#hintbox').isVisible(),'the unlocked Hint opens');
    }
    assert(await p.getByText('Glucose',{exact:true}).locator('..').locator('input').isChecked());
    await p.locator('#act').click();
    assert.deepEqual(await p.evaluate(() => window.testOutcomes),['supported'],`${returnMethod}: teaching counts as support`);
    await p.close();
  }
  // A pending quick-check callback must not touch a detached question.
  const race = await browser.newPage();
  const raceErrors = [];
  race.on('pageerror',e => raceErrors.push(e.message));
  await pauseLessonClock(race);
  await race.goto(base+'/alevel/#lesson-a1-monopoly');
  await race.getByText('Glucose',{exact:true}).click();
  await race.getByRole('link',{name:'Learn',exact:true}).click();
  await race.getByRole('link',{name:'Return to your question',exact:true}).waitFor();
  await race.clock.fastForward(300);
  assert.deepEqual(raceErrors,[],'pending quick check after leaving must not throw');
  await race.getByRole('link',{name:'Return to your question',exact:true}).click();
  await race.locator('#qf').waitFor();
  assert(await race.getByText('Glucose',{exact:true}).locator('..').locator('input').isChecked());
  assert(await race.locator('#fb').isHidden(),'pending quick check does not mark after leaving');
  await race.close();
  const independent = await browser.newPage();
  await independent.goto(base+'/alevel/#lesson-a1-monopoly');
  await independent.evaluate(() => {
    window.testOutcomes=[]; const original=window.NarajosAssessment.recordLessonAnswer;
    window.NarajosAssessment.recordLessonAnswer=function(...args){window.testOutcomes.push(args[2]);return original.apply(this,args);};
  });
  await independent.getByText('Glucose',{exact:true}).locator('..').locator('input').focus();
  await independent.keyboard.press('Space');
  await independent.locator('#act').click();
  assert.deepEqual(await independent.evaluate(() => window.testOutcomes),['independent'],'an answer before teaching stays independent');
  await independent.getByRole('link',{name:'Learn',exact:true}).click();
  await independent.getByRole('link',{name:'Return to your question',exact:true}).click();
  await independent.locator('#fb').getByText(/Starch is made of many glucose molecules/i).waitFor();
  assert.deepEqual(await independent.evaluate(() => window.testOutcomes),['independent'],'later teaching does not change the earlier result');
  await independent.close();
  console.log(`Checked ${ids.length} Topic 1 Learn/Revise mappings and desktop/mobile keyboard Back journeys.`);
} finally { await browser.close(); server.close(); }
