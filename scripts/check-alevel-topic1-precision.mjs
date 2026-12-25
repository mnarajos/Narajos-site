import {alevelSource} from './alevel-source.mjs';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
import {findQuestion} from './alevel-pairs-route-checks.mjs';

// Test the actual keyed items and their positions, including the mixed-practice
// alternate that may not be selected in any one visit.
const source = alevelSource();
function questions(start, end) {
  const begin = source.indexOf(`{id:"${start}"`), finish = source.indexOf(`{id:"${end}"`, begin);
  assert(begin >= 0 && finish > begin, `${start}: source section`);
  return source.slice(begin, finish).split('\n').map(line => line.trim())
    .filter(line => line.startsWith('{"t":')).map(line => JSON.parse(line.replace(/,$/, '')));
}
// The exam-trap lesson is retired: its two rotating enzyme sorts now sit at the end of the enzymes lesson.
const lipids = questions('lipids', 'proteins'), enzymes = questions('enzymes', 'enzfactors');
const traps = enzymes.filter(q => q.alt === 'a1-traps1-2');
assert.equal(lipids.length, 18); assert.equal(enzymes.length, 18); assert.equal(traps.length, 2);
const lipidSort = lipids[5], lipid = lipids[6], lipidPick = lipids[13];
const specificity = enzymes[5], inducedFit = enzymes[9], mixed = traps.find(q => /and inhibitors/.test(q.q));
assert.equal(lipidSort.q, 'Sort each feature: triglyceride or phospholipid?');
assert.deepEqual(lipidSort.items[5], ['An energy store with three fatty acid chains rich in C–H bonds', 0]);
assert.match(lipidSort.why, /overall oxidation.*transfers energy.*breaking a C–H bond alone requires energy/i);
assert.equal(lipid.q, 'Why are triglycerides a good energy store?');
assert.equal(lipid.a, 0); assert.match(lipid.opts[lipid.a], /C–H-rich fatty acids transfer energy when oxidised/i);
assert.match(lipid.why, /high ratio of C–H bonds to carbon atoms.*overall oxidation transfers energy.*breaking a C–H bond alone requires energy/i);
assert.match(lipid.fb[1], /not polymers/i); assert.match(lipid.fb[2], /insoluble/i); assert.match(lipid.fb[3], /no phosphate/i);
assert.equal(lipidPick.q, 'A student wrote this about triglycerides. Tap the word that is wrong.');
assert.deepEqual(lipidPick.asks[0], ['Tap the word that is wrong.', 'low']);
assert.match(lipidPick.text, /typically have a low ratio of C–H bonds to carbon atoms compared with glucose/i);
assert.match(lipidPick.why, /high ratio.*overall oxidation transfers energy.*breaking a C–H bond alone requires energy/i);
assert.equal(specificity.q, 'What helps explain why an enzyme acts on particular substrates?');
assert.equal(specificity.a, 0); assert.match(specificity.opts[0], /active site suits their shape and chemistry/i);
assert.match(specificity.why, /chemical interactions.*more than one related substrate.*binding alone does not guarantee a reaction/i);
assert.match(specificity.fb[1], /protein enzymes contain sequences of amino acids.*usually of several types/i); assert.match(specificity.fb[3], /not used up/i);
assert.equal(inducedFit.q, 'The lock-and-key model was replaced by the induced-fit model. Which observation best supports induced fit?');
assert.equal(inducedFit.a, 0); assert.equal(inducedFit.opts[1], 'Enzymes show specificity for particular substrates');
assert.match(inducedFit.fb[1], /both models explain specificity/i);
assert.equal(mixed.q, 'Sort each statement about enzymes and inhibitors: correct, or a common mistake?');
assert.equal(mixed.alt, 'a1-traps1-2'); assert.deepEqual(mixed.items[3], ['An enzyme acts on substrates suited to its active site', 0]);
assert.deepEqual(mixed.items[4], ['Many enzymes are proteins with a specific tertiary structure', 0]);
assert.match(mixed.why, /shape and chemical interactions.*more than one related substrate/i);
const partner = traps.find(q => q !== mixed);
assert.equal(partner.alt, mixed.alt); assert.match(partner.why, /not living things/i);
assert.doesNotMatch(partner.why, /enzymes are proteins/i);
// The apple-juice 'best control' item is not here: it tested experimental thinking, so it moves to the Paper 3 controls lesson.
const modelSource = readFileSync('public/teaching/simulations/enzyme-kinetics/index.html', 'utf8');
assert.match(modelSource, /In this model, each enzyme matches one of the substrates shown/);
assert.match(modelSource, /some enzymes act on more than one related substrate/i);
assert.doesNotMatch(modelSource, /Each active site is shaped to fit one substrate/);

