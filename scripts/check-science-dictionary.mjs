import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const data = JSON.parse(readFileSync(new URL('../public/dictionary/data.json', import.meta.url)));
assert.equal(new Set(data.entries.map(e => e.id)).size, data.entries.length);
// A floor, not an exact count: wording pull requests add entries, and saved flashcards point at entry IDs, so entries
// may be added but never lost. (The exact regenerated output is verified by check-science-dictionary-source.py.)
assert(data.entries.length >= 1121, `The dictionary must not lose entries: ${data.entries.length}`);
for (const e of data.entries) assert(e.term && e.definition && e.sense && e.courses.length);
// Saved-card moves (MOVED in public/dictionary/app.js): every listed pair must be a real split of one term.
// A pair whose new entry is not in the data yet is allowed (the page ignores it until the data changes), but once
// the new entry exists it must be for that course, carry the same term, and the old entry must have lost the course.
{
  const app = readFileSync(new URL('../public/dictionary/app.js', import.meta.url), 'utf8');
  const table = /const MOVED = \{([\s\S]*?)\n  \};/.exec(app);
  assert(table, 'the MOVED table is missing from the dictionary page');
  const pairs = [...table[1].matchAll(/'(SCI-\d{4})\|([a-z0-9-]+)':\s*'(SCI-\d{4})'/g)].map(m => ({from: m[1], course: m[2], to: m[3]}));
  assert(pairs.length >= 2 && pairs.length === (table[1].match(/SCI-\d{4}\|/g) || []).length, 'every MOVED line must be readable');
  const byId = new Map(data.entries.map(e => [e.id, e])), same = t => String(t).toLowerCase().replace(/\s+/g, ' ').trim();
  assert.equal(new Set(pairs.map(p => p.from + '|' + p.course)).size, pairs.length, 'a card can only move to one entry');
  for (const p of pairs) {
    const from = byId.get(p.from), to = byId.get(p.to), name = p.from + '|' + p.course + ' -> ' + p.to;
    assert(from, name + ': the old entry must stay in the dictionary (IDs are never removed)');
    assert.notEqual(p.from, p.to, name);
    if (!to) continue;
    assert(to.courses.includes(p.course), name + ': the new entry must be for that course');
    assert.equal(same(to.term), same(from.term), name + ': both entries must be the same term');
    assert(!from.courses.includes(p.course), name + ': the old entry must no longer be for that course');
  }
}
const browser = await chromium.launch();
const { server, base } = await servePublic();
try {
  for (const width of [390, 1200]) {
    const page = await browser.newPage({viewport:{width,height:850}});
    await page.goto(base + '/dictionary/?course=gcse');
    await page.locator('#search').fill('cell');
    await page.getByText('electrochemical / electrical cell', {exact:false}).first().waitFor();
    assert(await page.getByText('living organisms', {exact:false}).count());
    // Search: an exact match comes first, and a near spelling offers the term.
    await page.locator('#search').fill('gene');
    assert.equal((await page.locator('#content article h2').first().innerText()).trim(), 'gene');
    await page.locator('#search').fill('osmossis');
    await page.getByText('Did you mean one of these terms?').waitFor();
    await page.getByRole('button', {name:'osmosis', exact:true}).click();
    await page.getByRole('heading', {name:'osmosis', exact:true}).waitFor();
    // Words are looked up one course at a time: "All sciences" is only for My flashcards.
    await page.locator('#course').selectOption('all');
    await page.getByText('Choose your course to look up a word.').waitFor();
    assert.equal(await page.locator('#search').isVisible(), false);
    assert.equal(await page.locator('#content article').count(), 0);
    await page.locator('#course').selectOption('gcse');
    await page.locator('#search').fill('diffusion');
    const card = page.locator('article').filter({has: page.getByRole('heading', {name:'diffusion',exact:true})});
    await card.getByRole('button', {name:'Add flashcard',exact:true}).click();
    await card.getByRole('button', {name:'Saved — remove flashcard',exact:true}).waitFor();
    await page.reload();
    await page.getByRole('button', {name:'My flashcards'}).click();
    await page.getByRole('heading', {name:'diffusion',exact:true}).waitFor();
    // My flashcards uses the shared flashcard review: one main button, Type it by default.
    assert.equal(await page.getByRole('button', {name:'Vocabulary test'}).count(), 0);
    await page.getByRole('link', {name:'Learn new cards'}).click();
    await page.locator('#kr-input').waitFor();
    assert.equal(await page.getByRole('heading', {name:'Science Dictionary'}).isVisible(), false, 'a review set gets the whole screen');
    assert(!(await page.locator('.kr-review-card').innerText()).toLowerCase().includes('diffusion'), 'the clue must not contain the term');
    // A wrong answer shows the term, can be claimed, and the card comes back.
    await page.locator('#kr-input').fill('active transport'); await page.locator('#kr-input').press('Enter');
    assert.equal((await page.locator('.kr-answer').innerText()).trim(), 'diffusion');
    await page.getByRole('button', {name:'my answer was right too'}).waitFor();
    // After a miss the term is typed once before moving on: focus is in the box, a near spelling is not enough,
    // and there is no way past.
    assert.equal(await page.evaluate(() => document.activeElement.id), 'kr-retype');
    await page.getByRole('button', {name:'Next', exact:true}).click();
    await page.getByText('Type the answer shown above: diffusion.').waitFor();
    assert.equal(await page.getByRole('button', {name:'Continue without typing'}).count(), 0, 'there is no way past typing the term');
    await page.locator('#kr-retype').fill('difusion'); await page.locator('#kr-retype').press('Enter');
    await page.getByText('Not quite. Copy the answer shown above: diffusion.').waitFor();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.locator('#kr-retype').fill('Diffusion'); await page.locator('#kr-retype').press('Enter');
    await page.locator('#kr-input:not([readonly])').waitFor();
    // A spelling slip is counted as right, with a note.
    await page.locator('#kr-input').fill('difusion'); await page.locator('#kr-input').press('Enter');
    await page.getByText('Check the spelling', {exact:false}).waitFor();
    assert.equal(await page.locator('#kr-retype-form').isVisible(), false, 'a right answer is not typed again');
    await page.getByRole('button', {name:'Next', exact:true}).click();
    await page.getByRole('heading', {name:'Review complete', exact:false}).waitFor();
    await page.getByRole('link', {name:'Back to review'}).click();
    await page.getByRole('heading', {name:'Saved cards'}).waitFor();
    await page.reload(); await page.getByRole('button', {name:'My flashcards'}).click();
    assert(await page.getByText('Reviewed',{exact:true}).count());
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.addScriptTag({content:axe.source});
    const results = await page.evaluate(() => window.axe.run(document, {runOnly:{type:'tag',values:['wcag2a','wcag2aa']}}));
    assert.deepEqual(results.violations.map(v => v.id), []);
    await page.close();
  }
  // Two tabs and Glossary must update the same collection without replacing
  // a newer snapshot or losing review history from another tab.
  {
    const context = await browser.newContext();
    // Flip it keeps this multi-tab test about storage: reveal, then mark yourself.
    await context.addInitScript(() => { try { localStorage.setItem('narajos-dictionary-review-mode-v1', 'flip'); } catch (_) {} });
    const first = await context.newPage(), second = await context.newPage(), lesson = await context.newPage();
    const seen = (tab, id, n) => tab.waitForFunction(([id, n]) => { const c = JSON.parse(localStorage.getItem('narajos-dictionary-cards-v1')).cards.find(c => c.id === id); return c && c.review && c.review.seen === n; }, [id, n]);
    const anySaved = async tab => { await tab.getByText('More ways to practise').click(); await tab.getByRole('link', {name:'Practise any saved cards'}).click(); await tab.getByRole('button', {name:'Reveal answer'}).waitFor(); };
    const revealed = async tab => { await tab.getByRole('button', {name:'Reveal answer'}).click(); return (await tab.locator('.kr-answer').innerText()).trim(); };
    await first.goto(base + '/dictionary/?course=gcse');
    await second.goto(base + '/dictionary/?course=gcse');
    await lesson.goto(base + '/science-catch-up/lesson/?topic=enzymes');
    const article = (page, term) => page.locator('article').filter({has: page.getByRole('heading',{name:term,exact:true})});
    await first.locator('#search').fill('diffusion');
    await second.locator('#search').fill('osmosis');
    await article(first,'diffusion').getByRole('button',{name:'Add flashcard',exact:true}).click();
    await article(first,'diffusion').getByRole('button',{name:'Saved — remove flashcard',exact:true}).waitFor();
    await article(second,'osmosis').getByRole('button',{name:'Add flashcard',exact:true}).click();
    await article(second,'osmosis').getByRole('button',{name:'Saved — remove flashcard',exact:true}).waitFor();
    const snapshot = () => first.evaluate(() => JSON.parse(localStorage.getItem('narajos-dictionary-cards-v1')).cards);
    assert.deepEqual((await snapshot()).map(c=>c.id).sort(),['SCI-0253','SCI-1177']);
    await first.getByRole('button',{name:'My flashcards'}).click();
    await first.getByRole('link',{name:'Learn new cards'}).click();
    assert.equal(await revealed(first), 'diffusion');
    await first.getByRole('button',{name:'I knew it'}).click();
    await first.getByText('1 of 2 done').waitFor();
    await seen(first, 'SCI-0253', 1);
    const history=(await snapshot()).find(c=>c.id==='SCI-0253').review;
    assert.equal(history.seen,1);
    await lesson.locator('[data-vocabulary-term="gcse-enzyme"]').first().press('Enter');
    const panel=lesson.locator('dialog.vocabulary-panel[open]');
    await panel.getByRole('button',{name:'Add to flashcards',exact:true}).click();
    await panel.getByText('Flashcard saved on this device.').waitFor();
    await article(second,'osmosis').getByRole('button',{name:'Saved — remove flashcard',exact:true}).click();
    await article(second,'osmosis').getByRole('button',{name:'Add flashcard',exact:true}).waitFor();
    let saved=await snapshot();
    assert.deepEqual(saved.map(c=>c.id).sort(),['SCI-0253','SCI-0323']);
    assert.deepEqual(saved.find(c=>c.id==='SCI-0253').review,history);
    // Removing a card during an active review must not resurrect it.
    assert.equal(await revealed(first), 'osmosis');
    await first.getByRole('button',{name:'I knew it'}).click();
    await first.getByText('This flashcard was removed in another tab, so this review was not saved.').waitFor();
    assert(!(await snapshot()).some(c=>c.id==='SCI-1177'));
    // A second review must advance the latest history, not the stale queued card.
    await second.locator('#search').fill('diffusion');
    await second.getByRole('button',{name:'My flashcards'}).click();
    await anySaved(second);
    // The set is shuffled, so review both saved cards (diffusion and enzyme).
    for (let k = 0; k < 2; k++) { await revealed(second); await second.getByRole('button',{name:'I knew it'}).click(); await second.getByText((k + 1) + ' of 2 done').or(second.getByRole('heading',{name:'Review complete',exact:false})).first().waitFor(); }
    await seen(second, 'SCI-0253', 2);
    saved=await snapshot();
    assert.equal(saved.find(c=>c.id==='SCI-0253').review.seen,2);
    assert(saved.some(c=>c.id==='SCI-0323'));
    // Simultaneous reviews of the same card both count, even across tabs.
    for (const tab of [first,second]) {
      await tab.goto(base + '/dictionary/?course=gcse#saved');
      await tab.getByRole('heading',{name:'Saved cards'}).waitFor();
      await anySaved(tab);
      // Bring diffusion to the front in both tabs, revealed and waiting to be marked.
      if (await revealed(tab) !== 'diffusion') { await tab.getByRole('button',{name:'I knew it'}).click(); await tab.getByText('1 of 2 done').waitFor(); assert.equal(await revealed(tab), 'diffusion'); }
    }
    await Promise.all([first,second].map(tab=>tab.getByRole('button',{name:'I knew it'}).click()));
    await seen(first, 'SCI-0253', 4);
    saved=await snapshot();
    assert.equal(saved.find(c=>c.id==='SCI-0253').review.seen,4);
    assert(saved.some(c=>c.id==='SCI-0323'));
    await context.close();
  }
  const page = await browser.newPage();
  await page.addInitScript(() => { Storage.prototype.setItem = function() { throw new DOMException('Quota exceeded','QuotaExceededError'); }; });
  await page.goto(base+'/dictionary/?course=gcse'); await page.locator('#search').fill('diffusion');
  await page.locator('article').filter({has:page.getByRole('heading',{name:'diffusion',exact:true})}).getByRole('button',{name:'Add flashcard',exact:true}).click();
  await page.getByText('Flashcards could not be saved.',{exact:false}).waitFor();
  await page.close();
  const unavailable = await browser.newPage();
  await unavailable.addInitScript(() => { Object.defineProperty(navigator, 'locks', {value: undefined}); });
  await unavailable.goto(base+'/dictionary/?course=gcse');
  await unavailable.locator('#search').fill('diffusion');
  await unavailable.locator('article').filter({has:unavailable.getByRole('heading',{name:'diffusion',exact:true})}).getByRole('button',{name:'Add flashcard',exact:true}).click();
  await unavailable.getByText('Flashcards could not be saved.',{exact:false}).waitFor();
  assert.equal(await unavailable.evaluate(() => localStorage.getItem('narajos-dictionary-cards-v1')),null);
  await unavailable.close();
  const wordFailure = await browser.newPage();
  await wordFailure.addInitScript(() => { Storage.prototype.setItem = function() { throw new DOMException('Quota exceeded','QuotaExceededError'); }; });
  await wordFailure.goto(base+'/science-catch-up/lesson/?topic=enzymes');
  await wordFailure.locator('[data-vocabulary-term="gcse-enzyme"]').first().press('Enter');
  const wordPanel=wordFailure.locator('dialog.vocabulary-panel[open]');
  await wordPanel.getByRole('button',{name:'Add to flashcards',exact:true}).click();
  await wordPanel.getByText('Flashcard could not be saved on this device.').waitFor();
  assert.equal(await wordPanel.getByRole('button',{name:'Add to flashcards',exact:true}).count(),1);
  await wordFailure.close();
  // A course gets its own entry for a term: a saved card moves to the new entry and keeps its history, but only
  // for the reviewed pairs listed in the page (gene and antigen for A-level Biology), never by matching the term.
  {
    const A = 'alevel-biology', strip = e => ({...e, courses: e.courses.filter(c => c !== A)});
    const gene = data.entries.find(e => e.id === 'SCI-0388'), antigen = data.entries.find(e => e.id === 'SCI-0058'), enzyme = data.entries.find(e => e.id === 'SCI-0323');
    assert(enzyme.courses.includes(A));
    const split = {version: 1, entries: data.entries.filter(e => !['SCI-1153', 'SCI-1155'].includes(e.id)).map(e => [gene, antigen, enzyme].includes(e) ? strip(e) : e).concat([
      {...gene, id: 'SCI-1153', courses: [A], definition: 'A-level wording for gene.'},
      {...antigen, id: 'SCI-1155', courses: [A], definition: 'A-level wording for antigen.'},
      // Same term, same course, but no reviewed pair: it could be a different meaning, so a card must not move.
      {...enzyme, id: 'SCI-T003', courses: [A], sense: 'a different meaning'}])};
    const moved = await browser.newContext({viewport: {width: 390, height: 844}}), tab = await moved.newPage();
    const errors = []; tab.on('pageerror', error => errors.push(error.message));
    await tab.route('**/dictionary/data.json', route => route.fulfill({contentType: 'application/json', body: JSON.stringify(split)}));
    await tab.addInitScript(() => { if (!localStorage.getItem('narajos-dictionary-cards-v1')) localStorage.setItem('narajos-dictionary-cards-v1', JSON.stringify({version: 1, cards: [
      {id: 'SCI-0388', course: 'alevel-biology', review: {seen: 3, stage: 2, due: 1}},
      {id: 'SCI-0058', course: 'alevel-biology', review: {seen: 5, stage: 3, due: 1}}, {id: 'SCI-1155', course: 'alevel-biology', review: {seen: 1, stage: 1, due: 1}},
      {id: 'SCI-0323', course: 'alevel-biology', review: {seen: 2, stage: 1, due: 1}},
      {id: 'SCI-0388', course: 'ks3', review: {seen: 7, stage: 3, due: 1}}]})); });
    await tab.goto(base + '/dictionary/?course=alevel-biology#saved');
    await tab.getByRole('heading', {name: 'Saved cards'}).waitFor();
    const after = await tab.evaluate(() => JSON.parse(localStorage.getItem('narajos-dictionary-cards-v1')).cards);
    assert.deepEqual(after.find(c => c.id === 'SCI-1153' && c.course === A).review, {seen: 3, stage: 2, due: 1}, 'the gene card moves to the new entry with its history');
    assert(!after.some(c => c.id === 'SCI-0388' && c.course === A));
    assert.equal(after.filter(c => c.course === A && ['SCI-0058', 'SCI-1155'].includes(c.id)).length, 1, 'already saved under the new entry: one card is kept');
    assert.equal(after.find(c => c.id === 'SCI-1155').review.seen, 5, 'the history with more reviews is kept');
    assert(after.some(c => c.id === 'SCI-0323' && c.course === A) && !after.some(c => c.id === 'SCI-T003'), 'no reviewed pair: the card is not moved to a same-named entry');
    assert.equal(after.find(c => c.id === 'SCI-0388' && c.course === 'ks3').review.seen, 7, 'other courses are untouched');
    assert.equal(await tab.getByRole('heading', {name: 'Unavailable flashcard'}).count(), 1, 'only the unlisted one shows as unavailable');
    assert.deepEqual(errors, []);
    await moved.close();
    // On unchanged data the listed pairs do nothing.
    const plain = await browser.newContext(), still = await plain.newPage();
    await still.addInitScript(() => localStorage.setItem('narajos-dictionary-cards-v1', JSON.stringify({version: 1, cards: [{id: 'SCI-0253', course: 'gcse', review: {seen: 2, stage: 1, due: 1}}]})));
    await still.goto(base + '/dictionary/?course=gcse#saved'); await still.getByRole('heading', {name: 'Saved cards'}).waitFor();
    assert.deepEqual(await still.evaluate(() => JSON.parse(localStorage.getItem('narajos-dictionary-cards-v1')).cards), [{id: 'SCI-0253', course: 'gcse', review: {seen: 2, stage: 1, due: 1}}]);
    await plain.close();
  }
  // Real GCSE/KS3 osmosis and photosynthesis splits: review history and a destination collision survive,
  // while A-level and Human Biology cards for the old, still-valid senses remain unchanged.
  for (const width of [390, 1200]) {
    const context = await browser.newContext({viewport:{width,height:850}}), page = await context.newPage();
    await page.addInitScript(() => localStorage.setItem('narajos-dictionary-cards-v1', JSON.stringify({version:1,cards:[
      {id:'SCI-0622',course:'gcse',review:{seen:5,stage:3,due:1}},
      {id:'SCI-1177',course:'gcse',review:{seen:1,stage:1,due:1}},
      {id:'SCI-0622',course:'ks3',review:{seen:2,stage:1,due:1}},
      {id:'SCI-0670',course:'gcse',review:{seen:3,stage:2,due:1}},
      {id:'SCI-0670',course:'ks3',review:{seen:4,stage:2,due:1}},
      {id:'SCI-0622',course:'alevel-biology',review:{seen:6,stage:3,due:1}},
      {id:'SCI-0670',course:'aaq',review:{seen:7,stage:3,due:1}},
      {id:'SCI-0057',course:'aaq',review:{seen:8,stage:3,due:1}},
      {id:'SCI-0057',course:'gcse',review:{seen:9,stage:3,due:1}},
      {id:'SCI-0015',course:'alevel-chemistry',review:{seen:10,stage:3,due:1}},
      {id:'SCI-0015',course:'gcse',review:{seen:11,stage:3,due:1}},
      {id:'SCI-0214',course:'gcse',review:{seen:12,stage:3,due:1}},
      {id:'SCI-0214',course:'alevel-biology',review:{seen:13,stage:3,due:1}},
      {id:'SCI-0548',course:'alevel-biology',review:{seen:14,stage:3,due:1}},
      {id:'SCI-0802',course:'alevel-biology',review:{seen:15,stage:3,due:1}},
      {id:'SCI-0269',course:'alevel-biology',review:{seen:16,stage:3,due:1}},
      {id:'SCI-0057',course:'alevel-biology',review:{seen:17,stage:3,due:1}},
      {id:'SCI-0548',course:'ks3',review:{seen:18,stage:3,due:1}},
      {id:'SCI-0802',course:'gcse',review:{seen:19,stage:3,due:1}},
      {id:'SCI-0269',course:'ks3',review:{seen:20,stage:3,due:1}},
      {id:'SCI-1159',course:'alevel-biology',review:{seen:21,stage:3,due:1}},
      {id:'SCI-1159',course:'gcse',review:{seen:22,stage:3,due:1}},
      {id:'SCI-1159',course:'aaq',review:{seen:23,stage:3,due:1}},
      {id:'SCI-0179',course:'alevel-biology',review:{seen:24,stage:3,due:1}},
      {id:'SCI-0179',course:'ks3',review:{seen:25,stage:3,due:1}},
      {id:'SCI-0388',course:'gcse',review:{seen:26,stage:3,due:1}},
      {id:'SCI-0388',course:'aaq',review:{seen:27,stage:3,due:1}},
      {id:'SCI-0890',course:'gcse',review:{seen:28,stage:3,due:1}},
      {id:'SCI-0890',course:'ks3',review:{seen:29,stage:3,due:1}},
      {id:'SCI-0678',course:'alevel-biology',review:{seen:30,stage:3,due:1}},
      {id:'SCI-0678',course:'gcse',review:{seen:31,stage:3,due:1}},
      {id:'SCI-0157',course:'alevel-biology',review:{seen:32,stage:3,due:1}},
      {id:'SCI-0157',course:'ks3',review:{seen:33,stage:3,due:1}},
      {id:'SCI-0716',course:'alevel-biology',review:{seen:34,stage:3,due:1}},
      {id:'SCI-0716',course:'gcse',review:{seen:35,stage:3,due:1}},
      {id:'SCI-0720',course:'alevel-biology',review:{seen:36,stage:3,due:1}},
      {id:'SCI-0720',course:'ks3',review:{seen:37,stage:3,due:1}},
      {id:'SCI-0846',course:'gcse',review:{seen:38,stage:3,due:1}},
      {id:'SCI-0846',course:'ks3',review:{seen:39,stage:3,due:1}},
      {id:'SCI-0940',course:'alevel-biology',review:{seen:40,stage:3,due:1}},
      {id:'SCI-0940',course:'gcse',review:{seen:41,stage:3,due:1}},
      {id:'SCI-0513',course:'alevel-biology',review:{seen:42,stage:3,due:1}},
      {id:'SCI-0513',course:'aaq',review:{seen:43,stage:3,due:1}},
      {id:'SCI-0827',course:'alevel-biology',review:{seen:44,stage:3,due:1}},
      {id:'SCI-0827',course:'aaq',review:{seen:45,stage:3,due:1}},
      {id:'SCI-0507',course:'alevel-biology',review:{seen:46,stage:3,due:1}},
      {id:'SCI-0507',course:'gcse',review:{seen:47,stage:3,due:1}},
      {id:'SCI-0542',course:'gcse',review:{seen:48,stage:3,due:1}},
      {id:'SCI-0542',course:'ks3',review:{seen:49,stage:3,due:1}}
    ]})));
    await page.goto(base+'/dictionary/?course=gcse#saved');
    await page.getByRole('heading',{name:'Saved cards'}).waitFor();
    const after=await page.evaluate(()=>JSON.parse(localStorage.getItem('narajos-dictionary-cards-v1')).cards);
    for(const [id,course,seen] of [['SCI-1177','gcse',5],['SCI-1177','ks3',2],['SCI-1178','gcse',3],['SCI-1178','ks3',4],['SCI-0622','alevel-biology',6],['SCI-0670','aaq',7],['SCI-1179','aaq',8],['SCI-0057','gcse',9],['SCI-1180','alevel-chemistry',10],['SCI-0015','gcse',11],['SCI-1181','gcse',12],['SCI-0214','alevel-biology',13],['SCI-1182','alevel-biology',14],['SCI-1183','alevel-biology',15],['SCI-1184','alevel-biology',16],['SCI-1185','alevel-biology',17],['SCI-0548','ks3',18],['SCI-0802','gcse',19],['SCI-0269','ks3',20],['SCI-1186','alevel-biology',21],['SCI-1159','gcse',22],['SCI-1159','aaq',23],['SCI-1187','alevel-biology',24],['SCI-0179','ks3',25],['SCI-1188','gcse',26],['SCI-0388','aaq',27],['SCI-1189','gcse',28],['SCI-0890','ks3',29],['SCI-1190','alevel-biology',30],['SCI-0678','gcse',31],['SCI-1191','alevel-biology',32],['SCI-0157','ks3',33],['SCI-1192','alevel-biology',34],['SCI-0716','gcse',35],['SCI-1193','alevel-biology',36],['SCI-0720','ks3',37],['SCI-1194','gcse',38],['SCI-0846','ks3',39],['SCI-1195','alevel-biology',40],['SCI-0940','gcse',41],['SCI-1196','alevel-biology',42],['SCI-0513','aaq',43],['SCI-1197','alevel-biology',44],['SCI-0827','aaq',45],['SCI-1198','alevel-biology',46],['SCI-0507','gcse',47],['SCI-1199','gcse',48],['SCI-0542','ks3',49]]) {
      const found=after.filter(c=>c.id===id&&c.course===course);assert.equal(found.length,1,id+' '+course);assert.equal(found[0].review.seen,seen,id+' history');
    }
    assert.equal(after.length,48,'only the collision is deduplicated');
    await context.close();
  }
  console.log('Science dictionary checks passed: search, senses, persistence, shared review, retry, layouts, accessibility, storage failure and saved cards following a term to its new entry.');
} finally { await browser.close(); await new Promise(resolve => server.close(resolve)); }
