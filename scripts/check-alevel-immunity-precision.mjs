import {alevelSource} from './alevel-source.mjs';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

// Check the real keys and explanations, including duplicated mixed-practice items.
const source = alevelSource();
const questions = source.split('\n').map(line => line.trim()).filter(line => line.startsWith('{"t":')).map(line => JSON.parse(line.replace(/,$/, '')));
const all = text => questions.filter(q => q.q === text);
const one = text => { const found = all(text); assert.equal(found.length, 1, text); return found[0]; };
const keyed = (q, expected, second) => {
  assert.equal(q.opts[q.a], expected, q.q);
  if (second) assert.equal(q.opts2[q.a2], second, `${q.q}: second answer`);
};

const herd = one('What is herd immunity?');
keyed(herd, 'Population immunity reduces spread and protects others');
assert.equal(herd.fb[2], 'This is passive immunity.');
assert.match(herd.why, /some transmission may still occur/i);
const vaccine = one('Put these steps in order to describe how a vaccine gives protection.');
assert.equal(vaccine.items.length, 5);
assert.match(vaccine.items[3], /encounters the pathogen/);
assert.match(vaccine.items[4], /can reduce the risk/);
assert.match(vaccine.why, /protection varies/);
const passive = one('Why is passive immunity usually short-term?');
keyed(passive, 'Receiving antibodies alone does not form memory cells', 'Without further supply, the received antibodies are not replaced');
assert.match(passive.why, /receiv.{0,10} alone does not generate memory cells/i);
const flu = one('Why can seasonal influenza vaccination need updating?');
keyed(flu, 'Antigen variability', 'Changes to its antigens can reduce recognition');
assert.match(flu.why, /may bind less effectively/);
const variability = one('A vaccination programme fails to eradicate a disease. Which is one possible explanation?');
keyed(variability, 'Antigen variability', 'New strains may have antigens recognised less effectively');
assert.match(variability.why, /other reasons include/i);
const comparison = one('A question asks: “Explain how vaccination can cause a faster response on later exposure.” Which answer explains this more fully?');
keyed(comparison, 'Answer B', 'B explains the role of memory cells in a faster secondary response');
assert.match(comparison.cards[0], /antibodies may bind/);
assert.match(comparison.why, /pre-existing antibodies can contribute/i);
const fit = all('Which explanation describes how immune memory can give a faster response to a second exposure to the same antigen?');
assert.equal(fit.length, 2, 'Topic 2 and mixed-practice versions');
for (const q of fit) {
  keyed(q, 'Memory B cells rapidly form plasma cells that release matching antibodies', 'Memory B cells can rapidly form cells that make antibodies for that antigen');
  assert.match(q.why, /pre-existing antibodies can also contribute/i);
}
const hiv = one('How does HIV cause the symptoms of AIDS?');
keyed(hiv, 'It reduces helper T cells, weakening immunity and increasing infection risk');
assert.match(hiv.why, /can be weakened/);
assert.match(hiv.fb[2], /can weaken antibody responses/);
const helper = one('A question asks: “Explain why a person with very few helper T cells is more likely to get infections.” (2 marks) Which answer would score more marks?');
keyed(helper, 'Answer B', 'B gives both: B cells and cytotoxic T cells');
assert.match(helper.why, /overstates/);
const humoralOrder = one('Put these steps of the humoral response in order.');
assert.match(humoralOrder.items[2], /divides by mitosis to form a clone/);
assert.deepEqual(humoralOrder.items.slice(3), [
  'The clone differentiates into plasma cells and memory cells',
  'Plasma cells release antibodies',
]);
assert.match(humoralOrder.why, /antigen selects.*after activation.*divides/i);
assert.match(source.split('\n').find(line => line.includes('id:"cellmed"')), /B cells<\/b> \(which divide and differentiate into plasma cells that secrete antibodies\)/);
const humoralCloze = one('Describe the humoral response to a bacterial infection.');
assert.match(humoralCloze.text, /mitosis\|meiosis\|binary fission}.{0,55}clonal expansion/);
const primary = one('Sort each statement: primary response or secondary response?');
assert.deepEqual(primary.items[2], ['Occurs when there is no pre-existing memory for that antigen', 0]);
assert.match(primary.why, /symptoms are not guaranteed/);

