// Lesson hub pilot (A-level Topic 2): one row per lesson with a Revise shortcut, "More for this lesson" on Learn pages,
// an Independent Practice button after the teaching, and every earlier address still opening its page.
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const site=await servePublic();
const browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
const app=site.base+'/alevel/';
// Every maths skill belongs to at least one lesson, under the same name, so the lesson can send students to it.
{
 const list=readFileSync('public/alevel/index.html','utf8').split('\nvar SKILLS=[')[1].split('\n];')[0],hub=readFileSync('public/alevel/lesson-hub.js','utf8');
 const skills=[...list.matchAll(/\{id:"(\w+)",.*?name:"([^"]+)"/g)].map(m=>[m[1],m[2]]);
 assert(skills.length>=25,'the maths skills list was read');
 for(const [id,name] of skills)assert(hub.includes(`sk("${id}","${name}")`)||hub.includes(`skill:{id:"${id}",name:"${name}"}`),`${id}: no lesson links to this maths skill by its name`);
}
// Every address the Topic 2 lesson cards linked to before the pilot.
const earlier=['#catchup-a2-euk','#lesson-a2-euk','#catchup-a2-prok','#lesson-a2-prok','#catchup-a2-membrane','#lesson-a2-membrane','#practical-4',
 '#catchup-a2-mitosis','#lesson-a2-mitosis','#catchup-a2-diffusion','#lesson-a2-diffusion','#theory-a2-osmosis','#lesson-a2-osmosis','#theory-a2-osmosis?route=challenge','#practical-3',
 '#catchup-a2-active','#lesson-a2-active','#catchup-a2-phago','#lesson-a2-phago','#immunity-cellmed?route=learn','#lesson-a2-cellmed','#immunity-cellmed?route=challenge',
 '#immunity-humoral?route=learn','#lesson-a2-humoral','#immunity-humoral?route=challenge','#immunity-vaccines?route=learn','#lesson-a2-vaccines','#immunity-vaccines?route=challenge',
 '#catchup-a2-hiv','#lesson-a2-hiv','#challenge-a2-hiv','#catchup-a2-micro','#lesson-a2-micro','#catchup-a2-fract','#lesson-a2-fract','#challenge-a2-fract',
 '#catchup-a2-mitindex','#lesson-a2-mitindex','#practical-2','#lesson-a2-ctx2','#catchup-a2-ctx2','#lesson-a2-pass2','#catchup-a2-pass2',
 '#lesson-a2-pass2b','#catchup-a2-pass2b','#lesson-a2-osmchain','#catchup-a2-osmchain'];
const practicePages=['/alevel/independent-practice/co-transport/','/alevel/independent-practice/immunity-evidence/','/alevel/independent-practice/hiv-evidence/','/alevel/independent-practice/fractionation-evidence/'];
const fits=page=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1);
const visibleCount=(page,selector)=>page.locator(selector).evaluateAll(nodes=>nodes.filter(n=>n.offsetParent).length);

