import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { waitForGood } from './alevel-test-waits.mjs';

const ids=['sav','insects','fish','leafgas','lungs','ventilation','lungdata','dissect','digestion','absorption','haemo','bohr','circulation','heart','vessels','cvd','bwater'];
const {server,base}=await servePublic();
const browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
const app=base+'/alevel/';
try {
  const page=await browser.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(app+'#topic-a3');
  const rendered=await page.locator('a.lesson-row-title[href^="#catchup-a3-"]').evaluateAll(links=>links.map(a=>a.getAttribute('href').slice('#catchup-a3-'.length)).filter(id=>!/^(traps|ctx)\d$/.test(id)).sort());
  assert.deepEqual(rendered,[...ids].sort(),'all Topic 3 mappings are covered');
  assert(await page.locator('.stage').filter({has:page.getByRole('heading',{name:'Mixed revision'})}).locator('a[href="#lesson-a3-ctx3"]').count()>0,'mixed context remains in topic revision');
  await page.goto(app+'#lesson-a3-ctx3');
  assert(await page.locator('#qf, #go').count(),'mixed context direct URL remains available');
  await page.goto(app+'#topic-a3');
  for(const id of ids){
    const learn='#catchup-a3-'+id,revise='#lesson-a3-'+id;
    const card=page.locator('.concept').filter({has:page.locator(`h3 a[href="${learn}"]`)});
    await card.waitFor({state:'attached'});
    assert.equal(await card.count(),1,`${id}: card`);
    await card.locator('h3 a').waitFor({state:'attached'});
    const title=(await card.locator('h3 a').textContent()).trim();
    assert.equal(await card.locator(`a.lesson-row-title[href="${learn}"]`).count(),1,`${id}: Learn`);
    assert.equal(await card.locator(`a.lesson-row-revise[href="${revise}"]`).count(),1,`${id}: Revise`);
    await page.goto(app+learn);
    await page.getByRole('heading',{name:title,level:1,exact:true}).waitFor();
    assert.equal((await page.locator('main h1').first().innerText()).trim(),title,`${id}: teaching title`);
    assert((await page.locator('main').innerText()).length>120,`${id}: teaching content`);
    await page.goto(app+revise);
    assert(await page.locator('#qf, #go').count(),`${id}: direct question entry`);
    await page.goto(app+'#topic-a3');
  }
  for(const id of ['xylem','phloem']){
    const card=page.locator('.concept').filter({has:page.locator(`a.lesson-row-revise[href="#lesson-a3-${id}"]`)});
    assert.equal(await card.count(),1,`${id}: card`);
    assert.equal(await card.locator(`h3 a[href="#plant-transport?route=learn&task=learn-${id}"]`).count(),1,`${id}: title`);
    await page.goto(app+`#plant-transport?route=learn&task=learn-${id}`);
    await page.locator('#plant-transport-pilot #osm-task-heading').waitFor();
    await page.goto(app+`#catchup-a3-${id}`);
    assert((await page.locator('main').innerText()).length>120,`${id}: legacy teaching`);
    await page.goto(app+`#lesson-a3-${id}`);
    assert(await page.locator('#qf, #go').count(),`${id}: direct questions`);
    await page.goto(app+'#topic-a3');
  }
  assert.equal(await page.locator('.topic-exam-technique a[href="#lesson-a3-pass3"], .topic-exam-technique a[href="#lesson-a3-pass3b"]').count(),0,'passages have no duplicate Exam technique rows');
  assert.equal(await page.locator('.topic-challenge-activities a[href="#lesson-a3-pass3"]').count(),1,'geese are a Topic Challenge activity');
  assert.equal(await page.locator('a.lesson-icon[href="#lesson-a3-pass3b"]').count(),1,'aphid passage is a named phloem Challenge activity');
  for(const [id,title] of [['pass3','geese'],['pass3b','aphid']]){
    await page.goto(app+'#lesson-a3-'+id);
    assert.match(await page.locator('#psg summary').innerText(),new RegExp(title,'i'),`${id}: old URL opens maintained content`);
  }
  await page.goto(app+'#topic-a3');
  assert.deepEqual(errors,[]);
  await page.close();

  // The dissection-specific breadcrumb does not alter other RP5 entry points.
  const direct=await browser.newPage();
  await direct.goto(app+'#practical-5');
  assert.equal((await direct.locator('main .crumb a').first().innerText()).trim(),'← All required practicals');
  assert.equal(await direct.locator('main .crumb a').first().getAttribute('href'),'#practicals');
  await direct.close();
  const fromTopic=await browser.newPage();
  await fromTopic.goto(app+'#topic-a3');
  await fromTopic.locator('a[href="#practical-5"]').first().press('Enter');
  await fromTopic.locator('#rp-activity').waitFor();
  assert.equal((await fromTopic.locator('main .crumb a').first().innerText()).trim(),'← Back to topic');
  assert.equal(await fromTopic.locator('main .crumb a').first().getAttribute('href'),'#topic-a3');
  await fromTopic.close();

  for(const viewport of [{width:1280,height:900},{width:375,height:812}]){
    const p=await browser.newPage({viewport,reducedMotion:'reduce'});
    await p.goto(app+'#topic-a3');
    await p.locator('h3 a[href="#catchup-a3-sav"]').press('Enter');
    await p.locator('main h1').filter({hasText:/surface area/i}).waitFor();
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Learn reflows');
    await p.getByRole('link',{name:'Revise',exact:true}).press('Enter');
    const answer=p.getByText('They have a small surface area to volume ratio',{exact:true}).locator('..').locator('input');
    await answer.focus();await p.keyboard.press('Space');
    await p.getByRole('link',{name:'Learn',exact:true}).press('Enter');
    await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
    await p.locator('#qf').waitFor();
    assert(await answer.isChecked(),'Learn return restores draft');
    await p.locator('#act').press('Enter');
    await p.locator('#fb').waitFor({state:'visible'});
    const feedback=await p.locator('#fb').innerText();
    await p.locator('#act').press('Enter');
    await p.locator('#qback').press('Enter');
    assert(await answer.isChecked(),'Back restores response');
    assert.equal(await p.locator('#fb').innerText(),feedback,'Back restores feedback');
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Revise reflows');

    for(const [id, path, section, review, feedback, returnLabel] of [
      ['fish','haemoglobin-evidence','fish-exchange',['#q9'],/The difference is 3 kPa at each position/,'Gas exchange in fish'],
      ['heart','heart-dissection-evidence','function',['#q4','#q5'],/Rising ventricular pressure above atrial pressure/,'The heart and the cardiac cycle']
    ]){
      await p.goto(app+'#catchup-a3-'+id);
      const target=app+'independent-practice/'+path+'/#'+section;
      await p.locator('.lesson-more a[href="/alevel/independent-practice/'+path+'/#'+section+'"]').press('Enter');
      await p.waitForURL(target);
      const practice=p.locator('article#'+section);
      const answer=practice.locator(review[0]).getByRole('button',{name:"I've written my answer",exact:true});
      await answer.waitFor();
      await p.waitForFunction(id=>{
        const heading=document.getElementById(id)?.querySelector('h2');
        if(!heading)return false;
        const bounds=heading.getBoundingClientRect();
        return bounds.top>=0&&bounds.bottom<=innerHeight;
      },section);
      for(const [i,q] of review.entries()){
        if(i)await practice.locator(review[i-1]).getByRole('button',{name:/^Continue to Q/}).press('Enter');
        await practice.locator(q).getByRole('button',{name:"I've written my answer",exact:true}).press('Enter');
      }
      await practice.getByText(feedback).waitFor();
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Linked assignment reflows');
      await p.screenshot({path:`/tmp/narajos-exchange-bookwork-${id}-${await p.evaluate(()=>innerWidth)}.png`});
      await practice.getByRole('link',{name:returnLabel,exact:true}).press('Enter');
      await p.waitForURL(app+'#catchup-a3-'+id);
    }

    await p.goto(app+'#lesson-a3-circulation?task=ventricle-pressure');
    await p.locator('#qf legend').filter({hasText:'pressure is higher in the left ventricle'}).waitFor();
    const reverse=p.getByRole('radio',{name:'Some blood flows from the right ventricle to the left ventricle',exact:true});
    await reverse.press('Space');
    await p.locator('#act').press('Enter');
    assert.match(await p.locator('#fb').innerText(),/flow through the opening is from left to right/);
    await p.getByRole('button',{name:'Try again',exact:true}).press('Enter');
    const downGradient=p.getByRole('radio',{name:'Some blood flows from the left ventricle to the right ventricle',exact:true});
    await downGradient.press('Space');
    await p.locator('#act').press('Enter');
    await waitForGood(p,30000);
    assert.match(await p.locator('#fb').innerText(),/extra blood through the lungs/);
    await p.goto(app+'#catchup-a3-circulation');
    await p.getByText(/from the higher-pressure ventricle to the lower-pressure one/).waitFor();

    // Both legacy plant banks open their matching Learn pilot task and preserve the draft.
    for(const id of ['xylem','phloem']){
      await p.goto(app+`#lesson-a3-${id}`);
      await p.evaluate(() => {window.testOutcomes=[];if(!window.testRecording){window.testRecording=true;const original=window.NarajosAssessment.recordLessonAnswer;window.NarajosAssessment.recordLessonAnswer=function(...args){window.testOutcomes.push(args[2]);return original.apply(this,args);};}});
      const field=p.getByText(id==='xylem'?'Xylem':'Phloem',{exact:true}).locator('..').locator('input');
      await field.focus();await p.keyboard.press('Space');
      await p.getByRole('link',{name:'Learn',exact:true}).press('Enter');
      await p.locator('#plant-transport-pilot #osm-task-heading').waitFor();
      assert.match(p.url(),new RegExp(`task=learn-${id}`));
      await p.locator('#plant-transport-pilot').getByRole('link',{name:'Revise',exact:true}).press('Enter');
      await p.waitForURL(/#plant-transport\?route=revise/);
      await p.locator('#plant-transport-pilot .osm-routes [aria-current="page"]').filter({hasText:'Revise'}).waitFor();
      await p.getByRole('link',{name:'Return to your topic question',exact:true}).press('Enter');
      await p.waitForURL(new RegExp(`#lesson-a3-${id}$`));
      await p.locator('#qf').waitFor();
      assert(await field.isChecked(),`${id}: pilot return preserves draft`);
      await p.getByRole('link',{name:'Reteach',exact:true}).press('Enter');
      await p.getByRole('link',{name:'Return to your question',exact:true}).waitFor();
      await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
      await p.locator('#qf').waitFor();
      assert(await field.isChecked(),`${id}: recap return preserves draft`);
      await p.locator('#act').press('Enter');
      assert.deepEqual(await p.evaluate(()=>window.testOutcomes),['supported'],`${id}: teaching records support`);
    }
    // RP5 remains linked from dissection teaching and returns to the original question.
    await p.goto(app+'#lesson-a3-dissect');
    await p.locator("#qf").waitFor();
    const scalpel=p.getByText('Scalpel',{exact:true}).locator('..').locator('input');
    await scalpel.focus();await p.keyboard.press('Space');
    const dissectionQuestion=await p.locator('#qf legend').innerText();
    await p.locator('#act').press('Enter');
    await p.locator('#fb').waitFor({state:'visible'});
    const dissectionFeedback=await p.locator('#fb').innerText();
    await p.getByRole('link',{name:'Learn',exact:true}).press('Enter');
    await p.getByRole('link',{name:'Return to your question',exact:true}).waitFor();
    await p.getByRole('navigation',{name:'More for this lesson'}).getByRole('link',{name:/^Required practical \d+$/}).press('Enter');
    await p.locator('#rp-activity').waitFor();
    const backToLearn=p.getByRole('link',{name:/Back to Learn/});
    assert(await backToLearn.isVisible(),'RP5 offers visible Back to Learn');
    await backToLearn.press('Enter');
    await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
    await p.locator('#qf').waitFor();
    assert.equal(await p.locator('#qf legend').innerText(),dissectionQuestion,'RP5 restores the same question');
    assert(await scalpel.isChecked(),'RP5 restores checked response');
    assert.equal(await p.locator('#fb').innerText(),dissectionFeedback,'RP5 restores feedback');

    // The pilot remains directly accessible and keeps its own task and draft.
    await p.goto(app+'#plant-transport?route=revise&task=revise-cohesion');
    const plant=p.locator('#plant-transport-pilot');
    const radio=plant.getByRole('radio',{name:'ATP bonds joining adjacent water molecules'});
    await radio.focus();await p.keyboard.press('Space');
    await plant.locator('.osm-teaching').getByRole('link',{name:'Reteach',exact:true}).press('Enter');
    await plant.getByRole('heading',{name:'Explain the transpiration pull'}).waitFor();
    await plant.getByRole('link',{name:'Return to question',exact:true}).press('Enter');
    assert(await radio.isChecked(),'plant pilot return preserves its own response');
    await p.close();
  }
  const independent=await browser.newPage();
  await independent.goto(app+'#lesson-a3-xylem');
  await independent.evaluate(()=>{window.outcomes=[];const original=window.NarajosAssessment.recordLessonAnswer;window.NarajosAssessment.recordLessonAnswer=function(...args){window.outcomes.push(args[2]);return original.apply(this,args);};});
  await independent.getByText('Xylem',{exact:true}).locator('..').locator('input').focus();
  await independent.keyboard.press('Space');
  await independent.locator('#act').press('Enter');
  assert.deepEqual(await independent.evaluate(()=>window.outcomes),['independent']);
  await independent.getByRole('link',{name:'Learn',exact:true}).press('Enter');
  await independent.locator('#plant-transport-pilot #osm-task-heading').waitFor();
  await independent.getByRole('link',{name:'Return to your topic question',exact:true}).press('Enter');
  await independent.locator('#fb').waitFor({state:'visible'});
  assert.deepEqual(await independent.evaluate(()=>window.outcomes),['independent'],'later pilot visit leaves independent result unchanged');
  await independent.close();
  console.log(`Checked ${ids.length} Topic 3 mappings and desktop/mobile learning and plant pilot journeys.`);
} finally {await browser.close();server.close();}
