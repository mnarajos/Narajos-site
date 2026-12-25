import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// Photo-stimulus questions in A-level Biology Revise (public/alevel/photo-questions.js): wording rules, a recorded source
// for each photograph, and every question drawn at a phone width with its photograph loaded.
const scope = {};
new Function('window', readFileSync('public/alevel/photo-questions.js', 'utf8'))(scope);
const {photos, questions} = scope.ALEVEL_PHOTO_QUESTIONS;
const register = new Function('return ' + /const photos = (\{[\s\S]*?\n\});/.exec(readFileSync('public/assets/catchup-photos.js', 'utf8'))[1])();
const sources = readFileSync('docs/catchup-visual-asset-sources.md', 'utf8');
const folder = {author: 'own-photos', meade: 'contributed-photos', gray: 'contributed-photos'};
const licences = /^https:\/\/creativecommons\.org\/(licenses\/(by|by-sa|by-nc|by-nc-sa|by-nc-nd)\/[\d.]+|publicdomain\/zero\/1\.0)\/$/;

for (const [name, photo] of Object.entries(photos)) {
  assert.ok(existsSync('public' + photo.src), name + ': file exists');
  assert.ok(photo.alt.length > 40, name + ': description');
  assert.ok(questions.some(([, q]) => q.fig === 'photo:' + name), name + ': used by a question');
  const own = photo.credit.length === 1 && photo.credit[0][0] === 'Author’s own photograph' && photo.credit[0][1] === '/terms/';
  const permission = photo.credit.length === 1 && /^(Mr R Meade|Miss Gray), with permission$/.test(photo.credit[0][0]);
  const open = photo.credit.some(part => licences.test(part[1] || '') || part[0] === 'Public domain') && /^https:/.test(photo.credit[0][1] || '');
  assert.ok(own || permission || open, name + ': the credit gives the source and the licence');
  assert.equal(own, photo.src.startsWith('/assets/own-photos/'), name + ': the author’s own photographs are credited as such');
  assert.equal(permission, photo.src.startsWith('/assets/contributed-photos/'), name + ': contributed photographs name the contributor');
  const entry = register[name];
  if (entry) {
    const [, author, licence, width, height, alt, origin] = entry;
    assert.notEqual(licence, 'own', name + ': a generated image is not a photograph');
    assert.equal(photo.src, `/assets/${folder[licence] || 'catchup-photos'}/${origin?.file || name + '.webp'}`, name + ': file');
    assert.deepEqual([photo.w, photo.h, photo.alt], [width, height, alt], name + ': size and description match the register');
    assert.ok(own || permission || photo.credit.some(part => part[0] === author), name + ': credit names the photographer');
  } else assert.ok(sources.includes(photo.src.split('/').at(-1)), name + ': recorded in docs/catchup-visual-asset-sources.md');
}

const count = {};
for (const [lesson, q] of questions) {
  const name = lesson + ' photo question';
  count[lesson] = (count[lesson] || 0) + 1;
  assert.ok(photos[q.fig.replace(/^photo:/, '')], name + ': photograph');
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
assert.ok(Object.values(count).every(n => n === 1), 'one photo question in each lesson');

const {server, base} = await servePublic();
const browser = await chromium.launch({headless: true});
try {
  const context = await browser.newContext({viewport: {width: 320, height: 900}});
  await context.addInitScript(() => { window.name = 'kstest'; });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/alevel/', async route => {
    const response = await route.fetch(), body = await response.text(), marker = 'if(window.name==="kstest")window.__k=';
    assert.ok(body.includes(marker), 'test hook');
    await route.fulfill({response, body: body.replace(marker, () => `if(window.name==="kstest")window.__photoQuestion=function(t,id,stem){S.tier="FH";var c=DATA[t].byId[id];startLesson(t,c);
      L.queue=[c.qs.find(function(x){return x.q===stem;})];L.i=0;L.total=1;L.first=new Map();L.retried=new Set();L.phase="q";showQ();return c.qs.length;};${marker}`)});
  });
  await page.goto(base + '/alevel/', {waitUntil: 'domcontentloaded'});await page.waitForFunction(()=>window.ALevelStart?.stage===3);
  for (const [lesson, q] of questions) {
    const at = lesson.indexOf('-'), name = lesson + ' photo question';
    const total = await page.evaluate(args => window.__photoQuestion(...args), [lesson.slice(0, at), lesson.slice(at + 1), q.q]);
    assert.ok(total <= 20, `${name}: the lesson keeps to 20 questions at most (${total})`);
    assert.equal(await page.locator('#qf .fig img').count(), 1, name + ': one photograph');
    await page.waitForFunction(() => { const i = document.querySelector('#qf .fig img'); return i && i.complete && i.naturalWidth > 0; });
    const seen = await page.evaluate(() => {
      const i = document.querySelector('#qf .fig img'), box = i.getBoundingClientRect(), credit = document.querySelector('#qf .photo-credit');
      return {ratio: box.width / box.height, natural: i.naturalWidth / i.naturalHeight, size: [i.naturalWidth, i.naturalHeight], height: box.height / parseFloat(getComputedStyle(document.documentElement).fontSize),
        parts: document.querySelectorAll('#qf legend .stem-part').length, closed: credit && !credit.open, over: document.documentElement.scrollWidth - document.documentElement.clientWidth};
    });
    const photo = photos[q.fig.replace(/^photo:/, '')];
    assert.deepEqual(seen.size, [photo.w, photo.h], name + ': the size on record is the size of the file');
    assert.ok(Math.abs(seen.ratio - seen.natural) < 0.03, name + ': the photograph keeps its shape');
    assert.ok(seen.height <= 22.1, name + ': the photograph is at most 22rem high, which leaves room for the question');
    assert.equal(seen.parts, q.q.split('\n').length, name + ': paragraphs');
    assert.equal(seen.closed, true, name + ': the credit is there, closed at first');
    assert.ok(seen.over <= 1, name + ': no sideways scrolling at 320 px');
  }
  assert.deepEqual(errors, [], 'no page errors');
  console.log(questions.length + ' A-level photo questions passed');
} finally {
  await browser.close();
  server.close();
}
