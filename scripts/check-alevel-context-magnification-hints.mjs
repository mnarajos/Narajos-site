import {alevelSource} from './alevel-source.mjs';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { pressHint, waitForGood, waitForHint } from './alevel-test-waits.mjs';

const source = alevelSource();
const sourceSection = source.slice(source.indexOf('{id:"ctx2"'), source.indexOf('\n  ]},', source.indexOf('{id:"ctx2"')));
assert.equal((sourceSection.match(/"alt":"c2mag"/g) || []).length, 2, 'both fixed magnification variants remain');
assert.equal((sourceSection.match(/"methodHint":"Use magnification = image size ÷ actual size\./g) || []).length, 2, 'both variants have the authored method cue');

const variants = [
  { id: 'c2mag-18mm-3um', index: 7, answer: 6000 },
  { id: 'c2mag-24mm-2um', index: 8, answer: 12000 },
];
const { server, base } = await servePublic({ supportWait: true });
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium')
  ? { executablePath: '/usr/bin/chromium' } : {});

try {
  for (const width of [320, 1280]) for (const variant of variants) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    await page.route('**/alevel/', async route => {
      const response = await route.fetch();
      let html = await response.text();
      const marker = 'if(window.name==="kstest")window.__k=';
      assert(html.includes(marker));
      html = html.replace(marker, `window.__contextMagnificationAudit=()=>{const c=DATA.a2.byId.ctx2;startLesson('a2',c);const q=c.qs[${variant.index}];if(!q||q.alt!=='c2mag')throw Error('Missing c2mag variant');L.queue=[q,DATA.a2.byId.euk.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return q;};` + marker);
      await route.fulfill({ response, body: html });
    });
    await page.addInitScript(() => { window.name = 'kstest'; });
    await page.clock.install();
    await page.goto(`${base}/alevel/#lesson-a2-ctx2`);
    const q = await page.evaluate(() => window.__contextMagnificationAudit());
    assert.equal(q.a, variant.answer);
    assert.equal(q.nomnem, true);
    await page.locator('#numin').focus();
    await page.keyboard.type('12');
    const original = await page.locator('#numin').inputValue();
    assert.equal(await page.locator('#idk').isHidden(), true, 'answer is concealed before Hint timing');

    const hints = [];
    while (await page.locator('#hint').isVisible()) {
      await page.clock.fastForward(10001);
      await pressHint(page);
      await waitForHint(page);
      hints.push(await page.locator('#hintbox').innerText());
      assert.equal(await page.locator('#numin').inputValue(), original, 'numeric draft survives each Hint');
    }
    assert.equal(hints.length, 2, `${variant.id}: both authored Hint stages are reachable`);
    assert.match(hints[0], /Before dividing, make the image length and the actual length use the same unit/);
    assert.match(hints[1], /Method:\s*Use\s*magnification\s*=\s*image size\s*actual size/);
    assert.doesNotMatch(hints.join(' '), /Which equation links them\?|Write down the values|\b(?:6000|12000)\b/);
    assert.equal(await page.locator('#idk').isVisible(), true, 'Help becomes available after the Hint timing');
    assert.equal(await page.locator('#fb').isHidden(), true, 'the answer explanation remains unrevealed');

    const hintHTML = await page.locator('#hintbox').innerHTML();
    await page.locator('.q-reteach').press('Enter');
    await page.getByRole('link', { name: 'Return to your question', exact: true }).first().press('Enter');
    await page.locator('#qf').waitFor();
    await page.waitForFunction(() => document.querySelector('#numin')?.value === '12');
    assert.equal(await page.locator('#hintbox').innerHTML(), hintHTML, 'Hint text survives Reteach return');

    await page.locator('#numin').focus();
    await page.keyboard.press('ControlOrMeta+A');
    await page.keyboard.type(String(variant.answer));
    await page.locator('#act').press('Enter');
    await waitForGood(page);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${variant.id}: no horizontal overflow at ${width}px`);
    if (width === 320) await page.screenshot({ path: `/tmp/${variant.id}-hint-320.png`, fullPage: true });
    console.log(JSON.stringify({ width, id: variant.id, stages: hints.length, retainedThroughReteach: true, completed: true }));
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
