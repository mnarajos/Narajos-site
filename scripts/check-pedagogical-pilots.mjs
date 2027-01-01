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
    // Mitosis is a question-card lesson: the evidence question keeps its diagram and feedback.
    const card = page.getByRole('group', {name: 'Look at the diagram. Which cell is in anaphase?'});
    await card.waitFor();
    assert(await page.getByRole('img', {name: /Four cells, A to D/}).isVisible());
    assert(!(await page.getByText('In anaphase the sister chromatids are pulled', {exact: false}).first().isVisible()));
    const check = page.locator('.ocr-check, .al-check, .check-card, section, div').filter({has: card}).filter({has: page.getByRole('button', {name: 'Check', exact: true})}).last();
    await card.getByText('Cell A', {exact: true}).click();
    await check.getByRole('button', {name: 'Check', exact: true}).click();
    assert(await page.getByText('In cell A the chromosomes are lined up', {exact: false}).isVisible());
    await card.getByText('Cell D', {exact: true}).click();
    await check.getByRole('button', {name: /^(Check|Try again)$/}).click();
    assert(await page.getByText('In anaphase the sister chromatids are pulled', {exact: false}).first().isVisible());
    await page.getByRole('link', {name: 'Explore RP2: root-tip squash and mitotic index'}).click();
    await page.waitForURL('**/#practical-2');
    await page.locator('#mitosis-pilot').waitFor({state: 'visible'});
    await page.goto(base + '/alevel/#catchup-a6-sliding2');
    assert.equal(await page.locator('.companion-chunk figure').count(), 4);
    const link = page.locator('main a[href="/alevel/muscle-contraction/"]').first();
    assert.equal(await link.getAttribute('href'), '/alevel/muscle-contraction/');
    const slidingCheck = page.locator('[data-pilot-check="sliding"]');
    assert(!(await slidingCheck.getByText('ATP binding detaches the head.', {exact: false}).isVisible()));
    if (width === 320) {
      const help = slidingCheck.getByRole('button', {name: 'Show answer'});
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
      assert(!(await slidingCheck.getByRole('button', {name: 'Show answer'}).isVisible()), 'Help must not appear after a correct answer');
      assert(!(await slidingCheck.getByRole('button', {name: 'Reteach'}).isVisible()), 'Successful feedback should not repeat Reteach');
    }
    await page.goto(base + '/human-biology/#catchup/f170/3.2.1');
    // One-page lesson: answer the opening check, then the pathway teaching and its figure follow.
    const opening = page.locator('[data-hb-seq-card="pre"]');
    await opening.getByText('A receptor that detects a stimulus.').click();
    await opening.getByRole('button', {name: 'Check', exact: true}).click();
    assert(await opening.getByText('A receptor detects the stimulus.', {exact: false}).isVisible());
    await opening.getByText('A muscle or gland that produces a response.').click();
    await opening.getByRole('button', {name: 'Check', exact: true}).click();
    assert(await opening.getByText('An effector is a muscle or a gland', {exact: false}).isVisible());
    assert(await page.locator('img[src="/human-biology/reflex-pathway.svg"]').first().isVisible());
    assert.match(await page.locator('body').innerText(), /sensory neurone[\s\S]*relay neurone[\s\S]*motor neurone/);
    assert.deepEqual(errors, []);
    await page.close();
  }
  console.log('Pedagogical pilot routes, figures, disclosures and links passed.');
} finally { await browser.close(); server.close(); }
