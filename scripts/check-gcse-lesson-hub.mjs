// Lesson hub in GCSE (docs/learning-and-ui-standards.md): lesson boxes in specification order, icons, topic buttons,
// no tabs, no concept counts, and the "More:" line on Learn pages.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const site=await servePublic();
const app=site.base+'/gcse/';
// The shared list of practicals and skills must agree with the course's own lists.
{
 const source=readFileSync(new URL('../public/gcse/index.html',import.meta.url),'utf8');
 const shared=readFileSync(new URL('../public/gcse/lesson-extras.js',import.meta.url),'utf8');
 const practicals=JSON.parse(/var PRACTICALS=(\{.*\});/.exec(shared)[1]),skills=JSON.parse(/var SKILLS=(\{.*\});/.exec(shared)[1]);
 const rps=[...source.slice(source.indexOf('var RPS=['),source.indexOf('var EQS=[')).matchAll(/\[(\d+),"([^"]+)","([a-z0-9]+)","([a-z0-9]+)"/g)];
 assert.equal(rps.length,21);
 for(const [,n,name,t,c] of rps)assert((practicals[t+'-'+c]||[]).some(p=>p[0]===Number(n)&&p[1]===name),'required practical '+n+' is on its lesson');
 assert.equal(Object.values(practicals).flat().length,21);
 const names=Object.fromEntries([...source.slice(source.indexOf('var SKILLS=[')).matchAll(/\{id:"([a-z0-9]+)",sci:"\w+",t:"([a-z0-9]*)",(?:all:1,)?(?:ht:(?:true|1),)?name:"([^"]+)"/g)].map(m=>[m[1],[m[2],m[3]]]));
 for(const [key,list] of Object.entries(skills))for(const [id,name] of list){assert(names[id],'skill '+id+' exists');assert.equal(names[id][1],name);if(['eqpick','prefix','units'].includes(id))assert(key.startsWith('p'),'physics-wide skill '+id+' sits only in physics lessons');else assert.equal(names[id][0],key.split('-')[0],'skill '+id+' sits in its own topic');}
}
const browser=await chromium.launch();
try{
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  // Topic cards and topic headers do not show a number of concepts.
  await page.goto(app+'#subject-biology');await page.locator('main a.topic').first().waitFor();
  assert.equal(await page.locator('main a.topic[href="#topic-b1"] .code').innerText(),'Topic B1');
  assert.doesNotMatch(await page.locator('main').innerText(),/\d+ concepts?/);
  // Buttons and boxes in one group are the same height; on a phone the resource buttons are also one width.
  const spread=async(selector,side)=>page.locator(selector).evaluateAll((all,side)=>{const v=all.map(e=>e.getBoundingClientRect()[side]);return v.length>1?Math.max(...v)-Math.min(...v):-1;},side);
  const even=async(selector,side,what)=>{const gap=await spread(selector,side);assert(gap>=0&&gap<=1.5,`${what} at ${width}px: ${gap}`);};
  await even('main ul.topics a.topic','height','topic buttons');
  if(width<600)await even('main nav.gcse-study-shortcuts[aria-label="Study resources"] a','width','resource buttons');
  await page.goto(app+'#topic-b1');await page.locator('main li.hub-row').first().waitFor();
  const lists=await page.locator('main ul.concepts:has(> li.hub-row)').evaluateAll(all=>all.map(ul=>{const v=[...ul.children].filter(e=>e.matches('li.hub-row')).map(e=>e.getBoundingClientRect().height);return [v.length,Math.max(...v)-Math.min(...v)];}));
  assert(lists.some(l=>l[0]>1),'a list of lesson boxes was measured');assert(lists.every(l=>l[1]<=1.5),`lesson boxes in one list have one height at ${width}px: ${JSON.stringify(lists)}`);
  await page.goto(app+'#topic-p2');
  const rows=page.locator('main li.hub-row');await rows.first().waitFor();
  assert.equal(await page.locator('main p.spec').first().innerText(),'Physics Paper 1');
  assert.doesNotMatch(await page.locator('main').innerText(),/\d+ concepts?|\d+ questions/);
  // No topic-level tabs; Flashcards and Mixed practice are compact buttons on one line.
  assert.equal(await page.locator('main nav[aria-label="Learning routes"]').count(),0);
  const actions=page.getByRole('navigation',{name:'Whole-topic revision'}).locator('a');
  assert.deepEqual(await actions.evaluateAll(list=>list.map(a=>a.textContent.trim()+'>'+a.getAttribute('href'))),['Flashcards>#cards-p2','Revise>#mix-p1-p2']);
  assert.equal(await actions.nth(1).getAttribute('aria-label'),'Revise the whole topic');
  // Lessons run in specification order under the specification's section headings.
  assert.deepEqual(await page.locator('main section.stage > h2').allInnerTexts().then(list=>list.map(text=>text.toUpperCase())),['P2.1 CURRENT, POTENTIAL DIFFERENCE AND RESISTANCE','P2.2 SERIES AND PARALLEL CIRCUITS','P2.3 DOMESTIC USES AND SAFETY','P2.4 ENERGY TRANSFERS']);
  // A topic is "Topic P2", never "6.2"; a specification point is written from the topic (P2.1).
  assert.equal(await page.locator('main h1').innerText(),'Topic P2: Electricity');
  assert.doesNotMatch(await page.locator('main').innerText(),/\b[456]\.\d+(\.\d+)* [A-Z]/);
  assert.equal(new Set(await actions.evaluateAll(list=>list.map(a=>Math.round(a.getBoundingClientRect().top)))).size,1);
  const data=await rows.evaluateAll(list=>list.map(li=>{
   const title=li.querySelector('.hub-row-title'),revise=li.querySelector('.hub-row-revise'),box=li.getBoundingClientRect(),r=revise.getBoundingClientRect();
   return {title:title.textContent.trim(),href:title.getAttribute('href'),revise:revise.getAttribute('href'),reviseName:revise.getAttribute('aria-label'),also:[...li.querySelectorAll('.hub-row-also')].map(a=>a.textContent.trim()),icons:[...li.querySelectorAll('.hub-row-icon:not([data-icon="video"])')].map(i=>i.dataset.tip),
    mid:Math.abs((r.top+r.bottom)/2-(box.top+box.bottom)/2),fits:box.right<=innerWidth+1,reviseHeight:r.height};
  }));
  assert.equal(data.length,7);
  for(const row of data){
   assert.match(row.href,/^(\/science-catch-up\/lesson\/\?|#subtopic-p2-)/,row.title+': the box opens Learn');
   assert.match(row.revise,/^#lesson-p2-/);assert.equal(row.reviseName,'Revise: '+row.title);
   assert(row.mid<=2&&row.reviseHeight>=44&&row.fits,row.title+': Revise sits in the middle of its side and the box fits');
  }
  // Series and parallel circuits has its own Learn page, so its box names no second Learn lesson.
  assert.deepEqual(data.find(row=>row.title==='Series and parallel circuits').also,[]);
  assert.deepEqual(data.map(row=>row.title),['Circuits, charge, and current','Potential difference and resistance','Resistors and I–V characteristics','Series and parallel circuits','Mains electricity','Power and energy transfer','The National Grid']);
  assert.doesNotMatch(await page.locator('main').innerText(),/Builds on/);
  // Video icons are checked by check-catchup-video-links.mjs.
  // Required practicals and maths skills are icons on the lesson that uses them, practicals first.
  assert.deepEqual(data[1].icons,['Required practical 15: Resistance of a wire','Maths skill: Potential difference, current, and resistance','Skill practice: Choose the equation']);
  assert.deepEqual(data[0].icons,['Maths skill: Charge, current, and time','Maths skill: Unit prefixes','Skill practice: Circuit symbols']);
  // Below the lessons: exam technique only. Nothing matched to a lesson is repeated there.
  assert.deepEqual(await page.locator('main .hub-topic-more > details > summary').allInnerTexts(),['Exam technique']);
  assert.equal(await page.locator('main .hub-topic-more a[href^="#practice-"], main .hub-topic-more a[href^="#practical-"]').count(),0);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  // A click on the empty part of a box opens the lesson; Revise opens the questions.
  const second=rows.nth(1);await second.scrollIntoViewIfNeeded();const box=await second.boundingBox();
  const target=data[1].href;await page.mouse.click(box.x+box.width/2,box.y+box.height-3);
  await page.waitForURL(url=>url.href.endsWith(target)||url.hash===target);
  await page.goto(app+'#topic-p2');await rows.first().waitFor();
  await rows.first().locator('.hub-row-revise').press('Enter');await page.locator('#qf').waitFor();
  // A Learn lesson opened from a box shows the lesson's practical and skills in a "More:" line under the tabs.
  // Drawing and recall skills get the pencil, not the calculator; Electronic structure carries two of them.
  await page.goto(app+'#topic-c1');await rows.first().waitFor();
  assert.deepEqual(await page.locator('li.hub-row[data-lesson="c1-shells"] .hub-row-icon:not([data-icon="video"])').evaluateAll(list=>list.map(i=>i.dataset.tip+'|'+i.dataset.icon)),['Skill practice: Electronic structure|practice','Skill practice: Build a dot and cross diagram|practice']);
  assert.deepEqual(await page.locator('li.hub-row[data-lesson="c1-isotopes"] .hub-row-icon:not([data-icon="video"])').evaluateAll(list=>list.map(i=>i.dataset.icon)),['skill'],'a calculation keeps the calculator');
  assert(!/Build a dot and cross/.test(await page.locator('.hub-topic-more').innerText()),'Build a dot and cross diagram is no longer loose in Exam technique');
  await page.goto(app+'#topic-b1');await rows.first().waitFor();
  const micro=rows.filter({hasText:'Microscopy and magnification (part 1)'});
  assert.deepEqual(await micro.locator('.hub-row-icon:not([data-icon="video"])').evaluateAll(list=>list.map(i=>i.dataset.tip)),['Required practical 1: Microscopy','Maths skill: Magnification']);
  await micro.locator('a.hub-row-title').press('Enter');
  const more=page.getByRole('navigation',{name:'More for this lesson'});await more.waitFor();
  assert.equal(await more.locator('.hub-more-label').innerText(),'More:');
  assert.deepEqual(await more.locator('a:not([target="_blank"])').evaluateAll(list=>list.map(a=>a.textContent.trim()+'>'+new URL(a.href).pathname+new URL(a.href).hash)),['Required practical 1>/gcse/#practical-1','Maths skill: Magnification>/gcse/#practice-mag']);
  assert.deepEqual(await page.getByRole('navigation',{name:'Learning routes'}).locator('a').evaluateAll(list=>list.map(a=>a.dataset.routeIcon)).then(list=>list.slice(0,2)),['learn','revise']);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  await more.getByRole('link',{name:'Required practical 1',exact:true}).press('Enter');
  await page.waitForFunction(()=>location.pathname==='/gcse/'&&location.hash.startsWith('#practical-1'));
  // Choose the equation now sits in its lessons, so it is no longer loose under Exam technique.
  await page.goto(app+'#topic-p1');await rows.first().waitFor();
  assert.equal(await page.locator('main .hub-topic-more a[href="#practice-eqpick"]').count(),0);
  // The earlier Revise address of a topic shows the same page; the Challenge address still opens.
  await page.goto(app+'#topic-p2?route=revise');await rows.first().waitFor();assert.equal(await rows.count(),7);
  await page.goto(app+'#topic-p2?route=challenge');await page.getByRole('heading',{name:'Site in development',exact:true}).waitFor();
  assert.deepEqual(errors,[]);await page.close();
 }
 console.log('GCSE lesson hub: lesson boxes, topic buttons, no tabs or concept counts, and earlier addresses passed at 320, 390 and 1280 px.');
}finally{// Phone tabs stay one line tall even when the site font is missing and a wider one is used.
  {const phone=await browser.newPage({viewport:{width:390,height:844}});
  await phone.goto(app+'#subtopic-b2-foodtests?route=learn');await phone.locator('nav.learning-routes a').first().waitFor();
  await phone.addStyleTag({content:'*{font-family:"DejaVu Sans",Verdana,sans-serif!important}'});
  const tabs=await phone.locator('nav.learning-routes a').evaluateAll(l=>l.map(a=>[a.getBoundingClientRect().height,getComputedStyle(a,'::before').display]));
  assert(tabs.every(t=>t[0]<=56),'phone tabs grew taller: '+JSON.stringify(tabs));
  assert.equal(tabs[0][1]!=='none'&&tabs[2][1]==='none',true,'Learn keeps its icon; the two-line Challenge tab has none on a phone');
  await phone.close();}
  await browser.close();site.server.close();}
