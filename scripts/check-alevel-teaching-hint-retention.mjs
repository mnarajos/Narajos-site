import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const {server, base} = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
try {
  for (const width of [320, 1280]) {
    for (const when of ['before', 'after']) for (const [id, kind] of [['genterms', 'choice'], ['micro', 'number']]) {
      const page = await browser.newPage({viewport:{width,height:900}, reducedMotion:'reduce'});
      await page.clock.install();
      await page.goto(`${base}/alevel/#${kind === "choice" ? "catchup-a7" : "exam-a2"}${kind === "choice" ? "-" : ""}${id}`);
      const choiceAnswer = kind === 'choice' ? await page.evaluate(() => window.ALevelTeachingFamilies.a7mono.checks[0].answer) : null;
      const wrongChoice = choiceAnswer === 0 ? 1 : 0;
      await page.getByRole('button',{name:'Start step by step'}).press('Enter');
      if (when === 'after') await page.getByRole('button',{name:'Hint',exact:true}).press('Enter');
      if (kind === 'choice') await page.locator('input[name="step-answer"][value="'+wrongChoice+'"]').check();
      else await page.locator('input[name=number]').fill('999');
      if (when === 'before') await page.getByRole('button',{name:'Hint',exact:true}).press('Enter');
      const checkResponse = async () => {
        if (kind === 'choice') assert(await page.locator('input[name="step-answer"][value="'+wrongChoice+'"]').isChecked());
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
      if (kind === 'choice') await page.locator('input[name="step-answer"][value="'+choiceAnswer+'"]').check();
      else await page.locator('input[name=number]').fill('1000');
      await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
      assert.match(await page.locator('.al-step-check [role=status]').innerText(), /correct|well done|great|excellent|nice|brilliant|good|right|spot on|academic weapon/i);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+2));
      await page.close();
    }
    // The square builder persists its own drafts; preserve that behaviour around Hint.
    const squarePage = await browser.newPage({viewport:{width,height:900}, reducedMotion:'reduce'});
    const squareErrors = [];
    squarePage.on('pageerror', error => squareErrors.push(error.message));
    await squarePage.goto(`${base}/alevel/#catchup-a7-genterms`);
    const squareStep = await squarePage.evaluate(() => (window.ALevelTeachingFamilies.a7mono?.checks || []).findIndex(check => check.kind === 'square'));
    assert(squareStep >= 0, "Current monohybrid lesson must include its square check");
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
      while ((await picks.nth(1).innerText()).trim() !== 'Tt') await picks.nth(1).press('Enter');
      await squarePage.reload();
      assert.equal((await picks.nth(1).innerText()).trim(), 'Tt');
      assert.equal((await picks.first().innerText()).trim(), 'TT');
      await host.getByRole('button',{name:'Next step'}).press('Enter');
      await host.getByRole('button',{name:'Previous step'}).press('Enter');
      assert.equal((await picks.first().innerText()).trim(), 'TT');
      assert.equal((await picks.nth(1).innerText()).trim(), 'Tt');
      const want = ['TT','Tt','Tt','tt'];
      for (let i=0; i<want.length; i++) while ((await picks.nth(i).innerText()).trim() !== want[i]) await picks.nth(i).press('Enter');
      await box.getByRole('button',{name:'Check',exact:true}).press('Enter');
      assert.match(await box.innerText(), /Each box joins/);
      assert.deepEqual(squareErrors, []);
      assert(await squarePage.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+2));
    }
    await squarePage.close();
  }
  console.log('Teaching checks retain choice/number drafts before and after Hint, and square drafts, through reload and step returns at 320/1280px.');
} finally { await browser.close(); await new Promise(resolve=>server.close(resolve)); }
