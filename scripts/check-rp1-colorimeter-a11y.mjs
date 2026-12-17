import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const require=createRequire(import.meta.url),axe=require.resolve('axe-core/axe.min.js');
const {server,base}=await servePublic();
const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});
async function checkViewport(page) {
 const violations = await page.evaluate(async () => {
  const result = await axe.run(document, {runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']}});
  return result.violations.map(v => ({id: v.id, targets: v.nodes.map(n => n.target)}));
 });
 assert.deepEqual(violations, []);
 assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
}

try {
 for (const width of [320, 1280]) for (const colorScheme of ['light', 'dark']) {
  const page = await browser.newPage({viewport: {width, height: 900}, colorScheme});
  await page.goto(base + '/alevel/enzyme-rate/colorimeter/');
  await page.addScriptTag({path: axe});
  await checkViewport(page);

  await page.goto(base + '/alevel/enzyme-rate/colorimeter/#step-8');
  const trigger = page.getByRole('button', {name: 'Enlarge graph'});
  await trigger.press('Enter');
  const detail = page.getByRole('region', {name: 'Graph detail'});
  assert.ok(await detail.evaluate(e => document.activeElement === e));
  const svg = detail.locator('svg');
  assert.equal(await svg.getAttribute('aria-label'), await page.locator('#graph svg').getAttribute('aria-label'));
  const sizes = await svg.locator('text').evaluateAll(labels => labels.map(label => {
   const scale = label.getScreenCTM();
   return parseFloat(getComputedStyle(label).fontSize) * Math.hypot(scale.a, scale.b);
  }));
  assert.ok(sizes.length > 0 && Math.min(...sizes) >= 14);
  await checkViewport(page);
  if (width === 320) {
   await detail.press('ArrowRight');
   await page.waitForFunction(() => document.querySelector('#graph-scroll').scrollLeft > 0);
  }
  await detail.press('Escape');
  assert.ok(await trigger.evaluate(e => document.activeElement === e));
  await page.close();
 }
 console.log('Colorimeter opening and enlarged graph: accessibility, viewport, text size and keyboard checks passed.');
} finally {
 await browser.close();
 await new Promise(r => server.close(r));
}
