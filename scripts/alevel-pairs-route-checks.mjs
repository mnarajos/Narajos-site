import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

export async function checkTopic({topic, concepts, mixed, passages, targets, learnOverrides = {}}, journey) {
  const {server, base} = await servePublic();
  const systemChromium = !existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium');
  const browser = await chromium.launch(systemChromium ? {executablePath:'/usr/bin/chromium'} : {});
  const course = base + '/alevel/';
  const overview = course + '#topic-' + topic;
  const errors = [];
  try {
    const page = await browser.newPage();
    page.on('pageerror', error => errors.push(error.message));
    const revealCard = async card => {
      await card.waitFor({state:'attached'});
      const group = page.locator('details.topic-revision-options, details.topic-exam-technique').filter({has:card});
      if (await group.count() && (await group.getAttribute('open')) === null) {
        await group.locator(':scope > summary').press('Enter');
      }
      await card.waitFor();
    };
    await page.goto(overview);
    const learnCards = page.locator('a.lesson-row-title:not([href^="#lesson-"]):not([href*="-traps"]):not([href*="-ctx"])');
    const hashes = await learnCards.evaluateAll(links => links.map(link => link.hash).sort());
    assert.deepEqual(hashes, concepts.map(id => learnOverrides[id] || '#catchup-' + topic + '-' + id).sort());
    for (const id of [...concepts, ...mixed, ...passages]) {
      const learn = learnOverrides[id] || '#catchup-' + topic + '-' + id, revise = '#lesson-' + topic + '-' + id;
      // Lesson hub: a passage is one activity, so its box opens the questions and it has no Revise button.
      if (passages.includes(id)) {
        const passageCard = page.locator('.concept').filter({has:page.locator('a.lesson-row-title[href="' + revise + '"]')});
        await revealCard(passageCard);
        assert.equal(await passageCard.locator('a.lesson-row-revise').count(), 0);
        await passageCard.locator('a.lesson-row-title').press('Enter');
        await page.locator('#qf, #go').first().waitFor();
        assert.equal(new URL(page.url()).hash, revise);
        await page.goto(overview);
        continue;
      }
      const card = page.locator('.concept').filter({has:page.locator('a.lesson-row-title[href="' + learn + '"]')});
      await revealCard(card);
      const title = await card.locator('h3 a').innerText();
      // Lesson hub: common exam traps and unfamiliar contexts are lessons too, with Learn and Revise.
      const paired = concepts.includes(id) || mixed.includes(id);
      const practice = card.locator('a.lesson-row-revise[href="' + revise + '"]');
      assert.match(await practice.innerText(), paired ? /^Revise/ : passages.includes(id) ? /^Passage practice/ : /^Mixed practice/);
      await card.locator('a.lesson-row-title[href="' + learn + '"]').press('Enter');
      await page.getByRole('heading',{level:1,name:title,exact:true}).waitFor();
      assert.equal(new URL(page.url()).hash, learn);
      if (paired) {
        const nav = page.getByRole('navigation',{name:'Learning routes'});
        assert.equal(await nav.getByRole('link',{name:'Learn',exact:true}).getAttribute('aria-current'), 'page');
        await nav.getByRole('link',{name:'Revise',exact:true}).click();
      } else {
        await page.goto(overview);
        await revealCard(card);
        await practice.press('Enter');
      }
      await page.locator('#qf, #go').first().waitFor();
      assert.equal(new URL(page.url()).hash, revise);
      await page.goto(overview);
    }
    for (const [hash, heading] of targets) {
      await page.goto(course + hash);
      await page.locator('main h1').filter({hasText:heading}).first().waitFor();
      assert.equal(new URL(page.url()).hash,hash);
    }
    await page.close();
    for (const width of [375,1280]) {
      const p = await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
      p.on('pageerror', error => errors.push(error.message));
      await journey(p, course, width);
      await p.close();
    }
    assert.deepEqual(errors,[]);
    console.log(topic + ': verified ' + concepts.length + ' concept pairs, separate practice entrances, targeted destinations and phone/desktop returns.');
  } finally {
    await browser.close();
    server.close();
  }
}

export async function findQuestion(page, url, target) {
  await page.goto(url);
  await page.locator('#go, #qf').first().waitFor();
  if (await page.locator('#go').count()) await page.locator('#go').click();
  for (let step = 0; step < 85; step++) {
    if (await target.isVisible()) return;
    if (await page.locator('#rtgo').count()) {
      await page.locator('#rtgo').press('Enter');
      continue;
    }
    assert(await page.locator('#qf').count(), 'Question set ended before ' + target);
    await page.locator('#idk').press('Enter');
    await page.locator('#act').press('Enter');
  }
  assert.fail('Question was not reached at ' + url);
}

export async function checkQuestionReturns(page, {answer, readAnswer, detours}) {
  const questionURL = page.url();
  const prompt = await page.locator('#qf legend').innerText();
  const feedback = page.locator('#fb');
  await answer();
  const expectedAnswer = await readAnswer();
  for (const checked of [false, true]) {
    if (checked) {
      await page.locator('#act').press('Enter');
      await feedback.waitFor({state:'visible'});
    }
    const expectedFeedback = checked ? await feedback.innerText() : null;
    if (checked) assert(expectedFeedback.trim());
    for (const detour of detours) {
      await detour();
      await page.locator('#qf legend').waitFor();
      assert.equal(page.url(), questionURL);
      assert.equal(await page.locator('#qf legend').innerText(), prompt);
      assert.deepEqual(await readAnswer(), expectedAnswer);
      assert.equal(await feedback.isVisible(), checked);
      if (checked) assert.equal(await feedback.innerText(), expectedFeedback);
    }
  }
}