const fonts = [600, 700].map(weight => `@font-face{font-family:Poppins;src:url(data:font/woff2;base64,${readFileSync(`scripts/fixtures/poppins/Poppins-${weight}-latin.woff2`).toString('base64')}) format('woff2');font-weight:${weight}}`).join('\n');
const {server, base} = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
const errors = [];

async function seek(page, id, prompt) {
  await page.goto(`${base}/alevel/`);
  await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
  await findQuestion(page, `${base}/alevel/#lesson-a1-${id}`, page.locator('#qf legend').filter({hasText:prompt}));
}
async function select(page, text) {
  const input = page.locator('#qf').getByText(text, {exact:true}).locator('..').locator('input');
  await input.focus(); await page.keyboard.press('Space');
  assert(await input.isChecked(), `${text}: keyboard selection`);
  return input;
}
async function check(page) {
  await page.locator('#act').press('Enter'); await page.locator('#fb').waitFor({state:'visible'});
  return await page.locator('#fb').innerText();
}
// A wrong multiple-choice answer in a lesson conceals the correct option; the explanation follows a corrected attempt.
async function correctAfterTryAgain(page, text) {
  assert.equal(await page.locator('#qf label.opt.right').count(), 0, 'correct option stays hidden');
  await page.getByRole('button', {name:'Try again', exact:true}).press('Enter');
  await select(page, text);
  return await check(page);
}
async function layout(page) {
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), 'page fits viewport');
  const clipped = await page.locator('#qf legend, #qf label, #fb').evaluateAll(nodes => nodes.filter(n => n.clientWidth && n.scrollWidth > n.clientWidth + 2).map(n => n.innerText));
  assert.deepEqual(clipped, [], 'question, choices and feedback fit');
}
async function teachingReturn(page, selected, feedback) {
  const prompt = await page.locator('#qf legend').innerText();
  await page.getByRole('link', {name:'Learn', exact:true}).press('Enter');
  await page.getByRole('link', {name:'Return to your question', exact:true}).press('Enter');
  assert.equal(await page.locator('#qf legend').innerText(), prompt, 'same question after teaching');
  assert(await selected.isChecked(), 'checked response restored');
  assert.equal(await page.locator('#fb').innerText(), feedback, 'checked feedback restored');
}
async function answerSort(page, q) {
  for (let i=0; i<q.items.length; i++) {
    const radio = page.locator(`li.srow[data-i="${i}"] input[value="${q.items[i][1]}"]`);
    await radio.focus(); await page.keyboard.press('Space'); assert(await radio.isChecked());
  }
  const feedback = await check(page);
  assert(await page.locator('#fb [data-learning-feedback="correct"]').count(), 'all sorted categories accepted');
  return feedback;
}
try {
  for (const width of [320, 1280]) {
    const page = await browser.newPage({viewport:{width, height:850}, reducedMotion:'reduce'});
    page.on('pageerror', error => errors.push(error.message));
    await page.route(/^https:\/\/fonts\.googleapis\.com\//, route => route.fulfill({contentType:'text/css', body:fonts}));
    await page.route(/^https:\/\/fonts\.gstatic\.com\//, route => route.abort());
    try {
      await seek(page, 'lipids', lipid.q);
      await page.evaluate(async () => { await document.fonts.load('700 16px "Source Sans 3"'); await document.fonts.ready; });
      assert(await page.evaluate(() => [...document.fonts].some(f => /Source Sans 3/.test(f.family) && f.weight === '700' && f.status === 'loaded')), 'Poppins fixture loaded');
      const lipidWrong = await select(page, lipid.opts[2]);
      let feedback = await check(page);
      assert.match(feedback, /insoluble.*water potential/i);
      assert.doesNotMatch(feedback, /overall oxidation transfers energy/i);
      await layout(page); await teachingReturn(page, lipidWrong, feedback);
      assert.match(await correctAfterTryAgain(page, lipid.opts[0]), /overall oxidation transfers energy.*breaking a C–H bond alone requires energy/i);
      await page.screenshot({path:`/tmp/narajos-topic1-lipid-wrong-${width}.png`, fullPage:true});

      await seek(page, 'lipids', lipid.q);
      const lipidRight = await select(page, lipid.opts[0]); feedback = await check(page);
      assert(await page.locator('#fb [data-learning-feedback="correct"]').count(), 'lipid answer accepted');
      assert.match(feedback, /high ratio of C–H bonds to carbon atoms.*overall oxidation transfers energy/i);
      await layout(page); await teachingReturn(page, lipidRight, feedback);
      await page.screenshot({path:`/tmp/narajos-topic1-lipid-right-${width}.png`, fullPage:true});
      await page.screenshot({path:`/tmp/narajos-topic1-lipid-viewport-${width}.png`});

      await seek(page, 'enzymes', specificity.q);
      const enzymeWrong = await select(page, specificity.opts[3]); feedback = await check(page);
      assert.match(feedback, /not used up/i);
      assert.doesNotMatch(feedback, /binding alone does not guarantee a reaction/i);
      await layout(page); await teachingReturn(page, enzymeWrong, feedback);
      assert.match(await correctAfterTryAgain(page, specificity.opts[0]), /chemical interactions.*more than one related substrate.*binding alone does not guarantee a reaction/i);

      await seek(page, 'enzymes', specificity.q);
      await select(page, specificity.opts[1]); feedback = await check(page);
      assert.match(feedback, /protein enzymes contain sequences of amino acids.*usually of several types/i);
      await layout(page);

      await seek(page, 'enzymes', specificity.q);
      const enzymeRight = await select(page, specificity.opts[0]); feedback = await check(page);
      assert(await page.locator('#fb [data-learning-feedback="correct"]').count(), 'specificity answer accepted');
      assert.match(feedback, /shape and chemical interactions.*more than one related substrate/i);
      await layout(page); await teachingReturn(page, enzymeRight, feedback);
      await page.screenshot({path:`/tmp/narajos-topic1-enzyme-${width}.png`, fullPage:true});
      await page.screenshot({path:`/tmp/narajos-topic1-enzyme-viewport-${width}.png`});

      await seek(page, 'lipids', lipidPick.q);
      await page.locator('#qf .tok[data-w="low"]').press('Enter'); feedback = await check(page);
      assert(await page.locator('#fb [data-learning-feedback="correct"]').count(), 'original correction target accepted');
      assert.match(feedback, /high ratio.*overall oxidation transfers energy.*breaking a C–H bond alone requires energy/i);
      await layout(page);

      await seek(page, 'lipids', lipidSort.q); feedback = await answerSort(page, lipidSort);
      assert.match(feedback, /overall oxidation.*breaking a C–H bond alone requires energy/i); await layout(page);

      await seek(page, 'enzymes', inducedFit.q);
      await select(page, inducedFit.opts[1]); feedback = await check(page);
      assert.match(feedback, /both models explain specificity/i); await layout(page);

      // The two mixed-practice variants share one slot. Fix the random choice
      // before opening the real lesson so this run selects the later variant.
      await page.goto(`${base}/alevel/`);
      await page.evaluate(() => {
        localStorage.clear(); sessionStorage.clear();
        // A varying deterministic sequence selects the second alternate while
        // still allowing generated distractors to draw different values.
        let seed = 3;
        Math.random = () => { seed = (Math.imul(1664525, seed) + 1013904223) >>> 0; return seed / 4294967296; };
      });
      await findQuestion(page, `${base}/alevel/#lesson-a1-enzymes`, page.locator('#qf legend').filter({hasText:mixed.q}));
      assert.equal(await page.locator('#qf legend').innerText(), mixed.q);
      feedback = await answerSort(page, mixed);
      assert.match(feedback, /shape and chemical interactions.*more than one related substrate/i); await layout(page);

      await page.goto(`${base}/teaching/simulations/enzyme-kinetics/`);
      assert.match(await page.locator('.hint-strip').innerText(), /In this model.*substrates shown/i);
      await page.getByRole('button', {name:'3 · Analyse'}).press('Enter');
      await page.locator('details.notes summary').press('Enter');
      assert.match(await page.locator('details.notes').innerText(), /shape and chemical interactions.*more than one related substrate/i);
      await page.locator('button[data-sub="protein"]').press('Enter');
      await page.locator('#btn-run').press('Enter');
      await page.getByText(/In this model, none of these enzymes has an active site/).waitFor();
      await page.locator('#btn-reset').press('Enter');
      await page.locator('#btn-std').press('Enter');
      await page.getByRole('button', {name:'More Salivary amylase'}).press('Enter');
      await page.locator('#btn-run').press('Enter');
      await page.getByText(/In this model, only stomach protease of these enzymes fits this substrate/).waitFor();
      await page.locator('#btn-reset').press('Enter');
      for (const substrate of ['starch', 'protein', 'lipid']) {
        await page.locator(`button[data-sub="${substrate}"]`).press('Enter');
        assert.equal(await page.locator(`button[data-sub="${substrate}"]`).getAttribute('aria-pressed'), 'true');
        assert.match(await page.locator('#predict-text').innerText(), /In this model.*of the enzymes shown/i);
        await page.locator('#btn-std').press('Enter'); await page.locator('#btn-run').press('Enter');
        assert.match(await page.locator('#run-status').innerText(), /running/i);
        await page.locator('#btn-reset').press('Enter'); assert.match(await page.locator('#run-status').innerText(), /reset/i);
      }
      await page.screenshot({path:`/tmp/narajos-topic1-kinetics-${width}.png`, fullPage:true});
    } finally { await page.close(); }
  }
  assert.deepEqual(errors, [], 'no browser errors');
  console.log('Topic 1 precision: original keys and positions, feedback, teaching returns, keyboard and 320/1280px model journeys passed.');
} finally { await browser.close(); await new Promise(resolve => server.close(resolve)); }
