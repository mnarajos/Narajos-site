import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';
import { completeInlineLesson } from './senior-lesson-helpers.mjs';

const links=[
 {topic:'c1',id:'particles',title:'Protons, neutrons, and electrons',learn:'atomic-number',learnTitle:'Atomic number and isotopes',label:'Atomic number and charge',scope:/Revise also includes particle properties and mass-number/i, positives:['What is the atomic number of the atom in the diagram?','Why does an atom have no overall charge?']},
 {topic:'c1',id:'isotopes',title:'Isotopes and relative atomic mass',learn:'atomic-number',learnTitle:'Atomic number and isotopes',label:'Proton number and isotopes',scope:/Revise also includes relative atomic mass/i, positives:['What are isotopes?','Atom X has 6 protons and 6 neutrons. Atom Y has 6 protons and 8 neutrons. Are X and Y atoms of the same element?']},
 {topic:'c1',id:'ptable',title:'The periodic table',learn:'periodic-table',learnTitle:'Groups in the periodic table',label:'Groups and outer-shell electrons',scope:/Revise also includes.*history.*ordering/i,positives:['Why do elements in the same group have similar chemical properties?','Which group of the periodic table is the element in the diagram in?']},
 {topic:'p1',id:'stores',title:'Energy stores and systems',learn:'energy-stores',learnTitle:'Energy stores and transfers',label:'Energy stores in falling and braking',scope:/Revise also includes other stores/i,positives:['A car brakes and stops. Where does the energy from its kinetic store go?']},
 {topic:'p1',id:'conserve',title:'Conservation and dissipation of energy',learn:'energy-stores',learnTitle:'Energy stores and transfers',label:'Conservation and energy dissipated',scope:/Revise also includes insulation/i,positives:['Which statement about energy is correct?','Where does most ‘wasted’ energy end up?','A ball is dropped and hits the ground. Describe the energy transfers as it falls and when it lands.','A student wrote this about energy.','A bouncing ball rises a little lower after each bounce. Which explanation is correct?']},
 {topic:'p1',id:'power',title:'Power',learn:'energy-transfer',learnTitle:'Power and energy',label:'Power as energy transferred per second',scope:/Revise also includes power as work done per second/i,positives:['A motor transfers 1200 J in 60 s. Calculate its power.','What is 1 watt equal to?','Complete the sentences about power.','A 2000 W kettle is switched on for 90 s. Calculate the energy it transfers.']}
];
// A lesson with its own written Learn page: the topic row, the Learn tab and Reteach open that page.
async function writtenLesson(page,base,topic,set,title){
 await page.goto(base+'/gcse/#topic-'+topic);
 assert.match(await page.locator(`[data-lesson="${topic}-${set}"] a.hub-row-title`).getAttribute('href'),new RegExp('generic=1&topic='+topic+'-'+set+'&'));
 await page.goto(base+'/gcse/#lesson-'+topic+'-'+set);
 const lessonLearn=page.locator('#lesson-learn');await lessonLearn.waitFor();
 assert.equal(await lessonLearn.getAttribute('aria-label'),'Reteach: '+title);
 assert.equal(await page.locator('#question-learn').count(),0,set+': no question is matched to a shared lesson');
 await lessonLearn.press('Enter');
 await page.frameLocator('#gcse-learn-dialog iframe').getByRole('heading',{name:title,exact:true}).waitFor();
 await page.getByRole('button',{name:'Return to question',exact:true}).press('Enter');
 await page.locator('#gcse-learn-dialog').waitFor({state:'detached'});
}
const {server,base}=await servePublic();let browser;
try {
 browser=await chromium.launch({headless:true,...(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{})});
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'});
 await context.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,r=>r.abort());
 const page=await context.newPage();await page.addInitScript(()=>{window.name='kstest';});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const pair of links){
  await page.goto(base+`/gcse/#topic-${pair.topic}`);
  const card=page.locator('.concept').filter({has:page.locator('h3 a.hub-row-title',{hasText:new RegExp('^'+pair.title.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$')})});
  assert.equal(await card.count(),1,`${pair.id}: topic card`);assert.doesNotMatch(await card.innerText(),/Revise also includes|Learn covers/,`${pair.id}: a box has no scope note`);
  const learn=card.getByRole('link',{name:new RegExp('((^|\\. )Learn: |^)'+String(pair.label).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$')});
  const url=new URL(await learn.getAttribute('href'),base);
  assert.equal(url.searchParams.get('topic'),pair.learn);assert.equal(url.searchParams.get('from'),'gcse');assert.equal(url.searchParams.get('revise'),pair.id);assert.equal(url.searchParams.get('year'),null);
  assert.equal(await card.getByRole('link',{name:`Revise: ${pair.title}`,exact:true}).getAttribute('href'),`#lesson-${pair.topic}-${pair.id}`);
  await learn.press('Enter');await page.getByRole('heading',{name:pair.learnTitle,exact:true}).waitFor();
  assert.equal(await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:`Revise: ${pair.title}`,exact:true}).getAttribute('href'),`/gcse/#lesson-${pair.topic}-${pair.id}`);
  await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:`Revise: ${pair.title}`,exact:true}).press('Enter');await page.waitForURL(`**/gcse/#lesson-${pair.topic}-${pair.id}`);await page.locator('#qf').waitFor();
 }
 // Preserve original Year 9 catalogue, lesson URL, progress key and completion links.
 for(const topic of ['C1','P1']){
  await page.goto(base+`/science-catch-up/?year=9&topic=${topic}`);
  for(const pair of links.filter(p=>p.topic===topic.toLowerCase())) assert(await page.locator(`a[href="/science-catch-up/lesson/?topic=${pair.learn}"]`).count());
 }
 for(const pair of links){
  await page.evaluate(id=>localStorage.setItem(`narajos.catchup.v1.9.${id}`,JSON.stringify({step:99,done:true})),pair.learn);
  await page.goto(base+`/science-catch-up/lesson/?topic=${pair.learn}`);
  assert.equal(await page.locator('.school-breadcrumb').getAttribute('href'),'/science-catch-up/?year=9');
  assert.equal(await page.locator('.school-completion').getByRole('link',{name:`Revise: ${pair.title}`,exact:true}).getAttribute('href'),`/gcse/#lesson-${pair.topic}-${pair.id}`);
  await page.goto(base+`/science-catch-up/lesson/?topic=${pair.learn}&from=gcse&revise=${pair.id}`);
  const completion=page.locator('.school-completion');await completion.waitFor();
  assert.equal(await completion.getByRole('link',{name:/^Revise:/}).count(),1,'GCSE context retains the chosen question set');
  assert.equal(await completion.getByRole('link',{name:`Revise: ${pair.title}`,exact:true}).getAttribute('href'),`/gcse/#lesson-${pair.topic}-${pair.id}`);
 }
 async function loadQuestion(topic,id,prompt){
  await page.goto(base+`/gcse/#lesson-${topic}-${id}`);
  await page.evaluate(prompt=>window.__k.ev(`L.queue=[L.c.qs.find(q=>q.q===${JSON.stringify(prompt)})];L.i=0;L.total=1;L.first=new Map();L.retried=new Set();L.phase="q";showQ()`),prompt);
  assert(await page.locator('#qf').isVisible());
 }
 for(const pair of links) for(const prompt of pair.positives){
  await loadQuestion(pair.topic,pair.id,prompt);
  await page.getByRole('button',{name:`Reteach: ${pair.label}`,exact:true}).press('Enter');
  await page.frameLocator('#gcse-learn-dialog iframe').getByRole('heading',{name:pair.learnTitle,exact:true}).waitFor();
  assert.equal(new URL(await page.locator('#gcse-learn-dialog iframe').getAttribute('src'),base).searchParams.get('revise'),pair.id);
  await page.getByRole('button',{name:'Return to question',exact:true}).press('Enter');await page.locator('#gcse-learn-dialog').waitFor({state:'detached'});
 }
 for(const [topic,id,prompt] of [
  ['c1','isotopes','The bar chart shows the two isotopes of chlorine and their abundance. Calculate the relative atomic mass of chlorine.'],
  ['c1','isotopes','In this sample, 75% of the copper atoms are copper-63 and 25% are copper-65. Calculate the relative atomic mass of the copper.'],
  ['c1','ptable','Describe how Mendeleev developed his periodic table.'],
  ['p1','power','Two motors lift identical loads to the same height. Motor A takes 5 s and motor B takes 10 s. Which statement is correct?']
 ]){await loadQuestion(topic,id,prompt);assert.equal(await page.locator('#question-learn').count(),0,`${id}: unsupported question has no misleading Learn link`);}
 // Preserve an unchecked C1 answer and checked P1 feedback across Learn.
 await page.goto(base+'/gcse/');
 await page.locator('#gear > summary').press('Enter');
 await page.getByRole('radio',{name:'Higher',exact:true}).check();
 await page.keyboard.press('Escape');
 await loadQuestion('c1','particles','What is the atomic number of the atom in the diagram?');
 const tier=await page.evaluate(()=>window.__k.ev('L.tier'));const cPrompt=await page.locator('#qf legend').innerText();
 const cInput=page.locator('input[name=a][value="1"]');await cInput.press('Space');await page.getByRole('button',{name:'Reteach: Atomic number and charge'}).press('Enter');
 await page.frameLocator('#gcse-learn-dialog iframe').getByRole('heading',{name:'Atomic number and isotopes',exact:true}).waitFor();
 await page.getByRole('button',{name:'Return to question',exact:true}).press('Enter');await page.locator('#gcse-learn-dialog').waitFor({state:'detached'});
 assert(await cInput.isChecked(),'Unchecked C1 response is preserved');assert.equal(await page.locator('#qf legend').innerText(),cPrompt);assert(await page.locator('#fb').isHidden());assert.equal(await page.evaluate(()=>window.__k.ev('L.tier')),tier);
 await loadQuestion('p1','stores','A car brakes and stops. Where does the energy from its kinetic store go?');
 const input=page.locator('input[name=a][value="1"]');await input.press('Space');await page.locator('#act').press('Enter');const feedback=await page.locator('#fb').innerText(), prompt=await page.locator('#qf legend').innerText();
 await page.getByRole('button',{name:'Reteach: Energy stores in falling and braking'}).press('Enter');await page.frameLocator('#gcse-learn-dialog iframe').getByRole('heading',{name:'Energy stores and transfers',exact:true}).waitFor();
 await page.getByRole('button',{name:'Return to question',exact:true}).press('Enter');await page.locator('#gcse-learn-dialog').waitFor({state:'detached'});
 assert(await input.isChecked());assert.equal(await page.locator('#fb').innerText(),feedback);assert.equal(await page.locator('#qf legend').innerText(),prompt);assert.equal(await page.evaluate(()=>window.__k.ev('L.tier')),tier);
 // Efficiency has its own written Learn page. The shared Power and energy lesson still links to its question set.
 await writtenLesson(page,base,'p1','efficiency','Efficiency');
 // Complete the real guided Power and energy lesson, then follow the exact
 // originating Efficiency destination rather than a generic topic link.
 await page.evaluate(()=>localStorage.removeItem('narajos.catchup.v1.9.energy-transfer'));
 await page.goto(base+'/science-catch-up/lesson/?topic=energy-transfer&from=gcse&revise=efficiency');
 await completeInlineLesson(page,['A, because its power is higher.','It runs for longer, enough to make up for its lower power.','35%, because 70 ÷ 200 = 0.35','0.4, or 40%']);
 assert.equal(await page.locator('.school-completion').getByRole('link',{name:'Revise: Efficiency',exact:true}).getAttribute('href'),'/gcse/#lesson-p1-efficiency');
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));assert.deepEqual(errors,[]);await context.close();
}finally{await browser?.close();server.close();}
console.log('GCSE C1/P1 scoped Learn/Revise routes and question return passed.');
