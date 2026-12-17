import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// Each cross Challenge is a chain of steps. Every step accepts its right answer,
// and a typical wrong answer gets "Not quite" with a specific next step.
const routes = {
  genterms: [['choice', 'both-Aa', 'both-AA'], ['0.25', '0.5'], ['0.0625', '0.125'], ['0.67', '0.5'], ['0.17', '0.67']],
  pedigree: [['choice', 'both-Aa', 'both-AA'], ['0.67', '0.5'], ['0.04', '0.4'], ['0.25', '0.5'], ['0.0067', '0.0267']],
  dihybrid: [['0.75', '0.25'], ['0.5', '0.25'], ['choice', 'independent', 'same'], ['0.375', '0.75'], ['20', '40']]
};
const { server, base } = await servePublic();
let browser;
try {
  const systemChromium = !existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium');
  browser = await chromium.launch({ headless: true, ...(systemChromium ? { executablePath: '/usr/bin/chromium' } : {}) });
  for (const width of [320, 1280]) {
    for (const [concept, steps] of Object.entries(routes)) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(`${base}/alevel/#topic-a7`);
      // The Topic 7 concept card links to the Challenge.
      await page.locator(`a[href="#challenge-a7-${concept}"]`).first().click();
      await page.locator('#cross-challenge-heading').waitFor();
      for (let i = 0; i < steps.length; i++) {
        const [kind, right, wrong] = steps[i].length === 3 ? steps[i] : ['number', ...steps[i]];
        const answer = async value => {
          if (kind === 'choice') await page.locator(`input[type=radio][value="${value}"]`).check();
          else await page.locator('#osmosis-answer').fill(value);
          await page.getByRole('button', { name: 'Check answer' }).click();
        };
        await answer(wrong);
        assert.match(await page.locator('.osm-feedback').innerText(), /Not quite/, `${concept} step ${i + 1}: wrong answer flagged`);
        await page.getByRole('button', { name: 'Try again' }).click();
        await answer(right);
        assert.doesNotMatch(await page.locator('.osm-feedback').innerText(), /Not quite/, `${concept} step ${i + 1}: right answer accepted`);
        if (i < steps.length - 1) {
          const heading = await page.locator('#osm-task-heading').innerText();
          await page.locator('.osm-next-link').click();
          await page.waitForFunction(text => document.querySelector('#osm-task-heading')?.textContent !== text, heading);
        }
      }
      // Each chain ends with a short written explanation reviewed against mark points.
      const heading = await page.locator('#osm-task-heading').innerText();
      await page.locator('.osm-next-link').click();
      await page.waitForFunction(text => document.querySelector('#osm-task-heading')?.textContent !== text, heading);
      assert.match(await page.locator('#osm-task-heading').innerText(), /explain/i, `${concept}: final written step`);
      assert.match(await page.locator('.osmosis-pilot').innerText(), new RegExp(`Challenge · ${steps.length + 1} of ${steps.length + 1}`));
      await page.locator('textarea').fill('Fertilisation is random.');
      await page.getByRole('button', { name: 'Review answer' }).click();
      assert.match(await page.locator('.osm-criteria').innerText(), /Mark points/, `${concept}: mark points shown`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${concept}: reflow at ${width}px`);
      assert.deepEqual(errors, []);
      await page.close();
    }
    const hardy = await browser.newPage({ viewport: { width, height: 900 } });
    await hardy.goto(base + '/alevel/#challenge-a7-hardy?task=challenge-offspring');
    await hardy.getByRole('heading',{name:'Extra practice: two carriers'}).waitFor();
    await hardy.locator('#osmosis-answer').fill('0.25');
    await hardy.getByRole('button',{name:'Check answer'}).press('Enter');
    assert.match(await hardy.locator('.osm-feedback').innerText(),/0\.25/);
    await hardy.reload();
    assert.equal(await hardy.locator('#osmosis-answer').inputValue(),'0.25');
    await hardy.goto(base + '/alevel/#challenge-a7-hardy?task=challenge-partner');
    await hardy.locator('#osmosis-answer').fill('0.039');
    await hardy.getByRole('button',{name:'Check answer'}).press('Enter');
    await hardy.getByRole('link',{name:/Continue: Exam question \(c\): probability for a child/}).press('Enter');
    await hardy.getByRole('heading',{name:'Exam question (c): probability for a child'}).waitFor();
    await hardy.close();
  }
  console.log('A-level cross Challenges: monohybrid, pedigree and dihybrid chains verified from the Topic 7 cards.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
