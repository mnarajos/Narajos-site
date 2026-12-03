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
    await page.getByText('Jump to', {exact: true}).click();
    await page.getByRole('button', {name: 'From diagrams to evidence'}).focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'pilot-evidence');
    await page.getByRole('button', {name: 'Back to lesson contents'}).click();
    assert.equal(await page.evaluate(() => document.activeElement.id), 'pilot-contents');
    const prediction = page.getByText('How will replication change the number of chromatids', {exact: false});
    const replicationFigure = page.locator('figure').filter({hasText: 'A chromosome before and after DNA replication'});
    assert(await prediction.evaluate((el, figure) => !!(el.compareDocumentPosition(figure) & Node.DOCUMENT_POSITION_FOLLOWING), await replicationFigure.elementHandle()));
    const answer = page.locator('details').filter({hasText: 'Replication produces two sister chromatids'});
    assert(!(await answer.evaluate(el => el.open)));
    await answer.locator('summary').focus();
    await page.keyboard.press('Enter');
    assert(await answer.getByText('Replication produces two sister chromatids', {exact: false}).isVisible());
    const mitosisCheck = page.locator('[data-pilot-check="mitosis"]');
    assert(await mitosisCheck.getByText('Look at the diagram. Which cell is in anaphase?').isVisible());
    assert(!(await mitosisCheck.getByText('In anaphase the sister chromatids', {exact: false}).isVisible()));
    await mitosisCheck.getByLabel('Cell A').check();
    await mitosisCheck.getByRole('button', {name: 'Check', exact: true}).click();
    assert(await mitosisCheck.getByText('In cell A the chromosomes are lined up', {exact: false}).isVisible());
    await mitosisCheck.getByLabel('Cell D').check();
    await mitosisCheck.getByRole('button', {name: 'Check', exact: true}).click();
    assert(await mitosisCheck.getByText('In anaphase the sister chromatids', {exact: false}).isVisible());
    await page.getByRole('link', {name: 'Explore RP2: root-tip squash and mitotic index'}).click();
    await page.waitForURL('**/#practical-2');
    await page.locator('#mitosis-pilot').waitFor({state: 'visible'});
    await page.goto(base + '/alevel/#catchup-a6-sliding2');
    assert.equal(await page.locator('.companion-chunk figure').count(), 4);
    const link = page.getByRole('link', {name: /Open muscle contraction model/}).first();
    assert.equal(await link.getAttribute('href'), '/alevel/muscle-contraction/');
    const slidingCheck = page.locator('[data-pilot-check="sliding"]');
    assert(!(await slidingCheck.getByText('ATP binding detaches the head.', {exact: false}).isVisible()));
    if (width === 320) {
      const help = slidingCheck.getByRole('button', {name: 'Help: reveal answer'});
      await slidingCheck.getByRole('button', {name: 'Hint', exact: true}).click();
      assert(await slidingCheck.getByText('Distinguish ATP binding from ATP hydrolysis.', {exact: false}).isVisible());
      const term = slidingCheck.locator('[data-vocabulary-term="hydrolysis"]');
      await term.waitFor({state: 'visible'});
      await term.click();
      assert.equal(await term.getAttribute('aria-expanded'), 'true');
      await page.keyboard.press('Escape');
      assert(!(await help.isVisible()));
      await help.waitFor({state: 'visible', timeout: 12000});
      await help.click();
      assert(await slidingCheck.getByText('Answer: ATP binding to the myosin head.', {exact: false}).isVisible());
      assert(await slidingCheck.getByRole('button', {name: 'Reteach'}).isVisible());
    }
    if (width === 390) {
      await page.clock.install();
      await slidingCheck.getByRole('button', {name: 'Hint', exact: true}).click();
    }
    await slidingCheck.getByLabel('Hydrolysis of ATP by ATP hydrolase').check();
    await slidingCheck.getByRole('button', {name: 'Check', exact: true}).click();
    assert(await slidingCheck.getByText('Hydrolysis comes after detachment', {exact: false}).isVisible());
    await slidingCheck.getByLabel('ATP binding to the myosin head').check();
    await slidingCheck.getByRole('button', {name: 'Check', exact: true}).click();
    assert(await slidingCheck.getByText('ATP binding detaches the head.', {exact: false}).isVisible());
    if (width === 390) {
      await page.clock.fastForward(11000);
      assert(!(await slidingCheck.getByRole('button', {name: 'Help: reveal answer'}).isVisible()), 'Help must not appear after a correct answer');
      assert(!(await slidingCheck.getByRole('button', {name: 'Reteach'}).isVisible()), 'Successful feedback should not repeat Reteach');
    }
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
