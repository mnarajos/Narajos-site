import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// Exercise the actual Learn routes and links at narrow and desktop widths.
const {server, base} = await servePublic();
const browser = await chromium.launch({headless: true, ...(process.env.CHROMIUM_PATH ? {executablePath: process.env.CHROMIUM_PATH} : {}), args: ['--no-sandbox']});
try {
  for (const width of [320, 390, 1280]) {
    const page = await browser.newPage({viewport: {width, height: 844}});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const [path, heading] of [
      ['/alevel/#catchup-a2-mitosis', 'Mitosis and the cell cycle'],
      ['/alevel/#catchup-a6-sliding2', 'The sliding filament theory (part 2)'],
      ['/human-biology/#catchup/f170/3.2.1', 'Neurones and the reflex arc']
    ]) {
      await page.goto(base + path);
      await page.getByRole('heading', {name: heading, exact: true}).waitFor();
      assert((await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 2, `${heading} overflows at ${width}`);
      for (const route of ['Learn', 'Revise', 'Challenge']) assert(await page.getByRole('link', {name: new RegExp('^' + route)}).first().isVisible(), `${heading}: ${route}`);
      if (width === 320) {
        await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
        assert((await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 2, `${heading} overflows with enlarged root text`);
        await page.evaluate(() => { document.documentElement.style.fontSize = ''; });
      }
    }
    await page.goto(base + '/alevel/#catchup-a2-mitosis');
    const prediction = page.getByText('How will replication change the number of chromatids', {exact: false});
    const replicationFigure = page.locator('figure').filter({hasText: 'A chromosome before and after DNA replication'});
    assert(await prediction.evaluate((el, figure) => !!(el.compareDocumentPosition(figure) & Node.DOCUMENT_POSITION_FOLLOWING), await replicationFigure.elementHandle()));
    const answer = page.locator('details').filter({hasText: 'Replication produces two sister chromatids'});
    assert(!(await answer.evaluate(el => el.open)));
    await answer.locator('summary').focus();
    await page.keyboard.press('Enter');
    assert(await answer.getByText('Replication produces two sister chromatids', {exact: false}).isVisible());
    await page.getByRole('link', {name: 'Explore RP2: root-tip squash and mitotic index'}).click();
    await page.waitForURL('**/#practical-2');
    await page.locator('#mitosis-pilot').waitFor({state: 'visible'});
    await page.goto(base + '/alevel/#catchup-a6-sliding2');
    assert.equal(await page.locator('.companion-chunk figure').count(), 4);
    const link = page.getByRole('link', {name: /Open muscle contraction model/}).first();
    assert.equal(await link.getAttribute('href'), '/alevel/muscle-contraction/');
    const review = page.locator('details').filter({hasText: 'Without ATP binding'});
    assert(!(await review.evaluate(el => el.open)));
    await review.locator('summary').focus();
    await page.keyboard.press('Enter');
    assert(await review.getByText('Without ATP binding', {exact: false}).isVisible());
    await page.goto(base + '/human-biology/#catchup/f170/3.2.1');
    assert(await page.locator('img[src="/human-biology/reflex-pathway.svg"]').first().isVisible());
    assert.match(await page.locator('body').innerText(), /sensory neurone[\s\S]*relay neurone[\s\S]*motor neurone/);
    for (let step = 0; step < 2; step++) await page.getByRole('button', {name: 'Show next step'}).click();
    await page.getByRole('button', {name: 'Try with support'}).click();
    await page.getByText('The spinal relay must still be activated by that input.').click();
    await page.getByRole('button', {name: 'Check', exact: true}).click();
    assert(await page.getByText('That input must cross the affected synapse before activating the relay.').isVisible());
    await page.getByText('The sensory impulse can reach the end of its neurone.').click();
    await page.getByRole('button', {name: 'Check', exact: true}).click();
    assert(await page.getByText('Events before the block can still happen.', {exact: false}).isVisible());
    assert.deepEqual(errors, []);
    await page.close();
  }
  console.log('Pedagogical pilot routes, figures, disclosures and links passed.');
} finally { await browser.close(); server.close(); }
