import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
// After the content is enlarged the page takes a moment to lay out again: read at once, it was 16 px too wide
// in 14 of 30 local tries and right in all 30 from 80 ms on (23 December 2026). So wait for the page to fit,
// for up to 2 s, before judging it. A page that really overflows still fails.
const settlesWithinPage=page=>page.waitForFunction(()=>document.documentElement.scrollWidth<=innerWidth+2,null,{timeout:2000}).then(()=>true,()=>false);
const browser=await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
try {
  for(const width of [320,390,1280]) {
    const page=await browser.newPage({viewport:{width,height:850}});
    await page.goto(base+'/human-biology/#challenge/f171/4.2.1');
    await page.locator('.k-question-view').waitFor();
    await page.evaluate(() => {
      const key='narajos-human-challenge-v2-session', old=JSON.parse(localStorage.getItem(key));
      const id='p-health-screening-diagnostic';
      localStorage.setItem(key,JSON.stringify({...old,queue:[id],index:0,answers:{[id]:{assessmentRevision:1,optionOrder:[3,1,0,2]}},first:{},outcomes:{},retries:{},hintsUsed:{}}));
    });
    await page.reload();
    const choices=page.getByRole('radio');
    await choices.first().waitFor();
    await choices.first().focus();
    await page.keyboard.press('Space');
    assert(await choices.first().isChecked());
    await page.locator('[data-k-action="check"]').press('Enter');
    assert(await page.locator('[data-feedback-heading]').isVisible());
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`Human Biology overflow at ${width}px`);
    if(width===390) {
      await page.evaluate(()=>document.body.style.zoom='2');
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Human Biology overflow with enlarged content');
    }
    await page.close();
  }
  const lesson=await browser.newPage({viewport:{width:320,height:850}});
  for (const width of [320,390,1280]) {
    await lesson.setViewportSize({width,height:850});
    await lesson.goto(base+'/science-catch-up/lesson/?topic=amylase-endpoint&year=10');
    const preparation=lesson.locator('svg[aria-label*="Equal volumes of amylase and starch"]');
    assert.equal(await lesson.locator('#catchup-evidence').locator(preparation).count(),1,'Show the worked diagram once on the page');
    assert.equal(await lesson.locator('.school-worked-example').locator(preparation).count(),1,'Keep the diagram with its worked explanation');
    assert(await lesson.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
    for (const [topic,fragment] of [
      ['ruler-drop','In the illustrative trials, person A catches'],
      ['reacting-masses','Six magnesium atoms react with three'],
      ['temperature-evidence','Both methods start at twenty degrees'],
      ['spring-evidence','A spring measures eight centimetres'],
      ['trolley-evidence','In trial A, two equal slotted masses'],
      ['infrared-evidence','A detector faces one surface of a hot-water cube'],
      ['wave-measurement','A simplified top view of a ripple tank'],
      ['domestic-electricity','A qualitative alternating-potential-difference graph'],
      ['national-grid','The worked example transmits 24 kilowatts'],
      ['current-potential-difference','As potential difference rises, current increases'],
      ['vaccine-memory','A simplified Y-shaped antibody'],
      ['solution-concentration','The worked example gives sample A a concentration'],
      ['plant-transport','Water evaporates from moist leaf cells']
    ]) {
      const year=['spring-evidence','trolley-evidence','infrared-evidence','wave-measurement'].includes(topic) ? 11 : 10;
      await lesson.goto(base+`/science-catch-up/lesson/?topic=${topic}&year=${year}`);
      const diagram=lesson.locator(`svg[aria-label*="${fragment}"]`);
      const visualEvidence=['domestic-electricity','national-grid','current-potential-difference','vaccine-memory'].includes(topic);
      const evidence=visualEvidence ? '#catchup-evidence svg[role="img"]' : '#catchup-evidence table';
      assert(await lesson.locator(evidence).count()>0,`${topic}: retain the opening evidence`);
      assert.equal(await lesson.locator('#catchup-evidence').locator(diagram).count(),1,`${topic}: show the worked figure once`);
      assert.equal(await lesson.locator('.school-worked-example, .school-step-notes').locator(diagram).count(),1,`${topic}: keep the worked figure with its explanation`);
      assert(await lesson.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`${topic}: page overflow at ${width}px`);
      if (topic==='wave-measurement' && width===320) {
        const lines=await lesson.locator('.school-wave-evidence th').last().evaluate(th=>{
          const range=document.createRange();range.selectNodeContents(th);return range.getClientRects().length;
        });
        assert.equal(lines,1,'Keep the Reading heading on one line at 320px');
      }
      if (topic==='wave-measurement' && width===390) {
        await lesson.evaluate(()=>document.body.style.zoom='2');
        assert(await settlesWithinPage(lesson),'Wave lesson overflows with enlarged content');
        await lesson.evaluate(()=>document.body.style.zoom='');
      }
    }
  }
  // Short headings should remain whole without forcing the page sideways.
  for (const [topic, year, heading] of [
    ['solution-concentration',10,'Sample'], ['ruler-drop',10,'Participant'],
    ['trolley-evidence',11,'Acceleration'], ['plant-transport',10,'Destination']
  ]) {
    for (const width of [320,390,1280]) {
      await lesson.setViewportSize({width,height:850});
      await lesson.goto(base+`/science-catch-up/lesson/?topic=${topic}&year=${year}`);
      const cell=lesson.locator('#catchup-evidence th').filter({hasText:heading}).first();
      const split=await cell.evaluate((el,word)=>{
        const node=el.firstChild, start=node.textContent.indexOf(word), range=document.createRange();
        range.setStart(node,start); range.setEnd(node,start+word.length);
        return range.getClientRects().length;
      },heading);
      assert.equal(split,1,`${topic}: ${heading} should not break within a word at ${width}px`);
      assert(await lesson.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`${topic}: page overflow at ${width}px`);
      if(width===320) {
        await lesson.evaluate(()=>document.body.style.zoom='2');
        const region=lesson.locator('#catchup-evidence .writing-data').first();
        assert(await region.evaluate(el=>el.scrollWidth>el.clientWidth),'Enlarged table should scroll locally');
        await region.focus();
        await lesson.keyboard.press('ArrowRight');
        await lesson.waitForFunction(el=>el.scrollLeft>0,await region.elementHandle(),{timeout:2000});
        assert(await settlesWithinPage(lesson),`${topic}: page overflow at enlarged text`);
      }
    }
  }
  await lesson.goto(base+'/alevel/chromatography/');
  await lesson.setViewportSize({width:320,height:850});
  await lesson.evaluate(()=>document.querySelectorAll('details').forEach(el=>el.open=true));
  const setup=lesson.getByRole('columnheader',{name:'Set-up'});
  assert.equal(await setup.evaluate(el=>{const r=document.createRange();r.selectNodeContents(el);return r.getClientRects().length}),1,'Keep Set-up on one line');
  await lesson.close();
  console.log('Instructional layout checks passed.');
} finally {await browser.close();server.close();}
