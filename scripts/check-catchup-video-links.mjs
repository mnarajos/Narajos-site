import assert from 'node:assert/strict';
import {readFileSync, mkdirSync, existsSync} from 'node:fs';
import vm from 'node:vm';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const registry={window:{}};
vm.runInNewContext(readFileSync('public/gcse/lesson-videos.js','utf8'),registry);
const evidence=JSON.parse(readFileSync('docs/resource-data/gcse-catchup-videos.json','utf8'));
const {lessonsForTopic}=await import('../public/gcse/learning-directory.js');
const lessons=['B','C','P'].flatMap(s=>Array.from({length:10},(_,i)=>lessonsForTopic(s+(i+1))).flat());
assert.equal(lessons.length,61);
for(const [id] of lessons){
 const videos=registry.window.GcseLessonVideos.forLesson(id,false);
 assert(videos.length,id);
 for(const v of videos){assert.match(v.id,/^[\w-]{11}$/);assert(evidence[v.id].linkCheck.metadata_available,v.id);}
}
const site=await servePublic();
const browser=await chromium.launch(existsSync(chromium.executablePath())?{}:{executablePath:"/usr/bin/chromium"});
const errors=[];
const alevel=[['a1','replication','QNZmc5aJgSI'],['a3','lungs','Wyer9wvaxmM'],['a3','heart','2iimVfz1RYI'],['a3','phloem','JmyD6G0tyXU'],['a5','lightdep','vLcKRiE6sHE'],['a5','calvin','KM61NKYvphQ'],['a5','oxphos','gh1GybbRcRU'],['a6','synapse','DVqHoZTZedw']];
try {
 for(const width of [320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:900},hasTouch:width<560,isMobile:width<560});
  page.on('pageerror',e=>errors.push(e.message));
  await page.route(/^https?:\/\//,route=>new URL(route.request().url()).origin===site.base?route.continue():route.abort());
  const subset=width===390?lessons.filter(([id])=>['enzymes','salt-electrolysis','wave-measurement'].includes(id)):lessons;
  for(const [id,,year] of subset){
   const expected=registry.window.GcseLessonVideos.forLesson(id,false);
   await page.goto(site.base+`/science-catch-up/lesson/?topic=${id}&year=${year}&from=gcse&route=learn&tier=higher`);
   const more=page.getByRole('navigation',{name:'More for this lesson'});
   await more.waitFor({timeout:10000}).catch(async e=>{throw new Error(id+" at "+width+": "+(await page.locator("main").innerText()).slice(0,700)+"; "+e.message);});
   const links=more.locator('a[target="_blank"]');
   assert.deepEqual(await links.evaluateAll(as=>as.map(a=>new URL(a.href).searchParams.get('v'))),Array.from(expected,v=>v.id),id);
   for(const [index,a] of (await links.all()).entries()){
    assert.equal(await a.getAttribute('rel'),'noopener noreferrer');
    assert((await a.innerText()).includes(expected[index].creator||"Cognito"));
    assert.equal(await a.locator('svg').count(),1);
    assert(await a.evaluate(a=>a.getBoundingClientRect().right<=innerWidth+1),id+': video link fits');
   }
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),id+': page fits');
   if(id==='enzymes'){
    const before=await page.locator('.school-journey input').count();
    await links.first().focus();assert(await links.first().evaluate(a=>a===document.activeElement));
    assert.equal(await page.locator('.school-journey input').count(),before);
   }
  }
  for(const topic of ['b1','b2','b3','b4','b5','b6','b7','c1','c2','c3','c4','c5','c6','c7','c8','c9','c10','p1','p2','p3','p4','p5','p6','p7']){
   await page.goto(site.base+'/gcse/#topic-'+topic);
   await page.locator('.hub-row').first().waitFor();
   assert(await page.locator('.hub-row-icon[data-icon="video"]').count(),topic+': video icons');
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),topic+': topic fits');
  }
  for(const key of ['b7-chains','c6-collision','c8-chroma','c9-greenhouse','c10-potable','p6-types']){
   const topic=key.split('-')[0];
   await page.goto(site.base+'/gcse/#topic-'+topic);
   const row=page.locator('.hub-row[data-lesson="'+key+'"]');
   await row.locator('.hub-row-title').press('Enter');
   await page.getByRole('navigation',{name:'More for this lesson'}).waitFor();
  }
  await page.goto(site.base+'/science-catch-up/lesson/?topic=enzymes&route=learn');
  await page.getByRole('navigation',{name:'More for this lesson'}).waitFor();
  // Topic video links open the relevant local lesson, including a shared secondary Learn destination.
  await page.goto(site.base+'/gcse/?tier=foundation#topic-p2');
  const icon=page.locator('.hub-row-icon[data-icon="video"]').first();
  if(width===1280){
   await icon.press('Enter');await page.getByRole('navigation',{name:'More for this lesson'}).waitFor();
   assert.equal(new URL(page.url()).searchParams.get('tier'),'foundation');
  }else {
   assert.equal(await icon.evaluate(el=>el.tagName),'SPAN');
   await icon.tap();await page.getByRole('navigation',{name:'More for this lesson'}).waitFor();
  }
  await page.goto(site.base+'/science-catch-up/lesson/?topic=dynamic-equilibrium&year=11&from=gcse&route=learn&tier=foundation');
  assert.equal(await page.locator('.hub-more a[href*="KZPO23kia_o"]').count(),0,'Higher equilibrium supplement hidden in Foundation');
  await page.evaluate(()=>localStorage.setItem('keystone-aqa-trilogy-v1',JSON.stringify({tier:'F',tierSet:true})));
  await page.goto(site.base+'/science-catch-up/lesson/?topic=dynamic-equilibrium&year=11&from=gcse&route=learn');
  assert.equal(await page.locator('.hub-more a[href*="KZPO23kia_o"]').count(),0,'Saved Foundation also excludes Higher supplement');
  await page.goto(site.base+'/science-catch-up/lesson/?topic=enzymes&from=gcse&route=revise');
  assert.equal(await page.locator('.hub-more a[target="_blank"]').count(),0,'Learn links stay out of Revise');
  for(const [t,id,video] of alevel){
   const learnHash=id==='phloem'?'#plant-transport?route=learn&task=learn-phloem':`#catchup-${t}-${id}`;
   await page.goto(site.base+'/alevel/'+learnHash);
   const link=page.locator(`.lesson-more a[href*="${video}"]`);await link.waitFor();
   assert.equal(await link.getAttribute('target'),'_blank');
   if(id==='synapse')assert.equal(new URL(await link.getAttribute('href'),site.base).searchParams.get('t'),'1872s');
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`A-level ${id} fits`);
   await page.goto(site.base+'/alevel/#topic-'+t);
   await page.locator(`.lesson-row:has(a.lesson-row-title[href="${learnHash}"]) [data-icon="video"]`).waitFor();
  }
  if(width===390){
   mkdirSync('docs/reviews/catchup-video-links',{recursive:true});
   await page.goto(site.base+'/gcse/#topic-b1');
   await page.locator('.hub-row').first().waitFor();await page.screenshot({path:'docs/reviews/catchup-video-links/gcse-topic-390.png',fullPage:false});
   await page.goto(site.base+'/science-catch-up/lesson/?topic=enzymes&from=gcse&route=learn');
   await page.locator('.hub-more').waitFor();await page.screenshot({path:'docs/reviews/catchup-video-links/gcse-learn-390.png',fullPage:false});
  }
  console.log("Verified video journeys at "+width+" CSS px");
  await page.close();
 }
 assert.deepEqual(errors,[]);
 console.log('Catch-up video links: all 61 GCSE Learn destinations, 24 topic pages and eight A-level additions; metadata, tier, route, keyboard and reflow checks passed.');
}finally{await browser.close();site.server.close();}
