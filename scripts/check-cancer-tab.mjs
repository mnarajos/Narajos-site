#!/usr/bin/env node
// Browser check for the Cancer tab of /teaching/simulations/gene-expression-mutation/ (AQA 3.8.2.3).
// Expected chains follow AQA's specimen Paper 2 (set 2) mark scheme, question 05: methyl groups added to a tumour
// suppressor gene; transcription inhibited; uncontrolled cell division; benign tumour cells cannot spread.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const PAGE = '/teaching/simulations/gene-expression-mutation/';
const site = await servePublic({ directory: 'public' });
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {});
const errors = [];
const open = async (viewport = { width: 1280, height: 900 }, query = '?tab=cancer') => {
  const page = await browser.newPage({ viewport });
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(site.base + PAGE + query);
  return page;
};
const until = (pg, sel, re) => pg.waitForFunction(([s, r, f]) => new RegExp(r, f).test(document.querySelector(s)?.innerText || ''), [sel, re.source, 's' + re.flags.replace('s', '')], { timeout: 8000 }).catch(e => { throw new Error(`waited for ${re} in ${sel}: ${e.message}`); });

try {
  let page = await open();
  const me = (g, k) => page.locator(`#can [data-g="${g}"][data-me="${k}"]`).click();
  const mut = g => page.locator(`#can [data-g="${g}"][data-mut]`).click();
  const oest = on => page.locator(`#can [data-oest="${on ? 1 : 0}"]`).click();
  const reset = async () => { await page.locator('#ca-reset').click(); await until(page, '#ca-result', /Nothing has been changed/); };
  const state = re => until(page, '#ca-state', re);
  const facts = g => page.locator(`#ca-g-${g} dd`).allInnerTexts();
  const check = () => page.locator('#ca-check').click();
  const choose = text => page.locator('#ca-task label').filter({ hasText: text }).first().click();

  // ---- the tab ----
  await page.getByRole('heading', { level: 2, name: 'Cancer' }).waitFor();
  assert.deepEqual(await page.locator('#tabs .tab').allInnerTexts(), ['Gene mutations', 'Control of gene expression', 'Cancer']);
  assert.equal(await page.locator('#mut').isHidden() && await page.locator('.main').isHidden(), true, 'only the cancer panel shows');
  assert.doesNotMatch(await page.locator('#can').innerText(), /\boptional\b|\bLab\b/, 'house wording');
  // nothing is changed to start with, and nothing harmful is chosen in advance
  assert.match(await page.locator('#can > .mu-note').innerText(), /Every normal cell has tumour suppressor genes and proto-oncogenes.*In a cancer cell these genes have changed/s);
  await state(/Cell division: controlled/);
  assert.deepEqual(await page.locator('#can [aria-pressed="true"]').evaluateAll(bs => bs.map(b => b.textContent)), ['Normal', 'Normal', 'Normal', 'Core']);
  assert.equal(await page.locator('#ca-cells i').count(), 4);
  assert.deepEqual(await facts('tsg'), ['normal', 'normal', 'transcribed', 'made, and it works']);
  assert.deepEqual(await facts('onc'), ['normal', 'normal', 'transcribed only when needed', 'made only when needed']);
  // the two genes are one above the other, with the same four lines in the same order
  const [g1, g2] = await page.locator('#ca-genes .ca-gene').evaluateAll(gs => gs.map(g => ({ top: g.getBoundingClientRect().top, bottom: g.getBoundingClientRect().bottom, dt: [...g.querySelectorAll('dt')].map(d => d.textContent), x: g.querySelector('dd').getBoundingClientRect().left })));
  assert.ok(g2.top >= g1.bottom && Math.abs(g1.x - g2.x) < 1 && g1.dt.join() === g2.dt.join() && g1.dt.join() === 'Methylation,Base sequence,Transcription,Protein');

  // ---- tumour suppressor gene ----
  await me('tsg', 'more'); await state(/not controlled/);
  assert.deepEqual(await facts('tsg'), ['more than normal', 'normal', 'not transcribed', 'not made']);
  await until(page, '#ca-result', /Increased methylation of the tumour suppressor gene means it is not transcribed.*protein that slows cell division is not made/);
  assert.equal(await page.locator('#ca-cells i').count(), 30);
  // the chosen button looks chosen
  assert.notEqual(await page.locator('#can [data-g="tsg"][data-me="more"]').evaluate(b => getComputedStyle(b).backgroundColor), await page.locator('#can [data-g="tsg"][data-me="fewer"]').evaluate(b => getComputedStyle(b).backgroundColor));
  assert.equal(await page.locator('#ca-g-tsg .ca-me i.on').count(), 3);
  await me('tsg', 'fewer'); await state(/Cell division: controlled/);
  await until(page, '#ca-result', /has decreased\. It is still transcribed/);
  await me('tsg', 'normal'); await mut('tsg'); await state(/not controlled/);
  assert.deepEqual(await facts('tsg'), ['normal', 'changed by a mutation', 'transcribed', 'made, but it does not work']);
  await until(page, '#ca-result', /amino acid sequence of its protein is altered/);
  // ---- oncogene: the opposite change in methylation is the harmful one ----
  await reset(); await me('onc', 'more'); await state(/Cell division: controlled/);
  assert.deepEqual(await facts('onc'), ['more than normal', 'normal', 'transcribed less than normal', 'less is made']);
  assert.equal(await page.locator('#ca-g-onc > b').innerText(), 'Proto-oncogene', 'increased methylation leaves it a proto-oncogene');
  await me('onc', 'fewer'); await state(/not controlled/);
  assert.deepEqual(await facts('onc'), ['less than normal', 'normal', 'transcribed more than normal', 'too much is made']);
  assert.equal(await page.locator('#ca-g-onc > b').innerText(), 'Oncogene', 'decreased methylation turns the proto-oncogene into an oncogene');
  assert.equal(await page.locator('#ca-onc .ca-who').innerText(), 'Oncogene');
  await me('onc', 'normal'); await mut('onc'); await state(/not controlled/);
  assert.equal(await page.locator('#ca-g-onc > b').innerText(), 'Oncogene', 'a mutation turns the proto-oncogene into an oncogene');
  await until(page, '#ca-result', /mutation has changed the proto-oncogene into an oncogene/);
  assert.equal(await page.locator('#ca-onc .ca-mut').innerText(), 'Mutated');
  assert.equal(await page.locator('#ca-onc .ca-who').innerText(), 'Oncogene', 'the control is renamed too');
  assert.match(await page.locator('#ca-onc .ca-mut').evaluate(b => getComputedStyle(b).backgroundColor), /255, 157, 149/, 'a pressed mutation button keeps its own colour');
  assert.deepEqual((await facts('onc')).slice(1), ['changed by a mutation', 'transcribed only when needed', 'always active']);
  // ---- oestrogen ----
  await reset(); await oest(true); await state(/not controlled/);
  assert.equal(await page.locator('#ca-g-onc > b').innerText(), 'Proto-oncogene', 'oestrogen does not turn it into an oncogene');
  await until(page, '#ca-result', /More oestrogen reaches the breast cell from the blood.*binds to its receptor.*stimulates transcription of the proto-oncogene.*breast tissue/);
  assert.equal((await facts('onc'))[2], 'transcribed more than normal');
  // a drug that blocks the oestrogen receptor: oestrogen is still high, but cell division is controlled
  await page.locator('#can [data-drug]').click(); await state(/Cell division: controlled/);
  await until(page, '#ca-result', /drug binds to the oestrogen receptor, so oestrogen cannot bind/);
  await reset(); await state(/Cell division: controlled/);
  // the mutation button is beside the name of its gene and looks different from the methylation buttons
  const lay = await page.evaluate(() => ['tsg', 'onc'].map(g => { const row = document.getElementById('ca-' + g), name = row.querySelector('.ca-who').getBoundingClientRect(), m = row.querySelector('.ca-mut'), mr = m.getBoundingClientRect(), b = row.querySelector('[data-me]'); return { same: mr.top < name.bottom && mr.bottom > name.top && mr.left >= name.right, below: b.getBoundingClientRect().top >= mr.bottom, style: getComputedStyle(m).borderTopStyle + '/' + getComputedStyle(b).borderTopStyle, labels: [...row.querySelectorAll('[data-me]')].map(x => x.textContent).join() }; }));
  for (const l of lay) assert.deepEqual(l, { same: true, below: true, style: 'dashed/solid', labels: 'Less,Normal,More' });
  // ---- benign above malignant ----
  const tum = await page.locator('.ca-tum b').evaluateAll(bs => bs.map(b => [b.textContent, b.getBoundingClientRect().top]));
  assert.deepEqual(tum.map(t => t[0]), ['Benign tumour', 'Malignant tumour']); assert.ok(tum[1][1] > tum[0][1]);
  assert.match(await page.locator('.ca-tum').innerText(), /cannot spread to other parts of the body.*invades neighbouring tissues.*spread to other parts of the body/s);

  // ---- Core tasks ----
  await check(); await until(page, '#ca-fb', /Not yet\. Cell division is still controlled/);
  await page.locator('#ca-hintb').click(); await until(page, '#ca-hint', /Hint:/);
  await me('onc', 'fewer'); await check(); await until(page, '#ca-fb', /Not yet\. Change only the tumour suppressor gene/);
  const doing = { 1: async () => { await reset(); await mut('tsg'); }, 4: async () => { await reset(); await me('onc', 'more'); await check(); await until(page, '#ca-fb', /Not yet\. Cell division is still controlled\. Try the other change/); await me('onc', 'fewer'); }, 7: async () => { await reset(); await oest(true); } };
  const answers = { 2: 'The gene is not transcribed, so the protein that slows cell division is not made.', 3: 'The amino acid sequence of the protein is altered', 5: 'A tumour suppressor gene causes harm when its protein is not made', 6: 'It stays the same. Methylation is not a mutation.', 8: 'Oestrogen binds to its receptor in the cell', 9: 'Cells of a malignant tumour can spread' };
  const places = new Set(); // where the correct option is shown: it must not always be first
  for (let n = 1; n <= 9; n++) {
    await until(page, '#ca-task', new RegExp(`Task ${n} of 9`, 'i'));
    if (answers[n]) {
      assert.equal(await page.locator('#ca-task input[type=radio]').count(), 4, 'four options in cancer task ' + n);
      places.add(await page.locator('#ca-task input[type=radio]').evaluateAll(rs => rs.findIndex(r => r.value === '0')));
      if (n === 6) { await choose('It changes, because methylation is a type of gene mutation.'); await check(); await until(page, '#ca-fb', /Not yet\..*leaves every base in place/); }
      if (n === 2) { await choose('The base sequence of the gene is changed'); await check(); await until(page, '#ca-fb', /Not yet\..*do not change the base sequence/); }
      await choose(answers[n]);
    } else await doing[n]();
    await check(); await until(page, '#ca-fb', /^Correct\./);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'ca-fb', 'feedback takes focus');
    if (n < 9) await page.locator('#ca-next').click();
  }
  assert.ok(places.size >= 3, 'the correct option is shown in different places from task to task');
  // ---- Reteach: there from the start, opens in place, keeps the response, and closes back to the question ----
  for (const width of [320, 390]) {
    const t = await browser.newPage({ viewport: { width, height: 844 } });
    await t.goto(`${site.base}/teaching/simulations/gene-expression-mutation/?tab=cancer`);
    for (const area of ['core', 'more', 'apply']) {
      await t.locator(`#ca-areas [data-area="${area}"]`).click();
      const total = Number((await t.locator('#ca-task .stepnum').textContent()).match(/of (\d+)/)[1]);
      for (let n = 1; n <= total; n++) {
        const where = `${area} task ${n} at ${width}px`;
        const pick = t.locator('#ca-task input[type=radio]').nth(1), text = t.locator('#ca-w');
        if (await pick.count()) await pick.check();
        if (await text.count()) await text.fill('My draft answer');
        assert.equal(await t.locator('#ca-teach').isHidden(), true, `${where}: Reteach starts closed`);
        await t.locator('#ca-teachb').click();
        assert.equal(await t.locator('#ca-teach').isVisible(), true, `${where}: Reteach opens before any attempt`);
        assert.ok(await t.locator('#ca-teach li').count() >= 1, `${where}: Reteach has teaching`);
        assert.equal(await t.locator('#ca-teachb').getAttribute('aria-expanded'), 'true', `${where}: the button says it is open`);
        if (await pick.count()) assert.equal(await pick.isChecked(), true, `${where}: the chosen option is kept`);
        if (await text.count()) assert.equal(await text.inputValue(), 'My draft answer', `${where}: the written answer is kept`);
        assert.ok(await t.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${where}: fits`);
        await t.locator('#ca-teachx').click();
        assert.equal(await t.locator('#ca-teach').isHidden(), true, `${where}: closes`);
        assert.equal(await t.evaluate(() => document.activeElement.id), 'ca-teachb', `${where}: focus returns to Reteach`);
        if (n < total) await t.locator('#ca-next').click();
      }
    }
    await t.close();
  }
  // ---- Investigate further ----
  await page.locator('#ca-areas').getByRole('button', { name: 'Investigate further' }).click();
  await until(page, '#ca-task', /Task 1 of 6/i);
  await reset(); await check(); await until(page, '#ca-fb', /Not yet\. Change the methylation of one gene/);
  await me('tsg', 'fewer'); await check(); await until(page, '#ca-fb', /^Correct\./);
  for (const a of ['Methylation of the gene decreases, so it is transcribed', 'Not all cancers are caused by increased methylation', 'There is a positive correlation, but']) {
    await page.locator('#ca-next').click(); await page.locator('#ca-task input[type=radio]').first().waitFor();
    assert.equal(await page.locator('#ca-task input[type=radio]').count(), 4);
    await choose(a); await check(); await until(page, '#ca-fb', /^Correct\./);
  }
  await page.locator('#ca-next').click(); await until(page, '#ca-task', /Task 5 of 6/i);
  await reset(); await check(); await until(page, '#ca-fb', /Not yet\. Set the oestrogen concentration to High first/);
  await oest(true); await check(); await until(page, '#ca-fb', /Not yet\. Cell division is not controlled yet/);
  await page.locator('#can [data-drug]').click(); await check(); await until(page, '#ca-fb', /^Correct\./);
  await page.locator('#ca-next').click(); await page.locator('#ca-task input[type=radio]').first().waitFor();
  assert.equal(await page.locator('#ca-task input[type=radio]').count(), 4);
  await choose('It binds to the active site'); await check(); await until(page, '#ca-fb', /Not yet\..*not an enzyme/);
  await choose('It prevents oestrogen binding to the receptor'); await check(); await until(page, '#ca-fb', /^Correct\./);
  // ---- Apply ----
  await page.locator('#ca-areas').getByRole('button', { name: 'Apply' }).click();
  await until(page, '#ca-task', /\(3 marks\).*not saved or marked/);
  assert.equal(await page.locator('#ca-check').count(), 0);
  await page.locator('#ca-task summary').click();
  await until(page, '#ca-task ol', /Methyl groups are added to \(both copies of\) a tumour suppressor gene.*transcription.*inhibited.*uncontrolled cell division/);
  assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0, 'nothing saved on the device');
  const [m, s] = await page.evaluate(() => { window.scrollTo(0, 0); return ['ca-model', 'ca-side'].map(id => { const r = document.getElementById(id).getBoundingClientRect(); return { l: r.left, r: r.right }; }); });
  assert.ok(s.l >= m.r, 'tasks sit beside the model at 1280 px');
  await page.close();

  // ---- keyboard, and moving between tabs ----
  page = await open({ width: 1280, height: 900 }, '');
  assert.equal(await page.locator('#can').isHidden(), true, 'the page still opens on Gene mutations');
  await page.locator('#tabs .tab', { hasText: 'Cancer' }).click();
  await page.getByRole('heading', { level: 2, name: 'Cancer' }).waitFor();
  await page.locator('#can [data-g="tsg"][data-me="more"]').focus(); await page.keyboard.press('Enter');
  await until(page, '#ca-state', /not controlled/);
  assert.equal(await page.evaluate(() => document.activeElement.getAttribute('aria-label')), 'More methylation', 'focus stays on the button that was pressed');
  await page.locator('#tabs .tab', { hasText: 'Control of gene expression' }).click();
  await page.waitForFunction(() => document.getElementById('can').hidden && !document.querySelector('.main').hidden);
  await page.locator('#tabs .tab', { hasText: 'Gene mutations' }).click();
  await page.waitForFunction(() => !document.getElementById('mut').hidden && document.getElementById('can').hidden);
  await page.close();

  // ---- phone: 320 px ----
  page = await open({ width: 320, height: 640 });
  await page.getByRole('heading', { level: 2, name: 'Cancer' }).waitFor();
  assert.equal(await page.locator('#ca-now').isVisible(), true, 'the current task is repeated above the model');
  for (const sel of ['[data-g="tsg"][data-me="more"]', '[data-g="onc"][data-mut]', '[data-oest="1"]', '[data-drug]']) {
    await page.locator('#can ' + sel).click();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= 320), true, 'no sideways scroll at 320 px after ' + sel);
  }
  const odd = await page.locator('#can button:visible').evaluateAll(els => els.map(e => [e.textContent.trim(), Math.round(e.getBoundingClientRect().height)]).filter(x => x[1] < 44 || (x[1] > 50 && !/task/.test(x[0]))));
  assert.deepEqual(odd, [], 'buttons are at least 44 px tall and none wraps');
  await page.close();

  // ---- links in ----
  page = await browser.newPage();
  for (const file of ['/alevel/lesson-hub.js', '/assets/catchup-visuals.js']) {
    const text = await (await page.request.get(site.base + file)).text();
    assert.match(text, /gene-expression-mutation\/\?tab=cancer/, file + ' links to the Cancer tab');
  }
  await page.close();
  assert.deepEqual(errors, [], 'no console errors');
  console.log('Cancer tab: tumour suppressor gene and oncogene (methylation both ways and mutation), oestrogen and a receptor-blocking drug, benign and malignant, 17 tasks, keyboard, tabs, 1280 px and 320 px passed.');
} finally {
  await browser.close();
  site.server.close();
}
