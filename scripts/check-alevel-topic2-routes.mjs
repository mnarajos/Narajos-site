import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const ids = ['euk','prok','micro','fract','mitosis','mitindex','membrane','diffusion','active','phago','cellmed','humoral','vaccines','hiv','medicine','osmchain'];
const immunityIds = new Set(['cellmed','humoral','vaccines','hiv','medicine']);
const learnHref = id => id==='mitindex'?'#practical-2?route=learn':immunityIds.has(id) ? `#immunity-${id==='hiv'?'hiv-core':id}?route=learn` : `#catchup-a2-${id}`;
const {server,base} = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
const app = base+'/alevel/';
try {
  const page = await browser.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(app+'#topic-a2');
  // Lesson hub: the row's title opens Learn and the shortcut beside it opens Revise. Common exam traps is also a lesson now; it is checked in check-alevel-lesson-hub.
  const rendered = await page.locator('.lesson-row').evaluateAll(rows => rows.filter(row => (row.querySelector('.lesson-row-revise')?.textContent.trim()||'').startsWith('Revise')).map(row => row.querySelector('.lesson-row-title').getAttribute('href')).filter(href => href !== '#theory-a2-osmosis' && !/^#catchup-a2-(traps2|ctx2)$/.test(href) && !/^#lesson-a2-pass/.test(href)).sort());
  assert.deepEqual(rendered,ids.map(learnHref).sort(),'all ordinary Learn mappings are covered');
  assert(await page.locator('.stage').filter({has:page.getByRole('heading',{name:'Mixed revision'})}).locator('a[href="#lesson-a2-ctx2"]').count()>0,'mixed context questions are in topic revision');
  await page.goto(app+'#lesson-a2-ctx2');
  assert(await page.locator('#qf, #go').count(),'mixed context direct URL remains available');
  await page.goto(app+'#topic-a2');
  for(const id of ids){
    const learn=learnHref(id), revise=id==='mitindex'?'#practical-2?route=revise':'#lesson-a2-'+id;
    const card=page.locator('.concept').filter({has:page.locator(`h3 a[href="${learn}"]`)});
    await card.waitFor({state:'attached'});
    assert.equal(await card.count(),1,`${id}: concept card`);
    await card.locator('h3 a').waitFor({state:'attached'});
    const title=(await card.locator('h3 a').textContent()).trim();
    assert.equal(await card.locator(`a.lesson-row-title[href="${learn}"]`).count(),1,`${id}: Learn`);
    assert.equal(await card.locator(`a.lesson-row-revise[href="${revise}"]`).count(),1,`${id}: Revise`);
    await page.goto(app+learn);
    await page.getByRole('heading',{name:title,level:1,exact:true}).waitFor();
    assert.equal((await page.locator('main h1').first().innerText()).trim(),title,`${id}: teaching title`);
    assert((await page.locator('main').innerText()).length > 120,`${id}: teaching content`);
    await page.goto(app+revise);
    assert(await page.locator('#qf, #go, #mitosis-pilot').count(),`${id}: direct questions`);
    await page.goto(app+'#topic-a2');
  }
  const osmosis=page.locator('.concept').filter({has:page.locator('h3 a[href="#theory-a2-osmosis"]')});
  assert.equal(await osmosis.count(),1,'osmosis retains its theory pilot');
  assert.equal(await osmosis.locator('a.lesson-row-title[href="#theory-a2-osmosis"]').count(),1);
  assert.equal(await osmosis.locator('a.lesson-row-revise[href="#lesson-a2-osmosis"]').count(),1);
  await page.goto(app+'#lesson-a2-osmosis');
  assert(await page.locator('#qf, #go').count(),'old direct osmosis questions remain available');
  await page.goto(app+'#topic-a2');
  await page.locator('h1').filter({hasText:'Topic 2'}).waitFor();
  assert.equal(await page.locator('.topic-exam-technique a[href="#lesson-a2-pass2b"]').count(),0,'phages have no duplicate Exam technique row');
  assert.equal(await page.locator('.topic-challenge-activities a[href="#lesson-a2-pass2b"]').count(),1,'phages are a Topic Challenge activity');
  await page.goto(app+'#lesson-a2-pass2b');
  assert.match(await page.locator('#psg summary').innerText(),/phage therapy/i,'old phage URL opens maintained content');
  await page.goto(app+'#topic-a2');
  assert.equal(await page.locator('.topic-exam-technique a[href="#lesson-a2-pass2"]').count(),0,'cholera has no duplicate Exam technique row');
  // Lesson hub: the Challenge activity is the star icon on the Active transport box.
  assert.equal(await page.locator('li.lesson-row').filter({hasText:'Active transport and co-transport'}).locator('.lesson-icon[data-icon="challenge"]').getAttribute('data-tip'),'Challenge activity: Cholera and oral rehydration');
  await page.goto(app+'#lesson-a2-pass2');
  assert.match(await page.locator('#psg summary').innerText(),/cholera/i,'old passage URL opens maintained content');
  assert.deepEqual(errors,[],'destinations should not throw');
  await page.close();

  for(const viewport of [{width:1280,height:900},{width:375,height:812}]){
    const p=await browser.newPage({viewport,reducedMotion:'reduce'});
    await p.goto(app+'#topic-a2');
    await p.locator('h3 a[href="#catchup-a2-euk"]').press('Enter');
    await p.locator('main h1').filter({hasText:/eukaryotic/i}).waitFor();
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Learn reflows');
    await p.getByRole('link',{name:'Revise',exact:true}).press('Enter');
    const answer=p.getByText('Chitin',{exact:true}).locator('..').locator('input');
    await answer.focus(); await p.keyboard.press('Space');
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

    // A lesson draft survives a detour through its matching practical pilot.
    await p.goto(app+'#lesson-a2-mitindex');
    await p.locator("#qf").waitFor();
    const mitAnswer=p.getByText('The tips of roots and shoots',{exact:true}).locator('..').locator('input');
    await mitAnswer.focus(); await p.keyboard.press('Space');
    await p.getByRole('link',{name:'Learn',exact:true}).press('Enter');
    await p.getByRole('link',{name:'Return to your question',exact:true}).waitFor();
    await p.locator('#mitosis-pilot').waitFor();
    await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
    await p.locator('#qf').waitFor();
    assert(await mitAnswer.isChecked(),'RP2 detour restores the lesson draft');

    // The osmosis pilot keeps its own route and task-aware return behaviour.
    await p.goto(app+'#topic-a2');
    await p.locator('h3 a[href="#theory-a2-osmosis"]').press('Enter');
    const theory=p.locator('#osmosis-theory-pilot');
    await theory.getByRole('heading',{name:'Compare water potentials'}).waitFor();
    await theory.getByRole('link',{name:'Revise',exact:true}).press('Enter');
    await theory.getByRole('heading',{name:'Retrieve the direction'}).waitFor();
    assert.match(p.url(),/#theory-a2-osmosis\?route=revise/);

    // The legacy osmosis questions use targeted teaching with a return to the draft.
    await p.goto(app+'#lesson-a2-osmosis');
    await p.locator("#qf").waitFor();
    const water=p.getByText('From where there is more free water to where there is less free water',{exact:true}).locator('..').locator('input');
    await water.focus(); await p.keyboard.press('Space');
    await p.getByRole('link',{name:'Learn',exact:true}).press('Enter');
    await p.getByRole('link',{name:'Return to your question',exact:true}).waitFor();
    assert.match(p.url(),/#theory-a2-osmosis$/);
    await p.locator('#osmosis-theory-pilot').getByRole('link',{name:'Revise',exact:true}).press('Enter');
    await p.locator('#osmosis-theory-pilot').getByRole('heading',{name:'Retrieve the direction'}).waitFor();
    await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
    await p.locator('#qf').waitFor();
    assert(await water.isChecked(),'direct osmosis question draft survives teaching');

    // Nested RP4 teaching must preserve both the pilot answer and the original lesson.
    await p.goto(app+'#lesson-a2-membrane');
    await p.locator("#qf").waitFor();
    const outer=p.getByText('The phospholipids can move',{exact:true}).locator('..').locator('input');
    await outer.focus(); await p.keyboard.press('Space');
    await p.locator('#act').press('Enter');
    await p.locator('#fb').waitFor({state:'visible'});
    const outerFeedback=await p.locator('#fb').innerText();
    await p.getByRole('link',{name:'Learn',exact:true}).press('Enter');
    await p.getByRole('link',{name:'Return to your question',exact:true}).waitFor();
    await p.getByRole('link',{name:/^(Explore the practical|Required practical \d+)$/}).first().press('Enter');
    await p.locator('#rp-activity').waitFor();
    await p.locator('.osm-routes').getByRole('link',{name:'Revise',exact:true}).press('Enter');
    const nested=p.locator('#membrane-pilot');
    await nested.locator('input[value="surface"]').check();
    await nested.getByRole('button',{name:'Check answer'}).press('Enter');
    await nested.locator('.osm-teaching').getByRole('link',{name:'Reteach'}).press('Enter');
    await nested.getByRole('heading',{name:'Revisit membrane permeability'}).waitFor();
    await p.locator('.osm-routes').getByRole('link',{name:'Learn',exact:true}).press('Enter');
    await p.getByRole('link',{name:'Review membrane structure and permeability',exact:true}).press('Enter');
    await p.getByRole('link',{name:/Return to your question/}).press('Enter');
    await nested.getByRole('heading',{name:'Trace the pigment'}).waitFor();
    assert(await nested.locator('input[value="surface"]').isChecked(),'nested RP4 answer restored');
    assert.equal(await nested.locator('.osm-feedback').getAttribute('data-outcome'),'retry');
    for(let i=0;i<12 && new URL(p.url()).hash!=='#catchup-a2-membrane';i++) await p.goBack();
    assert.equal(new URL(p.url()).hash,'#catchup-a2-membrane','browser Back reaches original teaching');
    await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
    await p.locator('#qf').waitFor();
    assert(await outer.isChecked(),'original checked response restored');
    assert.equal(await p.locator('#fb').innerText(),outerFeedback,'original feedback restored');

    // Existing RP4 teaching return retains the pilot's question and response.
    await p.goto(app+'#practical-4?route=revise&task=revise-evidence');
    const pilot=p.locator('#membrane-pilot');
    await pilot.locator('input[value="tonoplast"]').check();
    await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
    await pilot.locator('.osm-teaching').getByRole('link',{name:'Reteach'}).press('Enter');
    await pilot.getByRole('heading',{name:'Revisit membrane permeability'}).waitFor();
    await p.locator('.osm-routes').getByRole('link',{name:'Learn',exact:true}).press('Enter');
    await p.getByRole('link',{name:'Review membrane structure and permeability',exact:true}).press('Enter');
    await p.getByRole('link',{name:/Return to your question/}).press('Enter');
    await pilot.getByRole('heading',{name:'Interpret the reading'}).waitFor();
    assert.match(p.url(),/#practical-4\?route=revise&task=revise-evidence/);
    assert(await pilot.locator('input[value="tonoplast"]').isChecked(),'RP4 draft restored');
    assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'retry','RP4 feedback restored');

    await p.goto(app+'#immunity-hiv-core?route=learn');
    const immunity=p.locator('#immunity-pilot');
    await immunity.getByRole('heading',{name:'How does HIV enter and copy itself?'}).waitFor();
    assert.equal(await immunity.getByRole('img').count(),1,'the existing HIV particle diagram supports the entry task');
    await immunity.locator('input[value="copy"]').check();
    await immunity.getByRole('button',{name:'Check answer'}).press('Enter');
    assert.equal(await immunity.locator('.osm-feedback').getAttribute('data-outcome'),'retry');
    await immunity.getByRole('button',{name:'Try again'}).press('Enter');
    await immunity.locator('input[value="entry"]').check();
    await immunity.getByRole('button',{name:'Check answer'}).press('Enter');
    await immunity.getByRole('link',{name:'Continue: Distinguish viruses from bacteria'}).press('Enter');
    await immunity.getByRole('textbox').fill('HIV uses host ribosomes to make proteins.');
    await immunity.getByRole('button',{name:'Review answer'}).press('Enter');
    await immunity.getByText(/targets bacterial ribosomes/i).waitFor();
    await p.reload();
    assert.equal(await immunity.getByRole('textbox').inputValue(),'HIV uses host ribosomes to make proteins.');
    await p.screenshot({path:`/tmp/narajos-hiv-learn-${viewport.width}.png`});

    await p.goto(app+'#immunity-medicine?route=learn&task=learn-elisa');
    await immunity.getByRole('heading',{name:'Work through an indirect ELISA'}).waitFor();
    assert.equal(await immunity.getByRole('img').count(),1,'the existing well diagram accompanies ELISA');
    await immunity.locator('input[value="wash"]').check();
    await immunity.getByRole('button',{name:'Check answer'}).press('Enter');
    await immunity.getByRole('link',{name:'Continue: Compare the controls and sample'}).press('Enter');
    await immunity.getByRole('textbox').fill('The negative control changed colour.');
    await immunity.getByRole('button',{name:'Review answer'}).press('Enter');
    await immunity.getByText(/cannot distinguish a specific patient signal/i).waitFor();
    await p.screenshot({path:`/tmp/narajos-antibodies-learn-${viewport.width}.png`});
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'the medical evidence task reflows');
    await immunity.getByRole('link',{name:'Challenge',exact:true}).press('Enter');
    await immunity.getByRole('heading',{level:2,name:/control/i}).first().waitFor();
    await p.goto(app+'#immunity-hiv?route=learn&task=learn-elisa');
    await immunity.getByRole('heading',{name:'Work through an indirect ELISA'}).waitFor();
    await p.close();
  }
  console.log(`Checked ${ids.length} Topic 2 mappings, osmosis pilot, and desktop/mobile question and RP4 returns.`);
} finally {await browser.close();server.close();}
