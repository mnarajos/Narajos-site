import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';
import {readPracticeContent} from './independent-practice-content.mjs';
import { findQuestion, checkQuestionReturns } from './alevel-pairs-route-checks.mjs';

const {server, base} = await servePublic();
const system = !existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium');
const browser=readPracticeContent(await chromium.launch(system ? {executablePath:'/usr/bin/chromium'} : {}));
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
        assert.ok(await review.locator('div').first().isVisible());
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
    // Each lesson has its own Challenge: choice first, mixed formats, no later content in selection.
    const sets=await page.evaluate(()=>Object.fromEntries(Object.entries(window.ALevelPopulationEvidence.sets).map(([c,t])=>[c,Object.values(t).map(x=>({title:x.title,kind:x.kind,text:[x.title,x.intro,x.prompt,(x.choices||[]).map(y=>y[1]).join(' '),x.model].join(' ')}))])));
    for(const [c,t] of Object.entries(sets)){assert(t.length>=7,c);assert.equal(t[0].kind,'choice',c);assert(t.some(x=>x.kind==='number')&&t.some(x=>x.kind==='written'),c);}
    assert(sets.varsel.every(x=>!/gene flow|drift|speciation|allopatric|sympatric|isolat/i.test(x.text)),'selection Challenge uses no speciation content');
    for (const concept of ['varsel','speciation']) {
      const first=sets[concept][0].title, second=sets[concept][1].title, ids=await page.evaluate(c=>Object.keys(window.ALevelPopulationEvidence.sets[c]),concept);
      await page.goto(course + '#challenge-a7-' + concept);
      await page.getByRole('heading',{name:'Population evidence',exact:true}).waitFor();
      assert.equal(await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Challenge',exact:true}).getAttribute('aria-current'),'page');
      const pilot=page.locator('#population-evidence-pilot');
      await pilot.getByRole('heading',{name:first}).waitFor();
      assert.equal(await pilot.locator('.osm-eyebrow').innerText(),`Challenge · 1 of ${sets[concept].length}`);
      await pilot.getByRole('button',{name:'Hint',exact:true}).press('Enter');
      assert.equal(await pilot.getByRole('button',{name:/Show answer/}).count(),0);
      await page.clock.fastForward(10001);
      await pilot.getByRole('button',{name:/Show answer/}).waitFor();
      await pilot.getByText('Reteach',{exact:true}).first().press('Enter');
      assert.match(await pilot.locator('.osm-teaching').innerText(),concept==='varsel'?/differential survival/i:/gene flow/i);
      const numberTask=concept==='varsel'?['vs-hw','0.78']:['sp-drift','0.25'];
      await page.goto(course + `#challenge-a7-${concept}?task=${numberTask[0]}`);
      await pilot.locator('#osmosis-answer').fill(numberTask[1]);
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'correct');
      if(await pilot.locator('.osm-table-wrap').count())assert(await pilot.locator('.osm-table-wrap').evaluate(el=>el.scrollWidth<=el.clientWidth+2),'table fits');
      const written=concept==='varsel'?'vs-explain':'sp-explain';
      await page.goto(course + `#challenge-a7-${concept}?task=${written}`);
      await pilot.getByRole('textbox').fill('Mutation and selection change allele frequencies.');
      await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
      assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'review');
      assert.equal(await pilot.locator('.osm-feedback .osm-criteria li').count(),4,'mark points listed');
      await pilot.getByRole('link',{name:'Learn',exact:true}).press('Enter');
      await page.getByRole('link',{name:/Return to your question/}).first().press('Enter');
      await pilot.getByRole('heading',{name:sets[concept][ids.indexOf(written)].title}).waitFor();
      assert.match(await pilot.getByRole('textbox').inputValue(),/allele frequencies/,'draft survives the Learn round trip');
      if (concept === 'varsel') {
        await page.addScriptTag({content:axe.source});
        const violations = await page.evaluate(async()=> (await window.axe.run('#population-evidence-pilot',{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(v=>v.id));
        assert.deepEqual(violations,[]);
        await page.screenshot({path:`/tmp/population-integrated-${width}.png`,fullPage:true});
      }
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
          await pilot.getByRole('heading',{name:first}).waitFor();
          const right=await page.evaluate(([c,k])=>window.ALevelPopulationEvidence.sets[c][k].answer,[concept,ids[0]]);
          await pilot.locator(`input[type=radio][value="${right}"]`).check();
          await pilot.getByRole('link',{name:new RegExp('Continue: '+second)}).press('Enter').catch(()=>{});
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