try{
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,route=>route.abort());
  // Saved progress on this device still shows on the row.
  await page.addInitScript(()=>{const key='keystone-aqa-alevel-biology-v1';if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({tier:'FH',tierSet:true,best:{'a2:euk':{FH:80,checkedIndependent:{FH:80}}},slop:{}}));});

  // Topic page: every lesson is one row with exactly two links.
  await page.goto(app+'#topic-a2');
  const rows=page.locator('main li.lesson-row');
  await rows.first().waitFor();
  const data=await rows.evaluateAll(items=>items.map(li=>{
   const links=[...li.querySelectorAll('a:not(.lesson-row-spec):not(.lesson-icon)')],title=li.querySelector('.lesson-row-title'),second=li.querySelector('.lesson-row-revise'),spec=li.querySelector('.lesson-row-spec');
   const visible=li.offsetParent!==null;
   return {links:links.length,title:title.textContent.trim(),titleHref:title.getAttribute('href'),second:second?second.textContent.replace(/\s+/g,' ').trim():'',secondHref:second?second.getAttribute('href'):'',
    titleHeight:visible?li.getBoundingClientRect().height:48,secondHeight:visible&&second?second.getBoundingClientRect().height:44,
    also:[...li.querySelectorAll('.lesson-icon .sr-only')].map(x=>x.textContent).join(', '),iconLinks:[...li.querySelectorAll('a.lesson-icon')].map(a=>a.dataset.icon+'>'+a.getAttribute('href')+'>'+a.getAttribute('aria-label')),plainIcons:li.querySelectorAll('span.lesson-icon').length,
    meta:li.querySelector('.lesson-row-notes')?.textContent||'',text:(()=>{const copy=li.cloneNode(true);copy.querySelectorAll('.sr-only').forEach(x=>x.remove());return copy.textContent;})(),
    spec:spec?{text:spec.textContent,href:spec.getAttribute('href'),label:spec.getAttribute('aria-label'),target:spec.target,rel:spec.rel,underline:getComputedStyle(spec).textDecorationLine,weight:getComputedStyle(spec).fontWeight,sameLine:!visible||Math.abs(spec.getBoundingClientRect().bottom-[...title.getClientRects()].pop().bottom)<8,height:visible?spec.getBoundingClientRect().height:24}:null};
  }));
  assert.equal(data.length,17,'Topic 2 lists its 15 lessons, one mixed revision set and one exam technique set');
  for(const row of data){
   assert.equal(row.links,/^Read the passage/.test(row.title)?1:2,`${row.title}: a title and one shortcut`);
   assert.equal(row.plainIcons,0,`${row.title}: with a mouse every icon is a shortcut`);
   assert.doesNotMatch(row.text,/AQA spec|Also:|Challenge|Independent Practice|Questions only/,`${row.title}: no extra words in the box`);
   // A passage set is one activity with no separate Revise page, so its box has no Revise button.
   if(/^Read the passage/.test(row.title)){assert.equal(row.second,'',`${row.title}: no Revise button`);continue;}
   assert.notEqual(row.titleHref,row.secondHref,`${row.title}: the two links go to different pages`);
   assert(row.titleHeight>=48&&row.secondHeight>=44,`${row.title}: touch-sized targets`);
   assert(row.second.endsWith(': '+row.title),`${row.title}: the shortcut is named for its lesson`);
  }
  const by=title=>data.find(row=>row.title===title);
  assert.deepEqual([by('Eukaryotic cell structure').titleHref,by('Eukaryotic cell structure').secondHref],['#catchup-a2-euk','#lesson-a2-euk']);
  assert.match(by('Eukaryotic cell structure').second,/^Revise/);
  assert.match(by('Eukaryotic cell structure').meta,/Recorded best 80%/,'saved progress is still shown');
  assert.equal(by('Eukaryotic cell structure').also,'Challenge');
  assert.equal(by('Osmosis and water potential (RP3)').also,'Required practical 3, Simulation, Maths skill: Percentage change in mass, Exam skill: Water potential and calibration, Challenge');
  assert.deepEqual(by('Osmosis and water potential (RP3)').iconLinks,['practical>#practical-3>Required practical 3: Osmosis and water potential (RP3)','simulation>/alevel/water-potential/>Simulation: Osmosis and water potential (RP3)','skill>#practice-pct>Maths skill: Percentage change in mass: Osmosis and water potential (RP3)','exam>#exam-osmosis>Exam skill: Water potential and calibration: Osmosis and water potential (RP3)','challenge>#theory-a2-osmosis?route=challenge>Challenge: Osmosis and water potential (RP3)']);
  assert.deepEqual(by('HIV and monoclonal antibodies').iconLinks.map(x=>x.split('>')[1]),['/alevel/independent-practice/hiv-evidence/','#challenge-a2-hiv']);
  assert.equal(by('Microscopes and magnification').also,'Independent Practice, Maths skill: Magnification and units, Challenge');
  assert.equal(by('Microscopes and magnification').iconLinks.filter(x=>x.startsWith('challenge>')).length,1);
  assert.equal(by('Active transport and co-transport').also,'Video in this lesson, Independent Practice, Challenge activity: Cholera and oral rehydration');
  // The specification reference: "2.1.1" beside the title, a quiet link to that section on the AQA website.
  const spec=by('Eukaryotic cell structure').spec;
  assert.equal(spec.text,'2.1.1');
  assert.equal(spec.href,'https://www.aqa.org.uk/subjects/biology/a-level/biology-7402/specification/subject-content/cells#:~:text=3.2.1.1');
  assert.match(spec.label,/^AQA specification 3\.2\.1\.1 \(opens the AQA website in a new tab\)$/);
  assert.equal(spec.target,'_blank');assert.match(spec.rel,/noopener/);
  assert.equal(spec.underline,'none');assert(Number(spec.weight)<=400,'the reference is not bold');
  assert(spec.sameLine,'the reference sits on the title line');assert(spec.height>=24,'the reference keeps a minimum target size');
  assert(data.filter(row=>row.spec).length>=15,'lessons carry their specification reference');
  assert.equal(by('B lymphocytes and antibodies').titleHref,'#immunity-humoral?route=learn');
  assert.equal(by('B lymphocytes and antibodies').also,'Video in this lesson, Independent Practice, Challenge');
  const questionSets=data.filter(row=>row.second&&!/^Revise/.test(row.second));
  assert.equal(questionSets.length,0,'every row offers Revise; there is no separate Key ideas or Passage guidance button');
  // The exam-trap lessons are retired: their questions sit in the lessons they apply to, so no row is titled "Common exam traps".
  assert.equal(data.filter(row=>/^Common exam traps/.test(row.title||'')).length,0);
  assert.equal(by('Unfamiliar contexts: cells').titleHref,'#catchup-a2-ctx2');
  // The two passages are Challenge activities (teacher's other work): cholera on the Active transport box, phage therapy as a topic activity.
  assert.match(by('Active transport and co-transport').also,/Challenge activity: Cholera and oral rehydration$/);
  assert.equal(await page.locator('main .topic-challenge-activities a[href="#lesson-a2-pass2b"]').count(),1);
  assert.equal(await page.locator('main li.lesson-row .badge').count(),0,'no Stretch badge');
  // Flashcards sit under the topic title as two compact buttons, not in the fold-out at the bottom.
  const flash=page.locator('main section.topic-flash');
  assert.deepEqual(await flash.locator('a').evaluateAll(list=>list.map(a=>a.textContent.trim()+'>'+a.getAttribute('href'))),['Flashcards>#cards-a2','Two-minute round>#quick-a2']);
  assert.equal(await flash.locator('a svg.lesson-more-icon').count(),2,'Flashcards and Two-minute round each carry an icon');
  assert(await flash.evaluate(el=>Boolean(el.compareDocumentPosition(document.querySelector('main section.stage'))&Node.DOCUMENT_POSITION_FOLLOWING)),'flashcards come before the lessons');
  assert((await flash.locator('a').evaluateAll(list=>list.map(a=>a.getBoundingClientRect().height))).every(h=>h>=44&&h<=60),'flashcard buttons are compact');
  assert.equal(await page.locator('main a[href="#cards-a2"]').count(),1);
  // Lessons run in specification order under headings for parts of the topic.
  assert.deepEqual(await page.locator('main > section.stage > h2').allInnerTexts().then(list=>list.map(x=>x.toUpperCase())),['2A CELL STRUCTURE AND DIVISION','2B CELL MEMBRANES','2C CELLS AND THE IMMUNE SYSTEM','MIXED REVISION','TOPIC CHALLENGE ACTIVITIES']);
  const order=data.filter(row=>row.spec).slice(0,15).map(row=>row.spec.text);
  assert.deepEqual(order,['2.1.1','2.1.2','2.1.3','2.1.3','2.2','2.2','2.3','2.3','2.3','2.3','2.4','2.4','2.4','2.4','2.4']);
  // Topic header and the whole-topic sections under the lessons.
  assert.equal((await page.locator('main p.spec').innerText()).trim(),'Paper 1');
  const more=page.locator('main section.topic-more');
  assert.equal(await more.count(),1);
  assert.deepEqual(await more.locator(':scope > details > summary').evaluateAll(items=>items.map(el=>el.firstChild.textContent.trim())),['Exam technique']);
  assert(await more.evaluate(el=>[...document.querySelectorAll('main section.stage')].filter(s=>!el.contains(s)).every(s=>s.compareDocumentPosition(el)&Node.DOCUMENT_POSITION_FOLLOWING)),'the whole-topic sections come after every lesson');
  assert.equal(await more.locator(':scope > details > summary .topic-more-note').count(),0);
  assert.doesNotMatch(await page.locator('main').textContent(),/Prerequisite questions/,'the separate prerequisite list is not shown');
  // No Skills fold-out: maths skills and the topic's own exam skill are reached from their lessons, the general exam skills from the course's Exam Skills page.
  assert.equal(await page.locator('main details.topic-skills').count(),0);assert.equal(await page.locator('main a[href^="#exam-"]:not(.lesson-icon)').count(),0);
  for(const name of ['Maths skill: Magnification and units','Maths skill: Mitotic index','Maths skill: Percentage change in mass','Exam skill: Water potential and calibration'])assert.equal(data.filter(row=>row.also.split(', ').includes(name)).length,1,name+' is shown on one lesson');
  // Every box is the same height, Revise sits in the middle of its side, and icons sit on an even grid, pushed left, always in the same order.
  const geometry=await rows.evaluateAll(items=>items.filter(li=>!li.closest('details:not([open])')).map(li=>{
   const box=li.getBoundingClientRect(),revise=(li.querySelector('.lesson-row-revise')||li).getBoundingClientRect(),title=li.querySelector('.lesson-row-title').getClientRects()[0];
   const icons={};li.querySelectorAll('.lesson-icon').forEach(el=>{icons[el.dataset.icon]=Math.round(el.getBoundingClientRect().left-title.left);});
   return {list:[...document.querySelectorAll('main ul.concepts')].indexOf(li.parentElement),height:Math.round(box.height),reviseOffset:Math.abs((revise.top+revise.height/2)-(box.top+box.height/2)),titleTop:Math.round(title.top-box.top),titleLeft:Math.round(title.left-box.left),icons,places:li.querySelectorAll('.lesson-icon,.lesson-icon-slot').length,
    names:[...li.querySelectorAll('.lesson-icon')].every(el=>el.dataset.tip===el.querySelector('.sr-only').textContent&&!el.title&&el.querySelector('svg[aria-hidden="true"]'))};
  }));
  assert.equal(geometry.length,16);
  // Below 360 px the longest title needs more lines than the shared height allows, so that box alone may grow.
  for(const list of new Set(geometry.map(g=>g.list)))assert.equal(new Set(geometry.filter(g=>g.list===list).map(g=>g.height)).size,1,'lesson boxes in one list share one height');
  // With the site's own font loaded, every list has the same box height from 360 px wide.
  if(width>=360&&await page.evaluate(()=>document.fonts.check('16px "Source Sans 3"')))assert(new Set(geometry.map(g=>g.height)).size<=2,'lists share a box height unless a title needs an extra line');
  assert.equal(new Set(geometry.map(g=>g.titleTop+':'+g.titleLeft)).size,1,'titles start in the same place');
  assert(geometry.every(g=>g.reviseOffset<2),'Revise is centred vertically in the box');
  assert(geometry.every(g=>g.places===Object.keys(g.icons).length&&g.names),'no blank icon places, and each icon carries its name');
  const iconOrder=['video','practice','practical','simulation','skill','exam','challenge'];
  for(const g of geometry){const kinds=Object.keys(g.icons);assert.deepEqual(kinds,iconOrder.filter(k=>kinds.includes(k)),'icons keep one order');kinds.forEach((k,i)=>assert(Math.abs(g.icons[k]-g.icons[kinds[0]]-i*30)<=1&&Math.abs(g.icons[kinds[0]])<=4,'icons sit on an even grid from the left edge of the title'));}
  assert(geometry.every(g=>g.icons.challenge===undefined||Object.values(g.icons).every(x=>x<=g.icons.challenge)),'Challenge is always the right-most icon');
  // Hovering an icon shows its name at once (no browser tooltip delay), and with a mouse the icon is a shortcut.
  const hint=page.locator('main li.lesson-row',{hasText:'Cell fractionation'}).locator('.lesson-icon[data-icon="challenge"]');
  await hint.scrollIntoViewIfNeeded();await page.evaluate(()=>scrollBy(0,-150));
  await hint.hover();
  assert.equal(await hint.evaluate(el=>getComputedStyle(el,'::after').content),'"Challenge"');
  await hint.click();
  await page.waitForFunction(()=>location.hash==='#challenge-a2-fract');
  await page.goto(app+'#topic-a2');await rows.first().waitFor();
  // A click on the empty part of a box still opens the lesson.
  const blank=page.locator('main li.lesson-row').first().locator('.lesson-row-meta');
  await blank.scrollIntoViewIfNeeded();const spot=await blank.boundingBox();await page.mouse.click(spot.x+spot.width/2,spot.y+spot.height/2);
  await page.waitForFunction(()=>location.hash==='#catchup-a2-euk');
  // The topic's own exam skill is linked from its lesson and opens a real page.
  await page.goto(app+'#theory-a2-osmosis');const examSkill=page.getByRole('navigation',{name:'More for this lesson'}).getByRole('link',{name:'Exam skill: Water potential and calibration'});await examSkill.waitFor();await examSkill.click();
  await page.waitForFunction(()=>location.hash==='#exam-osmosis');await page.locator('#exam-host h1').waitFor();
  await page.goto(app+'#catchup-a2-ctx2');assert.equal(await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Revise',exact:true}).getAttribute('href'),'#lesson-a2-ctx2');
  await page.goto(app+'#topic-a2');await rows.first().waitFor();await rows.first().locator('.lesson-row-title').click();
  await page.waitForFunction(()=>location.hash==='#catchup-a2-euk');
  await page.goto(app+'#catchup-a2-fract');
  // On the lesson page the same icons label where they lead.
  await page.getByRole('navigation',{name:'More for this lesson'}).waitFor();
  await page.waitForFunction(()=>document.querySelector('nav.learning-routes a.route-has-icon'));
  if(width>=380)assert.notEqual(await page.locator('nav.learning-routes a.route-has-icon').first().evaluate(el=>getComputedStyle(el,'::before').display),'none','the route tabs show their icons where there is room');
  assert.match(await page.locator('.lesson-more-label').innerText(),/^More:$/);
  assert.equal(await page.getByRole('navigation',{name:'More for this lesson'}).getByRole('link',{name:/^Independent Practice/}).locator('svg.lesson-more-icon').count(),1);
  for(const tab of ['Learn','Revise','Challenge'])assert.equal(await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:tab,exact:true}).getAttribute('data-route-icon'),tab.toLowerCase(),tab+' tab icon');
  await page.goto(app+'#topic-a2');await rows.first().waitFor();
  // The whole box opens the lesson; Revise and the specification reference keep their own targets.
  const box=page.locator('main li.lesson-row').first();
  const size=await box.boundingBox();
  await page.mouse.click(size.x+12,size.y+size.height-5);
  await page.waitForFunction(()=>location.hash==='#catchup-a2-euk');
  await page.goBack();await rows.first().waitFor();
  await box.locator('.lesson-row-revise').click();
  await page.waitForFunction(()=>location.hash==='#lesson-a2-euk');
  await page.goto(app+'#topic-a2');await rows.first().waitFor();
  assert.equal(await page.locator('main li.lesson-row .concept-links').count(),0,'no extra links on a row');
  assert(await fits(page),'topic page fits the screen');
  // Keyboard: the title comes before its shortcut.
  await page.locator('.lesson-row-title').first().focus();await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(()=>document.activeElement.className),'lesson-row-spec');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(()=>document.activeElement.className),'lesson-row-revise');
  await page.screenshot({path:`/tmp/alevel-lesson-hub-topic-${width}.png`});

  // Every A-level topic uses the same rows.
  for(const topic of ['a1','a3','a4','a5','a6','a7','a8']){
   await page.goto(app+'#topic-'+topic);await page.locator('main li.lesson-row').first().waitFor();
   assert.equal(await page.locator('main li.concept:not(.lesson-row)').count(),0,topic+': every lesson is a lesson row');
   assert.equal(await page.locator('main details.topic-skills').count(),0,topic+': no Skills fold-out');
   assert((await page.locator('main > section.stage > h2').first().innerText()).toUpperCase().startsWith(topic.slice(1)+'A '),topic+': lessons sit under headings for parts of the topic');
  }

  // Learn page with Independent Practice: a quiet link under the tabs and a button after the teaching, each once.
  // Topic buttons: short names, one height. AQA's own title stays on the topic page, and search still finds it.
  await page.goto(app);await page.locator('main ul.topics a.topic').first().waitFor();
  const heights=await page.locator('main ul.topics a.topic').evaluateAll(all=>all.map(a=>a.getBoundingClientRect().height));
  assert.equal(heights.length,8);assert(Math.max(...heights)-Math.min(...heights)<=1.5,'topic buttons have one height: '+heights);
  if(width>=360)assert(Math.max(...heights)<70,'topic names fit on one line: '+heights);
  await page.goto(app+'#topic-a4');assert.equal(await page.locator('main h1').innerText(),'Topic 4: DNA, variation & diversity');
  assert.equal(await page.locator('main .aqa-title').innerText(),'AQA’s title: Genetic information, variation, and relationships between organisms');
  await page.goto(app+'#topic-a2');await page.locator('main h1').waitFor();assert.equal(await page.locator('main .aqa-title').count(),0);
  await page.goto(app+'#catchup-a2-active');
  const lessonMore=page.getByRole('navigation',{name:'More for this lesson'});await lessonMore.waitFor();
  assert.equal(await lessonMore.locator('.lesson-more-item').count(),await lessonMore.locator('a').count(),'each link sits in its own item, separated by a middle dot');
  assert.equal(await lessonMore.locator('a').count(),3);
  assert.equal(await lessonMore.getByRole('link',{name:'Challenge activity: Cholera and oral rehydration'}).getAttribute('href'),'#lesson-a2-pass2');
  assert.equal(await lessonMore.getByRole('link',{name:/^Independent Practice\s*: co-transport$/}).getAttribute('href'),'/alevel/independent-practice/co-transport/');
  assert(await lessonMore.evaluate(el=>el.previousElementSibling.matches('nav.learning-routes')),'the line sits directly under the route tabs');
  assert.equal(await page.getByRole('navigation',{name:'Learning routes'}).locator('a').count(),3,'the three route tabs stay');
  const next=page.locator('.lesson-next');
  assert.equal(await next.count(),1);assert.match(await next.innerText(),/approximately 20–25 minutes/);
  assert.match(await next.locator('a').getAttribute('class'),/\bprimary\b/);
  assert(await next.evaluate(el=>{const pager=document.querySelector('main .lesson-pager');return !pager||Boolean(el.compareDocumentPosition(pager)&Node.DOCUMENT_POSITION_FOLLOWING);}),'the button comes after the teaching and before the lesson pager');
  assert.equal(await visibleCount(page,'main a[href="/alevel/independent-practice/co-transport/"]'),2,'Independent Practice is offered at the top and the bottom only');
  assert(await fits(page));
  await page.screenshot({path:`/tmp/alevel-lesson-hub-learn-${width}.png`});

  // Learn page with a linked practical, and a step-by-step Learn page that redraws itself.
  await page.goto(app+'#catchup-a2-membrane');
  assert.equal(await page.getByRole('navigation',{name:'More for this lesson'}).getByRole('link',{name:'Required practical 4'}).getAttribute('href'),'#practical-4');
  assert.equal(await visibleCount(page,'main a[href="#practical-4"]'),1);assert.equal(await page.locator('.lesson-next').count(),0);
  assert.equal(await page.getByRole('navigation',{name:'More for this lesson'}).getByRole('link',{name:'Simulation',exact:true}).getAttribute('href'),'/alevel/beetroot/');
  // A maths skill is reached from the lesson that uses it.
  await page.goto(app+'#catchup-a2-micro');
  assert.equal(await page.getByRole('navigation',{name:'More for this lesson'}).getByRole('link',{name:'Maths skill: Magnification and units'}).getAttribute('href'),'#practice-magu');
  // The end of the lesson offers it again: alone, two skills together, and beside Independent Practice.
  for(const [lesson,skills,practice] of [['catchup-a7-hardy',[['Hardy–Weinberg','hw']],1],['catchup-a4-aseptic',[['Area of a clear zone','zone'],['Logarithms','logs']],0],['catchup-a6-speed',[['Nerve impulses: speed and frequency','nerve']],1],['catchup-a5-chromat',[['Rf values','rf']],0],['catchup-a8-fragments',[['Restriction fragments','frag'],['Logarithms','logs']],1],['theory-a2-osmosis?route=learn&task=learn-apply',[['Percentage change in mass','pct']],0],['practical-2?route=learn&task=learn-size',[['Mitotic index','mitidx']],0]]){
   await page.goto(app+'#'+lesson);const end=page.locator('main .lesson-next');await end.waitFor();
   assert.equal(await end.count(),1,lesson);
   assert.deepEqual(await end.locator('.lesson-next-skills a').evaluateAll(links=>links.map(a=>[a.textContent.replace('Practise: ',''),a.getAttribute('href').replace('#practice-','')])),skills,lesson);
   assert.equal(/one step at a time/.test(await end.innerText()),!/chromat|fragments/.test(lesson),lesson+': steps are promised only where the skill has them');
   assert.equal(await end.getByRole('link',{name:/^Next: Independent Practice/}).count(),practice,lesson);
   assert.equal(await end.locator('a.primary').count(),1,lesson+': one main button');
   const sizes=await end.locator('a.btn').evaluateAll(all=>all.map(a=>{const r=a.getBoundingClientRect();return [Math.round(r.width),Math.round(r.height)];}));
   assert.equal(new Set(sizes.map(s=>s[0])).size,1,lesson+': buttons in the box have one width: '+sizes);
   const skillHeights=sizes.slice(0,skills.length).map(s=>s[1]);assert(Math.max(...skillHeights)-Math.min(...skillHeights)<=1,lesson+': skill buttons have one height');
   assert(await fits(page),lesson);
  }
  // Lessons that move through tasks on one page show the box on the last task only, also when moving between tasks.
  for(const [early,last] of [['theory-a2-osmosis?route=learn&task=learn-cells','theory-a2-osmosis?route=learn&task=learn-apply'],['practical-2?route=learn&task=learn-apply','practical-2?route=learn&task=learn-size']]){
   await page.goto(app+'#'+early);await page.locator('main .lesson-more').waitFor();assert.equal(await page.locator('main .lesson-next').count(),0,early);
   await page.evaluate(h=>{location.hash='#'+h;},last);await page.locator('main .lesson-next').waitFor();
   await page.evaluate(h=>{location.hash='#'+h;},early);await page.waitForFunction(()=>!document.querySelector('main .lesson-next'));
  }
  await page.goto(app+'#catchup-a7-hardy');await page.locator('.lesson-next-skills a').click();
  await page.locator('#tryone').waitFor();assert.match(await page.locator('main h1').innerText(),/Hardy–Weinberg/);
  await page.goto(app+'#immunity-humoral?route=learn');
  const stepMore=page.getByRole('navigation',{name:'More for this lesson'});await stepMore.waitFor();
  assert.equal(await stepMore.getByRole('link',{name:/^Video: Humoral response/}).getAttribute('href'),'https://www.youtube.com/watch?v=mrCnPEHFCs4');
  // A curated video shows the topic page's video icon and a short title; the older link with a name and arrow is gone.
  await page.goto(app+'#catchup-a2-active');const videoLink=page.getByRole('navigation',{name:'More for this lesson'}).getByRole('link',{name:/^Video: Co-transport/});await videoLink.waitFor();
  assert.equal(await videoLink.getAttribute('href'),'https://www.youtube.com/watch?v=zn9ypKnhQZA');assert.equal(await videoLink.locator('svg.lesson-more-icon').count(),1);
  // Hovering over a link in the "More:" line names its icon, as on the topic page.
  assert.equal(await videoLink.getAttribute('data-tip'),'Video');await videoLink.hover();assert.match(await videoLink.evaluate(el=>getComputedStyle(el,'::after').content),/Video/);
  assert.equal(await page.locator('main a.al-video').count(),0);assert.doesNotMatch(await page.locator('main').innerText(),/Miss Estruch/);
  assert.equal(await page.locator('main section.topic-flash').count(),0);
  await page.goto(app+'#immunity-humoral?route=learn&task=learn-clone');
  await page.waitForFunction(()=>document.querySelectorAll('main .lesson-more').length===1);
  assert.equal(await stepMore.getByRole('link',{name:/^Independent Practice/}).getAttribute('href'),'/alevel/independent-practice/immunity-evidence/');

  // Nothing is added where there is nothing to offer, or away from Learn.
  for(const hash of ['#catchup-a2-euk','#immunity-humoral?route=challenge','#lesson-a2-active','#catchup-a6-reflex','#topic-a2']){
   await page.goto(app+hash);await page.locator('main h1').first().waitFor({state:'attached'});await page.waitForTimeout(150);
   assert.equal(await page.locator('main .lesson-more, main .lesson-next').count(),0,hash);
  }

  if(width===390){
   // Every earlier address still opens a real page, and the practice pages still exist.
   for(const hash of earlier){
    await page.goto(app+hash);await page.locator('main h1').first().waitFor({state:'attached'});
    const heading=(await page.locator('main h1').first().textContent()).trim();
    assert(heading&&!/not found/i.test(heading),`${hash} opens a page`);
    assert.doesNotMatch(await page.locator('main').innerText(),/(page|topic|lesson) (was )?not found/i,hash);
   }
   // Every link the pilot adds from a lesson page opens a real page.
   for(const lessonHash of ['#catchup-a2-membrane','#catchup-a2-mitindex','#catchup-a2-micro','#theory-a2-osmosis','#immunity-cellmed?route=learn']){
    await page.goto(app+lessonHash);const added=await page.getByRole('navigation',{name:'More for this lesson'}).locator('a').evaluateAll(list=>list.map(a=>a.getAttribute('href')));
    for(const href of added.filter(h=>h.startsWith('/'))){const response=await page.goto(site.base+href);assert.equal(response.status(),200,href);assert.doesNotMatch(await page.locator('body').innerText(),/not found/i,href);}
   }
   for(const path of practicePages){const response=await page.goto(site.base+path);assert.equal(response.status(),200,path);await page.locator('h1').waitFor();}
   // Return to a question after opening Learn still restores the answer.
   await page.goto(app+'#lesson-a2-euk');
   if(await page.locator('#go').count())await page.locator('#go').press('Enter');
   const first=page.locator('#qf input[name=a]').first();await first.focus();await page.keyboard.press('Space');
   const prompt=await page.locator('#qf legend').innerText();
   await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Learn',exact:true}).press('Enter');
   await page.getByRole('link',{name:'Return to your question'}).first().press('Enter');
   assert.equal(await page.locator('#qf legend').innerText(),prompt);assert(await first.isChecked(),'the answer is restored');
  }
  assert.deepEqual(errors,[]);await page.close();
 }
 // On a touch screen the icons stay hints: none is a link, and a tap on one opens the lesson.
 {
  const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  const page=await context.newPage();
  await page.goto(app+'#topic-a2');await page.locator('main li.lesson-row').first().waitFor();
  assert.equal(await page.locator('main li.lesson-row a.lesson-icon').count(),0);
  const touchHint=page.locator('main li.lesson-row',{hasText:'Cell fractionation'}).locator('span.lesson-icon[data-icon="practice"]');
  assert.equal(await touchHint.count(),1);
  await touchHint.scrollIntoViewIfNeeded();await touchHint.tap();
  await page.waitForFunction(()=>location.hash==='#catchup-a2-fract');
  await context.close();
 }
 console.log('A-level lesson hub pilot: Topic 2 rows, Revise shortcuts, More for this lesson, Independent Practice button, earlier addresses and question return passed at 320/390/1280px.');
}finally{await browser.close();site.server.close();}
