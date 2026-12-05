import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';
import { findQuestion, checkQuestionReturns } from './alevel-pairs-route-checks.mjs';

const {server, base} = await servePublic();
const system = !existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium');
const browser = await chromium.launch(system ? {executablePath:'/usr/bin/chromium'} : {});
try {
  for (const width of [320,1280]) {
    const page = await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.clock.install();
    for (const [route,count] of [['independent-practice/population-evidence/',8]]) {
      await page.goto(`${base}/alevel/${route}`);
      assert.match(await page.locator('main').innerText(), /simulated/i);
      assert.equal(await page.locator('main details').count(),count);
      for (const review of await page.locator('main details').all()) {
        assert.equal(await review.getAttribute('open'),null);
        await review.locator('summary').focus();
        await page.keyboard.press('Enter');
        assert.notEqual(await review.getAttribute('open'),null);
        assert.ok(await review.locator('div').isVisible());
        await page.keyboard.press('Enter');
        assert.equal(await review.getAttribute('open'),null);
      }
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
      assert.equal(overflow,false,`Unexpected horizontal page overflow at ${width}`);
      await page.screenshot({path:`/tmp/population-${route.startsWith('challenge')?'challenge':'practice'}-${width}.png`,fullPage:true});
    }
    await page.goto(`${base}/alevel/challenge/population-evidence/`);
    await page.waitForURL('**/#challenge-a7-varsel');
    await page.goto(`${base}/alevel/independent-practice/population-evidence/`);
    for (const [hash, expected] of [['#catchup-a7-varsel',/selection/i],['#catchup-a7-speciation',/speciation/i],['#exam-hardy',/Hardy/i],['#practical-12',/practical|sampling|fieldwork/i],['#practice-mrr',/recapture/i]]) {
      await page.locator(`a[href="/alevel/${hash}"]`).click();
      await page.locator('main h1').first().waitFor();
      assert.match(await page.locator('main h1').first().innerText(),expected);
      await page.goBack();
      await page.locator('h1').filter({hasText:'Population change and evidence'}).waitFor();
    }
    const course = `${base}/alevel/`;
    await page.goto(course + '#topic-a7');
    assert.equal(await page.locator('a[href="#challenge-a7-varsel"]').count(), 1);
    assert.equal(await page.locator('a[href="#challenge-a7-speciation"]').count(), 1);
    for (const concept of ['varsel','speciation']) {
      await page.goto(course + '#challenge-a7-' + concept);
      await page.getByRole('heading',{name:'Population evidence',exact:true}).waitFor();
      assert.equal(await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Challenge',exact:true}).getAttribute('aria-current'),'page');
      const pilot=page.locator('#population-evidence-pilot');
      await pilot.getByRole('heading',{name:'Read the evidence'}).waitFor();
      const answer=pilot.getByLabel(/Calculate the change in frequency/);
      await answer.fill('The frequencies differ; selection and drift are both possible.');
      await pilot.getByRole('button',{name:'Hint',exact:true}).press('Enter');
      assert.equal(await pilot.getByRole('button',{name:/Help \(shows answer explanation\)/}).count(),0);
      await page.clock.fastForward(10001);
      await pilot.getByRole('button',{name:/Help \(shows answer explanation\)/}).press('Enter');
      assert.match(await pilot.locator('.osm-hints').innerText(),/0.10/);
      await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
      assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'review');
      await pilot.getByText('Reteach',{exact:true}).first().press('Enter');
      assert.match(await pilot.locator('.osm-teaching').innerText(),/drift is chance/i);
      await pilot.getByRole('link',{name:/Continue: Evaluate a claim/}).press('Enter');
      await pilot.getByRole('heading',{name:'Evaluate a claim'}).waitFor();
      await pilot.getByText('Reteach',{exact:true}).first().press('Enter');
      assert.match(await pilot.locator('.osm-teaching').innerText(),/sampling.*migration/is);
      await pilot.getByLabel(/student concludes/).fill('Sampling variation and migration may contribute.');
      await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
      await pilot.getByRole('link',{name:/Continue: Choose evidence/}).press('Enter');
      await pilot.getByRole('heading',{name:'Choose evidence'}).waitFor();
      await pilot.getByText('Reteach',{exact:true}).first().press('Enter');
      assert.match(await pilot.locator('.osm-teaching').innerText(),/independent replicates/i);
      await pilot.getByRole('link',{name:/Back: Evaluate a claim/}).press('Enter');
      assert.match(await pilot.getByLabel(/student concludes/).inputValue(),/migration/);
      await pilot.getByRole('link',{name:/Back: Read the evidence/}).press('Enter');
      assert.match(await answer.inputValue(),/selection and drift/);
      assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'review');
      await pilot.getByRole('link',{name:'Learn',exact:true}).press('Enter');
      await page.getByRole('link',{name:/Return to your question/}).first().press('Enter');
      await pilot.getByRole('heading',{name:'Read the evidence'}).waitFor();
      assert.match(await answer.inputValue(),/selection and drift/);
      assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'review');
      if (concept === 'varsel') {
        await page.addScriptTag({content:axe.source});
        const violations = await page.evaluate(async()=> (await window.axe.run('#population-evidence-pilot',{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id));
        assert.deepEqual(violations,[]);
      }
      if (concept === 'varsel') await page.screenshot({path:`/tmp/population-integrated-${width}.png`,fullPage:true});
      await page.goto(course + '#topic-a7');
      await page.evaluate(()=>sessionStorage.clear());
      await page.reload();
      const question=page.locator('#qf input[type=radio]');
      await findQuestion(page,course + '#lesson-a7-' + concept,question.first());
      await checkQuestionReturns(page,{
        answer:()=>page.locator('#qf input[type=radio]').first().check(),
        readAnswer:()=>page.locator('#qf input[type=radio]:checked').inputValue(),
        detours:[async()=>{
          await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Challenge',exact:true}).click();
          await page.getByRole('heading',{name:'Population evidence',exact:true}).waitFor();
          await pilot.getByLabel(/Calculate the change in frequency/).fill('Population evidence can have multiple explanations.');
          await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
          await pilot.getByRole('link',{name:'Learn',exact:true}).press('Enter');
          await page.locator('a[href=\"#challenge-a7-' + concept + '?task=challenge-pattern\"]').first().press('Enter');
          await pilot.getByRole('heading',{name:'Read the evidence'}).waitFor();
          assert.match(await pilot.getByLabel(/Calculate the change in frequency/).inputValue(),/multiple explanations/);
          await pilot.getByRole('link',{name:/Continue: Evaluate a claim/}).press('Enter');
          await page.getByRole('link',{name:'Return to your question',exact:true}).click();
          await page.waitForURL('**/#lesson-a7-' + concept);
        }]
      });
    }
    assert.deepEqual(errors,[]);
    await page.close();
  }
  assert.ok(Math.abs(2 * .32 * .68 - .4352) < 1e-10);
  assert.equal(56/80, .7);
  assert.equal(40/80, .5);
  for (const [before,after,difference] of [[20,32,12],[18,30,12],[22,34,12],[20,34,14],[20,10,-10],[20,20,0],[15,25,10],[17,25,8],[19,10,-9]]) assert.equal(after-before,difference);
  assert.equal((32-20)/20, .6);
  console.log('Population evidence practice, calculations, links and challenge passed at 320 and 1280 px.');
} finally {await browser.close(); await new Promise(resolve=>server.close(resolve));}
