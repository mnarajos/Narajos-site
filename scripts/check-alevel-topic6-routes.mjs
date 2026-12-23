import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const ids = 'tropisms taxes reflex pacinian eye heartrate hrcontrol resting actionpot speed synapse summation muscle sliding sliding2 fibres homeo glucose secondmsg diabetes glucal kidney loop adh'.split(' ');
const {server, base} = await servePublic();
const course = base + '/alevel/';
const browser=await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
const errors = [];
async function openPage(width) {
  const page = await browser.newPage({viewport:{width, height:850}, reducedMotion:'reduce'});
  page.on('pageerror', error => errors.push(error.message));
  return page;
}

async function findQuestion(page, concept, target) {
  await page.goto(course + '#lesson-a6-' + concept);
  if (await page.locator('#go').count()) await page.locator('#go').click();
  for (let i = 0; i < 70; i++) {
    if (await target.isVisible()) return;
    if (await page.locator('#rtgo').count()) {
      await page.locator('#rtgo').click();
      continue;
    }
    assert(await page.locator('#qf').count(), concept + ': ran out of questions');
    await page.locator('#idk').click();
    await page.locator('#act').click();
  }
  assert.fail(concept + ': expected question was not reached');
}

try {
  const page = await openPage(1280);
  const topic = course + '#topic-a6';
  await page.goto(topic);
  const learnCards = page.locator('a.lesson-row-title:not([href^="#lesson-"]):not([href*="-traps"]):not([href*="-ctx"])');
  assert.deepEqual(await learnCards.evaluateAll(links => links.map(a => a.hash.startsWith('#auxin-evidence') ? 'tropisms' : a.hash.slice('#catchup-a6-'.length)).sort()), [...ids].sort());
  for (const id of ids) {
    const recap = '#catchup-a6-' + id, learn = id === 'tropisms' ? '#auxin-evidence?route=learn' : recap, revise = '#lesson-a6-' + id;
    const card = page.locator('.concept').filter({has:page.locator('h3 a[href="' + learn + '"]')});
    const title = await card.locator('h3 a').innerText();
    assert.equal(await card.locator('a.lesson-row-revise').getAttribute('href'), revise);
    await card.locator('a.lesson-row-title').click();
    await page.getByRole('heading',{level:1, name:id === 'tropisms' ? 'IAA and growth' : title, exact:true}).waitFor();
    assert.equal(new URL(page.url()).hash, learn);
    const routes = page.getByRole('navigation',{name:'Learning routes'});
    assert.equal(await routes.getByRole('link',{name:'Learn', exact:true}).getAttribute('aria-current'), 'page');
    if (id === 'kidney') assert.equal(await page.getByRole('link',{name:/Independent Practice: Co-transport/i}).first().getAttribute('href'), '/alevel/independent-practice/co-transport/');
    if (id === 'heartrate') assert(await page.locator('main a[href="/teaching/simulations/cardiac-cycle/"]').count() >= 1, 'the cardiac model is linked from the lesson');
    if (id === 'hrcontrol') assert.equal(await page.getByRole('link',{name:/Cardiac model/}).count(), 0);
    await routes.getByRole('link',{name:'Revise', exact:true}).click();
    await page.locator('#go, #qf').first().waitFor();
    assert.equal(new URL(page.url()).hash, revise);
    await page.goto(topic);
  }
  for (const id of ['ctx6']) {
    assert(await page.locator('.stage').filter({has:page.getByRole('heading',{name:'Mixed revision'})}).locator('a[href="#lesson-a6-' + id + '"]').count()>0);
    await page.locator('a.lesson-row-revise[href="#lesson-a6-' + id + '"]').click();
    await page.locator('#go, #qf').first().waitFor();
    await page.goto(topic);
  }
  await page.goto(topic);
  assert.equal(await page.locator('.topic-exam-technique a[href="#lesson-a6-pass6"]').count(),0,'botulinum has no duplicate Exam technique row');
  assert.equal(await page.locator('a.lesson-icon[href="#lesson-a6-pass6"]').count(),1,'botulinum is a named synapse Challenge activity');
  await page.goto(course+'#lesson-a6-pass6');
  assert.match(await page.locator('#psg summary').innerText(),/botulinum toxin/i,'old passage URL opens maintained content');
  await page.goto(topic);
  assert.equal(await page.locator('.topic-exam-technique a[href="#lesson-a6-pass6b"]').count(),0,'flytrap has no duplicate Exam technique row');
  assert.equal(await page.locator('a.lesson-icon[href="#lesson-a6-pass6b"]').count(),1,'flytrap is a named summation Challenge activity');
  await page.goto(course+'#lesson-a6-pass6b');
  assert.match(await page.locator('#psg summary').innerText(),/Venus flytrap/i,'old passage URL opens maintained content');
  assert.match(await page.locator('#psg').textContent(), /0\.1 seconds as the lobes snap/, 'flytrap timing remains and the passage describes the snap');
  for (const [hash, evidence] of [
    ['#catchup-a6-summation', /temporal summation/i], ['#catchup-a6-secondmsg', /adenylate cyclase/i],
    ['#catchup-a1-tests', /2 cm³ stock plus 8 cm³ water/], ['#catchup-p3s-dilutions', /Volume of stock =\s*final volume\s*dilution factor/i],
    ['#practice-nerve', /speed and frequency/i], ['#practical-10', /choice chamber/i], ['#practical-11', /calibration/i],
    ['#exam-passages', /passage/i]
  ]) {
    await page.goto(course + hash);
    await page.locator('main').getByText(evidence).first().waitFor({state:'attached'});
  }
  for (const path of ['/alevel/independent-practice/co-transport/', '/teaching/simulations/cardiac-cycle/']) {
    const response = await page.goto(base + path);
    assert.equal(response.status(), 200, path);
    if (path.includes('cardiac')) {
      await page.getByRole('button',{name:/Electrical conduction/i}).click();
      assert.equal(await page.locator('body').getAttribute('data-scene'), 'elec');
    }
  }
  await page.close();

  for (const width of [320,1280]) {
    const p = await openPage(width);
    for (const [id, number, title, activity] of [
      ['taxes', 10, 'Animal responses', '/alevel/choice-chamber/?activity=apply'],
      ['glucal', 11, 'Glucose calibration', '/alevel/glucose-calibration/?activity=apply']
    ]) {
      const learn = '#catchup-a6-' + id;
      const challenge = '#practical-' + number + '?route=challenge';
      const routes = p.getByRole('navigation',{name:'Learning routes'});
      const useChallenge = routes.getByRole('link',{name:'Challenge',exact:true});
      const expectChallenge = async () => {
        await p.getByRole('heading',{name:title,level:1,exact:true}).waitFor();
        await p.locator('main a[href="' + activity + '"]').waitFor();
        assert.equal(await useChallenge.getAttribute('aria-current'),'page');
        assert.equal(await p.getByRole('heading',{name:'Site in development'}).count(),0);
        assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));
      };
      await p.goto(topic);
      const card = p.locator('.concept').filter({has:p.locator('h3 a[href="' + learn + '"]')});
      await card.locator('a.lesson-icon[href="' + challenge + '"]').press('Enter');
      await expectChallenge();
      assert.equal(new URL(p.url()).hash,challenge);
      await p.goto(course + learn);
      await useChallenge.press('Enter');
      await expectChallenge();
      await p.getByRole('link',{name:'Back to Learn'}).press('Enter');
      await p.waitForURL(course + learn);
      await p.goto(course + '#challenge-a6-' + id);
      await expectChallenge();
    }
    await p.close();
  }

  for (const width of [375,1280]) {
    const p = await openPage(width);
    await p.goto(course+'#catchup-a6-secondmsg');
    const assignment='independent-practice/glucose-evidence/#liver';
    await p.locator('.lesson-more a[href="/alevel/'+assignment+'"]').press('Enter');
    await p.waitForURL(course+assignment);
    const signalling=p.locator('section[aria-labelledby="liver"]');
    // The link opens the section's first question; the next opens once that one is marked.
    const write=async q=>signalling.locator(q).getByRole('button',{name:"I've written my answer",exact:true}).press('Enter');
    await write('#q4');
    assert.equal(await signalling.locator('#q5').isVisible(),false);
    await signalling.getByRole('button',{name:'Continue to Q5',exact:true}).press('Enter');
    await write('#q5');
    assert.match(await signalling.innerText(),/do not prove.*blocks the glucagon receptor/i);
    await signalling.getByRole('link',{name:'The second messenger model',exact:true}).press('Enter');
    await p.waitForURL(course+'#catchup-a6-secondmsg');

    const inverse = p.getByRole('link',{name:'Reteach: finding the stock volume', exact:true});
    await findQuestion(p, 'glucal', inverse);
    const legend = p.locator('#qf legend'), input = p.locator('#numin'), feedback = p.locator('#fb');
    const question = await legend.innerText();
    assert.match(question, /What volume of stock solution is needed/);
    const answer = question.includes('needs 10 cm³') ? '0.5' : '2';
    const visitChallenge = async () => {
      const routes = p.getByRole('navigation',{name:'Learning routes'});
      await routes.getByRole('link',{name:'Challenge',exact:true}).press('Enter');
      await p.getByRole('heading',{name:'Challenge activities',exact:true}).waitFor();
      assert.equal(new URL(p.url()).hash, '#practical-11?route=challenge');
      await routes.getByRole('link',{name:'Learn',exact:true}).press('Enter');
      await p.locator('#rp-learn:not([hidden])').waitFor();
      await p.getByRole('link',{name:'Return to your topic question',exact:true}).press('Enter');
      await p.waitForURL(course + '#lesson-a6-glucal');
      await legend.waitFor();
      assert.equal(await legend.innerText(),question);
      assert.equal(await input.inputValue(),answer);
    };
    await input.fill(answer);
    await visitChallenge();
    await p.locator('#act').press('Enter');
    await feedback.waitFor({state:'visible'});
    const checked = await feedback.innerText();
    assert.match(checked, /Correct/);
    await visitChallenge();
    assert.equal(await feedback.innerText(),checked);
    const learn = p.getByRole('link',{name:'Learn', exact:true});
    for (const [link, viaTeaching] of [[inverse, false], [inverse, true], [learn, false]]) {
      await link.press('Enter');
      // On the lesson's Learn page the practical is in the "More:" line; on the Paper 3 skills page it is still an "Explore the practical" link.
      await p.locator('main a[href="#practical-11"]').first().press('Enter');
      await p.locator('#rp-activity .rp-question').first().waitFor();
      assert.equal(new URL(p.url()).hash, '#practical-11');
      if (viaTeaching) {
        await p.getByRole('link',{name:/Back to Learn/}).press('Enter');
        assert.equal(new URL(p.url()).hash, '#catchup-p3s-graphstats');
        await p.getByRole('link',{name:'Return to your question', exact:true}).press('Enter');
      } else {
        await p.getByRole('link',{name:'Return to your topic question', exact:true}).press('Enter');
      }
      await feedback.waitFor({state:'visible'});
      assert.equal(new URL(p.url()).hash, '#lesson-a6-glucal');
      assert.equal(await legend.innerText(), question);
      assert.equal(await input.inputValue(), answer);
      assert.equal(await feedback.innerText(), checked);
    }
    const nerve = p.getByRole('link',{name:'Reteach: conduction speed', exact:true});
    await findQuestion(p, width === 375 ? 'ctx6' : 'speed', nerve);
    const original = await legend.innerText();
    await input.fill('47');
    await nerve.click();
    await p.getByText(/Speed =\s*distance\s*time/).first().waitFor();
    await p.getByRole('link',{name:'Return to your topic question', exact:true}).click();
    assert.equal(await legend.innerText(), original);
    assert.equal(await input.inputValue(), '47');
    for (const [concept, heading, next, model] of [
      ['pacinian', 'Predict the action potential', 'Explain the difference', /below the 12 mV threshold/],
      ['hrcontrol', 'Trace the pressure response', 'Evaluate the pulse reading', /Greater parasympathetic influence/]
    ]) {
      await p.goto(course+'#catchup-a6-'+concept);
      await p.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Challenge',exact:true}).press('Enter');
      await p.getByRole('heading',{name:heading,exact:true}).waitFor();
      const draft = p.locator('#osmosis-answer');
      await draft.fill('Compare the measured evidence with the mechanism.');
      await p.reload();
      assert.equal(await draft.inputValue(),'Compare the measured evidence with the mechanism.');
      await p.getByRole('button',{name:'Review answer',exact:true}).press('Enter');
      assert.match(await p.locator('.osm-feedback').innerText(),model);
      await p.getByRole('link',{name:'Continue: '+next}).press('Enter');
      await p.getByRole('heading',{name:next,exact:true}).waitFor();
    }
    await p.goto(base+'/alevel/independent-practice/receptor-evidence/');
    await p.getByRole('table',{name:'Response to brief pressure'}).waitFor();
    for(const n of [1,2,3,4]){
      await p.locator('#q'+n).getByRole('button',{name:"I've written my answer",exact:true}).press('Enter');
      if(n<4)await p.getByRole('button',{name:'Continue to Q'+(n+1),exact:true}).press('Enter');
    }
    await p.locator('.model-answer').filter({hasText:/Percentage rise[\s\S]*25%/}).first().waitFor();
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
    await p.close();
  }
  assert.deepEqual(errors, []);
  console.log('All 24 Topic 6 pairs, mixed and passage entrances, RP11 checked returns and conduction-speed drafts passed.');
} finally {
  await browser.close();
  server.close();
}
