import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const {server, base} = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
try {
  for (const width of [320, 1280]) {
    for (const [id, kind] of [['mitindex', 'choice'], ['micro', 'number']]) {
      const page = await browser.newPage({viewport:{width,height:900}, reducedMotion:'reduce'});
      await page.clock.install();
      await page.goto(`${base}/alevel/#catchup-a2-${id}`);
      await page.getByRole('button',{name:'Start step by step'}).press('Enter');
      if (kind === 'choice') await page.getByRole('radio',{name:'Anaphase',exact:true}).check();
      else await page.locator('input[name=number]').fill('999');
      await page.getByRole('button',{name:'Hint',exact:true}).press('Enter');
      const checkResponse = async () => {
        if (kind === 'choice') assert(await page.getByRole('radio',{name:'Anaphase',exact:true}).isChecked());
        else assert.equal(await page.locator('input[name=number]').inputValue(),'999');
      };
      await checkResponse();
      await page.reload();
      await checkResponse();
      assert.equal(await page.getByRole('button',{name:'Show answer'}).isVisible(),false);
      await page.clock.fastForward(10001);
      assert(await page.getByRole('button',{name:'Show answer'}).isVisible());
      await page.getByRole('button',{name:'Next step'}).press('Enter');
      await page.getByRole('button',{name:'Previous step'}).press('Enter');
      await checkResponse();
      if (kind === 'choice') await page.getByRole('radio',{name:'Metaphase',exact:true}).check();
      else await page.locator('input[name=number]').fill('1000');
      await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
      assert.match(await page.locator('.al-step-check [role=status]').innerText(), /correct|well done|great|excellent|nice|brilliant|good|right/i);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+2));
      await page.close();
    }
    // Main added a square check after this draft began. Exercise it when present;
    // older bases can still run the choice/number checks before integration.
    const squarePage = await browser.newPage({viewport:{width,height:900}, reducedMotion:'reduce'});
    const squareErrors = [];
    squarePage.on('pageerror', error => squareErrors.push(error.message));
    await squarePage.goto(`${base}/alevel/#catchup-a7-genterms`);
    const squareStep = await squarePage.evaluate(() => (window.ALevelTeachingFamilies.a7mono?.checks || []).findIndex(check => check.kind === 'square'));
    if (squareStep >= 0) {
      const host = squarePage.locator('.al-catchup-journey');
      await host.getByRole('button',{name:/^(See worked example|Start step by step)$/}).press('Enter');
      for (let i=0; i<squareStep; i++) await host.getByRole('button',{name:'Next step'}).press('Enter');
      const box = host.locator('.al-step-check'), picks = box.locator('.gen-pick');
      await picks.first().press('Enter');
      assert.equal((await picks.first().innerText()).trim(), 'TT');
      await box.getByRole('button',{name:'Hint',exact:true}).press('Enter');
      assert.match(await box.innerText(), /Clue.*one allele from the column/s);
      assert.equal((await picks.first().innerText()).trim(), 'TT');
      await squarePage.reload();
      assert.equal((await picks.first().innerText()).trim(), 'TT');
      await host.getByRole('button',{name:'Next step'}).press('Enter');
      await host.getByRole('button',{name:'Previous step'}).press('Enter');
      assert.equal((await picks.first().innerText()).trim(), 'TT');
      const want = ['TT','Tt','Tt','tt'];
      for (let i=0; i<want.length; i++) while ((await picks.nth(i).innerText()).trim() !== want[i]) await picks.nth(i).press('Enter');
      await box.getByRole('button',{name:'Check',exact:true}).press('Enter');
      assert.match(await box.innerText(), /Each box joins/);
      assert.deepEqual(squareErrors, []);
      assert(await squarePage.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+2));
    } else console.log(`No square check on this base at ${width}px; square compatibility not exercised.`);
    await squarePage.close();
  }
  console.log('Teaching hints preserve unsubmitted choices and numeric drafts at 320 and 1280 px.');
} finally { await browser.close(); await new Promise(resolve=>server.close(resolve)); }
