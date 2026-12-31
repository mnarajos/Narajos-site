// Quick start of the Human Biology course: the front page and the unit and topic lists show before the course has loaded,
// early taps are answered, and the course takes over without moving the page. See docs/learning-and-ui-standards.md, "Quick start".
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const source=readFileSync('public/human-biology/index.html','utf8');
const late=[...source.matchAll(/<script type="text\/plain" data-late src="([^"]+)"/g)].map(m=>m[1]),early=[...source.matchAll(/<script (?!type="text\/plain")[^>]*src="([^"]+)"/g)].map(m=>m[1]);
assert(late.length>200);assert.equal(late.at(-1)!==undefined&&late.includes('/human-biology/app.js'),true);assert.equal(new Set(late).size,late.length,'each file is listed once');
assert(early.length<=6,'Only the quick start files load before the course: '+early.join(' ')+'. Add a course file as <script type="text/plain" data-late src="…"></script>.');

const site=await servePublic(),browser=await chromium.launch(),app=site.base+'/human-biology/';
/* Opens a page with the course's last file held back until release() is called. */
async function open(hash,{width=390,saved}={}){
 const context=await browser.newContext({viewport:{width,height:844}}),page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 if(saved)await page.addInitScript(items=>{if(!localStorage.getItem('__set')){localStorage.setItem('__set','1');for(const [k,v] of Object.entries(items))localStorage.setItem(k,v);}},saved);
 let release;const gate=new Promise(done=>release=done);
 await page.route('**/human-biology/content-f170.js',async route=>{await gate;await route.continue();});
 await page.goto(app+hash,{waitUntil:'commit'});
 return {page,errors,context,go:async()=>{release();await page.waitForFunction(()=>window.KeystoneHumanApp);await page.waitForTimeout(400);}};
}
const places=page=>page.evaluate(()=>[...document.querySelectorAll('main a[href]')].filter(a=>a.offsetParent).map(a=>[a.getAttribute('href'),Math.round(a.getBoundingClientRect().top+scrollY),Math.round(a.getBoundingClientRect().left)]));
const fits=page=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
try{
 // 1. The lists show early, and nothing moves when the course takes over.
 for(const width of [320,390,1280])for(const hash of ['','#challenge/f170','#challenge/f171','#challenge/f174','#unit/f170/a1','#unit/f171/a3','#unit/f171/a5','#unit/f175/a1']){
  const {page,errors,context,go}=await open(hash,{width});
  await page.locator('main h1').waitFor();await page.waitForTimeout(250);
  assert(await fits(page),hash+' '+width);assert.equal(await page.evaluate(()=>!window.KeystoneHumanApp),true);
  const before=await places(page);assert(before.length>4,hash+' lists its links');
  await go();const after=await places(page);
  assert.deepEqual(after.map(p=>p[0]),before.map(p=>p[0]),`${hash} at ${width}px: the same links in the same order`);
  const moved=after.map((p,i)=>[p[0],p[1]-before[i][1],p[2]-before[i][2]]).filter(p=>Math.abs(p[1])>2||Math.abs(p[2])>2);
  assert.deepEqual(moved.slice(0,3),[],`${hash} at ${width}px: links stay where they were`);
  assert.equal(await page.locator('.start-page').count(),0);assert.deepEqual(errors,[]);await context.close();
 }
 // 2. Early taps: list to list at once; a lesson waits, then opens.
 {
  const {page,errors,context,go}=await open('');
  await page.locator('main a[href="#challenge/f170"]').click({noWaitAfter:true});await page.locator('main h1').filter({hasText:'Fundamentals of human biology'}).waitFor();
  await page.locator('main a[href="#unit/f170/a4"]').click({noWaitAfter:true});await page.locator('main h1').filter({hasText:'Basics of microbiology'}).waitFor();
  await page.evaluate(()=>history.back());await page.locator('main h1').filter({hasText:'Fundamentals of human biology'}).waitFor();
  await page.evaluate(()=>history.forward());await page.locator('main h1').filter({hasText:'Basics of microbiology'}).waitFor();await page.locator('main a[href="#catchup/f170/4.1.2"]').click({noWaitAfter:true});await page.locator('main .start-opening').waitFor();
  await go();await page.locator('main h1').filter({hasText:'Fungi and fungal disease'}).waitFor();
  await page.evaluate(()=>history.back());await page.locator('main h1').filter({hasText:'Basics of microbiology'}).waitFor();assert.deepEqual(errors,[]);await context.close();
 }
 // 3. A student who has scrolled keeps their place, and their own progress appears.
 {
  const {page,context,go}=await open('#unit/f170/a1');
  await page.locator('main .hub-row-title').nth(12).evaluate(a=>a.scrollIntoView({block:'center',behavior:'instant'}));await page.waitForTimeout(300);
  const at=()=>page.locator('main .hub-row-title').nth(12).evaluate(a=>Math.round(a.getBoundingClientRect().top));const before=await at();
  assert.equal(await page.locator('main .kr-topic-add').isVisible(),false,'the flashcard choice waits for the student’s record');
  await go();assert(Math.abs(await at()-before)<=2,'the row stays under the finger');assert.equal(await page.locator('main .kr-topic-add').isVisible(),true);await context.close();
 }
 // 4. Saved work: "Continue learning" takes the room it had last time, so the units do not move.
 {
  const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage();
  await page.goto(app+'#cards/area-1');await page.locator('main .kr-card,main .flash-panel,main [class*="kr-"]').first().waitFor();
  await page.goto(app+'#home');const units=page.locator('main a[href="#challenge/f170"]');await page.locator('main .hb-continue').waitFor();const usual=(await units.boundingBox()).y;
  let release;const gate=new Promise(done=>release=done);await page.route('**/human-biology/content-f170.js',async route=>{await gate;await route.continue();});
  await page.goto('about:blank');await page.goto(app,{waitUntil:'commit'});await page.locator('main .start-gap').first().waitFor();await page.waitForTimeout(300);
  assert(Math.abs((await units.boundingBox()).y-usual)<=2,'room is kept for saved work');
  release();await page.locator('main .hb-continue').waitFor();assert(Math.abs((await units.boundingBox()).y-usual)<=2);assert.equal(await page.locator('main .start-gap').count(),0);await context.close();
 }
 // 5. A shared lesson link shows "Opening…", never the front page.
 {
  const {page,context,go}=await open('#catchup/f171/3.1.antibodies');await page.locator('main .start-opening').waitFor();
  assert.equal(await page.locator('main a[href="#challenge/f170"]').count(),0);await go();await page.locator('main h1').filter({hasText:/antibodies/i}).waitFor();await context.close();
 }
 console.log('Human Biology quick start: early lists, taps, scrolling, saved work and shared links passed at 320, 390 and 1280 px.');
}finally{await browser.close();site.server.close();}
