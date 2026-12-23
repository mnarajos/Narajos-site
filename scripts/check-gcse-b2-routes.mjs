import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { completeInlineLesson } from './senior-lesson-helpers.mjs';

const lessons = [
 {id:'gas-exchange',title:'Gas exchange',label:'Oxygen diffusion and exchange surfaces',year:9,revisions:[['lungs','Oxygen and the alveoli']]},
 {id:'plant-transport',title:'Two transport systems in plants',label:'Xylem and phloem pathways',year:10,revisions:[["transpiration","Xylem, phloem and translocation"]]},
 {id:'enzymes',title:'Enzymes and temperature',label:'Active-site shape and denaturation',year:9,revisions:[['enzymes','Enzymes and temperature']]},
 {id:'amylase-endpoint',title:'Measuring amylase activity at different pH values',label:'Amylase pH practical and data',year:10,revisions:[['enzymes2','Amylase pH practical and data']]}
];
const {server,base}=await servePublic();let browser;
try {
 browser=await chromium.launch({headless:true,...(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{})});
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'});
 await context.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,r=>r.abort());
 const page=await context.newPage();await page.addInitScript(()=>{window.name='kstest';});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/gcse/#topic-b2');
 assert.match(await page.locator('main h1').innerText(),/Organisation/i);
 for(const lesson of lessons) for(const [revision,title] of lesson.revisions){
  const card=page.locator('.concept').filter({has:page.locator('h3',{hasText:title})});
  assert.equal(await card.count(),1,`${revision}: GCSE topic card`);
  const learn=card.getByRole('link',{name:new RegExp('((^|\\. )Learn: |^)'+String(lesson.label||lesson.title).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$')});
  const href=await learn.getAttribute('href');const url=new URL(href,base);
  assert.equal(url.pathname,'/science-catch-up/lesson/');
  assert.equal(url.searchParams.get('topic'),lesson.id);assert.equal(url.searchParams.get('from'),'gcse');
  assert.equal(url.searchParams.get('year'),lesson.year===10?'10':null);
  assert.equal(url.searchParams.get('revise'),revision);
  assert.equal(await card.getByRole('link',{name:`Revise: ${title}`,exact:true}).getAttribute('href'),`#lesson-b2-${revision}`);
  if(lesson.scope) assert.match(await card.innerText(),/different parts.*enzyme action and temperature.*amylase pH practical/i,'Mixed enzyme sets describe partial Learn scope');
  await learn.press('Enter');await page.getByRole('heading',{name:lesson.title,exact:true}).waitFor();
  assert.equal(await page.getByRole('link',{name:'Organisation',exact:true}).getAttribute('href'),'/gcse/#topic-b2');
  if(lesson.scope) assert.match(await page.locator('main').innerText(),lesson.scope);
  assert.equal(await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:`Revise: ${title}`,exact:true}).getAttribute('href'),`/gcse/#lesson-b2-${revision}`);
  await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:`Revise: ${title}`,exact:true}).press('Enter');
  await page.waitForURL(`**/gcse/#lesson-b2-${revision}`);await page.locator('#qf').waitFor();
  await page.goto(base+'/gcse/#topic-b2');
 }
 // Preserve both existing year-filtered catalogues and their lesson URLs.
 await page.goto(base+'/science-catch-up/?year=9&topic=B2');
 for(const id of ['gas-exchange','enzymes']) assert(await page.locator(`a[href="/science-catch-up/lesson/?topic=${id}"]`).count(),`Year 9 ${id} link remains`);
 await page.goto(base+'/science-catch-up/?year=10&topic=B2');
 for(const id of ['plant-transport','amylase-endpoint']) assert(await page.locator(`a[href="/science-catch-up/lesson/?topic=${id}&year=10"]`).count(),`Year 10 ${id} link remains`);
 // Existing direct year routes, year breadcrumbs, completion destinations,
 // enzyme simulation and the year-specific progress key remain intact.
 for(const lesson of lessons){
  const suffix=lesson.year===10?'&year=10':'';
  await page.evaluate(({id,year})=>localStorage.setItem(`narajos.catchup.v1.${year}.${id}`,JSON.stringify({step:99,done:true})),lesson);
  await page.goto(base+`/science-catch-up/lesson/?topic=${lesson.id}${suffix}`);
  await page.locator(`.school-breadcrumb[href="/science-catch-up/?year=${lesson.year}"]`).waitFor();
  assert.equal(await page.locator('.school-breadcrumb').getAttribute('href'),`/science-catch-up/?year=${lesson.year}`);
  assert.match(await page.locator('.school-breadcrumb').innerText(),new RegExp(`Year ${lesson.year}`));
  const completion=page.locator('.school-completion');await completion.waitFor();
  for(const [id,title] of lesson.revisions){
   assert.equal(await completion.getByRole('link',{name:`Revise: ${title}`,exact:true}).getAttribute('href'),`/gcse/#lesson-b2-${id}`);
  }
  if(lesson.id==='enzymes') assert.equal(await completion.getByRole('link',{name:'Try a guided enzyme investigation'}).getAttribute('href'),'/teaching/enzyme-investigations/gcse/');
  for(const [id,title] of lesson.revisions){
   await page.goto(base+`/science-catch-up/lesson/?topic=${lesson.id}${suffix}&from=gcse&revise=${id}`);
   const links=page.locator('.school-completion').getByRole('link',{name:/^Revise: Enzymes \(part/});
   if(lesson.revisions.length>1) assert.equal(await links.count(),1,'GCSE entry retains chosen enzyme set at completion');
   assert.equal(await page.locator('.school-completion').getByRole('link',{name:`Revise: ${title}`,exact:true}).getAttribute('href'),`/gcse/#lesson-b2-${id}`);
  }
 }
 async function loadQuestion(id,prompt){
  await page.goto(base+`/gcse/#lesson-b2-${id}`);
  await page.evaluate(prompt=>window.__k.ev(`L.queue=[L.c.qs.find(q=>q.q===${JSON.stringify(prompt)})]; L.i=0; L.total=1; L.first=new Map(); L.retried=new Set(); L.phase="q"; showQ()`),prompt);
  assert(await page.locator('#qf').isVisible());
 }
 const enzymePrompts=[
  ['enzymes','Why does each enzyme work on only one type of substrate?','Enzymes and temperature','enzymes','Active-site shape and denaturation'],
  ['enzymes2','In the amylase practical, why is a water bath used?','Measuring amylase activity at different pH values','amylase-endpoint','Amylase pH practical and data'],
  ['enzymes','Explain why an enzyme stops working at a very high temperature.','Enzymes and temperature','enzymes','Active-site shape and denaturation'],
  ['enzymes2','A student investigates how pH affects amylase. Here are four steps from her method. Which step would make her results invalid?','Measuring amylase activity at different pH values','amylase-endpoint','Amylase pH practical and data']
 ];
 for(const [id,prompt,learnTitle,learnId,label] of enzymePrompts){
  await loadQuestion(id,prompt);
  await page.getByRole('button',{name:`Reteach: ${label}`,exact:true}).press('Enter');
  const frame=page.frameLocator('#gcse-learn-dialog iframe');
  await frame.getByRole('heading',{name:learnTitle,exact:true}).waitFor();
  assert.equal(new URL(await page.locator('#gcse-learn-dialog iframe').getAttribute('src'),base).searchParams.get('topic'),learnId);
  await page.getByRole('button',{name:'Return to question',exact:true}).press('Enter');
  await page.locator('#gcse-learn-dialog').waitFor({state:'detached'});
  assert.match(await page.locator('#qf legend').innerText(),new RegExp(prompt.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));
 }
 // Each linked set can return directly from a completed embedded lesson.
 const embedded=[
  ['lungs','Which gas diffuses from the alveoli into the blood for use in respiration?','Oxygen diffusion and exchange surfaces','gas-exchange',9],
  ['transpiration','In simple words, what is translocation?','Xylem and phloem pathways','plant-transport',10],
  ['enzymes','Why does each enzyme work on only one type of substrate?','Active-site shape and denaturation','enzymes',9],
  ['enzymes2','In the amylase practical, why is a water bath used?','Amylase pH practical and data','amylase-endpoint',10],
  ['enzymes','Explain why an enzyme stops working at a very high temperature.','Active-site shape and denaturation','enzymes',9],
  ['enzymes2','A student investigates how pH affects amylase. Here are four steps from her method. Which step would make her results invalid?','Amylase pH practical and data','amylase-endpoint',10]
 ];
 for(const [id,prompt,label,learnId,year] of embedded){
  await page.evaluate(({learnId,year})=>localStorage.setItem(`narajos.catchup.v1.${year}.${learnId}`,JSON.stringify({step:99,done:true})),{learnId,year});
  await loadQuestion(id,prompt);
  const beforePrompt=await page.locator('#qf legend').innerText();
  await page.getByRole('button',{name:`Reteach: ${label}`,exact:true}).press('Enter');
  const done=page.frameLocator('#gcse-learn-dialog iframe').locator('.school-completion');await done.waitFor();
  assert.equal(await done.locator('a[href^="/gcse/"]').count(),0,'Embedded completion never nests a GCSE lesson');
  await done.getByRole('button',{name:'Return to question',exact:true}).press('Enter');
  await page.locator('#gcse-learn-dialog').waitFor({state:'detached'});
  assert.equal(await page.locator('#qf legend').innerText(),beforePrompt,'Completed Learn returns to original question');
 }
 // Finish a real gas-exchange lesson from GCSE and follow its specific destination.
 await page.evaluate(()=>localStorage.removeItem('narajos.catchup.v1.9.gas-exchange'));
 await page.goto(base+'/science-catch-up/lesson/?topic=gas-exchange&from=gcse&revise=lungs');
 await completeInlineLesson(page,['From the air in the alveolus into the blood','There is more surface area for gases to cross at the same time.','They make the diffusion distance short.','It carries oxygen away, so a concentration difference is maintained.','Oxygen diffuses across it more slowly.']);
 assert.equal(await page.locator('.school-completion').getByRole('link',{name:'Revise: Oxygen and the alveoli'}).getAttribute('href'),'/gcse/#lesson-b2-lungs');
 // Incomplete matches must not be presented as if they were relevant teaching.
 await loadQuestion('enzymes2','The graph shows the effect of pH on enzyme X. What is its optimum pH?');
 assert.equal(await page.locator('#question-learn').count(),0,'Unreviewed enzyme question has no misleading question-level Learn link');
 await loadQuestion('enzymes2','Required practical: a student times how long amylase takes to break down starch at pH 7. Her times are 120 s, 130 s and 360 s. What should she do with the 360 s result?');
 assert.equal(await page.locator('#question-learn').count(),0,'Anomalies and deciding whether to omit a repeat are not taught by the amylase endpoint lesson');
 await loadQuestion('lungs2','Put these in the order that air passes through them when you breathe in.');
 assert.equal(await page.locator('#question-learn').count(),0,'Airway sequencing is not misrepresented by the partial gas-exchange lesson');
 await loadQuestion('transpiration2','A plant takes up 30 cm³ of water in 10 hours. Calculate the rate of water uptake in cm³ per hour.');
 assert.equal(await page.locator('#question-learn').count(),0,'Rate calculation is not misrepresented by the partial plant-transport lesson');
 // These two lessons have their own written Learn page. The topic row and Reteach both open it.
 for(const [set,title] of [['lungs2','Airways and carbon dioxide'],['transpiration2','Transpiration and its rate']]){
  await page.goto(base+'/gcse/#topic-b2');
  assert.match(await page.locator(`[data-lesson="b2-${set}"] a.hub-row-title`).getAttribute('href'),new RegExp('generic=1&topic=b2-'+set+'&'));
  await page.goto(base+'/gcse/#lesson-b2-'+set);
  const lessonLearn=page.locator('#lesson-learn');await lessonLearn.waitFor();
  assert.equal(await lessonLearn.getAttribute('aria-label'),'Reteach: '+title);
  await lessonLearn.press('Enter');
  const written=page.frameLocator('#gcse-learn-dialog iframe');
  await written.getByRole('heading',{name:title,exact:true}).waitFor();
  assert.equal(await written.getByText('Unfinished draft').count(),0,set+': the lesson is written');
  await page.getByRole('button',{name:'Return to question',exact:true}).press('Enter');
  await page.locator('#gcse-learn-dialog').waitFor({state:'detached'});
 }
 // A checked lungs response survives Learn and its KS3 prerequisite, on a phone using the keyboard.
 await page.evaluate(()=>localStorage.removeItem('narajos.catchup.v1.9.gas-exchange'));
 await loadQuestion('lungs','Which gas diffuses from the alveoli into the blood for use in respiration?');
 const chosen=page.locator('input[name=a][value="1"]');await chosen.press('Space');await page.locator('#act').press('Enter');
 const before=await page.locator('#fb').innerText();const prompt=await page.locator('#qf legend').innerText();
 await page.getByRole('button',{name:'Reteach: Oxygen diffusion and exchange surfaces'}).press('Enter');
 const frame=page.frameLocator('#gcse-learn-dialog iframe');
 await frame.getByRole('heading',{name:'Gas exchange',exact:true}).waitFor();
 await page.getByRole('button',{name:'Return to question',exact:true}).press('Enter');
 await page.locator('#gcse-learn-dialog').waitFor({state:'detached'});
 assert(await chosen.isChecked(),'Prerequisite visit preserves selected response');
 assert.equal(await page.locator('#qf legend').innerText(),prompt);assert.equal(await page.locator('#fb').innerText(),before,'Prerequisite visit preserves feedback');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),true,'Phone layout fits');assert.deepEqual(errors,[]);
 await context.close();
} finally {await browser?.close();server.close();}
console.log('GCSE B2 reviewed Learn/Revise, partial scopes and return journeys passed.');