// The earlier indirect ELISA corrections remain intact, including key and controls.
const elisa = one('Put the steps of an indirect ELISA for antibodies in a patient’s sample in order.');
assert.equal(elisa.items.length, 6);
assert.match(elisa.items[0], /^Antigen is attached/);
assert.match(elisa.items[1], /patient’s serum.*matching antibodies/);
assert.match(elisa.items[3], /enzyme-linked second antibody.*patient antibody/);
assert.match(elisa.items[5], /substrate.*colour change/);
const wash = one('In this indirect ELISA for patient antibodies, why is the well washed before substrate is added?');
keyed(wash, 'To remove any unbound antibodies that have the enzyme attached to them', 'Unbound enzyme would give a false positive');
const control = one('In an indirect ELISA for patient antibodies, a negative control containing no matching patient antibody also changes colour. What is one possible explanation?');
keyed(control, 'Unbound antibody with the enzyme attached was not washed away');
assert.match(control.fb[1], /does not establish what is in the patient sample/);

const fontCSS = [600, 700].map(weight => {
  const font = readFileSync(`scripts/fixtures/poppins/Poppins-${weight}-latin.woff2`).toString('base64');
  return `@font-face{font-family:Poppins;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:${weight}}`;
}).join('\n');
const {server,base} = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
const app = `${base}/alevel/`;
const errors = [];

async function openQuestion(page, concept, text) {
  // Isolate independent test cases, after the previous case has checked its
  // actual return state. This is local test storage, not a product reset.
  await page.goto(app);
  await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
  await page.goto(`${app}#lesson-a2-${concept}`);
  await page.addStyleTag({content:fontCSS});
  await page.evaluate(async () => { await document.fonts.load('700 16px "Source Sans 3"'); await document.fonts.ready; });
  assert(await page.evaluate(() => [...document.fonts].some(f => /Source Sans 3/.test(f.family) && f.weight === '700' && f.status === 'loaded')), 'production font fixture loaded');
  if (await page.locator('#go').count()) await page.locator('#go').press('Enter');
  for (let i = 0; i < 70; i++) {
    if (await page.locator('#rtgo').count()) { await page.locator('#rtgo').press('Enter'); continue; }
    assert(await page.locator('#qf').count(), `${concept}: ran out of questions`);
    if ((await page.locator('#qf legend').first().innerText()).includes(text)) return;
    await page.locator('#idk').press('Enter');
    await page.locator('#act').press('Enter');
  }
  assert.fail(`${concept}: ${text} was not reached`);
}
async function choose(page, text) {
  const input = page.getByText(text, {exact:true}).locator('..').locator('input');
  await input.focus();
  await page.keyboard.press('Space');
  assert(await input.isChecked(), `selected: ${text}`);
  return input;
}
async function reflows(page) {
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), 'no horizontal page overflow');
  const clipped = await page.locator('#qf legend, #qf label, #fb').evaluateAll(elements => elements.filter(el => el.clientWidth && el.scrollWidth > el.clientWidth + 2).map(el => el.textContent.trim()));
  assert.deepEqual(clipped, [], 'question and feedback fit their containers');
}

