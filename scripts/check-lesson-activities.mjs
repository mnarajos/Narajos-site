/* Diagram practice lives inside its Learn lesson; topic pages do not carry it. */
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const site=await servePublic();
const base=site.base;
const browser=await chromium.launch();
try{
 const lessons=[
  ['GCSE B2 plant tissues','/science-catch-up/lesson/?generic=1&topic=b2-ptissues&title=Plant%20tissues&code=4.2&year=10&from=gcse','leaf'],
  ['GCSE B6 genetic crosses','/science-catch-up/lesson/?topic=inheritance-cross&from=gcse','inheritance'],
  ['GCSE C1 mixtures','/science-catch-up/lesson/?generic=1&topic=c1-mixtures&title=Mixtures%20and%20separation&code=5.1&year=10&from=gcse','distillation'],
  ['GCSE C4 electrolysis','/science-catch-up/lesson/?topic=salt-electrolysis&from=gcse','electrolysis'],
  ['GCSE P2 current and potential difference','/science-catch-up/lesson/?topic=current-potential-difference&from=gcse','iv-circuit'],
  ['A-level phloem','/alevel/#catchup-a3-phloem','phloem'],
  ['A-level synapse','/alevel/#catchup-a6-synapse','synapse'],
  ['A-level nephron','/alevel/#catchup-a6-kidney','nephron'],
  ['A-level sliding filaments 1','/alevel/#catchup-a6-sliding','sarcomere'],
  ['A-level sliding filaments 2','/alevel/#catchup-a6-sliding2','sarcomere']
 ];
 for(const width of [390,1100]){
  const page=await browser.newPage({viewport:{width,height:900}});
  for(const [name,path,topic] of lessons){
   await page.goto(base+path);
   const activity=page.locator(`diagram-practice[topic="${topic}"]`);
   await activity.first().waitFor({timeout:15000});
   assert.equal(await activity.count(),1,name+' holds its activity once');
   assert(await activity.locator('.dp-stage').first().isVisible(),name+' shows its diagram at '+width);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),name+' overflows at '+width);
   const placed=await page.evaluate(t=>{
    const el=document.querySelector(`diagram-practice[topic="${t}"]`);
    const end=document.querySelector('.school-completion');
    const h1=document.querySelector('h1');
    return {afterHeading:!!(h1.compareDocumentPosition(el)&Node.DOCUMENT_POSITION_FOLLOWING),beforeEnd:!end||!!(end.compareDocumentPosition(el)&Node.DOCUMENT_POSITION_PRECEDING)};
   },topic);
   assert(placed.afterHeading&&placed.beforeEnd,name+' sits after the lesson heading and before the onward links');
  }
  await page.close();
 }
 // The lesson's other routes and a question dialog do not carry the activity.
 const other=await browser.newPage({viewport:{width:900,height:900}});
 await other.goto(base+'/science-catch-up/lesson/?topic=salt-electrolysis&from=gcse&route=revise');
 await other.waitForTimeout(800);
 assert.equal(await other.locator('diagram-practice').count(),0,'Revise route has no diagram practice');
 await other.goto(base+'/science-catch-up/lesson/?topic=inheritance-cross&from=gcse&returnToQuestion=1');
 await other.waitForTimeout(800);
 assert.equal(await other.locator('diagram-practice').count(),0,'a lesson opened from a question has no diagram practice');
 // Topic pages carry none of it.
 const topics=[['gcse','b2'],['gcse','b6'],['gcse','c1'],['gcse','c4'],['gcse','p2'],['alevel','a3'],['alevel','a6']];
 for(const [course,topic] of topics){
  await other.goto(`${base}/${course}/#topic-${topic}`);
  await other.locator('main h1').first().waitFor();
  await other.waitForTimeout(500);
  assert.equal(await other.locator('details.topic-diagram-activity, diagram-practice').count(),0,course+' '+topic+' topic page has no diagram practice');
  assert(!/Diagram and questions/.test(await other.locator('main').innerText()),course+' '+topic+' topic page has no diagram disclosure');
 }
 // Old stand-alone addresses open the lesson.
 for(const [id,pattern] of [['leaf',/topic=b2-ptissues.*#activity-leaf$/],['inheritance',/topic=inheritance-cross.*#activity-inheritance$/],['distillation',/topic=c1-mixtures.*#activity-distillation$/],['electrolysis',/topic=salt-electrolysis.*#activity-electrolysis$/],['iv-circuit',/topic=current-potential-difference.*#activity-iv-circuit$/],['phloem',/#catchup-a3-phloem$/],['synapse',/#catchup-a6-synapse$/],['nephron',/#catchup-a6-kidney$/],['sarcomere',/#catchup-a6-sliding$/]]){
  await other.goto(base+'/diagram-practice/#'+id);
  await other.waitForURL(pattern);
  await other.locator(`diagram-practice[topic="${id}"]`).first().waitFor({timeout:15000});
 }
 console.log('Lesson activities: nine activities sit in their lessons; topic pages carry none; old addresses open the lessons.');
}finally{await browser.close();site.server.close();}
