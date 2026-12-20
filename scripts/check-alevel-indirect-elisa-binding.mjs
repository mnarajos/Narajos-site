import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch(existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
let placements=0;
try{
 for(const colorScheme of ['light','dark'])for(const width of [320,390,768,1280])for(const route of ['catchup-a2-hiv','exam-a2hiv']){
  const page=await browser.newPage({viewport:{width,height:1000},colorScheme,reducedMotion:'reduce'});
  await page.goto(base+'/alevel/#'+route);await page.getByRole('button',{name:'Start step by step',exact:true}).press('Enter');
  for(let i=0;i<5;i++)await page.getByRole('button',{name:'Next step',exact:true}).press('Enter');
  for(const step of [5,6]){
   const svg=page.locator('.al-model-visual svg');await svg.waitFor();
   const geometry=await svg.evaluate(s=>{
    const primary=s.querySelector('path[stroke="#537a94"][stroke-width="4"]'),secondary=s.querySelector('path[stroke="#6b4f8f"][stroke-width="4"]');
    const antigen=s.querySelector('path[fill="#a76125"]'),enzyme=s.querySelector('circle[fill="#32776d"]');
    const pb=primary.getBBox(),ab=antigen.getBBox(),stem=primary.getPointAtLength(0),tip=secondary.getPointAtLength(secondary.getTotalLength()),secondaryStem=secondary.getPointAtLength(0);
    return{primaryStemAboveArms:stem.y<pb.y+pb.height,primaryArmMeetsAntigen:Math.abs(pb.y+pb.height-ab.y)<.01&&Math.abs(pb.x-(ab.x+ab.width/2))<.01,secondaryArmMeetsPrimaryStem:Math.hypot(tip.x-stem.x,tip.y-stem.y)<.01,enzymeMeetsSecondaryStem:Math.hypot(Number(enzyme.getAttribute('cx'))-secondaryStem.x,Number(enzyme.getAttribute('cy'))+Number(enzyme.getAttribute('r'))-secondaryStem.y)<.01,labelsFit:[...s.querySelectorAll('text')].every(t=>{const b=t.getBBox(),v=s.viewBox.baseVal;return b.x>=0&&b.y>=0&&b.x+b.width<=v.width&&b.y+b.height<=v.height;})};
   });for(const [relationship,valid]of Object.entries(geometry))assert.ok(valid,relationship);
   const card=page.locator('.al-step-check'),wrong=step===5?'To kill any HIV':'The patient does not have antibodies against HIV',right=step===5?'To remove unbound antibodies, so colour only shows where antibodies have bound':'The patient has antibodies against HIV';
   await card.getByRole('radio',{name:wrong,exact:true}).focus();await page.keyboard.press('Space');await card.getByRole('button',{name:'Check',exact:true}).press('Enter');await card.locator('.al-feedback').waitFor();assert.equal(await card.locator('.al-feedback[data-kind="correct"]').count(),0);
   await page.getByRole('button',{name:'Previous step',exact:true}).press('Enter');await page.getByRole('button',{name:'Next step',exact:true}).press('Enter');assert.ok(await card.getByRole('radio',{name:wrong,exact:true}).isChecked());
   await card.getByRole('radio',{name:right,exact:true}).focus();await page.keyboard.press('Space');await card.getByRole('button',{name:/^(Check|Try again)$/}).press('Enter');await card.locator('.al-feedback[data-kind="correct"]').waitFor();
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);placements++;if(step===5)await page.getByRole('button',{name:'Next step',exact:true}).press('Enter');
  }await page.close();
 }console.log(`Indirect ELISA binding relationships, labels, keyboard feedback and returns passed: ${placements} placements.`);
}finally{await browser.close();server.close();}
