import {alevelSource} from './alevel-source.mjs';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { findQuestion } from './alevel-pairs-route-checks.mjs';

const source = alevelSource();
assert.match(source, /Reduced gene flow allows the \{gene pools\}.*complete \{reproductive\} isolation may develop/);
assert.match(source, /Geographical isolation reduces or prevents gene flow between the populations/);
assert.match(source, /Mutations, different selection pressures or genetic drift can contribute to divergence/);
assert.match(source, /A geographical barrier completely stops gene flow\. Put these stages of possible allopatric speciation in order/);
const {server, base} = await servePublic();
const system = !existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium');
const browser = await chromium.launch(system ? {executablePath:'/usr/bin/chromium'} : {});
try {
  for (const width of [320, 1280]) {
    const page = await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const question = page.locator('#qf legend').filter({hasText:'Some apple maggot flies'});
    await findQuestion(page, base + '/alevel/#lesson-a7-ctx7', question);
    const choices = page.locator('#qf input[type=radio]');
    assert.equal(await choices.count(), 4);
    const correct = page.locator('#qf label').filter({hasText:'Mating on different fruit at different times'}).locator('input[type=radio]');
    await correct.check();
    await page.locator('#act').click();
    await page.locator('#fb').waitFor({state:'visible'});
    assert.match(await page.locator('#fb').innerText(), /reduced gene flow allows divergence/i);
    assert.match(await page.locator('#fb').innerText(), /may eventually develop/i);
    assert.equal(await correct.isChecked(), true);
    assert.doesNotMatch(await page.locator('#fb').innerText(), /Not quite/);
    assert.deepEqual(errors, []);
    await page.close();
  }
  console.log('Topic 7 speciation precision and question feedback passed at 320 and 1280 px.');
} finally { await browser.close(); await new Promise(resolve => server.close(resolve)); }
