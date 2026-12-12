import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch({headless:true});
const tasks=[
 {id:'states-of-matter',prompt:'Pure ice at its melting point',wrong:[['The ice stops taking in energy until it has melted.','Energy is still transferred'],['The particles gain kinetic energy, but the thermometer cannot detect it.','would raise the temperature']],right:'The energy helps overcome attractions between particles rather than increasing their average kinetic energy.',rightFeedback:'overcoming attractions'},
 {id:'health-and-lifestyle',prompt:'How can starch from bread reach body cells',wrong:[['Starch passes unchanged through the stomach wall directly into cells.','before absorption'],['Digestion transfers energy from starch in the intestine, and the blood carries the energy to cells.','respiration can transfer energy']],right:'Digestion breaks it into sugars, which are absorbed into the blood in the small intestine.',rightFeedback:'small intestine wall'}
];
try {
 for(const width of [320,1280]){
  const page=await browser.newPage({viewport:{width,height:850}});
  for(const task of tasks){
   await page.goto(base+'/ks3/lesson/?topic='+task.id+'&guided=1');
   // The pilot keeps the same diagnostic in the scrollable teaching sequence.
   const card=page.locator('.ks3-lesson article[data-catchup-check]').filter({hasText:task.prompt}); await card.waitFor({state:'visible'});
   const status=card.locator('.ks3-feedback');
   for(const [option,feedback] of task.wrong){
    await card.getByRole('radio',{name:option,exact:true}).focus(); await page.keyboard.press('Enter');
    if(option===task.wrong[0][0]) assert.equal((await status.innerText()).trim(),'','selection must not submit');
    await card.getByRole('button',{name:'Check',exact:true}).click();
    assert((await status.innerText()).includes(feedback));
   }
   await card.getByRole('radio',{name:task.right,exact:true}).click(); await card.getByRole('button',{name:'Check',exact:true}).click();
   assert((await status.innerText()).includes(task.rightFeedback));
   assert(await card.locator('[data-learning-feedback="correct"]').count(),'checked success uses shared praise');
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  }
  await page.close();
 }
 console.log('KS3 inline diagnostics: misconceptions, retry, checked praise, keyboard and layouts passed.');
} finally {await browser.close();server.close();}
