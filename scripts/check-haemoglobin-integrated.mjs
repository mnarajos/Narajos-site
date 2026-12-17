import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
import {findQuestion,checkQuestionReturns} from './alevel-pairs-route-checks.mjs';
const {server,base}=await servePublic();const app=base+'/alevel/';
const browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});const errors=[];
try{
 for(const width of [320,1280]){
  const p=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});p.on('pageerror',e=>errors.push(e.message));
  await p.goto(app+'#topic-a3');for(const id of ['haemo','bohr']){const card=p.locator('.concept').filter({has:p.locator(`h3 a[href="#catchup-a3-${id}"]`)});assert.equal(await card.getByRole('link',{name:/^Challenge/}).getAttribute('href'),'#challenge-a3-'+id);assert.equal(await card.getByRole('link',{name:/^Independent Practice/}).getAttribute('href'),'/alevel/independent-practice/haemoglobin-evidence/');}
  for(const [id,term] of [['haemo','In simple words, where does haemoglobin pick up oxygen?'],['bohr','In respiring muscle, the concentration of carbon dioxide rises.']]){
   await findQuestion(p,app+'#lesson-a3-'+id,p.locator('#qf legend').filter({hasText:term}));const answer=p.locator('#qf label.opt input').first();
   await checkQuestionReturns(p,{answer:async()=>{await answer.focus();await p.keyboard.press('Space');},readAnswer:()=>answer.isChecked(),detours:[async()=>{
    await p.locator('.learning-routes').getByRole('link',{name:'Challenge',exact:true}).press('Enter');const pilot=p.locator('#haemo-pilot');await pilot.getByRole('heading',{name:'Read the curves'}).waitFor();
    assert.equal(await pilot.getByRole('link',{name:'Revise',exact:true}).getAttribute('href'),'#lesson-a3-'+id);
    await pilot.getByRole('link',{name:'Learn',exact:true}).press('Enter');await p.getByRole('link',{name:'Return to your Challenge question'}).press('Enter');
    await pilot.getByRole('heading',{name:'Read the curves'}).waitFor();await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
   }]});
  }
  await p.goto(app+'#catchup-a3-bohr');await p.locator('.learning-routes').getByRole('link',{name:'Challenge',exact:true}).click();assert.equal(new URL(p.url()).hash,'#challenge-a3-bohr');let direct=p.locator('#haemo-pilot');await direct.getByRole('heading',{name:'Read the curves'}).waitFor();assert.equal(await direct.getByRole('img',{name:/low and high carbon dioxide/}).count(),1);await direct.getByRole('radio',{name:/moves to the right/}).check();await direct.getByRole('button',{name:'Check answer'}).click();const directFeedback=await direct.locator('.osm-feedback').innerText();await direct.getByRole('link',{name:'Learn',exact:true}).click();assert.match(new URL(p.url()).hash,/^#catchup-a3-bohr\?/);await p.getByRole('link',{name:'Return to your Challenge question'}).click();assert.equal(await direct.locator('.osm-feedback').innerText(),directFeedback);await direct.getByRole('link',{name:/Continue: Why does it shift/}).click();assert.match(new URL(p.url()).hash,/^#challenge-a3-bohr\?/);await direct.getByRole('link',{name:'Revise',exact:true}).click();assert.equal(new URL(p.url()).hash,'#lesson-a3-bohr');
  await p.goto(app+'#challenge-a3-bohr?route=challenge&task=challenge-bohr-unload');const pilot=p.locator('#haemo-pilot');await pilot.getByRole('heading',{name:'Unloading in muscle'}).waitFor();await pilot.getByRole('textbox').fill('72');await pilot.getByRole('button',{name:'Check answer'}).click();const fb=await pilot.locator('.osm-feedback').innerText();assert.match(fb,/97 − 25 = 72/);await pilot.getByRole('link',{name:'Learn',exact:true}).click();await p.getByRole('link',{name:'Return to your Challenge question'}).click();assert.equal(await pilot.locator('.osm-feedback').innerText(),fb);
  await p.goto(app+'#challenge-a3-haemo?route=challenge&task=challenge-unload');
  await pilot.getByRole('heading',{name:'Compare unloading',exact:true}).waitFor();
  await pilot.getByRole('textbox').fill('48');
  await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
  assert.match(await pilot.locator('.osm-feedback').innerText(),/96 − 48 = 48/);
  await p.goto(app+'#challenge-a3-haemo?route=challenge&task=challenge-fetal-unload');
  await pilot.getByRole('heading',{name:'Oxygen unloaded',exact:true}).waitFor();
  assert.equal(await pilot.getByRole('textbox').inputValue(),'','the fetal task has its own response key');
  await pilot.getByRole('textbox').fill('57');
  await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
  assert.match(await pilot.locator('.osm-feedback').innerText(),/97 − 40 = 57/);
  await pilot.getByRole('link',{name:'Compare loading and unloading at different pressures',exact:true}).press('Enter');
  await pilot.getByRole('heading',{name:'Compare affinity',exact:true}).waitFor();
  await p.goto(app+'#challenge-a3-bohr?route=challenge&task=challenge-unload');
  await pilot.getByRole('heading',{name:'Compare unloading',exact:true}).waitFor();
  assert.equal(await pilot.getByRole('textbox').inputValue(),'48');
  assert.match(await pilot.locator('.osm-feedback').innerText(),/96 − 48 = 48/);
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));await p.close();
 }
 assert.deepEqual(errors,[]);console.log('Haemoglobin routes: Topic 3 links, unchecked and checked Revise detours and Challenge teaching returns passed at 320 and 1280 px.');
}finally{await browser.close();await new Promise(r=>server.close(r));}
