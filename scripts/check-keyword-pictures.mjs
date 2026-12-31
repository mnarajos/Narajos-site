// Pictures shown with keyword definitions (public/assets/keyword-pictures.js), in the lesson pop-up and the Science Dictionary.
// Fails if a picture points to a word that no longer exists, or to a course that the word is not in. See docs/keyword-pictures.md.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import vm from 'node:vm';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { keywordPictures } from '../public/assets/keyword-pictures.js';

const root = new URL('../public/', import.meta.url), read = path => readFileSync(new URL(path, root), 'utf8');
const sandbox = {}; sandbox.window = sandbox; vm.createContext(sandbox);
for (const file of ['assets/vocabulary-school-data.js', 'alevel/vocabulary-topics-1-4.js', 'alevel/vocabulary-topics-5-8.js', 'alevel/vocabulary-skills.js']) vm.runInContext(read(file), sandbox);
const lessonWords = new Set([...sandbox.SiteVocabularyData, ...sandbox.ALevelVocabularyData].map(entry => entry.id));
const dictionaryWords = new Set(JSON.parse(read('dictionary/data.json')).entries.flatMap(entry => entry.courses.map(course => entry.id + '@' + course)));

const names = new Set(), words = new Map(), problems = [];
for (const [name, src, width, height, description, credit, list] of keywordPictures) {
  const fail = message => problems.push(name + ': ' + message);
  if (names.has(name)) fail('two pictures have this name'); names.add(name);
  if (!src.startsWith('/') || !existsSync(new URL(src.slice(1), root))) fail('missing file ' + src);
  if (src.includes('/bank/')) fail('use an edited copy, not the bank original');
  if (!(width > 0 && height > 0)) fail('width and height are needed');
  if (description.length < 25) fail('needs a description of what it shows');
  if (/\/(own-photos|contributed-photos|catchup-photos|clinical-photos|micrographs)\//.test(src) && !credit) fail('a photograph needs its credit');
  if (src.includes('/own-photos/') && credit !== 'own') fail("the owner's photographs are credited to him");
  if (Array.isArray(credit) ? credit.length !== 6 || !/^https:/.test(credit[1]) || !credit[3] : ![0, 'own', 'generated', 'meade', 'gray'].includes(credit)) fail('unreadable credit');
  if (Array.isArray(credit) && /ND/.test(credit[3])) fail('a no-derivatives image must stay unaltered: add it by hand after checking');
  for (const word of list.split(' ')) {
    if (words.has(word)) fail(word + ' already has the picture ' + words.get(word)); words.set(word, name);
    if (!(word.includes('@') ? dictionaryWords : lessonWords).has(word)) fail('no such word, or the word is not in that course: ' + word);
  }
}
assert.deepEqual(problems, [], 'keyword pictures');

const browser = await chromium.launch();
const { server, base } = await servePublic();
try {
  for (const width of [320, 1200]) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    const errors = []; page.on('pageerror', error => errors.push(error.message));
    const figure = page.locator('.vocabulary-panel .keyword-picture');
    const term = id => page.locator(`button.context-vocabulary-term[data-vocabulary-term="${id}"]`).first();
    const loaded = async target => { await target.waitFor(); await target.locator('img').scrollIntoViewIfNeeded(); await page.waitForFunction(node => node.complete && node.naturalWidth > 0, await target.locator('img').elementHandle()); };

    // The owner's photograph with its credit, and no caption: the definition is the caption.
    await page.goto(base + '/ks3/lesson/?topic=reproduction');
    await term('ks3-pollination').click(); await loaded(figure);
    assert.equal((await figure.locator('figcaption').innerText()).trim(), "Author's own photograph");
    assert.equal(await page.locator('.vocabulary-panel').evaluate(node => node.scrollWidth <= node.clientWidth), true, 'the pop-up must not scroll sideways');
    await page.keyboard.press('Escape');

    // In a question that is not answered yet, the definition opens without its picture.
    const paragraph = term('ks3-pollination').locator('xpath=ancestor::*[self::p or self::li][1]');
    await paragraph.evaluate(node => { node.id = 'picture-check'; window.SiteVocabulary.setAssessment(node, { incidental: ['ks3-pollination'] }); });
    await page.locator('#picture-check button.context-vocabulary-term').first().click();
    await page.locator('.vocabulary-panel .vocabulary-meaning').waitFor(); await page.waitForTimeout(300);
    assert.equal(await figure.count(), 0, 'no picture before the question is answered');
    await page.keyboard.press('Escape');

    // The same word can have a different picture in another course.
    const picture = async (course, word) => {
      await page.goto(base + '/dictionary/?course=' + course); await page.locator('#search').fill(word);
      const card = page.locator('article').filter({ has: page.getByRole('heading', { name: word, exact: true }) }).first();
      await loaded(card.locator('.keyword-picture')); return card.locator('.keyword-picture').getAttribute('data-keyword-picture');
    };
    assert.notEqual(await picture('gcse', 'mitosis'), await picture('alevel-biology', 'mitosis'));
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);

    // Words are looked up one course at a time, and flashcards show no pictures.
    await page.locator('#course').selectOption('all');
    await page.getByText('Choose your course to look up a word.').waitFor();
    assert.equal(await page.locator('#content article').count(), 0);
    await page.locator('#course').selectOption('gcse'); await page.locator('#search').fill('mitosis');
    await page.locator('article').filter({ has: page.getByRole('heading', { name: 'mitosis', exact: true }) }).getByRole('button', { name: 'Add flashcard', exact: true }).click();
    await page.getByRole('button', { name: 'My flashcards' }).click(); await page.getByRole('link', { name: 'Learn new cards' }).click();
    await page.locator('#kr-input').waitFor();
    assert.equal(await page.locator('.keyword-picture').count(), 0, 'a flashcard must not show the picture');
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally { await browser.close(); server.close(); }
console.log(`Keyword pictures: ${keywordPictures.length} pictures for ${[...words.keys()].filter(word => !word.includes('@')).length} lesson keywords and ${[...words.keys()].filter(word => word.includes('@')).length} dictionary words by course.`);
