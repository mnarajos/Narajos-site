import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
const browser = await chromium.launch(existsSync(chromium.executablePath()) ? {} : { executablePath: '/usr/bin/chromium' });
const url = 'https://phet.colorado.edu/sims/html/neuron/latest/neuron_all.html';
try {
  for (const width of [1280, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 844 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.context().route(url, route => route.fulfill({ status: 200, contentType: 'text/html', body: '<title>PhET Neuron test</title>' }));
    for (const path of ['/alevel/#catchup-a6-actionpot', '/human-biology/#catchup/f176/a2']) {
      await page.goto(base + path);
      const media = page.locator('lesson-media[resource="neuron-action-potential"]');
      await media.waitFor();
      const details = media.locator('details');
      assert.equal(await details.evaluate(node => node.open), false);
      await media.locator('summary').focus();
      await page.keyboard.press('Enter');
      assert.equal(await details.evaluate(node => node.open), true);
      assert.match(await media.innerText(), /Potential Chart.*Slow Motion.*Stimulate Neuron/s);
      assert.match(await media.innerText(), /Sodium entry corresponds to the rising phase; potassium leaving contributes to the falling phase/);
      const link = media.getByRole('link', { name: /Open PhET Neuron/ });
      assert.equal(await link.getAttribute('href'), url);
      assert.equal(await link.getAttribute('target'), '_blank');
      assert.match(await link.getAttribute('rel'), /noopener/);
      const prior = page.url();
      const [popup] = await Promise.all([page.waitForEvent('popup'), link.click()]);
      await popup.waitForLoadState('domcontentloaded');
      assert.equal(popup.url(), url);
      await popup.close();
      assert.equal(page.url(), prior);
      assert(await details.evaluate(node => node.open));
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      await page.addScriptTag({ content: axe.source });
      const issues = await page.evaluate(async () => (await axe.run(document.querySelector('lesson-media[resource="neuron-action-potential"]'), { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).violations.map(v => v.id));
      assert.deepEqual(issues, []);
    }
    for (const path of ['/human-biology/#catchup/f170/3.2.1', '/gcse/?tier=foundation#subtopic-b2-digestion?route=learn']) {
      await page.goto(base + path);
      await page.locator('h1').first().waitFor();
      assert.equal(await page.locator('lesson-media[resource="neuron-action-potential"]').count(), 0);
    }
    await page.goto(base + '/teaching/simulations/');
    const card = page.locator('a.sim-card').filter({ has: page.getByRole('heading', { name: 'Neuron: action potential' }) });
    assert.equal(await card.count(), 1);
    assert.equal(await card.getAttribute('href'), url);
    assert.match(await card.innerText(), /A-level Biology · OCR Human Biology F176/);
    assert.deepEqual(errors, []);
    await page.close();
  }
  console.log('PhET Neuron: correct course links, accessible alternatives, external navigation and mobile layout passed.');
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
