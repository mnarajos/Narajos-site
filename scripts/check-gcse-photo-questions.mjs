import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// Photo-stimulus questions in GCSE Revise (public/gcse/photo-questions.js): wording rules, photographs that match the
// register in public/assets/catchup-photos.js, and every question drawn at a phone width with its photograph loaded.
const scope = {};
new Function('window', readFileSync('public/gcse/photo-questions.js', 'utf8'))(scope);
const {photos} = scope.GCSE_PHOTO_QUESTIONS;
// Questions about a lesson's own drawing (public/gcse/drawing-questions.js) follow the same wording rules.
new Function('window', readFileSync('public/gcse/drawing-questions.js', 'utf8'))(scope);
const {files, questions: drawn} = scope.GCSE_DRAWING_QUESTIONS;
const questions = [...scope.GCSE_PHOTO_QUESTIONS.questions, ...drawn];
const isDrawing = q => q.fig.startsWith('drawing:');
for (const [name, file] of Object.entries(files)) {
  assert.ok(existsSync('public/assets/' + file), name + ': drawing file exists');
  assert.ok(drawn.some(([, q]) => q.fig === 'drawing:' + name), name + ': used by a question');
}
const register = new Function('return ' + /const photos = (\{[\s\S]*?\n\});/.exec(readFileSync('public/assets/catchup-photos.js', 'utf8'))[1])();
const folder = {author: 'own-photos', meade: 'contributed-photos', gray: 'contributed-photos'};

for (const [name, photo] of Object.entries(photos)) {
  const entry = register[name];
  assert.ok(entry, name + ': registered in catchup-photos.js');
  const [, author, licence, width, height, alt, origin] = entry;
  assert.notEqual(licence, 'own', name + ': a generated image is not a photograph');
  assert.equal(photo.src, `/assets/${folder[licence] || 'catchup-photos'}/${origin?.file || name + '.webp'}`, name + ': file');
  assert.ok(existsSync('public' + photo.src), name + ': file exists');
  assert.deepEqual([photo.w, photo.h, photo.alt], [width, height, alt], name + ': size and description match the register');
  assert.ok(photo.credit.some(part => licence === 'author' ? part[0] === 'Author’s own photograph' && part[1] === '/terms/' : folder[licence] ? /with permission/.test(part[0]) : part[0] === author), name + ': credit names the photographer');
  assert.ok(questions.some(([, q]) => q.fig === 'photo:' + name), name + ': used by a question');
}

const count = {};
for (const [lesson, q] of questions) {
  const name = lesson + ' photo question';
  count[lesson] = (count[lesson] || 0) + 1;
  assert.ok(isDrawing(q) ? files[q.fig.slice(8)] : photos[q.fig.replace(/^photo:/, '')], name + ': picture');
  const parts = q.q.split('\n');
  assert.ok(parts.length >= 2, name + ': the scene and the question are separate paragraphs');
  assert.match(parts.at(-1), /(\?|\.)$/, name + ': the last paragraph is the question');
  assert.ok(!/\b(NOT|EXCEPT)\b|all of the above|none of the above/i.test(q.q.replace(/\bnot\b/g, '')), name + ': no negative stem');
  assert.ok(q.hint && q.why, name + ': hint and explanation');
  for (const [options, answer] of [[q.opts, q.a], [q.opts2, q.a2]]) {
    if (!options) continue;
    assert.ok(options.length === 4 || q.setOk, name + ': four options, or a complete set');
    assert.equal(new Set(options).size, options.length, name + ': options differ');
    const longest = Math.max(...options.filter((_, i) => i !== answer).map(o => o.length));
    assert.ok(options[answer].length <= longest + 6, `${name}: the correct option does not stand out as the longest (${options[answer].length} and ${longest})`);
  }
  if (q.t === 'mcq') q.opts.forEach((_, i) => i === q.a || assert.ok(q.fb[i]?.length > 15, name + ': feedback for each wrong option'));
}
assert.ok(Object.values(count).every(n => n <= 2), 'at most two photo questions in one lesson');

