import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();const browser=await chromium.launch();
try{for(const width of [320,1280]){const p=await browser.newPage({viewport:{width,height:900}});
for(let i=1;i<=8;i++){
 await p.goto(base+`/alevel/#topic-a${i}?paper=p3`);await p.locator('h1').waitFor();
 const core=p.locator('details.topic-content');assert.equal(await core.count(),1);assert.equal(await core.evaluate(e=>e.open),false);
 assert(await p.locator('.stage').filter({has:p.locator('a[href*="-pass"]')}).count()>0);
 assert.equal(await p.locator('details.topic-exam-technique').count(),0);
 await p.goto(base+`/alevel/#topic-a${i}?paper=p${i<5?1:2}`);
 await p.locator('details.topic-content').waitFor({state:'detached'});assert.equal(await p.locator('details.topic-content').count(),0);
 const extra=p.locator('details.topic-exam-technique');assert.equal(await extra.count(),[2,8].includes(i)?1:0);
 if(await extra.count()){assert.equal(await extra.evaluate(e=>e.open),false);assert.equal(await extra.getByText('Stretch',{exact:true}).count(),0);}
 assert(await p.locator('.stage').filter({has:p.getByRole('heading',{name:'Mixed revision'})}).count()>0);
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
}
// Paper 3 leads with the essay and the practicals; the Paper 1 and Paper 2 topics are in a fold-out.
await p.goto(base+'/alevel/#paper-p3');assert(await p.getByRole('link',{name:/Essay skills/}).isVisible());assert.equal(await p.locator('details.paper-topics').evaluate(d=>d.open),false);
await p.locator('details.paper-topics summary').press('Enter');await p.locator('a[href="#topic-a2?paper=p3"]').click();
await p.locator('details.topic-content summary').press('Enter');await p.locator('details.topic-content a[href="#catchup-a2-prok"]').first().click();
await p.locator('a[href="#topic-a2"]').first().click();await p.locator('details.topic-content').waitFor();
await p.screenshot({path:`/tmp/alevel-paper3-topic-${width}.png`});
await p.goto(base+'/alevel/#ptopics-p3');await p.locator('a[href="#topic-a2?paper=p3"]').click();
await p.locator('details.topic-content').waitFor();assert.equal(await p.locator('.crumb a').getAttribute('href'),'#ptopics-p3');
await p.goto(base+'/alevel/#topics');await p.locator('a[href="#topic-a2"]').click();await p.locator('details.topic-content').waitFor({state:'detached'});assert.equal(await p.locator('details.topic-content').count(),0);
for(const [topic,passage] of [['a1','pass1'],['a1','pass1b'],['a2','pass2'],['a2','pass2b'],['a3','pass3'],['a3','pass3b'],['a4','pass4'],['a4','pass4b'],['a5','pass5'],['a5','pass5b'],['a6','pass6'],['a6','pass6b'],['a7','pass7'],['a7','pass7b']]){
 await p.goto(base+`/alevel/#topic-${topic}?paper=p${topic==='a1'||topic==='a2'||topic==='a4'?1:2}`);
 assert.equal(await p.locator(`.topic-exam-technique a[href="#lesson-${topic}-${passage}"]`).count(),0);
 assert.equal(await p.locator(`a[href="#lesson-${topic}-${passage}"]`).count(),1);
 await p.goto(base+`/alevel/#topic-${topic}?paper=p3`);
 assert.equal(await p.locator(`.topic-challenge-activities a[href="#lesson-${topic}-${passage}"]`).count(),1);
 await p.goto(base+`/alevel/#lesson-${topic}-${passage}`);
 await p.locator('#qf').waitFor();
 assert(await p.locator('#psg ol li').count()>0,'The passage remains available beside its questions');
}
await p.close();}console.log('All eight paper-scoped topic layouts, direct entry and Learn return passed at320/1280.');}finally{await browser.close();server.close();}
