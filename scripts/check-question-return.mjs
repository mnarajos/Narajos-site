import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

// Teaching opened from a question keeps a way back in view, however far the student scrolls,
// and going back restores the question with the student's answer.
const {server,base}=await servePublic({resume:false});
const browser=await chromium.launch();
const shots=process.env.RETURN_SHOTS;if(shots)mkdirSync(shots,{recursive:true});
const cases=[
 {id:'alevel-learn',url:'/alevel/#lesson-a1-replication',long:true},
 {id:'alevel-paper3-essay',url:'/alevel/#lesson-p3w-eplan'},
 {id:'alevel-paper3-investigation',url:'/alevel/#lesson-p3e-stock'},
 {id:'human-f170',url:'/human-biology/#challenge/f170/a1',long:true},
 {id:'human-f172',url:'/human-biology/#challenge/f172/a2',long:true},
 {id:'human-f175',url:'/human-biology/#challenge/f175/a1',long:true},
 {id:'ks3-speed',url:'/ks3/lesson/?topic=journey-speed&guided=1&route=revise&task=2',long:true}
];
try{
 for(const width of [320,1280])for(const item of cases){
  const label=item.id+' at '+width;
  const context=await browser.newContext({viewport:{width,height:740},reducedMotion:'reduce'});
  const page=await context.newPage();
  const errors=[];page.on('pageerror',error=>errors.push(String(error)));
  await page.goto(base+item.url);
  await page.waitForTimeout(500);
  if(await page.locator('#go:visible').count())await page.locator('#go').click();
  const reteach=page.locator('main a:visible,main button:visible').filter({hasText:/^\s*Reteach/}).first();
  await reteach.waitFor();
  const holder=page.locator('.question-return');
  assert(await holder.isHidden(),label+': no return button on the question itself');
  const question=page.url();
  const radio=page.locator('main input[type="radio"]:visible').first();
  const picked=await radio.count()?await radio.evaluate(node=>{node.click();return node.value;}):null;
  await reteach.click();
  await page.waitForTimeout(700);
  const back=holder.getByRole('button');
  const visibleWay=()=>page.evaluate(()=>{
   const seen=node=>{const r=node.getBoundingClientRect();return node.getClientRects().length>0&&r.top>=0&&r.bottom<=innerHeight;};
   // Human Biology's own control says "Resume question set". The floating button hides while it is on screen,
   // which happens at some scroll positions in shorter lessons.
   return [...document.querySelectorAll('main a[href],main button,.question-return button')].some(node=>(node.matches('[data-hb-resume]')||/(return|back) to (your |the )?question/i.test(node.textContent))&&seen(node));
  });
  assert(await visibleWay(),label+': a way back is in view when the teaching opens');
  if(item.long){
   // The place that used to fail at random: the course's own control is on screen, so the floating button is not.
   const own=page.locator('main [data-hb-resume]:visible').first();
   if(await own.count()){
    await own.evaluate(node=>node.scrollIntoView({block:'center'}));
    await page.waitForTimeout(150);
    assert(await visibleWay(),label+': a way back is in view beside the course control');
    assert(await holder.isHidden(),label+': one way back at a time');
   }
   for(const part of [0.5,0.8]){
    await page.evaluate(part=>scrollTo(0,document.documentElement.scrollHeight*part),part);
    await page.waitForTimeout(150);
    assert(await visibleWay(),label+': a way back is in view after scrolling '+part);
   }
   await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight*0.5));
   await page.waitForTimeout(150);
   assert(await back.isVisible(),label+': the button shows mid-page');
   const box=await back.boundingBox();
   assert(box.height>=44&&box.x>=0&&box.x+box.width<=width,label+': the button is a full-size target inside the screen');
  }
  if(shots)await page.screenshot({path:shots+'/'+item.id+'-'+width+'.png'});
  if(await back.isVisible()){await back.focus();await page.keyboard.press('Enter');}
  else await page.locator('main a:visible').filter({hasText:/Return to your question/}).first().click();
  await page.waitForTimeout(500);
  assert.equal(page.url(),question,label+': returns to the question it came from');
  assert(await reteach.isVisible(),label+': the question is showing again');
  if(picked!==null)assert(await page.locator(`main input[type="radio"][value="${picked}"]`).first().isChecked(),label+': the answer is kept');
  assert(await holder.isHidden(),label+': the button goes once the student is back');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)<=1,label+': no sideways scrolling');
  assert.deepEqual(errors,[],label+': no page errors');
  await context.close();
 }
 // Reading a Learn page without coming from a question shows no button.
 const page=await browser.newPage({viewport:{width:320,height:740}});
 for(const url of ['/alevel/#catchup-a1-replication','/human-biology/#catchup/f172/a1']){
  await page.goto(base+url);await page.waitForTimeout(500);
  await page.evaluate(()=>scrollTo(0,2000));await page.waitForTimeout(150);
  assert(await page.locator('.question-return').isHidden(),url+': no button without a question');
 }
 console.log('Question return: a way back stays in view in A-level, Human Biology and KS3 teaching, and restores the answer.');
}finally{await browser.close();server.close();}
