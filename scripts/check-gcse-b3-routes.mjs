import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// Positions are 1-based source order, before question shuffling. Assert the
// authored prompt, type and tier as well so a future insertion cannot silently
// move an approval to a different task.
const reviewed=[
 ['vaccination',11,'mcq','How does a vaccine protect a person from a disease?','vaccine-memory'],
 ['traps',8,'pick','A student wrote this about vaccination.','vaccine-memory'],
 ['traps',13,'two','Which explanation fits? Why are antibiotics not prescribed for a cold?','vaccine-memory','Why antibiotics do not treat viruses'],
 ['viral',1,'mcq','How is measles spread?','prevention-and-medicines'],
 ['bacterial',1,'mcq','How is Salmonella spread?','prevention-and-medicines'],
 ['fungprot',2,'mcq','What type of pathogen causes malaria?','prevention-and-medicines'],
 ['fungprot',3,'mcq','What is the role of the mosquito in malaria?','prevention-and-medicines','How mosquitoes carry the malaria pathogen'],
 ['fungprot',8,'two','Use the bar chart. What happened to the number of malaria cases after mosquito nets were given out?','prevention-and-medicines'],
 ['pathogens',7,'mcq','Use the table. What is X?','prevention-and-medicines'],
 ['drugs',1,'mcq','Why can’t antibiotics treat measles?','prevention-and-medicines'],
 ['drugs',2,'mcq','What do painkillers do?','prevention-and-medicines'],
 ['drugs',5,'cloze','Complete the sentences about medicines.','prevention-and-medicines'],
 ['drugs',6,'two','A patient has measles. Should the doctor prescribe antibiotics?','prevention-and-medicines'],
 ['drugs',7,'two','A patient has measles, which is caused by a virus. Use the table. Would penicillin cure the patient?','prevention-and-medicines'],
 ['drugs',8,'pick','A student wrote this about antibiotics.','prevention-and-medicines'],
 ['devel',2,'multi','Which three things are new drugs tested for?','prevention-and-medicines'],
 ['traps',7,'mcq','A person with flu takes a painkiller. What does the painkiller do?','prevention-and-medicines']
];
const excluded=[
 ['vaccination',8,'pick','Read the text about vaccination.','F'],
 ['vaccination',10,'mcq','The graph shows antibody levels after a vaccine on day 0 and an infection on day 30. Why is the second response faster and larger?','H'],
 ['vaccination',4,'mcq','Why does vaccinating most of a population also protect people who are not vaccinated?','F'],
 ['vaccination',5,'mcq','After a vaccination, which cells stay in the body and respond quickly if the same pathogen enters?','F'],
 ['devel',4,'mcq','What is a placebo?','F'],
 ['devel',5,'mcq','In a double-blind trial, who knows which patients receive the drug?','F'],
 ['traps',9,'mcq','In a double-blind trial, who knows which patients are given the drug and which are given the placebo?','F']
];
const lessons={
 'vaccine-memory':{title:'Vaccination and the immune response',sets:[['vaccination','Vaccination'],['traps','Exam traps: Infection and response']]},
 'prevention-and-medicines':{title:'Preventing transmission and testing medicines',sets:[['viral','Viral diseases'],['bacterial','Bacterial diseases'],['fungprot','Fungal and protist diseases'],['pathogens','Pathogens and how they spread'],['drugs','Antibiotics and painkillers'],['devel','Discovering and developing drugs'],['traps','Exam traps: Infection and response']]}
};
const {server,base}=await servePublic();let browser;
try {
 browser=await chromium.launch({headless:true,...(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{})});
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'});
 await context.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,r=>r.abort());
 const page=await context.newPage();await page.addInitScript(()=>{window.name='kstest';});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 // The two existing Year 10 lessons and all reviewed GCSE topic routes are
 // directly reachable without a year choice from the GCSE topic.
 await page.goto(base+'/science-catch-up/?year=10&topic=B3');
 for(const id of Object.keys(lessons)) assert(await page.locator(`a[href="/science-catch-up/lesson/?topic=${id}&year=10"]`).count(),`${id}: year catalogue link`);
 for(const [id,lesson] of Object.entries(lessons)){
  await page.evaluate(id=>localStorage.setItem(`narajos.catchup.v1.10.${id}`,JSON.stringify({step:99,done:true})),id);
  await page.goto(base+`/science-catch-up/lesson/?topic=${id}&year=10`);
  await page.locator('.school-breadcrumb[href="/science-catch-up/?year=10"]').waitFor();
  assert.equal(await page.locator('.school-breadcrumb').getAttribute('href'),'/science-catch-up/?year=10');
  await page.locator('.school-completion').waitFor();
  for(const [set,title] of lesson.sets){
   await page.goto(base+`/science-catch-up/lesson/?topic=${id}&year=10`);
   await page.locator('.school-completion').waitFor();
   assert.equal(await page.locator('.school-completion').getByRole('link',{name:`Revise: ${title}`,exact:true}).getAttribute('href'),`/gcse/#lesson-b3-${set}`);
   await page.goto(base+'/gcse/#topic-b3');
   if(set==='traps'){
    await page.getByText('Other ways to revise this topic',{exact:true}).press('Enter');
    const extra=page.locator('.topic-more-practice[open]').filter({hasText:'Other ways to revise this topic'});
    await extra.getByRole('link',{name:title,exact:true}).waitFor();
    assert.equal(await extra.getByRole('link',{name:title,exact:true}).getAttribute('href'),'#lesson-b3-traps');
    assert.equal(await page.locator('.stage a[href="#lesson-b3-traps"]').count(),0);
    continue;
   }
   const card=page.locator('.concept').filter({has:page.getByRole('heading',{name:title,exact:true})});
   assert.equal(await card.count(),1,`${set}: topic card`);
   const learn=card.getByRole('link',{name:`Learn: ${lesson.title}`,exact:true});
   const url=new URL(await learn.getAttribute('href'),base);
   assert.equal(url.searchParams.get('topic'),id);assert.equal(url.searchParams.get('year'),'10');assert.equal(url.searchParams.get('revise'),set);
   assert.equal(await card.getByRole('link',{name:`Revise: ${title}`,exact:true}).getAttribute('href'),`#lesson-b3-${set}`);
   await learn.press('Enter');await page.getByRole('heading',{name:lesson.title,exact:true}).waitFor();
   if(set!=='traps') assert.equal(await page.getByRole('navigation',{name:'Learning routes',exact:true}).getByRole('link',{name:`Revise: ${title}`,exact:true}).getAttribute('href'),`/gcse/#lesson-b3-${set}`);
   const completion=page.locator('.school-completion');await completion.waitFor();
   assert.equal(await completion.getByRole('link',{name:/^Revise:/}).count(),1,'Completion retains originating Revise set');
   assert.equal(await completion.getByRole('link',{name:`Revise: ${title}`,exact:true}).getAttribute('href'),`/gcse/#lesson-b3-${set}`);
  }
 }
 // Complete an actual Year 10 vaccination teaching journey, preserving the
 // originating Exam traps destination through the full guided-check flow.
 await page.evaluate(()=>localStorage.removeItem('narajos.catchup.v1.10.vaccine-memory'));
 await page.goto(base+'/science-catch-up/lesson/?topic=vaccine-memory&year=10&from=gcse&revise=traps');
 const guided=page.locator('.school-journey'),check=guided.locator('.school-check-inline');
 for(const answer of ['Specific antigens','Their immune system has already responded to its antigens.','The virus lacks the bacterial targets of antibiotics.','Those antibodies may not bind to the new pathogen’s antigens.']){
  const open=guided.getByRole('button',{name:/^(Check|Resume check)$/});if(await open.isVisible())await open.press('Enter');
  await check.getByRole('radio',{name:answer,exact:true}).check();await check.getByRole('button',{name:'Check',exact:true}).press('Enter');
  await check.getByRole('button',{name:/^(Continue|Finish guided checks)$/}).press('Enter');
 }
 assert.equal(await guided.locator('.school-completion').getByRole('link',{name:'Revise: Exam traps: Infection and response',exact:true}).getAttribute('href'),'/gcse/#lesson-b3-traps');
 async function loadSource(set,index,prompt,type,tier='F'){
  await page.goto(base+`/gcse/#lesson-b3-${set}`);
  const source=await page.evaluate(i=>window.__k.ev(`JSON.stringify(L.c.qs[${i}-1])`),index);
  const q=JSON.parse(source);assert.equal(q.q,prompt,`${set} Q${index} prompt`);assert.equal(q.t,type,`${set} Q${index} response type`);assert.equal(q.tier,tier,`${set} Q${index} tier`);
  await page.evaluate(i=>window.__k.ev(`L.queue=[L.c.qs[${i}-1]];L.i=0;L.total=1;L.first=new Map();L.retried=new Set();L.phase="q";showQ()`),index);
  assert(await page.locator('#qf').isVisible());
 }
 for(const [set,index,type,prompt,target,special] of reviewed){
  await loadSource(set,index,prompt,type);
  const label=special||lessons[target].title;
  await page.getByRole('button',{name:`Reteach: ${label}`,exact:true}).press('Enter');
  const frame=page.frameLocator('#gcse-learn-dialog iframe');await frame.getByRole('heading',{name:lessons[target].title,exact:true}).waitFor();
  const url=new URL(await page.locator('#gcse-learn-dialog iframe').getAttribute('src'),base);
  assert.equal(url.searchParams.get('topic'),target);assert.equal(url.searchParams.get('revise'),set);assert.equal(url.searchParams.get('year'),'10');
  await page.getByRole('button',{name:'Return to question',exact:true}).press('Enter');await page.locator('#gcse-learn-dialog').waitFor({state:'detached'});
 }
 for(const [set,index,type,prompt,tier] of excluded){await loadSource(set,index,prompt,type,tier);assert.equal(await page.locator('#question-learn').count(),0,`${set} Q${index}: unsupported task remains unpaired`);}
 // Q11 feedback describes antigen exposure without saying every vaccine is a
 // dead or inactive whole pathogen; test both a wrong and correct check.
 for(const value of ['1','0']){
  await loadSource('vaccination',11,'How does a vaccine protect a person from a disease?','mcq');
  await page.locator(`input[name=a][value="${value}"]`).press('Space');await page.locator('#act').press('Enter');
  const feedback=await page.locator('#fb').innerText();
  assert.doesNotMatch(feedback,/vaccines? contains? (?:small amounts of )?(?:a )?dead or inactive/i);
  assert.match(feedback,value==='1'?/stimulates the immune system/i:/antigens or instructions/i);
  const prompt=await page.locator('#qf legend').innerText();
  const tier=await page.evaluate(()=>window.__k.ev('L.tier'));
  await page.getByRole('button',{name:'Reteach: Vaccination and the immune response',exact:true}).press('Enter');
  await page.frameLocator('#gcse-learn-dialog iframe').getByRole('heading',{name:lessons['vaccine-memory'].title,exact:true}).waitFor();
  await page.getByRole('button',{name:'Return to question',exact:true}).press('Enter');
  await page.locator('#gcse-learn-dialog').waitFor({state:'detached'});
  assert(await page.locator(`input[name=a][value="${value}"]`).isChecked(),'Checked MCQ selection survives Learn');
  assert.equal(await page.locator('#qf legend').innerText(),prompt,'Checked MCQ question survives Learn');
  assert.equal(await page.locator('#fb').innerText(),feedback,'Checked MCQ feedback survives Learn');
  assert.equal(await page.evaluate(()=>window.__k.ev('L.tier')),tier,'Checked MCQ tier survives Learn');
  assert.equal(await page.locator('#fb [data-feedback-animate]').count(),0,'Returning does not replay praise');
 }
 // A real two-part question preserves first-part feedback and the second-part
 // draft through Learn; the fully checked feedback survives a second visit.
 await loadSource('traps',13,'Which explanation fits? Why are antibiotics not prescribed for a cold?','two');
 const first=page.locator('#p1 input[name=a]').first();await first.press('Space');await page.locator('#act').press('Enter');
 assert(await page.locator('#p2').isVisible());const second=page.locator('#p2 input[name=b]').first();await second.press('Space');
 const firstValue=await first.inputValue(),secondValue=await second.inputValue(),firstFeedback=await page.locator('#p1').innerText();
 const goLearn=async()=>{await page.getByRole('button',{name:'Reteach: Why antibiotics do not treat viruses'}).press('Enter');await page.frameLocator('#gcse-learn-dialog iframe').getByRole('heading',{name:lessons['vaccine-memory'].title,exact:true}).waitFor();await page.getByRole('button',{name:'Return to question',exact:true}).press('Enter');await page.locator('#gcse-learn-dialog').waitFor({state:'detached'});};
 await goLearn();assert(await page.locator(`#p1 input[name=a][value="${firstValue}"]`).isChecked());assert(await page.locator(`#p2 input[name=b][value="${secondValue}"]`).isChecked());assert.equal(await page.locator('#p1').innerText(),firstFeedback);assert(await page.locator('#p2').isVisible());
 await page.locator('#act').press('Enter');const checked=await page.locator('#fb').innerText();assert(await page.locator('#fb').isVisible());await goLearn();assert.equal(await page.locator('#fb').innerText(),checked);assert(await page.locator('#fb').isVisible());
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Phone layout fits');assert.deepEqual(errors,[]);await context.close();
}finally{await browser?.close();server.close();}
console.log('GCSE B3 reviewed source questions, scoped Learn routes and return journeys passed.');
