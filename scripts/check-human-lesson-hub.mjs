// Lesson hub in Human Biology (docs/learning-and-ui-standards.md): lesson boxes, icons, topic buttons, the "More:" line.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const site=await servePublic();
const app=site.base+'/human-biology/';
const browser=await chromium.launch();
try{
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto(app+'#unit/f170/a1');
  const rows=page.locator('main li.hub-row');await rows.first().waitFor();
  // No topic-level tabs; whole-topic practice and flashcards are compact buttons under the title.
  assert.equal(await page.locator('main nav[aria-label="Learning routes"]').count(),0);
  assert.deepEqual(await page.getByRole('navigation',{name:'Practise the whole topic'}).locator('a').evaluateAll(list=>list.map(a=>a.textContent.trim()+'>'+a.getAttribute('href'))),
   ['Flashcards>#flashcards','Revise>#unit/f170/a1?route=revise','Challenge>#unit/f170/a1?route=challenge']);
  assert.equal(new Set(await page.getByRole('navigation',{name:'Practise the whole topic'}).locator('a').evaluateAll(list=>list.map(a=>Math.round(a.getBoundingClientRect().top)))).size,1,'the three buttons sit on one line');
  // Lessons sit under headings that follow the specification's numbering.
  assert.deepEqual(await page.locator('main h3.hub-group').allInnerTexts().then(list=>list.map(text=>text.toUpperCase())),['1.1 KEY FEATURES OF THE CELL AND METHODS TO OBSERVE THEM','1.2 TISSUE STRUCTURE AND FUNCTION']);
  const data=await rows.evaluateAll(list=>list.map(li=>{
   const title=li.querySelector('.hub-row-title'),revise=li.querySelector('.hub-row-revise'),box=li.getBoundingClientRect();
   return {title:title.textContent.replace(/\s+/g,' ').trim(),href:title.getAttribute('href'),revise:revise?revise.getAttribute('href'):'',reviseName:revise?revise.textContent.trim():'',
    sub:li.classList.contains('hb-lesson-row-sub'),icons:[...li.querySelectorAll('.hub-row-icon')].map(i=>i.dataset.icon+':'+i.dataset.tip),
    reviseMid:revise?Math.abs((revise.getBoundingClientRect().top+revise.getBoundingClientRect().bottom)/2-(box.top+box.bottom)/2):0,
    list:[...document.querySelectorAll('main ul.hub-rows')].indexOf(li.parentElement),height:Math.round(box.height),fits:box.right<=innerWidth+1};
  }));
  assert(data.length>=16,'the topic lists its lessons');
  for(const row of data){
   assert.match(row.href,/^#catchup\/f170\//,row.title+': the box opens Learn');
   if(row.revise){assert.match(row.revise,/^#(revise|challenge)\/f170\/.*\?from=catchup\/f170\//,row.title+': Revise opens this lesson\'s questions and remembers where it came from');assert.equal(row.reviseName,'Revise: '+row.title.replace(/^(Applied:|[\d.]+)\s*/,''));assert(row.reviseMid<=2,row.title+': Revise sits in the middle of its side');}
   assert(row.fits,row.title+': fits the screen');
   // Icons keep one order, with Challenge last.
   const order=['simulation','skill','challenge'],kinds=row.icons.map(x=>x.split(':')[0]);assert.deepEqual(kinds,kinds.slice().sort((a,b)=>order.indexOf(a)-order.indexOf(b)),row.title+': icons keep one order');
  }
  // Icons sit beside Revise on the right, in the middle of the box, with Revise last.
  const placed=await rows.evaluateAll(list=>list.filter(li=>li.querySelector('.hub-row-icon')&&li.querySelector('.hub-row-revise')).map(li=>{const box=li.getBoundingClientRect(),icons=li.querySelector('.hub-row-icons').getBoundingClientRect(),revise=li.querySelector('.hub-row-revise').getBoundingClientRect(),title=li.querySelector('.hub-row-title').getBoundingClientRect();return icons.right<=revise.left+1&&icons.left>=title.left&&Math.abs((icons.top+icons.bottom)/2-(revise.top+revise.bottom)/2)<=3;}));
  assert(placed.length>10&&placed.every(Boolean),'icons sit beside Revise');
  for(const list of new Set(data.map(row=>row.list))){
   const inList=data.filter(row=>row.list===list);
   assert.equal(new Set(inList.map(row=>row.height)).size,1,'boxes in one list share one height');
  }
  const applied=data.find(row=>row.title==='Applied: Cell surfaces');assert(applied&&applied.sub,'applied lessons are indented boxes under their parent lesson');
  assert(data.find(row=>/Observing cells and organelles/.test(row.title)).icons.filter(x=>x.startsWith('skill:Maths skill: ')).length===2,'maths skills are shown on the lesson that uses them');
  assert.equal(await page.locator('main .hb-area-skills').count(),0,'no separate skills list on the topic page');
  // Hovering over an icon shows its name, kept on the screen.
  const star=rows.first().locator('.hub-row-icon[data-icon="challenge"]');await star.hover();
  const tip=await star.evaluate(el=>{const css=getComputedStyle(el,'::after'),box=el.getBoundingClientRect();return {text:css.content,width:parseFloat(css.width),right:box.right};});
  assert.match(tip.text,/Challenge/);assert(tip.width>40&&tip.right-tip.width>=0,'the icon name is readable and on the screen');await page.mouse.move(0,0);
  // A click on the empty part of a box opens the lesson.
  await rows.nth(1).scrollIntoViewIfNeeded();
  const meta=await rows.nth(1).boundingBox();
  await page.mouse.click(meta.x+6,meta.y+meta.height-3);
  await page.waitForFunction(()=>location.hash==='#catchup/f170/1.1.1.surfaces');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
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
  await page.goto(app+'#unit/f172/a1');await rows.first().waitFor();assert.equal(await page.locator('main nav[aria-label="Learning routes"]').count(),0);
  assert.deepEqual(errors,[]);await page.close();
 }
 console.log('Human Biology lesson hub: lesson boxes, section headings, icons, topic buttons, the More line and tab icons passed at 320, 390 and 1280 px.');
}finally{await browser.close();site.server.close();}
