import assert from 'node:assert/strict';
import {readFileSync,existsSync,mkdirSync} from 'node:fs';
import vm from 'node:vm';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const evidence=JSON.parse(readFileSync('docs/resource-data/gcse-practical-videos.json','utf8'));
const registry={window:{}};
vm.runInNewContext(readFileSync('public/gcse/lesson-videos.js','utf8'),registry);
assert.equal(evidence.practicals.length,21);
for(const p of evidence.practicals){
 const videos=registry.window.GcseLessonVideos.forLesson('practical-'+p.number,false);
 assert.deepEqual(Array.from(videos,v=>v.id),p.videos.map(v=>v.id));
 assert(videos.length);
 for(const v of p.videos){assert(v.linkCheck.metadata_available);assert.equal(v.linkCheck.errors.length,0);assert.match(v.creator,/^(Malmesbury Education|Science Shorts)$/);}
}
const site=await servePublic();
const browser=await chromium.launch(existsSync(chromium.executablePath())?{}:{executablePath:'/usr/bin/chromium'});
const errors=[];
mkdirSync('docs/reviews/gcse-practical-videos',{recursive:true});
try{
 for(const width of [320,390,1280]){
  const touch=width<560;
  const page=await browser.newPage({viewport:{width,height:900},hasTouch:touch,isMobile:touch,reducedMotion:'reduce'});
  page.on('pageerror',e=>errors.push(e.message));
  const videoRequests=[];
  await page.route(/^https?:\/\//,route=>{
   const url=new URL(route.request().url());
   if(/youtu/.test(url.hostname))videoRequests.push(url.href);
   return url.origin===site.base?route.continue():route.abort();
  });
  const fits=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),width+': page reflows');
  for(const [hash,count] of [['practicals',21],['practicals-b',7],['practicals-c',6],['practicals-p',8],['paper-b1',5],['paper-b2',2],['paper-c1',3],['paper-c2',3],['paper-p1',4],['paper-p2',4]]){
   await page.goto(site.base+'/gcse/#'+hash);
   const rows=page.locator('li[data-practical]');await rows.first().waitFor();
   assert.equal(await rows.count(),count,hash);
   assert.equal(await rows.locator('[data-icon="video"]').count(),count,hash+': every video practical has an icon');
   for(const row of await rows.all()){
    const number=await row.getAttribute('data-practical');
    const icon=row.locator('[data-icon="video"]');
    assert.equal(await icon.locator('svg').count(),1);
    if(touch)assert.equal(await icon.evaluate(el=>el.tagName),'SPAN');
    else{assert.equal(await icon.getAttribute('href'),'#practical-'+number+'?route=learn');await icon.focus();assert(await icon.evaluate(el=>el===document.activeElement));}
   }
   await fits();
  }
  // On touch devices the icon is a hint and tapping it opens the practical card.
  await page.goto(site.base+'/gcse/#practicals-c');
  await page.locator('li[data-practical="8"] [data-icon="video"]').click();
  await page.getByRole('heading',{name:'Making salts',exact:true}).waitFor();
  assert.match(new URL(page.url()).hash,/^#practical-8/);
  for(const tier of ['foundation','higher']){
   for(const p of evidence.practicals){
    await page.goto(site.base+'/gcse/?tier='+tier+'#practical-'+p.number+'?route=learn');
    const more=page.getByRole('navigation',{name:'More for this lesson'});await more.waitFor();
    const links=more.locator('a[target="_blank"]');
    assert.deepEqual(await links.evaluateAll(as=>as.map(a=>new URL(a.href).searchParams.get('v'))),p.videos.map(v=>v.id));
    for(const [i,a] of (await links.all()).entries()){
     assert.equal(await a.getAttribute('rel'),'noopener noreferrer');
     assert((await a.textContent()).includes(p.videos[i].creator));
     assert.equal(await a.locator('svg').count(),1);
     await a.focus();assert(await a.evaluate(el=>el===document.activeElement));
    }
    assert.equal(await page.locator('.learning-routes [aria-current="page"]').textContent().then(t=>t.trim().replace(/In development/,'')),'Learn');
    await fits();
   }
  }
  for(const route of ['revise','challenge']){
   await page.goto(site.base+'/gcse/#practical-4?route='+route);
   await page.getByRole('navigation',{name:'More for this lesson'}).waitFor();
   assert.equal(await page.locator('.learning-routes [aria-current="page"]').textContent(),route==='revise'?'Revise':'Challenge');
   assert.equal(await page.locator('a[href="/gcse/practicals/#amylase-ph"]').count(),route==='challenge'?1:0);
  }
  // Existing creator credits are corrected without replacing their destinations.
  await page.goto(site.base+'/science-catch-up/lesson/?topic=amylase-endpoint&year=10&from=gcse&route=learn');
  const old=page.locator('.hub-more a[href*="8Yqbu56ImXk"]');await old.waitFor();assert((await old.textContent()).includes('Malmesbury Education'));
  if(width===390){
   await page.goto(site.base+'/gcse/#practicals-c');await page.locator('li[data-practical="8"]').waitFor();
   await page.screenshot({path:'docs/reviews/gcse-practical-videos/chemistry-list-390.png',fullPage:true,animations:'disabled'});
   await page.goto(site.base+'/gcse/#practical-11?route=learn');await page.locator('.hub-more').waitFor();
   await page.screenshot({path:'docs/reviews/gcse-practical-videos/rates-practical-390.png',fullPage:true,animations:'disabled'});
  }
  assert.deepEqual(videoRequests,[],'No YouTube requests before following an external link');
  await page.close();console.log(JSON.stringify({width,practicals:21,tiers:2,listRoutes:10,links:23}));
 }
 assert.deepEqual(errors,[]);
 console.log('GCSE practical video routes, icons, creator credits, tiers and reflow passed.');
}finally{await browser.close();site.server.close();}
