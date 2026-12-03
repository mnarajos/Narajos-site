import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server, base} = await servePublic();
let browser;
try {
  browser = await chromium.launch({headless:true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? {executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH} : {})});
  for (const width of [320, 1280]) {
    const page = await browser.newPage({viewport:{width,height:850}});
    for (const [topic, prompt] of [['states-of-matter','Pure ice at its melting point'], ['health-and-lifestyle','How can starch from bread reach body cells']]) {
      await page.goto(`${base}/ks3/lesson/?topic=${topic}`);
      const cards = page.locator('[data-catchup-check]');
      const card = cards.filter({hasText:prompt});
      assert.equal(await card.count(), 1);
      assert.equal(await card.isVisible(), true);
      const wrong = card.locator('button[data-feedback]:not([data-correct])');
      for (let i=0; i<await wrong.count(); i++) {
        const choice=wrong.nth(i); await choice.click(); await card.getByRole('button',{name:'Check',exact:true}).click();
        assert((await card.getByRole('status').innerText()).includes(await choice.getAttribute('data-feedback')));
      }
      const correct=card.locator('button[data-correct]'); await correct.click(); await card.getByRole('button',{name:'Check',exact:true}).click();
      assert((await card.getByRole('status').innerText()).includes(await correct.getAttribute('data-feedback')));
      assert.equal(await card.getByRole('status').locator('[data-learning-feedback="correct"]').count(),1);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
    }
    await page.close();
  }
  console.log('KS3 revised checks: visibility, answer feedback, retries and phone layout passed.');
} finally { await browser?.close(); await new Promise(resolve=>server.close(resolve)); }
