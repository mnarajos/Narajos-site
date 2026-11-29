import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
let browser;
try {
  browser = await chromium.launch({headless: true, ...(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath: '/usr/bin/chromium'} : {})});
  for (const id of ['journey-speed', 'balanced-moments']) {
    for (const checked of [false, true]) {
      const page = await browser.newPage();
      await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());
      const url = base + '/ks3/lesson/?topic=' + id + '&guided=1';
      await page.goto(url);
      await page.getByRole('button', {name: 'Continue to Revise', exact: true}).click();
      assert.equal(new URL(page.url()).searchParams.get('task'), '1', `${id}: fresh Learn starts at question 1`);
      await page.goto(url + '&route=revise&task=2');
      const card = page.locator('.school-check');
      await card.getByRole('heading').first().waitFor();
      const prompt = await card.getByRole('heading').first().innerText();
      const choice = card.getByRole('radio').first();
      const value = await choice.getAttribute('value');
      await choice.check();
      if (checked) await card.getByRole('button', {name: 'Check', exact: true}).click();
      const feedback = await card.locator('.school-check-feedback').innerText();
      assert.equal(Boolean(feedback.trim()), checked, `${id}: only a checked answer has feedback`);
      await page.getByRole('navigation', {name: 'Learning routes'}).getByRole('link', {name: 'Learn', exact: true}).click();
      assert.equal(new URL(page.url()).searchParams.get('returnTask'), '2');
      await page.reload();
      await page.getByRole('button', {name: 'Return to question', exact: true}).click();
      assert.equal(new URL(page.url()).searchParams.get('task'), '2');
      assert.equal(await card.getByRole('heading').first().innerText(), prompt);
      assert.equal(await card.locator('input[name=answer]:checked').getAttribute('value'), value);
      assert.equal(await card.locator('.school-check-feedback').innerText(), feedback);
      await page.close();
    }
  }
  console.log('KS3 Learn returns to draft and checked question 2 for both lessons.');
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
