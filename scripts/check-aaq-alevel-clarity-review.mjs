// Check the reviewed course-specific definitions and saved-card migrations.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const plan=JSON.parse(read('scripts/fixtures/aaq-alevel-clarity-review.json'));
const entries=JSON.parse(read('public/dictionary/data.json')).entries,links=JSON.parse(read('data/science-dictionary/glossary-links.json'));
const app=read('public/dictionary/app.js'),data={window:{}};vm.createContext(data);for(const path of ['public/assets/vocabulary-school-data.js','public/alevel/vocabulary-topics-1-4.js','public/alevel/vocabulary-topics-5-8.js','public/alevel/vocabulary-skills.js'])vm.runInContext(read(path),data);
const words=[...data.window.SiteVocabularyData,...data.window.ALevelVocabularyData],rows=new Map(entries.map(e=>[e.id,e]));
for(const item of plan){
  const word=words.find(w=>w.id===item.id),entry=rows.get(item.newEntry);
  assert(word&&entry,item.id+' exists');assert.equal(word.meaning,item.definition,item.id+' lesson');assert.equal(entry.definition,item.definition,item.id+' dictionary');assert.equal(links[item.id].entry,item.newEntry,item.id+' link');assert(entry.courses.includes(item.course),item.id+' course');
  if(item.split){assert(!rows.get(item.entry).courses.includes(item.course),item.id+' old course removed');assert.equal(rows.get(item.entry).term,entry.term,item.id+' same sense');assert(app.includes(`'${item.entry}|${item.course}': '${item.newEntry}'`),item.id+' scoped move');}
}
const moved=plan.filter(x=>x.split),initial=moved.map((x,i)=>({id:x.entry,course:x.course,review:{seen:i+2,stage:2,due:1}}));
initial.push({id:moved[0].newEntry,course:moved[0].course,review:{seen:1,stage:1,due:1}},{id:'SCI-0133',course:'gcse',review:{seen:99,stage:3,due:1}});
const {server,base}=await servePublic(),browser=await chromium.launch({args:['--no-sandbox']});
try{for(const width of [390,1200]){
  const context=await browser.newContext({viewport:{width,height:844}}),page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(cards=>localStorage.setItem('narajos-dictionary-cards-v1',JSON.stringify({version:1,cards})),initial);
  await page.goto(base+'/dictionary/?course=alevel-biology#saved');await page.getByRole('heading',{name:'Saved cards'}).waitFor();
  await page.waitForFunction(({oldId,course})=>!JSON.parse(localStorage.getItem('narajos-dictionary-cards-v1')||'{}').cards?.some(c=>c.id===oldId&&c.course===course),{oldId:moved[0].entry,course:moved[0].course});
  const cards=await page.evaluate(()=>JSON.parse(localStorage.getItem('narajos-dictionary-cards-v1')).cards);
  for(const [i,x] of moved.entries()){const found=cards.filter(c=>c.id===x.newEntry&&c.course===x.course);assert.equal(found.length,1,x.id+' unique');assert.equal(found[0].review.seen,i+2,x.id+' history');assert(!cards.some(c=>c.id===x.entry&&c.course===x.course),x.id+' old card moved')}
  assert(cards.some(c=>c.id==='SCI-0133'&&c.course==='gcse'&&c.review.seen===99),'other course untouched');assert.equal(cards.length,moved.length+1,'duplicate destination combined');assert.deepEqual(errors,[]);await context.close();
}}finally{await browser.close();server.close()}
console.log(`Human Biology/A-level clarity: ${plan.length} lesson and dictionary definitions and ${moved.length} saved-card moves checked at phone and desktop widths.`);
