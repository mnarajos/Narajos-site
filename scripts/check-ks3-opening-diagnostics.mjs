import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const {server,base}=await servePublic();
const browser=await chromium.launch({headless:true});
const tasks=[
 {id:'states-of-matter',prompt:'Pure ice at its melting point',wrong:[['The ice stops taking in energy until it has melted.','Energy is still transferred'],['The particles gain kinetic energy, but the thermometer cannot detect it.','would raise the temperature']],right:'The energy helps overcome attractions between particles rather than increasing their average kinetic energy.',rightFeedback:'overcoming attractions',guided:['They vibrate in fixed positions.','They can move past each other.','Water particles are already close together.','It stays steady while the liquid boils.']},
 {id:'health-and-lifestyle',prompt:'How can starch from bread reach body cells',wrong:[['Starch passes unchanged through the stomach wall directly into cells.','before absorption'],['Digestion releases energy from starch in the intestine, and the blood carries the energy to cells.','respiration can release energy']],right:'Digestion breaks it into sugars, which are absorbed into the blood in the small intestine.',rightFeedback:'small intestine wall',guided:['Protein','One food can supply several nutrients.','Whether they provide a range of nutrients needed for different jobs.']}
];
try {
 for(const width of [320,1280]){
  const page=await browser.newPage({viewport:{width,height:850}});
  for(const task of tasks){
   await page.goto(base+'/ks3/lesson/?topic='+task.id+'&guided=1');
   const journey=page.locator('.school-journey'); const dialog=journey.getByRole('dialog');
   for(let i=0;i<task.guided.length;i++){
    await journey.getByRole('button',{name:'Check',exact:true}).first().click();
    await dialog.getByRole('radio',{name:task.guided[i],exact:true}).check();
    await dialog.getByRole('button',{name:'Check answer',exact:true}).click();
    await dialog.locator('[data-learning-feedback="correct"]').waitFor();
    await dialog.getByRole('button',{name:i===task.guided.length-1?'Finish guided checks':'Continue',exact:true}).click();
   }
   await journey.getByText('Guided checks complete').first().waitFor();
   const extras=page.locator('details.school-lesson-extras'); await extras.locator(':scope > summary').click();
   const card=extras.locator('article[data-catchup-check]').filter({hasText:task.prompt}); await card.waitFor({state:'visible'});
   for(const [option,feedback] of task.wrong){
    await card.getByRole('button',{name:option,exact:true}).focus(); await page.keyboard.press('Enter');
    if(option===task.wrong[0][0]) assert.equal((await card.getByRole('status').innerText()).trim(),'','selection must not submit');
    await card.getByRole('button',{name:'Check',exact:true}).click();
    assert((await card.getByRole('status').innerText()).includes(feedback));
   }
   await card.getByRole('button',{name:task.right,exact:true}).click(); await card.getByRole('button',{name:'Check',exact:true}).click();
   assert((await card.getByRole('status').innerText()).includes(task.rightFeedback));
   assert(await card.locator('[data-learning-feedback="correct"]').count(),'checked success uses shared praise');
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
  }
  await page.close();
 }
 console.log('KS3 guided sequences and additional diagnostics: misconceptions, retry, checked praise, keyboard and layouts passed.');
} finally {await browser.close();server.close();}
