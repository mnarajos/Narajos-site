// Quick start of the A-level course: the topic list is in the page itself, topic pages work before the lesson files have
// arrived, and a lesson opened early waits with "Opening…" and then opens. See docs/learning-and-ui-standards.md, "Quick start".
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const source=readFileSync('public/alevel/index.html','utf8');
const [,one,two,three]=source.split(/<!-- Stage [123]:/);
const tags=text=>[...text.matchAll(/<script[^>]*\bsrc="([^"]+)"/g)].map(m=>m[1]);
const live=[...source.matchAll(/<script(?![^>]*text\/plain)(?![^>]*defer)[^>]*\bsrc="([^"]+)"/g)].map(m=>m[1]);
assert(tags(three).length>150,'lesson files are in stage 3');
assert(live.length<=45,`${live.length} files load before topic pages work. A file that only lessons need belongs in stage 3 of public/alevel/index.html.`);
assert.equal(tags(source.split('<!-- Stage 1:')[0]).filter(u=>live.includes(u)).length,0,'no script holds up the topic list');
assert.equal(new Set(tags(source)).size,tags(source).length,'each file is listed once');

const site=await servePublic(),browser=await chromium.launch(),app=site.base+'/alevel/';
const opening='main .start-opening';
/* Opens the page with some files held back until release() is called. */
async function open(hash,held,width=390){
 const page=await browser.newPage({viewport:{width,height:844}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 let release;const gate=new Promise(done=>release=done);
 await page.route(url=>held.test(url.pathname),async route=>{await gate;await route.continue();});
 await page.goto(app+hash,{waitUntil:'commit'});
 return {page,errors,release};
}
try{
 // 1. No script at all: the topic list is there and nothing else shows.
 for(const width of [320,390,1280]){
  const {page,release}=await open('',/\.js$/,width);
  await page.locator('main ul.topics a.topic').nth(7).waitFor();
  assert.equal(await page.locator('main ul.topics a.topic').count(),8);
  assert.match(await page.locator('main .cf-greet').innerText(),/^Good (morning|afternoon|evening)$/);
  assert.equal(await page.locator(opening).isVisible(),false);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  // A tap at this moment answers at once, and the topic opens when it can.
  await page.locator('main a[href="#topic-a4"]').click({noWaitAfter:true});await page.locator(opening).waitFor();
  release();await page.locator('main h1').filter({hasText:'Topic 4'}).waitFor();
  await page.close();
 }
 // 2. The page takes over the same list without redrawing it or moving it.
 {
  const {page,errors,release}=await open('',/\/alevel\/flashcard-data\.js$/);
  const topic=page.locator('main a.topic').nth(3);await topic.waitFor();await topic.evaluate(a=>{a.mine=true;});
  await page.locator('exam-countdown li').first().waitFor();const before=(await topic.boundingBox()).y;
  release();await page.waitForFunction(()=>window.ALevelStart.stage===3);
  assert.equal(await topic.evaluate(a=>a.mine),true,'the list is kept');assert(Math.abs((await topic.boundingBox()).y-before)<1,'the list does not move');
  assert.equal(await page.locator(opening).count(),0);assert.deepEqual(errors,[]);await page.close();
 }
 // 3. Topic pages work, and search finds lessons, while the lesson files are still held back. Exam skills join later.
 {
  const {page,errors,release}=await open('#topic-a4',/\/alevel\/(teaching-data|catchup-[a-z-]+|exam-skills)\.js$/);
  await page.locator('main .lesson-row').nth(5).waitFor();assert.equal(await page.evaluate(()=>window.ALevelStart.stage),1);
  const search=page.locator('main [data-topic-finder] input');await search.fill('valve movements');
  assert.equal(await page.locator('main [data-topic-finder] ul li').count(),0);
  await search.fill('meiosis');assert(await page.locator('main [data-topic-finder] ul li').count()>0);
  await search.fill('valve movements');
  // A lesson opened now waits, then opens on its own.
  release();await page.waitForFunction(()=>window.ALevelStart.stage===3);
  await page.locator('main [data-topic-finder] ul li').first().waitFor();assert.deepEqual(errors,[]);await page.close();
 }
 {
  const {page,errors,release}=await open('#topic-a4',/\/alevel\/(teaching-data|exam-skills)\.js$/);
  await page.locator('main .lesson-row-title').first().click();await page.locator(opening).waitFor();
  assert.equal(await page.locator('main .lesson-row').count(),0);
  release();await page.locator('main h1').filter({hasText:'DNA, genes, and chromosomes'}).waitFor();await page.locator('main h2').filter({hasText:'Take home messages'}).waitFor();
  assert.equal(await page.locator(opening).count(),0);
  // Back returns to the topic.
  await page.goBack();await page.locator('main h1').filter({hasText:'Topic 4'}).waitFor();assert.deepEqual(errors,[]);await page.close();
 }
 // 4. A shared lesson link never flashes the topic list.
 {
  const {page,errors,release}=await open('#catchup-a7-hardy',/\/alevel\/exam-skills\.js$/);
  await page.locator(opening).waitFor();assert.equal(await page.locator('.start-home').evaluateAll(all=>all.filter(e=>e.offsetParent).length),0);
  release();await page.locator('main h1').filter({hasText:'Hardy–Weinberg calculations'}).waitFor();assert.deepEqual(errors,[]);await page.close();
 }
 // 4b. A practical opens without other topics' questions; Exam Skills opens without any topic's questions.
 for(const [hash,held,heading] of [
  ['#practical-3',/\/alevel\/(questions\/a(1|[3-8]))\.js$/,'Osmosis and water potential'],
  ['#practical-12',/\/alevel\/questions\/a[1-6]\.js$/,'Fieldwork'],
  ['#exam',/\/alevel\/questions\/a[1-8]\.js$/,'Exam Skills'],
  ['#practicals',/\/alevel\/(teaching-data|questions\/a[1-8])\.js$/,'A-level Biology']]){
  const {page,errors,release}=await open(hash,held);
  await page.locator('main h1').filter({hasText:heading}).first().waitFor();assert.notEqual(await page.evaluate(()=>window.ALevelStart.stage),3,hash);
  release();await page.waitForFunction(()=>window.ALevelStart.stage===3);assert.deepEqual(errors,[],hash);await page.close();
 }
 // 5. One lesson file that fails to arrive does not stop the course.
 {
  const page=await browser.newPage();await page.route('**/alevel/catchup-ultrafiltration.js',route=>route.abort());
  await page.goto(app+'#catchup-a2-micro');await page.locator('main h1').filter({hasText:'Microscopes'}).waitFor();await page.close();
 }
 // 6. The exam skill link after a wrong answer still appears, although its file arrives last.
 {
  const page=await browser.newPage();await page.goto(app);await page.waitForFunction(()=>window.ALevelStart.stage===3);
  assert.equal(typeof await page.evaluate(()=>window.ALevelExamSkills.links('a4')),'string');await page.close();
 }
 console.log('A-level quick start: topic list without scripts, topic pages before lesson files, early taps and shared links passed.');
}finally{await browser.close();site.server.close();}
