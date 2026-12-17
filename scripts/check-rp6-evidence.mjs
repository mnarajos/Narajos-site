import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
let browser;
try {
  browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {}) });
  for (const width of [1280, 320]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());
    await page.clock.install();
    const app = `${base}/alevel/`;
    const pilot = page.locator('#rp6-evidence-pilot');
    const feedback = pilot.locator('.osm-feedback');
    const nav = page.getByRole('navigation', { name: 'Learning routes' });

    await page.goto(app + '#practical-6');
    await page.locator('#rp-activity:not([aria-busy])').waitFor();
    const observation = page.locator('#rp-activity section').filter({ has: page.getByRole('heading', { name: 'Find the zone of inhibition' }) });
    await observation.getByRole('radio', { name: /smooth area around A extends/ }).check();
    await observation.getByRole('button', { name: 'Check answer' }).click();
    assert.equal(await observation.locator('.rp-feedback').getAttribute('data-outcome'), 'supported');
    await nav.getByRole('link', { name: 'Challenge', exact: true }).press('Enter');
    await pilot.getByRole('heading', { name: 'Interpret the control' }).waitFor();
    assert.equal(await nav.locator('[aria-current="page"]').innerText(), 'Challenge');
    assert.equal(await nav.getByRole('link', { name: /Challenge.*In development/ }).count(), 0);
    assert.match(await pilot.locator('table caption').innerText(), /simulated results/i);
    assert.match(await pilot.locator('figcaption').innerText(), /illustrative schematic/i);
    assert.equal(await pilot.locator('.osm-table-wrap').evaluate(el=>el.scrollWidth<=el.clientWidth+1),true,`Challenge data must fit at ${width}px`);
    if(width===320){
      await page.addScriptTag({content:axe.source});
      const violations=await page.evaluate(async()=>(await window.axe.run(document.querySelector('#rp6-evidence-pilot'),{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.filter(v=>['critical','serious'].includes(v.impact)).map(v=>v.id+': '+v.help));
      assert.deepEqual(violations,[]);
    }

    await pilot.locator('input[value="all"]').check();
    await pilot.getByRole('button', { name: 'Check answer' }).press('Enter');
    assert.equal(await feedback.getAttribute('data-outcome'), 'retry');
    assert.equal(await pilot.locator('.osm-feedback a').count(), 0, 'the inline Reteach remains the single access point');
    const reteach = pilot.locator('.osm-teaching');
    await reteach.locator('summary').press('Enter');
    assert.match(await reteach.innerText(), /visible growth.*not.*killed/is);
    assert(await pilot.locator('input[value="all"]').isChecked());
    assert.equal(await feedback.getAttribute('data-outcome'), 'retry');
    await reteach.locator('summary').press('Enter');
    await pilot.locator('input[value="control"]').check();
    await pilot.getByRole('button', { name: 'Check answer' }).press('Enter');
    assert.equal(await feedback.getAttribute('data-outcome'), 'correct');
    assert.match(await feedback.innerText(), /no clear region.*beyond/i);
    await nav.getByRole('link', { name: 'Learn', exact: true }).press('Enter');
    assert.equal(await observation.locator('.rp-feedback').getAttribute('data-outcome'), 'supported', 'existing Learn state is kept while changing route');
    await nav.getByRole('link', { name: 'Challenge', exact: true }).press('Enter');
    assert(await pilot.locator('input[value="control"]').isChecked());
    assert.equal(await feedback.getAttribute('data-outcome'), 'correct');
    await pilot.getByRole('link', { name: /Continue: Calculate the clear agar area/ }).press('Enter');
    await pilot.getByRole('heading', { name: 'Calculate the clear agar area' }).waitFor();
    assert.match(await pilot.locator('.osm-task').innerText(), /simulated test/i);
    await pilot.locator('#osmosis-answer').fill('254');
    await pilot.getByRole('button', { name: 'Check answer' }).click();
    assert.equal(await feedback.getAttribute('data-outcome'), 'retry');
    await pilot.locator('#osmosis-answer').fill('226.2');
    await pilot.getByRole('button', { name: 'Check answer' }).click();
    assert.equal(await feedback.getAttribute('data-outcome'), 'retry', 'the specified rounding must be respected');
    await pilot.locator('#osmosis-answer').fill('226');
    await pilot.getByRole('button', { name: 'Check answer' }).click();
    assert.equal(await feedback.getAttribute('data-outcome'), 'correct');
    assert.match(await feedback.innerText(), /9².*3²/);
    await pilot.getByRole('link', { name: /Continue: Evaluate an inference/ }).click();
    await pilot.getByRole('heading', { name: 'Evaluate an inference' }).waitFor();
    const answer = pilot.locator('#osmosis-answer');
    await answer.fill('A has a 20 mm zone; diffusion and patient conditions could differ.');
    await pilot.getByRole('button', { name: 'Review answer' }).click();
    assert.equal(await feedback.getAttribute('data-outcome'), 'review');
    assert.match(await feedback.innerText(), /site has not marked your writing/i);
    assert.match(await feedback.innerText(), /visible growth.*diffusion/is);
    await pilot.getByRole('link', { name: /Continue: Compare and improve a repeat/ }).click();
    await pilot.getByRole('heading', { name: 'Compare and improve a repeat' }).waitFor();
    await pilot.getByRole('link', { name: /^Back:/ }).click();
    await pilot.getByRole('heading', { name: 'Evaluate an inference' }).waitFor();
    assert.match(await answer.inputValue(), /^A has a 20 mm zone/);
    assert.equal(await feedback.getAttribute('data-outcome'), 'review');
    await page.reload();
    await pilot.getByRole('heading', { name: 'Evaluate an inference' }).waitFor();
    assert.match(await answer.inputValue(), /^A has a 20 mm zone/);
    assert.equal(await feedback.getAttribute('data-outcome'), 'review');
    await pilot.getByRole('button', { name: 'Hint', exact: true }).press('Enter');
    assert.equal(await pilot.getByRole('button', { name: /Show answer/ }).count(), 0);
    await page.clock.fastForward(10000);
    await pilot.getByRole('button', { name: /Show answer/ }).press('Enter');
    assert.equal(await pilot.locator('.osm-hints > a').count(), 0);
    assert.equal(await pilot.locator('.osm-teaching summary').count(), 1);
    assert.match(await answer.inputValue(), /^A has a 20 mm zone/);
    assert.equal(await feedback.getAttribute('data-outcome'), 'review');
    await pilot.locator('.osm-teaching summary').press('Enter');
    assert.match(await reteach.innerText(), /solvent-only disc/i);
    await pilot.locator('.osm-teaching summary').press('Enter');

    await page.goto(app + '#practical-6?route=challenge&task=challenge-design');
    await pilot.getByRole('heading', { name: 'Compare and improve a repeat' }).waitFor();
    assert.match(await pilot.locator('.osm-task').innerText(), /simulated run/i);
    await pilot.locator('#osmosis-answer').fill('Doubling volume doubles the amount. Repeat with controls.');
    await pilot.getByRole('button', { name: 'Review answer' }).click();
    assert.match(await feedback.innerText(), /independently prepared plates/i);
    assert.equal(await pilot.getByRole('link',{name:'Return to the topic'}).getAttribute('href'),'#topic-a4');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), true, `Challenge overflow at ${width}px`);

    await page.goto(app + '#practical-6-practice');
    await page.locator('#rp-activity:not([aria-busy])').waitFor();
    await page.getByRole('heading', { name: 'Measure the total zone diameter' }).waitFor();
    const measurement=page.locator('#rp-activity section').filter({has:page.getByRole('heading',{name:'Measure the total zone diameter'})});
    await measurement.getByRole('radio',{name:/N produced the larger zone/}).check();
    await measurement.locator('.rp-question').last().getByRole('button',{name:'Check answer'}).click();
    const oldFeedback=measurement.locator('.rp-question').last().locator('.rp-feedback');
    assert.equal(await oldFeedback.getAttribute('data-outcome'),'independent');
    const link=page.getByRole('link', { name: 'Independent Practice', exact: true });
    assert.equal(await link.getAttribute('href'), '/alevel/independent-practice/antimicrobial-evidence/');
    assert.match(await page.locator('#rp6-practice-new-tab').innerText(),/opens in a new tab/);
    const [assignment]=await Promise.all([page.waitForEvent('popup'),link.press('Enter')]);
    await assignment.getByRole('heading', { name: 'Antimicrobial evidence' }).waitFor();
    assert.match(assignment.url(), /\/alevel\/independent-practice\/antimicrobial-evidence\/$/);
    assert.match(await assignment.locator('.page-hero').innerText(), /data below are simulated/i);
    assert.match(await assignment.locator('#measure figcaption').innerText(), /illustrative schematic/i);
    for(const caption of await assignment.locator('.data-table caption').all())assert.match(await caption.innerText(),/simulated/i);
    assert.equal(await assignment.locator('details.answer[open]').count(), 0);
    // The page chooses one of three problem sets (A 24/20, B 26/22, C 20/16 mm); the control well is always 8 mm.
    assert.match(await assignment.locator('#measure table tbody td').allTextContents().then(a => a.join(',')), /^(24,20|26,22|20,16),8$/);
    for(const table of await assignment.locator('.data-table').all())assert.equal(await table.evaluate(el=>el.scrollWidth<=el.clientWidth+1),true,`Assignment data must fit at ${width}px`);
    if(width===320){
      await assignment.addScriptTag({content:axe.source});
      const violations=await assignment.evaluate(async()=>(await window.axe.run(document.querySelector('#main'),{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.filter(v=>['critical','serious'].includes(v.impact)).map(v=>v.id+': '+v.help));
      assert.deepEqual(violations,[]);
    }
    // Self-marking opens only after the learner says the answers are written, one point at a time.
    await assignment.locator('#measure').getByRole('button', { name: "I've written my answers" }).press('Enter');
    assert.match(await assignment.locator('#measure .ip-point-current').innerText(), /Point 1 of 3[\s\S]*clear zone beyond the edge of well X/);
    assert.equal(await assignment.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), true, `Independent Practice overflow at ${width}px`);
    assert.equal(await oldFeedback.getAttribute('data-outcome'),'independent','assignment must not discard the open practical answer');
    await assignment.getByRole('link', { name: /Return to required practical 6/ }).click();
    assert.equal(new URL(assignment.url()).hash, '#practical-6');
    await assignment.close();

    await page.goto(app + '#catchup-a4-aseptic');
    assert.equal(await page.getByRole('link', { name: 'Independent Practice: Antimicrobial evidence' }).getAttribute('href'), '/alevel/independent-practice/antimicrobial-evidence/');
    assert.deepEqual(errors, []);
    await page.close();
  }

  // The opt-in suppression must not alter existing pilots' default support.
  const old = await browser.newPage();
  await old.clock.install();
  await old.goto(`${base}/alevel/#practical-3?route=challenge&task=challenge-loss`);
  const previous = old.locator('#osmosis-pilot');
  await previous.locator('.osm-task').waitFor();
  // Select any non-answer choice using the known question's feedback rather than assuming order.
  const radios = previous.locator('input[type=radio]');
  for (let i = 0; i < await radios.count(); i++) {
    await radios.nth(i).check();
    await previous.getByRole('button', { name: 'Check answer' }).click();
    if (await previous.locator('.osm-feedback').getAttribute('data-outcome') === 'retry') break;
  }
  assert.equal(await previous.locator('.osm-feedback').getAttribute('data-outcome'), 'retry');
  assert.equal(await previous.locator('.osm-feedback a').getAttribute('href').then(h => h.includes('route=learn')), true);
  await previous.getByRole('button', { name: 'Hint', exact: true }).click();
  await old.clock.fastForward(10000);
  await previous.getByRole('button', { name: /Show answer/ }).click();
  assert.equal(await previous.locator('.osm-hints > a').innerText(), 'Reteach');
  await old.close();
  console.log('RP6 evidence passed: challenge, controls, area, written review, preserved responses, legacy practical, assignment and default pilot support at desktop and 320px.');
} finally {
  await browser?.close();
  server.close();
}
