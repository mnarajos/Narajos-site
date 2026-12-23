import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// Audited source positions against 8ca7020; each entry also asserts its
// authored prompt, response type and tier before checking its Learn route.
const photosynthesis=[
 ['photo',1,'mcq','Which is the word equation for photosynthesis?','F'],
 ['photo',7,'short','Describe the process of photosynthesis.','F'],
 ['photo',8,'mcq','Use the table. What are X and Y?','F'],
 ['photo',10,'build','Build the word equation for photosynthesis.','F'],
 ['rate',2,'multi','Which three factors affect the rate of photosynthesis?','F'],
 ['rate',3,'mcq','The graph shows the rate of photosynthesis at different light intensities. Why does the rate stop increasing at high light intensity?','F'],
 ['rate',6,'mcq','How is light intensity changed in the pondweed practical?','F'],
 ['rate',12,'mcq','A student investigates light intensity and photosynthesis in pondweed. Here are four steps from his method. Which step would make his results invalid?','F'],
 ['rate',15,'mcq','Which graph shows how light intensity affects the rate of photosynthesis, when carbon dioxide is in short supply?','F'],
 ['limitht',1,'mcq','A lamp is moved from 10 cm to 20 cm away from some pondweed. What happens to the light intensity?','HT'],
 ['limitht',3,'mcq','At the same high light intensity, why is the 0.1% CO_2 curve higher than the 0.04% CO_2 curve?','HT'],
 ['limitht',7,'two','On a bright, warm day, a grower adds extra carbon dioxide to a greenhouse and the plants grow faster. Which factor was limiting photosynthesis?','HT']
];
const excluded=[
 ['photo',12,'mcq','A question asks: ‘Explain how the glucose made in photosynthesis increases the mass of a plant.’ Which answer stays on the question?','F'],
 ['glucose',1,'multi','Which three are uses of the glucose made in photosynthesis?','F'],
 ['limitht',2,'mcq','A lamp is moved from 30 cm to 10 cm away from some pondweed. By what factor does the light intensity increase?','HT'],
 ['rate',8,'short','Describe how to investigate the effect of light intensity on the rate of photosynthesis in pondweed.','F'],
 ['rate',9,'two','A lamp is moved closer to some pondweed. What happens to the number of bubbles made each minute?','F'],
 ['rate',11,'sort','A student investigates how light intensity affects the rate of photosynthesis in pondweed. Sort each variable into the right group.','F'],
 ['rate',14,'two','Required practical: the bubbles come out too fast to count. Which improvement is best?','F']
];
const photoTasks=['Which gas does photosynthesis produce?','What does the rate do from medium to high light?','Which result would support carbon dioxide being limiting?','Pondweed under a bright lamp produces oxygen faster after it is warmed slightly. Light and carbon dioxide stay the same. Which factor could have been limiting before warming?','Increasing light leaves a positive oxygen production rate unchanged. What should you test next?'];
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
const respTasks=['Which substance is used in aerobic respiration and is not needed for anaerobic respiration?','Which anaerobic product is formed by muscles?','Which products does yeast make when it respires anaerobically?','Yeast makes bubbles in bread dough without an oxygen supply. What gas is in the bubbles?','Why is less energy transferred per glucose molecule in anaerobic respiration?','During a fast run, why do breathing rate and heart rate increase?'];
const photo='/science-catch-up/lesson/?topic=photosynthesis-limits&year=10';
const respiration='/science-catch-up/lesson/?topic=respiration-exercise&year=10';
const {server,base}=await servePublic();let browser;
try{
 browser=await chromium.launch({headless:true,...(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{})});
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'});
 await context.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,r=>r.abort());
 const page=await context.newPage();await page.addInitScript(()=>{window.name='kstest';});await page.clock.install();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/science-catch-up/?year=10&topic=B4');
 for(const id of ['photosynthesis-limits','respiration-exercise'])assert(await page.locator(`a[href="/science-catch-up/lesson/?topic=${id}&year=10"]`).count(),`${id}: existing Year10 link`);
 // Every old pilot task URL still opens its own prompt with Hint and Reteach.
 for(const [path,tasks] of [[photo,photoTasks],[respiration,respTasks]]) for(let i=0;i<tasks.length;i++){
  await page.goto(base+path+`&task=${i+1}`);const task=page.locator('.school-check');
  await task.getByRole('heading',{name:tasks[i],exact:true}).waitFor();
  assert.match(page.url(),new RegExp(`[?&]task=${i+1}(?:&|$)`));
  assert(await task.getByRole('button',{name:'Hint',exact:true}).isEnabled());
  assert.equal(await task.getByText('Reteach',{exact:true}).count(),1);
  await page.locator('.school-breadcrumb[href="/science-catch-up/?year=10"]').waitFor();
  assert.equal(await page.locator('.school-breadcrumb').getAttribute('href'),'/science-catch-up/?year=10');
 }
 await page.goto(base+respiration+'&task=1');
 const directTask=page.locator('.school-check');await directTask.getByRole('button',{name:'Hint',exact:true}).press('Enter');
 assert(!(await directTask.getByRole('button',{name: "Show answer", exact: true }).isVisible()));
 await page.clock.fastForward(10000);assert(await directTask.getByRole('button',{name: "Show answer", exact: true }).isVisible());
 await page.goto(base+respiration+'&route=challenge');
 assert(await page.getByRole('heading',{name:'Site in development'}).isVisible());
 await page.getByRole('link',{name:'Back to Revise'}).press('Enter');await page.locator('.school-check').waitFor();
 // Direct pilot completion remains a path back to B4, not a nested or lost task.
 for(const [path,answer,n] of [[photo,'Change one other potential limiting factor.',5],[respiration,'To deliver more oxygen to working muscles',6]]){
  await page.goto(base+path+'&task='+n);const task=page.locator('.school-check');await task.getByRole('radio',{name:answer,exact:true}).check();await task.getByRole('button',{name:'Check',exact:true}).press('Enter');
  await task.getByRole('button',{name:'Return to B4 revision',exact:true}).press('Enter');await page.waitForURL('**/gcse/#topic-b4');
 }
 const respiratory=[
  ['exercise',2,'mcq','Why does heart rate increase during exercise?','F'],
  ['exercise',3,'mcq','What happens when muscles don’t get enough oxygen?','F'],
  ['exercise',6,'two','A student starts to run. What happens to their breathing rate?','F'],
  ['exercise',8,'build','Build the word equation for anaerobic respiration in muscles.','F'],
  ['exercise',9,'two','A question asks: “Explain why muscles may respire anaerobically during vigorous exercise.” (2 marks) Which answer would score more marks?','F'],
  ['exercise',10,'mcq','What happens to the lactic acid after exercise?','HT'],
  ['exercise',11,'mcq','What is oxygen debt?','HT'],
  ['exercise',12,'mcq','Why does the heart rate stay high for a few minutes after the exercise stops?','HT']
 ];
 async function loadSource(set,index,prompt,type,tier){
  await page.goto(base+`/gcse/#lesson-b4-${set}`);
  const q=JSON.parse(await page.evaluate(i=>window.__k.ev(`JSON.stringify(L.c.qs[${i}-1])`),index));
  assert.equal(q.q,prompt,`${set} Q${index} prompt`);assert.equal(q.t,type,`${set} Q${index} type`);assert.equal(q.tier,tier,`${set} Q${index} tier`);
  await page.evaluate(i=>window.__k.ev(`L.queue=[L.c.qs[${i}-1]];L.i=0;L.total=1;L.first=new Map();L.retried=new Set();L.phase="q";showQ()`),index);
  assert(await page.locator('#qf').isVisible());
  return q;
 }
 const labels={photo:'Photosynthesis inputs and products',rate:'Limiting factors and the pondweed method',limitht:'Doubling lamp distance',exercise:'Exercise, oxygen supply and recovery'};
 for(const row of [...photosynthesis,...respiratory]){
  const [set,index,type,prompt,tier]=row;const source=await loadSource(set,index,prompt,type,tier);
  const label=set==='limitht'&&index!==1?'Interacting limiting factors':labels[set];
  const button=page.getByRole('button',{name:`Reteach: ${label}`,exact:true});await button.press('Enter');
  const frame=page.frameLocator('#gcse-learn-dialog iframe');
  await frame.getByRole('heading',{name:set==='exercise'?'Respiration in muscles and yeast':'Photosynthesis and limiting factors',exact:true}).waitFor();
  const src=new URL(await page.locator('#gcse-learn-dialog iframe').getAttribute('src'),base);
  assert.equal(src.searchParams.get('topic'),set==='exercise'?'respiration-exercise':'photosynthesis-limits');
  assert.equal(src.searchParams.get('year'),'10');assert.equal(src.searchParams.get('revise'),set);
  assert.equal(src.searchParams.get('route'),'learn');
  if(set==='limitht'&&index===1){
   assert.equal(src.searchParams.get('focus'),'light-distance');
   const higher=frame.getByText('Higher Tier',{exact:true}).locator('..');
   assert(await higher.evaluate(el=>el.open),'Doubled-distance support opens its Higher Tier note');
   assert(await higher.isVisible(),'Doubled-distance support is visible');
   assert.match(await higher.innerText(),/doubling (?:the )?distance gives about one quarter/i);
  }
  if(set==='exercise'&&index===6){
   assert(await frame.getByText(/During exercise breathing rate rises to bring in more oxygen and remove more carbon dioxide/i).isVisible(),'Breathing-rate science is immediately visible');
  }
  if(set==='exercise'&&[10,11,12].includes(index)){
   assert.equal(src.searchParams.get('focus'),'oxygen-debt');
   const higher=frame.getByText('Higher Tier',{exact:true}).locator('..');
   assert(await higher.evaluate(el=>el.open),'Oxygen-debt support opens its Higher Tier note');
   assert.match(await higher.innerText(),/oxygen debt is the extra oxygen needed after exercise to support recovery/i);
   if(index===11) assert.match(source.opts[source.a],/extra oxygen needed after exercise.*lactic acid/i);
   if(index===12) assert.match(source.opts[source.a],/oxygen for recovery after exercise/i);
   assert.doesNotMatch(source.opts[source.a]+' '+(source.why||''),/oxygen (?:reacts?|is used to react) with (?:the )?lactic acid/i,'Avoid implying a direct oxygen–lactate reaction');
  }
  await page.getByRole('button',{name:'Return to question',exact:true}).press('Enter');await page.locator('#gcse-learn-dialog').waitFor({state:'detached'});
 }
 await loadSource('exercise',11,'What is oxygen debt?','mcq','HT');
 await page.locator('input[name=a][value="2"]').press('Space');await page.locator('#act').press('Enter');
 const storedOxygenFeedback=await page.locator('#fb').innerText();
 assert.match(storedOxygenFeedback,/oxygen debt is the extra oxygen needed after exercise to support recovery/i,'Feedback distinguishes recovery oxygen from oxygen stored before exercise');
 assert.doesNotMatch(storedOxygenFeedback,/muscles don.t store oxygen/i,'Feedback does not deny that muscles store oxygen');
 // Check the reason for the vertical difference at fixed light intensity.
 const curveQuestion = photosynthesis.find(([set, index]) => set === 'limitht' && index === 3);
 for (const [choice, feedback] of [
  ['More carbon dioxide is available as a reactant for photosynthesis', /carbon dioxide limits the rate/i],
  ['The plants on the higher curve receive more light', /same point on the horizontal axis/i],
  ['Carbon dioxide supplies the energy for photosynthesis', /light supplies the energy/i],
  ['The higher curve shows more carbon dioxide produced by photosynthesis', /vertical axis shows the rate/i]
 ]) {
  const [set, index, type, prompt, tier] = curveQuestion;
  await loadSource(set, index, prompt, type, tier);
  await page.getByRole('radio', {name: choice, exact: true}).press('Space');
  await page.locator('#act').press('Enter');
  assert.match(await page.locator('#fb').innerText(), feedback);
  assert.equal(await page.locator('#qf .opt.right input:checked').count(), choice.startsWith('More carbon dioxide') ? 1 : 0);
 }
 // The agreed oxygen-debt wording correction also covers the existing key
 // ideas and adjacent unlinked questions without expanding the audited set.
 const q13=await loadSource('exercise',13,'Explain what is meant by an oxygen debt.','short','HT');
 assert.equal(await page.locator('#question-learn').count(),0,'Exercise Q13 is outside the audited mapping');
 assert.match(q13.marks.join(' '),/extra oxygen needed after exercise to support recovery/i);
 assert.doesNotMatch(q13.marks.join(' '),/oxygen (?:reacts?|is used to react) with (?:the )?lactic acid/i);
 const key=await page.evaluate(()=>window.__k.ev('DATA.b4.byId.exercise.key.join(" ")'));
 assert.match(key,/oxygen debt.*extra oxygen needed after exercise to support recovery/i);
 assert.doesNotMatch(key,/oxygen (?:reacts?|is used to react) with (?:the )?lactic acid/i);
 const trap=await loadSource('traps',10,'After a race, a runner keeps breathing deeply for several minutes. Why?','mcq','HT');
 assert.equal(await page.locator('#question-learn').count(),0,'Exam traps Q10 remains outside the audited mapping');
 assert.doesNotMatch(trap.opts[trap.a]+' '+(trap.why||''),/oxygen (?:reacts?|is used to react) with (?:the )?lactic acid/i);
 // Questions needing further content review are explicitly not paired.
 for(const [set,index,type,prompt,tier] of excluded){
  await loadSource(set,index,prompt,type,tier);
  assert.equal(await page.locator('#question-learn').count(),0,`${set} Q${index} remains unpaired`);
 }
 // Aerobic and anaerobic respiration has its own written Learn page.
 await writtenLesson(page,base,'b4','resp','Aerobic and anaerobic respiration');
 // A bank draft and checked feedback survive a visit through Learn, a
 // particular pilot task, Reteach and Return to the original question.
 for(const checked of [false,true]){
  await page.evaluate(()=>localStorage.removeItem('narajos.catchup.v1.10.respiration-exercise'));
  await loadSource('exercise',3,'What happens when muscles don’t get enough oxygen?','mcq','F');
  const selected=page.locator('input[name=a]').first();await selected.press('Space');const value=await selected.inputValue(),prompt=await page.locator('#qf legend').innerText(),tier=await page.evaluate(()=>window.__k.ev('L.tier'));
  if(checked)await page.locator('#act').press('Enter');
  const feedback=checked?await page.locator('#fb').innerText():'';
  await page.getByRole('button',{name:'Reteach: Exercise, oxygen supply and recovery',exact:true}).press('Enter');
  const dialog=page.locator('#gcse-learn-dialog'),frame=page.frameLocator('#gcse-learn-dialog iframe');
  await frame.getByRole('heading',{name:'Respiration in muscles and yeast',exact:true}).waitFor();
  const nav=frame.getByRole('navigation',{name:'Learning routes'});await nav.getByRole('link',{name:'Revise',exact:true}).press('Enter');
  const chooser=frame.locator('.school-b4-task-chooser');await chooser.locator('summary').press('Enter');
  await chooser.getByRole('link',{name:respTasks[1],exact:true}).press('Enter');
  const task=frame.locator('.school-check');await task.getByRole('heading',{name:respTasks[1],exact:true}).waitFor();
  await task.getByRole('radio',{name:'Lactic acid',exact:true}).check();
  const reteach=task.locator('.school-b4-teaching');await reteach.locator('summary').press('Enter');await reteach.getByRole('button',{name:'Return to question',exact:true}).press('Enter');
  assert(await task.getByRole('radio',{name:'Lactic acid',exact:true}).isChecked(),'Pilot Reteach preserves its own draft');
  assert.match(await frame.locator('body').evaluate(()=>location.search),/[?&]task=2(?:&|$)/,'Pilot stays on its selected task');
  await page.getByRole('button',{name:'Return to question',exact:true}).press('Enter');await dialog.waitFor({state:'detached'});
  assert(await page.locator(`input[name=a][value="${value}"]`).isChecked(),'Bank response survives nested pilot');
  assert.equal(await page.locator('#qf legend').innerText(),prompt);assert.equal(await page.evaluate(()=>window.__k.ev('L.tier')),tier);
  if(checked)assert.equal(await page.locator('#fb').innerText(),feedback);else assert(await page.locator('#fb').isHidden());
 }
 // Photosynthesis uses its existing pilot directly: Reteach returns to that
 // same pilot task, then the outer Return restores the bank response/feedback.
 for(const checked of [false,true]){
  await page.evaluate(()=>localStorage.removeItem('narajos.catchup.v1.10.photosynthesis-limits'));
  await loadSource('photo',1,'Which is the word equation for photosynthesis?','mcq','F');
  const selected=page.locator('input[name=a]').first();await selected.press('Space');
  const value=await selected.inputValue(),prompt=await page.locator('#qf legend').innerText(),tier=await page.evaluate(()=>window.__k.ev('L.tier'));
  if(checked)await page.locator('#act').press('Enter');const feedback=checked?await page.locator('#fb').innerText():'';
  await page.getByRole('button',{name:'Reteach: Photosynthesis inputs and products',exact:true}).press('Enter');
  const dialog=page.locator('#gcse-learn-dialog'),frame=page.frameLocator('#gcse-learn-dialog iframe'),task=frame.locator('.school-check');
  await task.getByRole('heading',{name:photoTasks[0],exact:true}).waitFor();
  const chooser=frame.locator('.school-b4-task-chooser');await chooser.locator('summary').press('Enter');
  await chooser.getByRole('link',{name:photoTasks[1],exact:true}).press('Enter');
  await task.getByRole('heading',{name:photoTasks[1],exact:true}).waitFor();
  await task.getByRole('radio',{name:'It drops to zero.',exact:true}).press('Space');
  const reteach=task.locator('.school-b4-teaching');await reteach.locator('summary').press('Enter');await reteach.getByRole('button',{name:'Return to question'}).press('Enter');
  assert(await task.getByRole('radio',{name:'It drops to zero.',exact:true}).isChecked(),'Photo Reteach preserves the selected task response');
  assert.match(await frame.locator('body').evaluate(()=>location.search),/[?&]task=2(?:&|$)/,'Photo pilot stays on the selected task');
  await page.getByRole('button',{name:'Return to question',exact:true}).press('Enter');await dialog.waitFor({state:'detached'});
  assert(await page.locator(`input[name=a][value="${value}"]`).isChecked(),'Photo Learn preserves bank response');
  assert.equal(await page.locator('#qf legend').innerText(),prompt,'Photo Learn restores the exact bank question');
  assert.equal(await page.evaluate(()=>window.__k.ev('L.tier')),tier,'Photo Learn preserves the bank tier');
  if(checked)assert.equal(await page.locator('#fb').innerText(),feedback);else assert(await page.locator('#fb').isHidden());
 }
 // The photo pilot task chooser must retain a draft even when storage is blocked.
 const blocked=await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
 await blocked.addInitScript(()=>{window.name='kstest';Storage.prototype.getItem=function(){throw new Error('blocked');};Storage.prototype.setItem=function(){throw new Error('blocked');};});
 await blocked.goto(base+'/gcse/#lesson-b4-photo');
 await blocked.evaluate(()=>window.__k.ev('L.queue=[L.c.qs[0]];L.i=0;L.total=1;L.first=new Map();L.retried=new Set();L.phase="q";showQ()'));
 await blocked.getByRole('button',{name:'Reteach: Photosynthesis inputs and products'}).press('Enter');
 const frame=blocked.frameLocator('#gcse-learn-dialog iframe'),task=frame.locator('.school-check');
 await task.getByRole('heading',{name:photoTasks[0],exact:true}).waitFor();await task.getByRole('radio',{name:'Carbon dioxide',exact:true}).check();
 let chooser=frame.locator('.school-b4-task-chooser');await chooser.locator('summary').press('Enter');await chooser.getByRole('link',{name:photoTasks[1],exact:true}).press('Enter');
 await task.getByRole('heading',{name:photoTasks[1],exact:true}).waitFor();await chooser.locator('summary').press('Enter');await chooser.getByRole('link',{name:photoTasks[0],exact:true}).press('Enter');
 await task.getByRole('heading',{name:photoTasks[0],exact:true}).waitFor();assert(await task.getByRole('radio',{name:'Carbon dioxide',exact:true}).isChecked(),'Pilot task chooser retains a draft when storage is unavailable');
 await blocked.getByRole('button',{name:'Return to question',exact:true}).press('Enter');await blocked.locator('#gcse-learn-dialog').waitFor({state:'detached'});await blocked.close();
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Phone layout fits');assert.deepEqual(errors,[]);await context.close();
}finally{await browser?.close();server.close();}
console.log('GCSE B4 reviewed Learn and pilot return journeys passed.');
