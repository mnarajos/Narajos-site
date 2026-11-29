import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// Synthetic questions make each answer deterministic while exercising the real renderer and check handlers.
const fixtures = {
  mcq: {t:'mcq', q:'Choose a colour', opts:['Red','Blue'], a:0, why:'Red is the answer.'},
  multi: {t:'multi', q:'Choose two colours', opts:['Red','Blue','Green'], a:[0,1], n:2, why:'Red and blue.'},
  two: {t:'two', q:'Choose a colour', opts:['Red','Blue'], a:0, q2:'Choose a shape', opts2:['Circle','Square'], a2:0, why:'Red and circle.'},
  pick: {t:'pick', q:'Choose words', text:'Red blue circle square.', asks:[['Which colour?','red'],['Which shape?','circle']], why:'Red and circle.'},
  error: {t:'pick', err:true, q:'Spot the error', text:'Red blue.', asks:[['Which word is wrong?','red']], why:'Red is wrong.'},
  spot: {t:'tap', mode:'spot', fig:'voltmeterPlace', q:'Choose a position', pts:[[144,20],[311,93]], names:['A','B'], a:0, why:'A is the answer.'}
};
const {server, base} = await servePublic();
let browser;
try {
  const systemChromium = !existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium');
  browser = await chromium.launch({headless:true, ...(systemChromium ? {executablePath:'/usr/bin/chromium'} : {})});
  const context = await browser.newContext({viewport:{width:390,height:844}, hasTouch:true, reducedMotion:'reduce'});
  await context.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => { window.name = 'kstest'; });
  await page.goto(base + '/gcse/#lesson-b2-foodtests', {waitUntil:'domcontentloaded'});
  async function load(q) {
    await page.evaluate(q => window.__k.ev(`L.queue=[${JSON.stringify(q)}]; L.i=0; L.first=new Map(); L.retried=new Set(); L.phase="q"; showQ()`), q);
  }
  async function select(locator, method) {
    if (method === 'keyboard') await locator.press('Space');
    else if (method === 'touch') await locator.tap();
    else await locator.click();
    // The old answer-dependent timer fired after 140 ms.
    await page.waitForTimeout(250);
    assert.equal(await page.locator('#fb').isHidden(), true, 'selection must not reveal feedback');
    assert.equal(await page.locator('#act').innerText(), 'Check');
  }
  async function check(method) {
    if (method === 'keyboard') await page.locator('#act').press('Enter');
    else if (method === 'touch') await page.locator('#act').tap();
    else await page.locator('#act').click();
  }
  for (const method of ['pointer','touch','keyboard']) {
    for (const right of [true,false]) {
      for (const [kind, fixture] of Object.entries(fixtures)) {
        await load(fixture);
        const idx = right ? 0 : 1;
        if (kind === 'spot') {
          const target = page.locator(`.tgt[data-k="${idx}"]`);
          await select(target, method);
          assert.equal(await target.getAttribute('aria-pressed'), 'true');
          assert.equal(await page.locator('.tgt.right, .tgt.wrong').count(), 0);
          await check(method);
        } else if (kind === 'pick' || kind === 'error') {
          const word = page.locator(`.tok[data-w="${right ? 'red' : 'blue'}"]`);
          await select(word, method);
          assert.equal(await word.getAttribute('aria-pressed'), 'true');
          assert.equal(await page.locator('#pkr p').count(), 0, `${kind}: selection must not mark a part`);
          await check(method);
          if (kind === 'pick') {
            assert.equal(await page.locator('#pkr p').count(), 1);
            const shape = page.locator(`.tok[data-w="${right ? 'circle' : 'square'}"]`);
            await select(shape, method);
            assert.equal(await shape.getAttribute('aria-pressed'), 'true');
            assert.equal(await page.locator('#pkr p').count(), 1);
            await check(method);
          }
        } else {
          const first = page.locator(`${kind === 'two' ? '#p1 ' : ''}input[name=a][value="${idx}"]`);
          await select(first, method);
          assert.equal(await first.isChecked(), true);
          assert.equal(await page.locator('.opt.right, .opt.wrong, .opt.missed').count(), 0);
          if (kind === 'multi') {
            await select(page.locator(`input[name=a][value="${right ? 1 : 2}"]`), method);
            assert.equal(await page.locator('.opt.right, .opt.wrong, .opt.missed').count(), 0);
          }
          if (kind === 'two') assert.equal(await page.locator('#p2').isHidden(), true);
          await check(method);
          if (kind === 'two') {
            assert.equal(await page.locator('#p2').isVisible(), true);
            const second = page.locator(`#p2 input[name=b][value="${idx}"]`);
            await select(second, method);
            assert.equal(await second.isChecked(), true);
            assert.equal(await page.locator('#p2 .opt.right, #p2 .opt.wrong').count(), 0);
            await check(method);
          }
        }
        assert.equal(await page.locator('#fb').isVisible(), true, `${kind}, ${method}, ${right}: Check should show feedback`);
        assert.equal(await page.locator('#fb').evaluate(el => el.classList.contains('good')), right, `${kind}, ${method}: feedback outcome`);
      }
    }
  }
  assert.deepEqual(errors, []);
  console.log('GCSE selection: correct and incorrect answers wait for Check across mouse, touch and keyboard.');
  await context.close();
} finally {
  await browser?.close();
  server.close();
}