const {server, base} = await servePublic();
const browser = await chromium.launch({headless: true});
try {
  const context = await browser.newContext({viewport: {width: 320, height: 900}});
  await context.addInitScript(() => { window.name = 'kstest'; });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(base + '/gcse/');
  for (const [lesson, q] of questions) {
    const at = lesson.indexOf('-'), topic = lesson.slice(0, at), id = lesson.slice(at + 1);
    const name = lesson + ' photo question';
    const total = await page.evaluate(([t, c, stem]) => window.__k.ev(`(function(){S.tier="FH";var c=DATA[${JSON.stringify(t)}].byId[${JSON.stringify(c)}];startLesson(${JSON.stringify(t)},c);
      L.queue=[c.qs.find(function(x){return x.q===${JSON.stringify(stem)};})];L.i=0;L.total=1;L.first=new Map();L.retried=new Set();L.phase="q";showQ();return c.qs.length;})()`), [topic, id, q.q]);
    assert.ok(total <= 20, `${name}: the lesson keeps to 20 questions at most (${total})`);
    if (isDrawing(q)) {
      await page.waitForFunction(() => document.querySelector('#qf .fig lesson-drawing svg'));
      const shown = await page.evaluate(() => {
        const svg = document.querySelector('#qf .fig lesson-drawing svg'), box = svg.getBoundingClientRect();
        return {described: (svg.getAttribute('aria-label') || '').length, width: box.width, height: box.height, parts: document.querySelectorAll('#qf legend .stem-part').length,
          over: document.documentElement.scrollWidth - document.documentElement.clientWidth, bar: getComputedStyle(document.querySelector('#qf > .actions')).position};
      });
      assert.ok(shown.described > 40, name + ': the drawing has a description');
      assert.ok(shown.width > 200 && shown.height > 40, name + ': the drawing is a readable size');
      assert.equal(shown.parts, q.q.split('\n').length, name + ': paragraphs');
      assert.equal(shown.bar, 'static', name + ': the buttons follow the options and do not cover the drawing');
      assert.ok(shown.over <= 1, name + ': no sideways scrolling at 320 px');
      continue;
    }
    const image = page.locator('#qf .fig img');
    assert.equal(await image.count(), 1, name + ': one photograph');
    await page.waitForFunction(() => { const i = document.querySelector('#qf .fig img'); return i && i.complete && i.naturalWidth > 0; });
    const seen = await page.evaluate(() => {
      const i = document.querySelector('#qf .fig img'), box = i.getBoundingClientRect(), credit = document.querySelector('#qf .photo-credit');
      return {ratio: box.width / box.height, natural: i.naturalWidth / i.naturalHeight, height: box.height / parseFloat(getComputedStyle(document.documentElement).fontSize), parts: document.querySelectorAll('#qf legend .stem-part').length,
        closed: credit && !credit.open, over: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        bar: getComputedStyle(document.querySelector('#qf > .actions')).position};
    });
    assert.ok(Math.abs(seen.ratio - seen.natural) < 0.03, name + ': the photograph keeps its shape');
    assert.ok(seen.height <= 22.1, name + ': the photograph is at most 22rem high, which leaves room for the question');
    assert.equal(seen.parts, q.q.split('\n').length, name + ': paragraphs');
    assert.equal(seen.closed, true, name + ': the credit is there, closed at first');
    assert.equal(seen.bar, 'static', name + ': the buttons follow the options and do not cover the photograph');
    assert.ok(seen.over <= 1, name + ': no sideways scrolling at 320 px');
  }
  assert.deepEqual(errors, [], 'no page errors');
  console.log(questions.length + ' GCSE picture questions passed (' + drawn.length + ' use a lesson drawing)');
} finally {
  await browser.close();
  server.close();
}