try {
  for (const width of [320,1280]) {
    const page = await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
    page.on('pageerror', e => errors.push(e.message));
    await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());

    // An incorrect response receives the actual distractor feedback; detouring to
    // teaching and using Back both retain the checked response and feedback.
    await openQuestion(page, 'vaccines', 'What is herd immunity?');
    const wrong = await choose(page, 'When antibodies are passed from mother to baby');
    await page.locator('#act').press('Enter');
    const feedback = await page.locator('#fb').innerText();
    assert.match(feedback, /This is passive immunity/);
    // The correct answer and its explanation stay concealed until a corrected attempt or Show answer.
    assert.doesNotMatch(feedback, /Some transmission may still occur/);
    assert.equal(await page.locator('#qf label.opt.right').count(), 0, 'correct option stays hidden');
    await reflows(page);
    await page.screenshot({path:`/tmp/narajos-immunity-herd-${width}.png`,fullPage:true});
    await page.locator('#qf .q-support').getByRole('link',{name:'Reteach',exact:true}).press('Enter');
    await page.getByRole('link',{name:'Return to your question'}).press('Enter');
    assert(await wrong.isChecked(), 'reteach restores selected answer');
    assert.equal(await page.locator('#fb').innerText(), feedback, 'reteach restores feedback');
    await page.getByRole('button',{name:'Try again',exact:true}).press('Enter');
    assert(await wrong.isChecked(), 'Try again keeps the earlier choice');
    assert(await page.locator('#fb').isHidden(), 'Try again returns to the question');
    const corrected = await choose(page, 'Population immunity reduces spread and protects others');
    await page.locator('#act').press('Enter');
    const correctedFeedback = await page.locator('#fb').innerText();
    assert.match(correctedFeedback, /Some transmission may still occur/);
    await page.locator('#act').press('Enter');
    await page.locator('#qback').press('Enter');
    assert(await corrected.isChecked(), 'Back restores selected answer');
    assert.equal(await page.locator('#fb').innerText(), correctedFeedback, 'Back restores feedback');

    // Correct population-immunity answer is accepted, with appropriately qualified feedback.
    await openQuestion(page, 'vaccines', 'What is herd immunity?');
    await choose(page, 'Population immunity reduces spread and protects others');
    await page.locator('#act').press('Enter');
    assert.match(await page.locator('#fb').innerText(), /Some transmission may still occur/);
    assert(await page.locator('#fb [data-learning-feedback="correct"]').count(), 'correct answer gets checked feedback');
    await reflows(page);

    // The two-part memory comparison retains both keys and avoids claiming that
    // antibodies always disappear after the primary response.
    await openQuestion(page, 'humoral', 'Which explanation describes how immune memory');
    await choose(page, 'Memory B cells rapidly form plasma cells that release matching antibodies');
    await page.locator('#act').press('Enter');
    await choose(page, 'Memory B cells can rapidly form cells that make antibodies for that antigen');
    await page.locator('#act').press('Enter');
    assert(await page.locator('#fb [data-learning-feedback="correct"]').count(), 'both comparison answers accepted');
    assert.match(await page.locator('#fb').innerText(), /Pre-existing antibodies can also contribute to protection/);
    assert.match(await page.locator('#fb .mnem').innerText(), /B cells: select.*clone.*differentiate/);
    assert.doesNotMatch(await page.locator('#fb .mnem').innerText(), /rough ER/i, 'the unrelated secretion-pathway mnemonic is not selected');
    await reflows(page);
    await page.screenshot({path:`/tmp/narajos-immunity-memory-${width}.png`,fullPage:true});

    await openQuestion(page, 'hiv', 'How does HIV cause the symptoms of AIDS?');
    await choose(page, 'It reduces helper T cells, weakening immunity and increasing infection risk');
    await page.locator('#act').press('Enter');
    assert(await page.locator('#fb [data-learning-feedback="correct"]').count(), 'HIV answer accepted');
    assert.match(await page.locator('#fb').innerText(), /responses can be weakened/);
    await reflows(page);
    await page.screenshot({path:`/tmp/narajos-immunity-hiv-${width}.png`,fullPage:true});

    // Both differentiated cell types arise from the clone, before antibody
    // secretion by the plasma cells; exercise the real ordering controls.
    await openQuestion(page, 'humoral', 'Put these steps of the humoral response in order.');
    for (const [position, item] of humoralOrder.items.entries()) {
      while (await page.locator('#ord .otext').allTextContents().then(items => items.indexOf(item)) > position)
        await page.getByRole('button',{name:`Move up: ${item}`,exact:true}).press('Enter');
    }
    assert.deepEqual(await page.locator('#ord .otext').allTextContents(), humoralOrder.items);
    await page.locator('#act').press('Enter');
    assert(await page.locator('#fb [data-learning-feedback="correct"]').count(), 'five-step humoral ordering accepted');
    assert.match(await page.locator('#fb').innerText(), /some cells become plasma cells and others become memory cells/);
    assert.match(await page.locator('#fb').innerText(), /Plasma cells secrete antibodies/);
    assert.doesNotMatch(await page.locator('#fb .mnem').innerText(), /rough ER/i, 'ordering feedback avoids the unrelated secretion-pathway mnemonic');
    await reflows(page);
    await page.screenshot({path:`/tmp/narajos-immunity-order-${width}.png`,fullPage:true});

    // The actual Learn route makes the plasma-cell distinction, not merely the
    // stored question source or the nearby antibody figure.
    await page.goto(`${app}#catchup-a2-cellmed`);
    await page.addStyleTag({content:fontCSS});
    await page.evaluate(async () => { await document.fonts.load('700 16px "Source Sans 3"'); await document.fonts.ready; });
    assert.match(await page.locator('main').innerText(), /B cells \(which divide and differentiate into plasma cells that secrete antibodies\)/);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), 'cell-mediated Learn reflows');
    await page.screenshot({path:`/tmp/narajos-immunity-cellmed-learn-${width}.png`,fullPage:true});
    await page.close();
  }
  assert.deepEqual(errors, [], 'no page errors');
  console.log('Immunity question keys, explanations, distractor feedback and desktop/320px return journeys passed.');
} finally { await browser.close(); server.close(); }
