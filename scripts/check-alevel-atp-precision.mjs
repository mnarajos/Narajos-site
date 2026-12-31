import {alevelSource} from './alevel-source.mjs';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
import {findQuestion} from './alevel-pairs-route-checks.mjs';

const source = alevelSource();
function questions(start, end) {
  const begin = source.indexOf(`{id:"${start}"`), finish = source.indexOf(`{id:"${end}"`, begin);
  assert(begin >= 0 && finish > begin, `${start}: source section`);
  return source.slice(begin, finish).split('\n').map(line => line.trim())
    .filter(line => line.startsWith('{"t":')).map(line => JSON.parse(line.replace(/,$/, '')));
}

// Positions and zero-based keys preserve the existing banks and lesson progress.
const atp = questions('atp', 'water'), contexts = questions('ctx1', 'pass1');
const essay = questions('efix2', 'erel');
assert.equal(atp.length, 17);
assert.equal(contexts.length, 14);
assert.equal(essay.length, 7);
const phosphorylation = atp[6], swab = atp[12], comparison = contexts[11];
const synthase = essay[5];
assert.equal(phosphorylation.q, 'What does it mean to phosphorylate a compound?');
assert.equal(phosphorylation.a, 0); assert.equal(phosphorylation.staticActions, true);
assert.match(phosphorylation.opts[0], /add a phosphate group/i);
assert.match(phosphorylation.fb[2], /phosphorylation adds a phosphate group.*ATP formation.*ADP and Pi/i);
assert.doesNotMatch(phosphorylation.fb[2], /does not hydrolyse ATP/i);
assert.match(swab.q, /ATP-dependent luciferase test.*within its validated range.*more ATP detected gives more light.*comparable test conditions/i);
assert.equal(swab.a, 0); assert.equal(swab.staticActions, true); assert.match(swab.opts[0], /more ATP was detected/i);
assert.match(swab.fb[1], /reading does not identify the source of the ATP/i);
assert.match(swab.why, /microbes or food residues.*swab recovery.*does not establish a bacterial count/i);
assert.match(swab.fb[3], /does not count viable bacteria/i);
assert.equal(comparison.a, 0); assert.equal(comparison.staticActions, true); assert.match(comparison.opts[0], /food as well as microbes/i);
assert.match(comparison.why, /ATP detected, not bacterial identity or count.*microbiological testing/i);
assert.match(comparison.fb[3], /swab recovery differs/i);
assert.match(synthase.q, /ATP synthase pumps protons to make ATP/); assert.equal(synthase.a, 0); assert.equal(synthase.a2, 0);
assert.match(synthase.q, /during oxidative phosphorylation/i);
assert.match(synthase.opts[0], /when ATP is made.*protons flow down their gradient/i);
assert.match(synthase.opts2[0], /protons diffuse.*formation of ATP/i);
assert.doesNotMatch(synthase.opts[0], /does not pump protons/i);

const fonts = [600, 700].map(weight => `@font-face{font-family:Poppins;src:url(data:font/woff2;base64,${readFileSync(`scripts/fixtures/poppins/Poppins-${weight}-latin.woff2`).toString('base64')}) format('woff2');font-weight:${weight}}`).join('\n');
const {server, base} = await servePublic();
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || (!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);
const browser = await chromium.launch({headless:true, ...(executablePath ? {executablePath} : {})});
const errors = [];

async function seek(page, topic, prompt) {
  // Start a fresh lesson even when the previous run used this same hash.
  await page.goto(`${base}/alevel/`);
  // A grouped quiz asks a rotating selection, so a set may not include this question.
  // About two sets in five include it, so eight tries sometimes missed it by chance. Forty tries do not.
  for (let attempt = 1; ; attempt++) {
    try {
      await findQuestion(page, `${base}/alevel/#lesson-${topic}`, page.locator('#qf legend').filter({hasText:prompt}));
      break;
    } catch (error) {
      if (attempt === 40) throw error;
      await page.goto(`${base}/alevel/`);
    }
  }
  assert.equal(await page.locator('#qf legend').innerText(), prompt);
}
async function choose(page, text) {
  const input = page.locator('#qf').getByText(text, {exact:true}).locator('..').locator('input');
  await input.focus(); await page.keyboard.press('Space');
  assert(await input.isChecked(), `keyboard selected: ${text}`);
  return input;
}
async function check(page) {
  await page.locator('#act').press('Enter');
  await page.locator('#fb').waitFor({state:'visible'});
  return page.locator('#fb').innerText();
}
async function layout(page) {
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), 'page fits viewport');
  const clipped = await page.locator('#qf legend, #qf label, #fb').evaluateAll(nodes => nodes.filter(n => n.clientWidth && n.scrollWidth > n.clientWidth + 2).map(n => n.innerText));
  assert.deepEqual(clipped, [], 'question, choices and feedback fit');
}
async function checkedChoiceViewport(page, width, outcome) {
  const choices = page.locator('#qf label.opt');
  assert.equal(await choices.count(), 4, 'all phosphorylation choices remain present');
  const last = choices.last();
  await last.evaluate(el => el.scrollIntoView({block:'center'}));
  const visible = await last.evaluate(el => {
    const r = el.getBoundingClientRect();
    const a = document.querySelector('#qf > .actions').getBoundingClientRect();
    const x = (r.left + r.right) / 2, y = (r.top + r.bottom) / 2;
    const overlap = r.left < a.right && a.left < r.right && r.top < a.bottom && a.top < r.bottom;
    return {within: x >= 0 && x < innerWidth && y >= 0 && y < innerHeight,
      unobscured: el.contains(document.elementFromPoint(x, y)), overlap};
  });
  assert(visible.within && visible.unobscured && !visible.overlap, 'last checked choice is visible and not covered by the action');
  await page.screenshot({path:`/tmp/narajos-atp-phosphorylation-${outcome}-viewport-${width}.png`});
}
async function returnFromLearn(page, selected, expectedFeedback, method = 'link') {
  const prompt = await page.locator('#qf legend').innerText();
  await page.getByRole('link', {name:'Learn', exact:true}).press('Enter');
  await page.getByRole('link', {name:'Return to your question', exact:true}).waitFor();
  if (method === 'browser') await page.goBack();
  else await page.getByRole('link', {name:'Return to your question', exact:true}).press('Enter');
  await page.locator('#qf legend').waitFor();
  assert.equal(await page.locator('#qf legend').innerText(), prompt);
  assert(await selected.isChecked(), 'response survives teaching return');
  assert.equal(await page.locator('#fb').isVisible(), expectedFeedback !== null);
  if (expectedFeedback !== null) assert.equal(await page.locator('#fb').innerText(), expectedFeedback);
}

