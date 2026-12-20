import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const data = JSON.parse(readFileSync(new URL('../public/dictionary/data.json', import.meta.url)));
assert.equal(new Set(data.entries.map(e => e.id)).size, data.entries.length);
assert.equal(data.entries.length, 1121);
for (const e of data.entries) assert(e.term && e.definition && e.sense && e.courses.length);
const browser = await chromium.launch();
const { server, base } = await servePublic();
try {
  for (const width of [390, 1200]) {
    const page = await browser.newPage({viewport:{width,height:850}});
    await page.goto(base + '/dictionary/?course=gcse');
    await page.locator('#search').fill('cell');
    await page.getByText('electrochemical / electrical cell', {exact:false}).first().waitFor();
    assert(await page.getByText('living organisms', {exact:false}).count());
    await page.locator('#search').fill('diffusion');
    const card = page.locator('article').filter({has: page.getByRole('heading', {name:'diffusion',exact:true})});
    await card.getByRole('button', {name:'Add flashcard',exact:true}).click();
    await card.getByRole('button', {name:'Remove flashcard',exact:true}).waitFor();
    await page.reload();
    await page.getByRole('button', {name:'My flashcards'}).click();
    await page.getByRole('heading', {name:'diffusion',exact:true}).waitFor();
    await page.getByRole('button', {name:'Vocabulary test'}).click();
    await page.getByRole('button', {name:'Reveal answer'}).click();
    assert.match(await page.evaluate(() => document.activeElement.textContent), /Answer: diffusion|^diffusion$/);
    await page.getByRole('button', {name:'Practise again'}).click();
    await page.getByRole('heading', {name:'Review complete'}).waitFor();
    await page.getByRole('button', {name:'Return to flashcards'}).click();
    await page.reload(); await page.getByRole('button', {name:'My flashcards'}).click();
    assert(await page.getByText('Practise again',{exact:true}).count());
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.addScriptTag({content:axe.source});
    const results = await page.evaluate(() => window.axe.run(document, {runOnly:{type:'tag',values:['wcag2a','wcag2aa']}}));
    assert.deepEqual(results.violations.map(v => v.id), []);
    await page.close();
  }
  {
    const page = await browser.newPage();
    await page.goto(base + '/dictionary/');
    await page.locator('#search').fill('osmois');
    await page.getByRole('button', {name:'osmosis',exact:true}).click();
    const result = page.locator('article').filter({has:page.getByRole('heading',{name:'osmosis',exact:true})});
    await result.getByText('Save by course', {exact:true}).click();
    await result.getByRole('combobox', {name:'Course for osmosis'}).selectOption('gcse');
    await result.getByRole('button', {name:'Add flashcard'}).click();
    await result.getByRole('button', {name:'Remove flashcard'}).waitFor();
    await page.close();
  }
  {
    const page = await browser.newPage();
    const ids = data.entries.filter(e => e.courses.includes('gcse')).slice(0, 6).map(e => e.id);
    await page.addInitScript(ids => localStorage.setItem('narajos-dictionary-cards-v1', JSON.stringify({
      version: 1, cards: ids.map(id => ({id, course: 'gcse'}))
    })), ids);
    await page.goto(base + '/dictionary/?course=gcse');
    await page.locator('#notice').getByText(/Showing/).waitFor();
    await page.getByRole('button', {name:'My flashcards'}).click();
    await page.getByRole('button', {name:'Review 5 ready cards'}).click();
    for (let i = 1; i <= 5; i++) {
      await page.getByText('Card ' + i + ' of 5', {exact:true}).waitFor();
      await page.getByRole('button', {name:'Reveal answer'}).click();
      await page.getByRole('button', {name:i === 1 ? 'Practise again' : 'Got it'}).click();
    }
    await page.getByText('One more try', {exact:true}).waitFor();
    await page.getByRole('button', {name:'Reveal answer'}).click();
    await page.getByRole('button', {name:'Practise again'}).click();
    await page.getByRole('heading', {name:'Review complete'}).waitFor();
    await page.getByText(/1 card needs another try/).waitFor();
    await page.getByRole('button', {name:'Return to flashcards'}).click();
    await page.getByRole('button', {name:'Review 1 ready card'}).waitFor();
    await page.close();
  }
  {
    const page = await browser.newPage();
    await page.addInitScript(() => {
      const key = 'narajos-dictionary-cards-v1';
      if (localStorage.getItem(key)) return;
      localStorage.setItem(key, JSON.stringify({version: 1, cards: [
        {id: 'SCI-0253', course: 'gcse'},
        {id: 'SCI-0622', course: 'gcse'},
        {id: 'SCI-0253', course: 'ks3'}
      ]}));
    });
    await page.goto(base + '/dictionary/?course=gcse');
    const filter = page.locator('#course');
    const collection = page.getByRole('button', {name:'My flashcards'});
    await collection.press('Enter');
    await page.getByRole('button', {name:'Review 2 ready cards'}).press('Enter');
    await page.getByRole('button', {name:'Reveal answer'}).press('Enter');
    await page.getByRole('button', {name:'Got it'}).press('Enter');
    await page.getByRole('heading', {name:'osmosis',exact:true}).waitFor();
    await page.getByRole('button', {name:'Pause review'}).press('Enter');
    await filter.selectOption('ks3');
    await page.getByRole('button', {name:'Review 1 ready card'}).press('Enter');
    await page.getByRole('button', {name:'Pause review'}).press('Enter');
    await page.reload();
    await collection.press('Enter');
    await page.getByRole('button', {name:'Continue review'}).press('Enter');
    await page.getByRole('heading', {name:'osmosis',exact:true}).waitFor();
    assert.match(await page.evaluate(() => document.activeElement.textContent), /^osmosis$/);
    await page.getByRole('button', {name:'Pause review'}).press('Enter');
    await filter.selectOption('ks3');
    await page.getByRole('button', {name:'Continue review'}).press('Enter');
    await page.getByRole('heading', {name:'diffusion',exact:true}).waitFor();
    await page.close();
  }
  // Two tabs and Glossary must update the same collection without replacing
  // a newer snapshot or losing review history from another tab.
  {
    const context = await browser.newContext();
    const first = await context.newPage(), second = await context.newPage(), lesson = await context.newPage();
    await first.goto(base + '/dictionary/?course=gcse');
    await second.goto(base + '/dictionary/?course=gcse');
    await lesson.goto(base + '/science-catch-up/lesson/?topic=enzymes');
    const article = (page, term) => page.locator('article').filter({has: page.getByRole('heading',{name:term,exact:true})});
    await first.locator('#search').fill('diffusion');
    await second.locator('#search').fill('osmosis');
    await article(first,'diffusion').getByRole('button',{name:'Add flashcard',exact:true}).click();
    await article(first,'diffusion').getByRole('button',{name:'Remove flashcard',exact:true}).waitFor();
    await article(second,'osmosis').getByRole('button',{name:'Add flashcard',exact:true}).click();
    await article(second,'osmosis').getByRole('button',{name:'Remove flashcard',exact:true}).waitFor();
    const snapshot = () => first.evaluate(() => JSON.parse(localStorage.getItem('narajos-dictionary-cards-v1')).cards);
    assert.deepEqual((await snapshot()).map(c=>c.id).sort(),['SCI-0253','SCI-0622']);
    await first.getByRole('button',{name:'My flashcards'}).click();
    await first.getByRole('button',{name:/^Review \d ready cards?$/}).click();
    await first.getByRole('button',{name:'Reveal answer'}).click();
    await first.getByRole('button',{name:'Got it'}).click();
    await first.getByRole('heading',{name:'osmosis',exact:true}).waitFor();
    const history=(await snapshot()).find(c=>c.id==='SCI-0253').review;
    assert.equal(history.seen,1);
    await lesson.locator('[data-vocabulary-term="gcse-enzyme"]').first().press('Enter');
    const panel=lesson.locator('dialog.vocabulary-panel[open]');
    await panel.getByRole('button',{name:'Add to flashcards',exact:true}).click();
    await panel.getByText('Flashcard saved on this device.').waitFor();
    await article(second,'osmosis').getByRole('button',{name:'Remove flashcard',exact:true}).click();
    await article(second,'osmosis').getByRole('button',{name:'Add flashcard',exact:true}).waitFor();
    let saved=await snapshot();
    assert.deepEqual(saved.map(c=>c.id).sort(),['SCI-0253','SCI-0323']);
    assert.deepEqual(saved.find(c=>c.id==='SCI-0253').review,history);
    // Removing a card during an active review must not resurrect it.
    await first.getByRole('button',{name:'Reveal answer'}).click();
    await first.getByRole('button',{name:'Got it'}).click();
    await first.getByText('This flashcard was removed in another tab, so this review was not saved.').waitFor();
    assert(!(await snapshot()).some(c=>c.id==='SCI-0622'));
    const makeDiffusionDue = (both = false) => lesson.evaluate(both => {
      const key = 'narajos-dictionary-cards-v1';
      const data = JSON.parse(localStorage.getItem(key));
      data.cards.find(c => c.id === 'SCI-0253').review.due = 1;
      if (both) {
        const enzyme = data.cards.find(c => c.id === 'SCI-0323');
        if (enzyme.review) enzyme.review.due = 2;
      }
      localStorage.setItem(key, JSON.stringify(data));
    }, both);
    await makeDiffusionDue();
    // A second review must advance the latest history, not the stale queued card.
    await second.locator('#search').fill('diffusion');
    await second.getByRole('button',{name:'My flashcards'}).click();
    await second.getByRole('button',{name:/^Review \d ready cards?$/}).click();
    await second.getByRole('button',{name:'Reveal answer'}).click();
    await second.getByRole('button',{name:'Got it'}).click();
    await second.getByRole('heading',{name:'enzyme',exact:true}).waitFor();
    saved=await snapshot();
    assert.equal(saved.find(c=>c.id==='SCI-0253').review.seen,2);
    assert(saved.some(c=>c.id==='SCI-0323'));
    // Simultaneous reviews of the same card both count, even across tabs.
    await second.reload();
    await second.getByRole('button',{name:'My flashcards'}).click();
    await second.getByRole('button',{name:'Continue review'}).click();
    await second.getByRole('heading',{name:'enzyme',exact:true}).waitFor();
    await second.getByRole('button',{name:'Reveal answer'}).click();
    await second.getByRole('button',{name:'Got it'}).click();
    await second.getByRole('button',{name:'Return to flashcards'}).click();
    await makeDiffusionDue(true);
    for (const tab of [first,second]) {
      await tab.reload();
      await tab.getByRole('button',{name:'My flashcards'}).click();
      await tab.getByRole('button',{name:/^Review \d ready cards?$/}).click();
      await tab.getByRole('heading',{name:'diffusion',exact:true}).waitFor();
      await tab.getByRole('button',{name:'Reveal answer'}).click();
    }
    await Promise.all([first,second].map(tab=>tab.getByRole('button',{name:'Got it'}).click()));
    await Promise.all([first,second].map(tab=>tab.getByRole('heading',{name:'enzyme',exact:true}).waitFor()));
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
  console.log('Science dictionary checks passed: search, senses, persistence, retry, layouts, accessibility and storage failure.');
} finally { await browser.close(); await new Promise(resolve => server.close(resolve)); }
