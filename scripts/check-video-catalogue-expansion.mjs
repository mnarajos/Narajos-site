import assert from 'node:assert/strict';
import {readFileSync,existsSync,mkdirSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const audit=JSON.parse(readFileSync('docs/resource-data/catchup-video-catalogue-audit.json','utf8'));
assert.equal(audit.gcse.length,269);assert.equal(new Set(audit.gcse.map(x=>x.id)).size,269);
assert.equal(audit.alevel.length,200);assert.equal(Object.keys(audit.gcseAddedMappings).length,115);
assert.equal(Object.keys(audit.alevelAddedMappings).length,16);
const evidence=JSON.parse(readFileSync('docs/resource-data/gcse-catchup-videos.json','utf8'));
for(const list of Object.values(audit.gcseAddedMappings))for(const x of list){assert(evidence[x.id].linkCheck.metadata_available);assert.equal(evidence[x.id].linkCheck.http,200);}
const site=await servePublic();const browser=await chromium.launch(existsSync(chromium.executablePath())?{}:{executablePath:'/usr/bin/chromium'});
const errors=[];
try{
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:900},hasTouch:width<560,isMobile:width<560});
  page.on('pageerror',e=>errors.push(e.message));
  await page.route(/^https?:\/\//,r=>new URL(r.request().url()).origin===site.base?r.continue():r.abort());
  const keys=Object.keys(audit.gcseAddedMappings).filter(k=>!process.env.VIDEO_ALEVEL_ONLY&&(width!==390||['b1-micro','c4-halfeq','p6-hazards'].includes(k)));
  for(const topic of [...new Set(keys.map(k=>k.split('-')[0]))]){
   await page.goto(site.base+'/gcse/?tier=higher#topic-'+topic);
   await page.locator('.hub-row').first().waitFor();
   const rows=await page.locator('.hub-row').evaluateAll(rs=>rs.map(r=>({key:r.dataset.lesson,href:r.querySelector('.hub-row-title').getAttribute('href'),icons:r.querySelectorAll('[data-icon="video"]').length})));
   for(const key of keys.filter(k=>k.startsWith(topic+'-'))){
    const row=rows.find(r=>r.key===key);assert(row,key);assert.equal(row.icons,1,key);
    const url=new URL(row.href,site.base+'/gcse/?tier=higher');
    assert.equal(url.searchParams.get('tier'),'higher',key+': generic Learn retains explicit tier');
    await page.goto(url.href);
    const more=page.getByRole('navigation',{name:'More for this lesson'});await more.waitFor({timeout:10000});
    const links=more.locator('a[target="_blank"][href*="youtube"]'); // videos only: a simulation link also opens a new tab
    const expected=audit.gcseAddedMappings[key];
    assert.deepEqual(await links.evaluateAll(as=>as.map(a=>({id:new URL(a.href).searchParams.get('v'),start:new URL(a.href).searchParams.get('t')}))),expected.map(v=>({id:v.id,start:v.start?v.start+'s':null})),key);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),key+': reflow');
   }
  }
  for(const [key,v] of Object.entries(audit.alevelAddedMappings)){
   const [topic,id]=key.split('/');
   await page.goto(site.base+'/alevel/#topic-'+topic);
   const revision=key==='a2/mitindex'?'#practical-2?route=revise':`#lesson-${topic}-${id}`;
   const row=page.locator('.lesson-row').filter({has:page.locator(`.lesson-row-revise[href="${revision}"]`)});
   await row.locator('[data-icon="video"]').waitFor();
   const href=await row.locator('.lesson-row-title').getAttribute('href');
   await page.goto(site.base+'/alevel/'+href);
   await page.locator(`.lesson-more a[href*="${v.id}"]`).waitFor();
   if(id==='mitindex')assert.equal(await page.locator('.lesson-more a[href="#practical-2"]').count(),0,'No practical self-link');
   if(id==='translation')assert.equal(await page.locator('lesson-media[resource="translation"]').count(),1,'Existing translation clip retained');
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),key+': reflow');
  }
  await page.evaluate(()=>localStorage.setItem('keystone-aqa-trilogy-v1',JSON.stringify({tier:'F',tierSet:true})));
  await page.goto(site.base+'/gcse/?tier=higher#topic-c4');
  const half=page.locator('.hub-row[data-lesson="c4-halfeq"] .hub-row-title');
  assert.equal(new URL(await half.getAttribute('href'),site.base).searchParams.get('tier'),'higher');
  await half.press('Enter');await page.locator('.hub-more a[href*="QlG9Kt-9yTI"]').waitFor();assert.equal(new URL(page.url()).searchParams.get('tier'),'higher');
  await page.goto(site.base+'/gcse/?tier=foundation#topic-c4');
  assert.equal(await page.locator('.hub-row[data-lesson="c4-halfeq"]').count(),0,'Higher-only lesson stays hidden in Foundation');
  if(width===390){
   mkdirSync('docs/reviews/video-catalogue-expansion',{recursive:true});
   await page.goto(site.base+'/gcse/#topic-b1');await page.locator('.hub-row').first().waitFor();await page.screenshot({path:'docs/reviews/video-catalogue-expansion/gcse-topic-390.png'});
   await page.goto(site.base+'/alevel/#catchup-a3-insects');await page.locator('.lesson-more').waitFor();await page.screenshot({path:'docs/reviews/video-catalogue-expansion/alevel-insects-390.png'});
  }
  await page.close();console.log('Catalogue expansion checked at '+width+' CSS px');
 }
 // Triple-only videos show in the Triple course and stay out of Combined.
 const triplePage=await browser.newPage({viewport:{width:390,height:900},hasTouch:true,isMobile:true});
 triplePage.on('pageerror',e=>errors.push(e.message));
 await triplePage.route(/^https?:\/\//,r=>new URL(r.request().url()).origin===site.base?r.continue():r.abort());
 await triplePage.goto(site.base+'/gcse/?course=triple#topic-b1');await triplePage.locator('.hub-row').first().waitFor();
 for(const [key,list] of Object.entries(audit.gcseTripleMappings)){
  for(const x of list)assert.equal(evidence[x.id].linkCheck.http,200);
  const ids=course=>triplePage.evaluate(([k,c])=>{window.NarajosGcseCourse.set(c);return window.GcseLessonVideos.forLesson(k,false).map(v=>v.id);},[key,course]);
  const triple=await ids('triple'),combined=await ids('combined');
  for(const x of list){assert(triple.includes(x.id),key+': Triple video shown');if(key!=='b5-eye')assert(!combined.includes(x.id),key+': Triple video hidden in Combined');}
 }
 await triplePage.close();
 assert.deepEqual(errors,[]);
 console.log((process.env.VIDEO_ALEVEL_ONLY?'A-level follow-up: ':'90 GCSE mappings and chapter starts; ')+ '16 A-level mappings, explicit/saved tier handling and retained translation clip passed.');
}finally{await browser.close();site.server.close();}
