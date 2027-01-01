import { alevelSource } from './alevel-source.mjs';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { pressHint, waitForGood, waitForHint } from './alevel-test-waits.mjs';

const source = alevelSource();
assert.match(source, /Before dividing, make both lengths use one unit/,
  'amag image-to-real variant has an authored unit decision');
assert.match(source, /The real size is the unknown\. Which length should be divided by the magnification/,
  'amag real-size variant has an authored inverse-method prompt');
assert.match(source, /The requested answer is in nm\. Convert the image to nm/,
  'amag nanometre variant has an authored target-unit prompt');
assert.match(source, /A scale bar gives an image length and the real length it represents/,
  'amag scale-bar variant has an authored image-versus-real prompt');

const variants = [
  { id: 'image-to-magnification', hard: false, match: q => /mitochondrion.*Calculate the magnification/i.test(q.q),
    prompt: /Before dividing.*one unit/i, method: /magnification = image size ÷ real size.*mm to µm/i,
    renderedMethod: /magnification\s*=\s*image size\s*real size\s*Convert the image from mm to µm/i },
  { id: 'magnification-to-real-um', hard: false, match: q => /real length in µm/i.test(q.q),
    prompt: /real size is the unknown/i, method: /real size = image size ÷ magnification.*mm to µm/i,
    renderedMethod: /real size\s*=\s*image size\s*magnification\s*Convert the image from mm to µm/i },
  { id: 'magnification-to-real-nm', hard: true, match: q => /real length in nm/i.test(q.q),
    prompt: /requested answer is in nm/i, method: /real size = image size ÷ magnification.*mm to nm/i,
    renderedMethod: /real size\s*=\s*image size\s*magnification\s*Convert mm to nm first/i },
  { id: 'scale-bar-magnification', hard: true, match: q => /A scale bar/i.test(q.q),
    prompt: /scale bar gives an image length/i, method: /magnification = image size ÷ real size.*bar from mm to µm/i,
    renderedMethod: /magnification\s*=\s*image size\s*real size\s*Convert the bar from mm to µm/i },
];

const { server, base } = await servePublic({ supportWait: true });
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium')
  ? { executablePath: '/usr/bin/chromium' } : {});

try {
  for (const width of [320, 1280]) for (const item of variants) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    await page.route('**/alevel/', async route => {
      const response = await route.fetch();
      let html = await response.text();
      const marker = 'if(window.name==="kstest")window.__k=';
      assert(html.includes(marker));
      html = html.replace(marker, `window.__topic2AmagAudit=(q)=>{startLesson('a2',DATA.a2.byId.micro);L.queue=[q,DATA.a2.byId.euk.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return q;};` + marker);
      await route.fulfill({ response, body: html });
    });
    await page.addInitScript(() => { window.name = 'kstest'; });
    await page.clock.install();
    await page.goto(`${base}/alevel/#lesson-a2-micro`);
    const q = await page.evaluate(({ matchSource, hard }) => {
      const match = new Function('q', `return (${matchSource})(q);`);
      for (let i = 0; i < 500; i++) {
        const q = window.__k.gq('amag', hard);
        if (match(q)) return q;
      }
      throw Error('Could not sample the requested amag variant');
    }, { matchSource: item.match.toString(), hard: item.hard });
    assert.equal(q.t, 'num', `${item.id}: generated question is numeric`);
    assert.equal(q.nomnem, true, `${item.id}: unrelated automatic memory selection is suppressed`);
    assert.match(q.hintPrompt, item.prompt, `${item.id}: generated first-stage prompt is authored`);
    assert.match(q.methodHint, item.method, `${item.id}: generated method stage is authored`);
    await page.evaluate(question => window.__topic2AmagAudit(question), q);

    await page.locator('#numin').focus();
    await page.keyboard.type('999');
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
    assert.match(hints[0], item.prompt, `${item.id}: first Hint shows the reasoning prompt`);
    assert.match(hints[1], new RegExp(`Method:.*${item.renderedMethod.source}`, 'is'), `${item.id}: second Hint shows the method`);
    assert.doesNotMatch(hints.join(' '), /Which equation links them\?|Write down the values you are given/i,
      `${item.id}: generic numeric fallback is absent`);
    assert.doesNotMatch(hints.join(' '), new RegExp(`(?<![\d.])${String(q.a).replace('.', '\\.')}(?![\d.])`),
      `${item.id}: answer is not leaked by the Hint stages`);
    assert.equal(await page.locator('#idk').isVisible(), true, `${item.id}: Help timing follows the Hint stages`);
    assert.equal(await page.locator('#fb').isHidden(), true, `${item.id}: answer feedback remains unrevealed`);

    const hintText = await page.locator('#hintbox').innerText();
    assert.equal(await page.locator('.q-reteach').count(), 1, `${item.id}: reteach return is available`);
    await page.locator('.q-reteach').press('Enter');
    await page.getByRole('link', { name: 'Return to your question', exact: true }).first().press('Enter');
    await page.locator('#qf').waitFor();
    await page.waitForFunction(() => document.querySelector('#numin')?.value === '999');
    assert.equal(await page.locator('#hintbox').innerText(), hintText, `${item.id}: Hint text survives Reteach return`);

    await page.locator('#numin').focus();
    await page.keyboard.press('ControlOrMeta+A');
    await page.keyboard.type(String(q.a));
    await page.locator('#act').press('Enter');
    await waitForGood(page);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2),
      `${item.id}: no horizontal overflow at ${width}px`);
    console.log(JSON.stringify({ width, id: item.id, stages: hints.length, retainedThroughReteach: true, completed: true }));
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