try {
  for (const width of [320, 1280]) {
    const page = await browser.newPage({viewport:{width, height:850}, reducedMotion:'reduce'});
    page.on('pageerror', error => errors.push(error.message));
    await page.route(/^https:\/\/fonts\.googleapis\.com\//, route => route.fulfill({contentType:'text/css', body:fonts}));
    await page.route(/^https:\/\/fonts\.gstatic\.com\//, route => route.abort());
    try {
      await page.goto(`${base}/alevel/`);
      const prior = {'a1:atp':{FH:83, checkedIndependent:{FH:83}}, 'a2:active':{FH:77}};
      await page.evaluate(best => {
        localStorage.clear(); sessionStorage.clear();
        localStorage.setItem('keystone-aqa-alevel-biology-v1', JSON.stringify({best}));
      }, prior);
      for (const [topic, item, wrongIndex, wrongPattern, name] of [
        ['a1-atp', swab, 3, /does not count viable bacteria/i, 'swab'],
        ['a1-ctx1', comparison, 3, /swab recovery differs between surfaces/i, 'comparison'],
        ['a1-atp', phosphorylation, 2, /phosphorylation adds a phosphate group.*ATP formation/i, 'phosphorylation']
      ]) {
        await seek(page, topic, item.q);
        if (item.staticActions) assert.equal(await page.locator('#qf > .actions').evaluate(el => getComputedStyle(el).position), 'static', `${name}: action does not cover choices`);
        let selected = await choose(page, item.opts[wrongIndex]);
        await returnFromLearn(page, selected, null);
        let feedback = await check(page);
        assert.match(feedback, wrongPattern, `${name}: informative wrong-answer feedback`);
        assert(!await page.locator('#fb [data-learning-feedback="correct"]').count(), `${name}: wrong answer not accepted`);
        if (name === 'phosphorylation') await checkedChoiceViewport(page, width, 'wrong');
        await layout(page); await returnFromLearn(page, selected, feedback, 'browser');
        await page.screenshot({path:`/tmp/narajos-atp-${name}-wrong-${width}.png`, fullPage:true});

        await seek(page, topic, item.q);
        selected = await choose(page, item.opts[item.a]);
        feedback = await check(page);
        assert(await page.locator('#fb [data-learning-feedback="correct"]').count(), `${name}: correct answer accepted`);
        if (name === 'swab') assert.match(feedback, /more ATP detected.*microbes or food residues.*swab recovery.*does not establish a bacterial count/i);
        if (name === 'comparison') assert.match(feedback, /not bacterial identity or count.*swab recovery.*microbiological testing/i);
        if (name === 'phosphorylation') await checkedChoiceViewport(page, width, 'right');
        await layout(page); await returnFromLearn(page, selected, feedback, 'browser');
        await page.screenshot({path:`/tmp/narajos-atp-${name}-right-${width}.png`, fullPage:true});
      }

      await seek(page, 'p3w-drills', synthase.q);
      await choose(page, synthase.opts[0]);
      await page.locator('#act').press('Enter');
      await page.locator('#p2').waitFor({state:'visible'});
      await choose(page, synthase.opts2[0]);
      const feedback = await check(page);
      assert(await page.locator('#fb [data-learning-feedback="correct"]').count(), 'two-part synthase correction accepted');
      assert.match(feedback, /in oxidative phosphorylation.*protons.*gradient/i);
      await layout(page);
      await page.screenshot({path:`/tmp/narajos-atp-synthase-${width}.png`, fullPage:true});
      const actual = await page.evaluate(() => JSON.parse(localStorage.getItem('keystone-aqa-alevel-biology-v1')).best);
      for (const key of Object.keys(prior)) assert.deepEqual(actual[key], prior[key], `existing saved course progress preserved: ${key}`);
    } finally { await page.close(); }
  }
  assert.deepEqual(errors, [], 'no browser errors');
  console.log('ATP precision: keyed questions, explanatory feedback, progress, teaching returns and keyboard at 320/1280px passed.');
} finally { await browser.close(); await new Promise(resolve => server.close(resolve)); }
