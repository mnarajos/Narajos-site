// Lesson hub in Human Biology (docs/learning-and-ui-standards.md): lesson boxes, icons, topic buttons, the "More:" line.
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const site=await servePublic();
const app=site.base+'/human-biology/';
const browser=await chromium.launch({executablePath:!existsSync(chromium.executablePath())&&existsSync("/usr/bin/chromium")?"/usr/bin/chromium":undefined});
try{
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:900},hasTouch:width<500,reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto(app+'#unit/f170/a1');
  const rows=page.locator('main li.hub-row');
  const lessons=page.locator('main .hb-topic-row .hub-row-title');
  await lessons.first().waitFor();
  const hrefs=await lessons.evaluateAll(links=>links.map(link=>link.hash));
  assert(hrefs.length>=17&&new Set(hrefs).size===hrefs.length);
  const practice=page.getByRole('navigation',{name:'Practise the whole topic'});
  assert.deepEqual(await practice.locator('a').evaluateAll(links=>links.map(link=>[link.textContent,link.hash])),
   [['Revise','#unit/f170/a1?route=revise'],['Challenge','#unit/f170/a1?route=challenge'],['Flashcards','#cards/area-1']]);
  await page.getByRole('button',{name:'Jump to practice'}).press('Enter');
  assert.equal(await page.evaluate(()=>document.activeElement.textContent),'Practise this topic');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  const activate=link=>width<500?link.tap():link.press('Enter');
  const membrane=page.locator('.hb-topic-row').filter({has:page.locator('a[href="#catchup/f170/1.1.4.surface"]')});
  await activate(membrane.locator('[data-icon="challenge"]'));
  await page.waitForFunction(()=>location.hash.startsWith('#challenge/f170/lesson-1.1.4.surface-challenge'));
  await page.goto(app+'#unit/f170/a1');
  for(const id of ['1.1.5','1.1.5.meiosis']){
   const hash='#catchup/f170/'+id;
   await activate(page.locator('a.hub-row-title[href="'+hash+'"]'));
   await page.locator('.hb-next-steps').waitFor();
   assert.equal(await page.evaluate(()=>location.hash),hash);
   await page.goto(app+'#unit/f170/a1');
  }
  // Lesson page: tab icons and the "More:" line.
  await page.goto(app+'#catchup/f170/4.1.4');
  const tabs=page.getByRole('navigation',{name:'Learning routes'});await tabs.waitFor();
  assert.deepEqual(await tabs.locator('a').evaluateAll(list=>list.map(a=>a.dataset.routeIcon)),['learn','revise','challenge']);
  const more=page.getByRole('navigation',{name:'More for this lesson'});
  assert.equal(await more.locator('.hub-more-label').innerText(),'More:');
  const simulation=more.getByRole('link',{name:/^Simulation/});
  assert.equal(await simulation.getAttribute('href'),'/human-biology/bacteria-antibiotics/');assert.equal(await simulation.getAttribute('target'),'_blank');
  assert.equal(await simulation.getAttribute('data-tip'),'Simulation');
  assert(await more.getByRole('link',{name:/^Maths skill: /}).count()>=1);
  await more.getByRole('link',{name:/^Maths skill: /}).first().press('Enter');
  await page.waitForFunction(()=>location.hash.startsWith('#skills/'));
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  // A lesson with nothing extra has no "More:" line.
  await page.goto(app+'#catchup/f170/4.1.5');await tabs.waitFor();assert.equal(await page.locator('.hub-more').count(),0);
  // A section that is a single lesson has no heading of its own.
  await page.goto(app+'#unit/f170/a4');await rows.first().waitFor();
  assert.deepEqual(await page.locator('main h3.hub-group').allInnerTexts().then(list=>list.map(text=>text.toUpperCase())),['4.1 KEY FEATURES OF MICROBES']);
  assert.equal(await page.locator('main ul.hub-rows').count(),2);
  // A topic in a unit without numbered lessons still uses lesson boxes.
  await page.goto(app+'#unit/f172/a1');await lessons.first().waitFor();assert.equal(await page.locator('main nav[aria-label="Learning routes"]').count(),0);
  const coursework=await page.evaluate(()=>window.KeystoneHumanCatchup.unitList.filter(u=>/^f17[2-7]$/.test(u.id)).flatMap(u=>u.areas.map(a=>[u.id,a.code])));
  for(const [unit,area] of coursework){
   await page.goto(app+'#unit/'+unit+'/'+area);await lessons.first().waitFor();
   assert.equal(await page.locator('main .hub-topic-actions a[href*="cards"]').count(),0,'no examined-unit deck on coursework pages');
   assert(await lessons.evaluateAll((links,unit)=>links.every(a=>a.hash.startsWith('#catchup/'+unit+'/')),unit));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  }
  assert.deepEqual(errors,[]);await page.close();
 }
 console.log('Human Biology lesson hub: lesson boxes, section headings, icons, topic buttons, the More line and tab icons passed at 320, 390 and 1280 px.');
}finally{await browser.close();site.server.close();}
