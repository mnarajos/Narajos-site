// GCSE Combined and Triple: the switch, the "Triple only" tag and box, and the lesson top bar button.
// See docs/course-skin-standard.md, "GCSE Combined and Triple".
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic();
const LESSON='/science-catch-up/lesson/?generic=1&topic=b1-pro&title=Eukaryotic+and+prokaryotic+cells&code=B1&from=gcse';
const PLAIN='/science-catch-up/lesson/?topic=osmosis&from=gcse';
let browser;
const contrast=element=>{
  const parse=v=>{const m=v.match(/[\d.]+/g).map(Number);return {r:m[0],g:m[1],b:m[2],a:m.length>3?m[3]:1};};
  const lum=c=>{const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4;};return .2126*f(c.r)+.7152*f(c.g)+.0722*f(c.b);};
  let node=element,paper={r:255,g:255,b:255};
  while(node){const c=parse(getComputedStyle(node).backgroundColor);if(c.a>=.99){paper=c;break;}node=node.parentElement;}
  const [a,b]=[lum(parse(getComputedStyle(element).color)),lum(paper)].sort((x,y)=>y-x);return (a+.05)/(b+.05);
};
try {
  browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});
  const open=async({width=390,scheme='light',touch=false,test=false}={})=>{
    const context=await browser.newContext({viewport:{width,height:844},colorScheme:scheme,hasTouch:touch,reducedMotion:'reduce'});
    if(test)await context.addInitScript(()=>{window.name='kstest';});
    const page=await context.newPage(),errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,route=>route.abort());
    return {context,page,errors};
  };
  const pressed=page=>page.locator('.gcse-course-switch [aria-pressed="true"]').innerText();
  const choose=(page,name)=>page.locator('.gcse-course-switch').getByRole('button',{name,exact:true}).click();
  const fits=async(page,where)=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),where+' scrolls sideways');
  const readable=async(page,selectors,where)=>{for(const s of selectors)for(const node of await page.locator(s).filter({visible:true}).all()){const r=await node.evaluate(contrast);assert(r>=4.5,where+': '+s+' contrast '+r.toFixed(2));}};
  const touchable=async(locator,where)=>{const b=await locator.boundingBox();assert(b.height>=44&&b.width>=44,where+' is too small to touch');};

  for(const [width,scheme] of [[390,'light'],[390,'dark'],[320,'light'],[1280,'dark']]) {
    const {context,page,errors}=await open({width,scheme}),where=width+' px '+scheme;
    await page.goto(base+'/gcse/');
    await page.getByRole('heading',{name:'What are we revising today?',level:1}).waitFor();
    // Combined is the default, and shows nothing that belongs to Triple.
    assert.equal(await pressed(page),'Combined',where);
    assert.deepEqual(await page.locator('.subject-choices .cf-choice-text > span').allInnerTexts(),['7 topics','10 topics','7 topics'],where);
    assert.equal(await page.locator('.exam-panel-heading').innerText(),'Your exams');
    for(const b of await page.locator('.gcse-course-switch button').all())await touchable(b,where+' switch');
    await fits(page,where);await readable(page,['.gcse-course-switch button','.gcse-course-switch > span:first-child'],where);
    // Triple: three GCSEs, eight Physics topics, same exam dates. Focus stays on the switch.
    const dates=()=>page.locator('.exam-panel-item time').evaluateAll(list=>list.map(t=>t.dateTime));
    const before=await dates();
    await choose(page,'Triple');
    assert.equal(await pressed(page),'Triple',where);
    assert.equal(await page.evaluate(()=>document.activeElement.textContent),'Triple',where+': focus');
    assert.deepEqual(await page.locator('.subject-choices .cf-choice-text > span').allInnerTexts(),['7 topics · GCSE Biology','10 topics · GCSE Chemistry','8 topics · GCSE Physics'],where);
    assert.match(await page.locator('.exam-panel-heading').innerText(),/three GCSEs/);
    assert.deepEqual(await dates(),before,where+': AQA sets the same dates');
    await fits(page,where);await readable(page,['.gcse-course-switch button'],where);
    // The choice is kept, and the switch is on every list page.
    await page.reload();assert.equal(await pressed(page),'Triple',where+': kept after reload');
    for(const hash of ['#subject-biology','#topic-b1','#practicals','#practicals-b','#papers','#paper-b1','#flashcards','#flashcards-p']){
      await page.goto(base+'/gcse/'+hash);assert.equal(await pressed(page),'Triple',where+' '+hash);await fits(page,where+hash);
    }
    await page.goto(base+'/gcse/#subject-physics');
    const space=page.locator('a.topic[href="#topic-p8"]');
    assert.match(await space.innerText(),/Topic P8\s+Space physics/i);
    await space.click();
    const rows=page.locator('.hub-row');
    await rows.first().waitFor();assert.equal(await rows.count(),4,where+': four Space physics lessons');
    const tag=rows.first().locator('.triple-tag');
    await readable(page,['.triple-tag'],where);
    // The tag opens the box; staying changes nothing, switching hides the topic.
    await tag.click();
    const box=page.getByRole('dialog');
    assert.equal(await box.locator('p').innerText(),'This part is only for Triple Science. Switch to Combined to hide it?');
    await readable(page,['.gcse-course-box p','.gcse-course-box button'],where);
    for(const b of await box.getByRole('button').all())await touchable(b,where+' box');
    await box.getByRole('button',{name:'Stay in Triple',exact:true}).click();
    assert.equal(await rows.count(),4);assert(!await box.isVisible());
    await tag.press('Enter');await page.keyboard.press('Escape');assert(!await box.isVisible(),'Escape closes the box');
    await tag.click();await box.getByRole('button',{name:'Switch to Combined',exact:true}).click();
    assert.equal(await rows.count(),0,where+': Space physics lessons are hidden in Combined');assert.equal(await pressed(page),'Combined');
    assert.match(await page.locator('main').innerText(),/only for Triple Science/);
    await page.goto(base+'/gcse/#subject-physics');
    assert.equal(await space.count(),0,where+': Space physics is not listed in Combined');

    // Lesson page.
    await page.goto(base+LESSON);
    const chip=page.locator('.gcse-course-chip'),parts=page.locator('[data-triple]');
    await chip.waitFor();
    assert.equal(await chip.innerText(),'Combined');assert.equal(await parts.count(),3);
    assert.equal(await parts.filter({visible:true}).count(),0,where+': Triple parts hidden in Combined');
    assert.equal(await page.locator('.triple-tag').filter({visible:true}).count(),0);
    await touchable(chip,where+' lesson button');await fits(page,where+' lesson');await readable(page,['.gcse-course-chip > span:first-child'],where);
    const home=await page.locator('.course-bar > a.narajos-home').boundingBox(),c=await chip.boundingBox(),name=await page.locator('.course-brand').boundingBox();
    assert(c.x>=name.x+name.width-1&&c.x+c.width<=home.x+1,where+': bar items overlap');
    await chip.click();
    assert.equal(await box.locator('p').innerText(),'You are on Combined Science. Triple has 3 more parts in this lesson. Switch to Triple?');
    await box.getByRole('button',{name:'Switch to Triple',exact:true}).click();
    assert.equal(await chip.innerText(),'Triple');assert.equal(await parts.filter({visible:true}).count(),3);
    assert.equal(await page.locator('.triple-tag').filter({visible:true}).count(),3);
    await readable(page,['.triple-tag'],where+' lesson');await fits(page,where+' Triple lesson');
    // An answer given in Triple is kept through a switch away and back, and after a reload.
    const card=parts.first().locator('[data-catchup-check]');
    await card.getByRole('radio',{name:'8',exact:true}).press('Space');await card.getByRole('button',{name:'Check',exact:true}).press('Enter');
    assert.match(await card.locator('.ks3-feedback').innerText(),/doubles each time/,where+' '+await card.evaluate(c=>c.innerText.slice(0,200)));
    await page.locator('.triple-tag').first().click();await box.getByRole('button',{name:'Switch to Combined',exact:true}).click();
    assert.equal(await parts.filter({visible:true}).count(),0);
    await chip.click();await box.getByRole('button',{name:'Switch to Triple',exact:true}).click();
    assert.equal(await card.getByRole('radio',{name:'8',exact:true}).getAttribute('aria-checked'),'true');
    await page.reload();await chip.waitFor();
    assert.equal(await card.getByRole('radio',{name:'8',exact:true}).getAttribute('aria-checked'),'true',where+': kept after reload');
    // A lesson with no Triple content has no button.
    await page.goto(base+PLAIN);await page.locator('[data-catchup-check]').first().waitFor();
    assert.equal(await page.locator('.gcse-course-chip').count(),0);
    assert.deepEqual(errors,[]);await context.close();
  }

  // A Combined student finishes the lesson without the hidden parts; Triple also needs the Triple parts.
  for(const triple of [false,true]) {
    const {context,page}=await open();
    if(triple)await page.goto(base+'/gcse/?course=triple');
    await page.goto(base+LESSON);await page.locator('[data-catchup-check]').first().waitFor();
    const solve=await page.evaluate(()=>{
      for(const card of document.querySelectorAll('[data-catchup-check]')){if(card.closest('[data-triple]'))continue;card.querySelector('[data-correct]').click();card.querySelector('.ks3-check-button').click();}
      return Object.entries(localStorage).concat(Object.entries(sessionStorage)).filter(([k])=>/catchup/i.test(k)).map(e=>e.join('=')).join('\n');
    });
    assert.equal(/"done":true/.test(solve),!triple,'finished: '+(triple?'Triple':'Combined'));
    await context.close();
  }

  // A teacher's link sets Triple once and leaves the address, so a later switch holds after a reload.
  {
    const {context,page}=await open({touch:true});
    await page.goto(base+'/gcse/?course=triple#topic-p8');
    assert.equal(await pressed(page),'Triple');assert(!page.url().includes('course='));assert(page.url().endsWith('#topic-p8'));
    await page.locator('.triple-tag').first().tap();await page.getByRole('dialog').getByRole('button',{name:'Switch to Combined',exact:true}).tap();
    await page.reload();assert.equal(await pressed(page),'Combined');
    await context.close();
  }

  // Lessons and flashcards marked as Triple are left out of Combined everywhere, and nothing changes mid-activity.
  {
    const {context,page}=await open({test:true});
    await page.route('**/gcse/cards-biology.js*',async route=>{
      const body=await (await route.fetch()).text();
      await route.fulfill({contentType:'text/javascript',body:body+'\n;KeystoneGcseDecks.b1.push(["Triple test card front","Triple test card back",[],"F","triple"]);'});
    });
    const mark=()=>page.evaluate(()=>{window.__k.ev('DATA.b1.byId.micro2.triple=true');});
    const ev=code=>page.evaluate(c=>window.__k.ev(c),code);
    await page.goto(base+'/gcse/');await mark();
    const title=await ev('DATA.b1.byId.micro2.title');
    const row=page.locator('[data-lesson="b1-micro2"]');
    await page.evaluate(()=>{location.hash='#topic-b1';});await page.locator('.concepts').first().waitFor();
    assert.equal(await row.count(),0,'Triple lesson hidden from the topic list');
    assert.equal(await ev('availList("b1").some(function(c){return c.id==="micro2";})'),false);
    await page.getByRole('searchbox').fill(title);
    assert.equal(await page.locator('[data-topic-finder] a[href="#lesson-b1-micro2"]').count(),0,'Triple lesson hidden from search');
    await page.evaluate(()=>{location.hash='#lesson-b1-micro2';});
    await page.getByText('This lesson is only for Triple Science.').waitFor();
    await page.evaluate(()=>{location.hash='#topic-b1';});await choose(page,'Triple');
    assert.equal(await row.locator('.triple-tag').count(),1,'Triple lesson listed with its tag');
    await page.evaluate(()=>{location.hash='#lesson-b1-cells';});await page.locator('#qf').waitFor();
    assert.equal(await page.locator('.gcse-course-switch').count(),0,'No switch inside a Revise lesson');
    const question=await page.locator('#qf').innerText();
    await page.evaluate(()=>NarajosGcseCourse.set('combined'));
    assert.equal(await page.locator('#qf').innerText(),question,'The question on screen does not change');
    const cards=async course=>{await page.evaluate(c=>NarajosGcseCourse.set(c),course);return page.evaluate(async()=>{location.hash='#cards-b1';await new Promise(r=>setTimeout(r,400));return JSON.parse(localStorage.getItem('narajos-gcse-fc-active-v1')).queue;});};
    const total=await page.evaluate(()=>KeystoneGcseDecks.b1.length),id='b1-'+String(total).padStart(3,'0');
    await page.goto(base+'/gcse/#flashcards');
    assert(!(await cards('combined')).includes(id),'Triple card left out of Combined');
    assert.equal(await page.locator('.gcse-course-switch').count(),0,'No switch inside a flashcard session');
    await page.evaluate(()=>{localStorage.removeItem('narajos-gcse-fc-active-v1');});await page.goto(base+'/gcse/#flashcards');await page.reload();
    assert((await cards('triple')).includes(id),'Triple card included in Triple');
    await context.close();
  }
  // Space physics cards: a p8 deck is offered in Triple only, and a tick on it survives a visit to Combined.
  {
    const {context,page,errors}=await open();
    await page.route('**/gcse/cards-physics.js*',async route=>{const res=await route.fetch();await route.fulfill({response:res,body:await res.text()+'\nwindow.KeystoneGcseDecks.p8=[["Test card about the Sun","star",[],"F","triple"]];'});});
    await page.goto(base+'/gcse/#flashcards-p');
    const box=page.locator('input[data-krtopic="p8"]'),deck=page.locator('a.kr-deck[href="#cards-p8"]');
    await page.locator('#kr-topics').waitFor();
    assert.equal(await box.count(),0,'No Space physics topic in Combined');assert.equal(await deck.count(),0,'No Space physics deck in Combined');
    await choose(page,'Triple');await deck.waitFor();
    await page.locator('input[data-krtopic="p8"]').check();
    await choose(page,'Combined');assert.equal(await deck.count(),0);assert.equal(await box.count(),0);
    await page.locator('input[data-krtopic="p1"]').evaluate(e=>e.click());
    await choose(page,'Triple');assert(await page.locator('input[data-krtopic="p8"]').isChecked(),'Space physics stays ticked');
    await page.goto(base+'/gcse/#cards-p8');await page.locator('.kr-review-card').waitFor();
    assert.match(await page.locator('.kr-question').innerText(),/Test card about the Sun/);
    assert.deepEqual(errors,[]);await context.close();
  }
  console.log('GCSE course choice passed: Combined by default, the switch on front and list pages, the Triple only tag and box, the lesson button, kept answers, teacher link, and no Triple content in Combined.');
} finally {await browser?.close();server.close();}
