import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server, base} = await servePublic();
const browser = await chromium.launch();
const enzymes = '/science-catch-up/lesson/?topic=enzymes&from=gcse&tier=foundation';
const disease = '/human-biology/#unit/f171/a1?route=learn';

async function follows(before, after) {
  assert(await before.evaluate((first, second) =>
    Boolean(first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING),
  await after.elementHandle()));
}

try {
  for (const width of [320, 1280]) {
    const page = await browser.newPage({viewport: {width, height: 850}});
    await page.goto(base + enzymes);
    await page.getByText(/Cooling may not restore the original shape or activity/).waitFor();
    await page.getByRole('link', {name: 'Challenge', exact: true}).press('Enter');
    await page.getByRole('heading', {name: 'Test an optimum temperature claim'}).waitFor();
    assert.equal(await page.getByRole('table', {name: 'Mean rates from three repeats'}).count(), 1);
    const firstTask = page.locator('article').filter({has: page.getByRole('heading', {name: 'Explain the pattern'})});
    const answer = firstTask.getByLabel('Your answer');
    await answer.fill('The rate rises from 4 to 11 units.');
    const model = firstTask.getByText(/From 20 °C to 35 °C the mean rate rises/);
    assert.equal(await model.isVisible(), false);
    await firstTask.getByText('Compare your explanation', {exact: true}).press('Enter');
    await model.waitFor();
    await page.reload();
    await answer.waitFor();
    assert.equal(await answer.inputValue(), 'The rate rises from 4 to 11 units.');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false);
    if (process.env.WORKBOOK_SCREENSHOTS)
      await page.screenshot({path: process.env.WORKBOOK_SCREENSHOTS + '/enzyme-challenge-' + width + '.png'});
    await page.getByRole('link', {name: 'Back to Learn'}).click();
    await page.waitForURL(url => url.searchParams.get('route') === 'learn' && url.searchParams.get('tier') === 'foundation');

    await page.goto(base + disease);
    const flashcards = page.getByRole('navigation', {name: 'Topic practice'}).getByRole('link', {name: 'Flashcards'});
    await flashcards.press('Enter');
    await page.getByRole('heading', {name: 'Flashcard review'}).waitFor();
    assert.match(page.url(), /#cards\/f171-a1$/);
    const key = 'narajos-human-biology-session-v1';
    const queue = () => page.evaluate(k => JSON.parse(localStorage.getItem(k)).queue, key);
    const initial = await queue();
    assert(initial.length > 0 && initial.every(id => id.startsWith('f171-1.')));
    await page.reload();
    await page.getByRole('heading', {name: 'Flashcard review'}).waitFor();
    assert.deepEqual(await queue(), initial);
    const back = page.getByRole('link', {name: '✕ Leave flashcards'});
    await back.press('Enter');
    await page.waitForURL(base + disease);
    await flashcards.press('Enter');
    for (let i = 0; i < initial.length; i++) {
      // Wait for the card before asking which kind it is: count() does not wait.
      await page.locator('#kr-input').waitFor();
      // Most of these cards are turned over. Photo cards have a short answer, which is typed and marked by the site.
      if (await page.locator('#kr-form').count()) {
        await page.locator('#kr-input').fill(await page.locator('.kr-result .kr-answer').textContent());
        await page.locator('#kr-input').press('Enter');
        await page.locator('#kr-next').click();
        continue;
      }
      await page.locator('#kr-input').fill('my attempt');
      await page.getByRole('button', {name: 'Reveal answer'}).press('Enter');
      await page.getByRole('button', {name: 'I knew it', exact: true}).click();
    }
    await page.getByRole('link', {name: 'Back to review'}).click();
    await page.waitForURL(base + disease);

    await page.goto(base + '/human-biology/#catchup/f170/1.1.3');
    await follows(page.getByRole('heading', {name: 'Try it yourself'}), page.getByRole('heading', {name: 'Take home messages'}));
    await page.goto(base + '/alevel/#catchup-a7-dihybrid');
    await follows(page.locator('.al-scroll-section').last(), page.getByRole('heading', {name: 'Take home messages'}));
    await page.close();
  }
  console.log('Workbook journeys passed at 320 and 1280 px.');
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
