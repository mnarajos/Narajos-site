import {alevelSource} from './alevel-source.mjs';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { pressHint, waitForGood, waitForHint } from './alevel-test-waits.mjs';

const source = alevelSource();
const cases = [
  {
    id: 'micro-actual-size', concept: 'micro', index: 17, answer: '2.5',
    prompt: /answer must be in µm, but the image length is in mm/i,
    method: /actual size = image size ÷ magnification/i,
    renderedMethod: /actual size\s*=\s*image size.*magnification/i,
    forbidden: /Which equation links them\?|Write down the values you are given|\b2\.5\b/,
  },
  {
    id: 'mitotic-index', concept: 'mitindex', index: 19, answer: '0.12',
    prompt: /selected group as a fraction of the whole sample/i,
    method: /mitotic index = cells in mitosis ÷ total cells counted/i,
    renderedMethod: /mitotic index\s*=\s*cells in mitosis.*total cells counted/i,
    forbidden: /Which equation links them\?|Write down the values you are given|\b0\.12\b/,
  },
  {
    id: 'mitotic-index-150-30', concept: 'mitindex', index: 2, answer: '0.2',
    prompt: /selected group as a fraction of the whole sample/i,
    method: /mitotic index = cells in mitosis ÷ total cells counted/i,
    renderedMethod: /mitotic index\s*=\s*cells in mitosis.*total cells counted/i,
    forbidden: /Which equation links them\?|Write down the values you are given|\b0\.2\b/,
  },
  {
    id: 'mitotic-index-200-50', concept: 'mitindex', index: 13, answer: '0.25',
    prompt: /selected group as a fraction of the whole sample/i,
    method: /mitotic index = cells in mitosis ÷ total cells counted/i,
    renderedMethod: /mitotic index\s*=\s*cells in mitosis.*total cells counted/i,
    forbidden: /Which equation links them\?|Write down the values you are given|\b0\.25\b/,
  },
  {
    id: 'percentage-change', concept: 'osmosis', index: 23, answer: '-12',
    prompt: /starting mass as the reference/i,
    method: /percentage change = \(final mass − initial mass\) ÷ initial mass × 100/i,
    renderedMethod: /percentage change\s*=\s*\(final mass.*initial mass.*100/i,
    forbidden: /Which equation links them\?|Write down the values you are given|(?<![\d.])-12(?![\d.])/,
  },
];

for (const item of cases) {
  assert.match(source, item.prompt, `${item.id}: authored first-stage prompt is present in source`);
  assert.match(source, item.method, `${item.id}: authored method prompt is present in source`);
}

const { server, base } = await servePublic({ supportWait: true });
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium')
  ? { executablePath: '/usr/bin/chromium' } : {});

try {
  for (const width of [320, 1280]) for (const item of cases) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    await page.route('**/alevel/', async route => {
      const response = await route.fetch();
      let html = await response.text();
      const marker = 'if(window.name==="kstest")window.__k=';
      assert(html.includes(marker));
      html = html.replace(marker, `window.__topic2CalculationAudit=()=>{const c=DATA.a2.byId.${item.concept};startLesson('a2',c);const q=c.qs[${item.index}];if(!q||q.t!=="num")throw Error('Missing numeric case');L.queue=[q,DATA.a2.byId.euk.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return q;};` + marker);
      await route.fulfill({ response, body: html });
    });
    await page.addInitScript(() => { window.name = 'kstest'; });
    await page.clock.install();
    await page.goto(`${base}/alevel/#lesson-a2-${item.concept}`);
    const q = await page.evaluate(() => window.__topic2CalculationAudit());
    assert.equal(q.nomnem, true, `${item.id}: unrelated automatic memory selection is suppressed`);
    await page.locator('#numin').focus();
    await page.keyboard.type('1');
    const draft = await page.locator('#numin').inputValue();
    assert.equal(await page.locator('#idk').isHidden(), true, `${item.id}: answer remains concealed before Hint timing`);

    const hints = [];
    while (await page.locator('#hint').isVisible()) {
      await page.clock.fastForward(10001);
      await pressHint(page);
      await waitForHint(page);
      hints.push(await page.locator('#hintbox').innerText());
      assert.equal(await page.locator('#numin').inputValue(), draft, `${item.id}: numeric draft survives each Hint`);
    }
    assert.equal(hints.length, 2, `${item.id}: both authored Hint stages are reachable`);
    assert.match(hints[0], item.prompt);
    assert.match(hints[1], new RegExp(`Method:.*${item.renderedMethod.source}`, 'is'));
    assert.doesNotMatch(hints.join(' '), item.forbidden, `${item.id}: no generic prompt or answer leakage`);
    assert.equal(await page.locator('#idk').isVisible(), true, `${item.id}: Help timing follows the Hint stages`);
    assert.equal(await page.locator('#fb').isHidden(), true, `${item.id}: answer feedback remains unrevealed`);

    const hintHTML = await page.locator('#hintbox').innerHTML();
    await page.locator('.q-reteach').press('Enter');
    await page.getByRole('link', { name: 'Return to your question', exact: true }).first().press('Enter');
    await page.locator('#qf').waitFor();
    await page.waitForFunction(() => document.querySelector('#numin')?.value === '1');
    assert.equal(await page.locator('#hintbox').innerHTML(), hintHTML, `${item.id}: Hint text survives Reteach return`);

    await page.locator('#numin').focus();
    await page.keyboard.press('ControlOrMeta+A');
    await page.keyboard.type(item.answer);
    await page.locator('#act').press('Enter');
    await waitForGood(page);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${item.id}: no horizontal overflow at ${width}px`);
    if (width === 320) await page.screenshot({ path: `/tmp/${item.id}-hint-320.png`, fullPage: true });
    console.log(JSON.stringify({ width, id: item.id, stages: hints.length, retainedThroughReteach: true, completed: true }));
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
