import {alevelSource} from './alevel-source.mjs';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
const ids=['lightdep','chemios','calvin','limiting','chromat','dcpip','glycolysis','anaerobic','krebs','oxphos','substrates','respiro','biomass','productivity','farming','nitrogen','phosphorus','fertil'];
const learnHref=id=>['nitrogen','phosphorus','fertil'].includes(id)?`#nutrient-${id}?route=learn`:`#catchup-a5-${id}`;
const {server,base}=await servePublic();
const browser=await chromium.launch(!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium')?{executablePath:'/usr/bin/chromium'}:{});
const app=base+'/alevel/';
try{
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(app+'#topic-a5');
 const rendered=await page.locator('a.lesson-row-title').evaluateAll(links=>links.map(a=>a.getAttribute('href')).filter(href=>!/^#(lesson-|catchup-a\d-(traps|ctx)\d$)/.test(href)).sort());
 assert.deepEqual(rendered,ids.map(learnHref).sort(),'all Topic 5 mappings are covered');
 for(const id of ids){
  const learn=learnHref(id),revise='#lesson-a5-'+id;
  const card=page.locator('.concept').filter({has:page.locator(`h3 a[href="${learn}"]`)});
  assert.equal(await card.count(),1,`${id}: card`);
  const title=(await card.locator('h3 a').innerText()).trim();
  assert.equal(await card.locator(`a.lesson-row-title[href="${learn}"]`).count(),1,`${id}: Learn`);
  assert.equal(await card.locator(`a.lesson-row-revise[href="${revise}"]`).count(),1,`${id}: Revise`);
  await page.goto(app+learn);
  assert.equal((await page.locator('main h1').first().innerText()).trim(),title,`${id}: teaching title`);
  assert((await page.locator('main').innerText()).length>120,`${id}: teaching content`);
  await page.goto(app+revise);assert(await page.locator('#qf, #go').count(),`${id}: direct question entry`);
  await page.goto(app+'#topic-a5');
 }
 for(const [hash,heading] of [['practical-7?route=learn&task=learn-rf',/chromatography/i],['practical-8',/chloroplast extracts/i],['practical-8-simulation',/chloroplast extracts/i],['practical-9',/respiration/i]]){
  await page.goto(app+'#'+hash);
  await page.locator('main h1').filter({hasText:heading}).waitFor();
  assert(await page.locator('#rp-activity').count(),`${hash}: practical or simulation opens`);
 }
 for(const [path,heading] of [['/alevel/chromatography/',/chromatography/i],['/alevel/respiration/',/respiration/i]]){
  const response=await page.goto(base+path);
  assert.equal(response.status(),200,`${path}: simulation opens`);
  assert.match(await page.locator('body').innerText(),heading);
 }
 // In-lesson simulation links go to the matching bioenergetics page, beside text about that process; the key-idea box links the same page.
 {
  const simPage=await browser.newPage();const simErrors=[];simPage.on('pageerror',e=>simErrors.push(e.message));
  const expected={lightdep:['ldr'],chemios:['ldr','oxphos'],calvin:['calvin'],glycolysis:['glycolysis'],anaerobic:['anaer-animal','anaer-plant'],krebs:['link','krebs'],oxphos:[],limiting:['calvin']};
  for(const [id,pages] of Object.entries(expected)){
   await simPage.goto(app+`#catchup-a5-${id}`);
   const inLesson=await simPage.locator('.companion-chunk p.sim-link a').evaluateAll(a=>a.map(x=>x.getAttribute('href').split('#')[1]));
   assert.deepEqual(inLesson,pages,`${id}: in-lesson simulation links`);
  }
  for(const [id,hash] of [['oxphos','oxphos'],['glycolysis','glycolysis'],['limiting','calvin']]){
   await simPage.goto(app+`#catchup-a5-${id}`);
   assert((await simPage.locator(`a[href="/teaching/simulations/bioenergetics/#${hash}"]`).count())>=1,`${id}: links to #${hash}`);
  }
  await simPage.goto(app+'#catchup-a5-glycolysis');
  assert.equal(await simPage.locator('.companion-chunk p.sim-link a[href$="#anaer-animal"]').count(),0,'glycolysis lesson does not link to anaerobic respiration');
  for(const hash of ['oxphos','calvin','ldr','glycolysis','link','krebs','anaer-animal','anaer-plant']){
   await simPage.goto(base+'/teaching/simulations/bioenergetics/#'+hash);
   await simPage.waitForTimeout(250);
   assert.match(await simPage.locator('body').innerText(),/\S/,`${hash}: simulation page opens`);
  }
  assert.deepEqual(simErrors,[]);await simPage.close();
 }
 assert.deepEqual(errors,[]);await page.close();
 // Cover every distinct question-specific destination, including worked-example query variants.
 const source=alevelSource();
 const topicSource=source.slice(source.indexOf('DATA.a5={'),source.indexOf('DATA.a6={'));
 const targets=[...new Set(Array.from(topicSource.matchAll(/"teaching":"([^"]+)"/g),m=>m[1]))].sort();
 const reviewedTargets=['#catchup-a5-biomass','#catchup-a5-calvin','#catchup-a5-chemios','#catchup-a5-ctx5','#catchup-a5-farming','#catchup-a5-glycolysis','#catchup-a5-limiting','#catchup-a5-nitrogen','#catchup-a5-oxphos','#catchup-a5-substrates','#practical-7?route=learn&task=learn-rf','#practical-7?route=learn&task=learn-setup','#practical-8','#practical-8-simulation','#practical-9','#practice-prodeff?example=consumer','#practice-prodeff?example=eff','#practice-prodeff?example=npp','#practice-respvol','#practice-rf'].sort();
 assert.deepEqual(targets,reviewedTargets,'all authored question destinations are checked');
 for(const target of targets){
  const destination=await browser.newPage();
  const destinationErrors=[];destination.on('pageerror',e=>destinationErrors.push(e.message));
  await destination.goto(app+target);
  const heading=(await destination.locator('main h1').first().innerText()).trim();
  assert(heading && !/A-level Biology revision home|Site in development/i.test(heading),`${target}: actual content opens`);
  assert((await destination.locator('main').innerText()).length>100,`${target}: content available`);
  assert.equal(new URL(destination.url()).hash,target,`${target}: exact route`);
  if(target==='#catchup-a5-ctx5'){
   const worked=destination.locator('figure').filter({hasText:'Energy transfer efficiency'});
   assert(await worked.isVisible(),'efficiency worked figure is visible');
   assert.match(await worked.innerText(),/100\s*(?:÷\s*)?1000\s*× 100[\s\S]*10%/);
  }
  assert.deepEqual(destinationErrors,[],`${target}: no page error`);
  await destination.close();
 }

 // The Learn shortcut opens the existing two-part question before any explanatory feedback.
 for(const [width,coreOnly] of [[1280,false],[375,true]]){
  const student=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
  if(coreOnly)await student.addInitScript(()=>{
   localStorage.setItem('keystone-aqa-alevel-biology-v1',JSON.stringify({tier:'F',tierSet:true}));
  });
  await student.goto(app+'#lesson-a5-chemios');
  const prompt=student.locator('#qf legend');
  const progress=student.getByRole('progressbar',{name:'Lesson progress'});
  const warmup=await prompt.innerText();
  assert.doesNotMatch(warmup,/which organelle carries out photosynthesis/i);
  assert(warmup.length > 0, "practice starts with a question");
  const fullSetSize=Number(await progress.getAttribute('aria-valuemax'));

  await student.goto(app+'#topic-a5');
  const card=student.locator('.concept').filter({has:student.locator('h3 a[href="#catchup-a5-chemios"]')});
  await card.locator('a.lesson-row-title').press('Enter');
  const link=student.getByRole('link',{name:'Predict how a proton leak affects ATP production'});
  assert.equal(await link.getAttribute('href'),'#lesson-a5-chemios?task=proton-leak');
  await link.press('Enter');
  const leakPrompt=prompt.filter({hasText:/inner mitochondrial membrane leaky to protons.*rate of ATP production by oxidative phosphorylation/i});
  await leakPrompt.waitFor();
  await student.reload();
  await leakPrompt.waitFor();
  assert.equal(await progress.getAttribute('aria-valuenow'),'0');
  assert.equal(Number(await progress.getAttribute('aria-valuemax')),fullSetSize);
  const prediction=student.getByRole('radio',{name:/^It decreases/});
  const reason=student.getByRole('radio',{name:/^The proton gradient is reduced, so fewer protons pass through ATP synthase/i});
  const feedback=student.locator('#fb');
  assert(await reason.isHidden());
  assert(await feedback.isHidden());
  await prediction.press('Space');
  await student.getByRole('button',{name:'Check',exact:true}).press('Enter');
  await reason.waitFor();
  assert(await feedback.isHidden());
  await reason.press('Space');
  await student.getByRole('button',{name:'Check',exact:true}).press('Enter');
  await feedback.waitFor();
  const result=await feedback.innerText();
  assert.match(result,/correct/i);
  assert.match(result,/some protons leak from the intermembrane space back into the matrix without passing through ATP synthase/i);
  assert.match(result,/reduces the proton gradient.*fewer protons flow through ATP synthase.*less ATP is made by oxidative phosphorylation/i);

  await student.getByRole('link',{name:'Learn',exact:true}).press('Enter');
  const returnLink=student.getByRole('link',{name:'Return to your question'});
  await returnLink.waitFor();
  if(coreOnly)await student.goBack();
  else await returnLink.press('Enter');
  await leakPrompt.waitFor();
  assert(await prediction.isChecked() && await reason.isChecked());
  assert.equal(await feedback.innerText(),result);
  await student.getByRole('button',{name:'Continue',exact:true}).press('Enter');
  await prompt.filter({hasText:warmup}).waitFor();
  assert.equal(await progress.getAttribute('aria-valuenow'),'1','only the prediction has been completed');
  await student.close();
 }
 for(const viewport of [{width:1280,height:900},{width:375,height:812}]){
  const p=await browser.newPage({viewport,reducedMotion:'reduce'});
  await p.goto(app+'#topic-a5');
  await p.locator('h3 a[href="#catchup-a5-lightdep"]').press('Enter');
  await p.locator('main h1').filter({hasText:/light-dependent/i}).waitFor();
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Learn reflows');
  await p.getByRole('link',{name:'Revise',exact:true}).press('Enter');
  const answer=p.getByText('Light',{exact:true}).locator('..').locator('input');
  await answer.focus();await p.keyboard.press('Space');
  await p.getByRole('link',{name:'Learn',exact:true}).press('Enter');
  await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
  await p.locator('#qf').waitFor();assert(await answer.isChecked(),'Learn return restores draft');
  await p.locator('#act').press('Enter');await p.locator('#fb').waitFor({state:'visible'});
  const feedback=await p.locator('#fb').innerText();
  await p.locator('#act').press('Enter');await p.locator('#qback').press('Enter');
  assert(await answer.isChecked(),'Back restores answer');assert.equal(await p.locator('#fb').innerText(),feedback,'Back restores feedback');
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Revise reflows');
  // RP7 practical detour returns to the checked original question.
  await p.goto(app+'#lesson-a5-chromat');
  if(await p.locator('#go').count())await p.locator('#go').press('Enter');
  const chromat=p.getByText('Separating the substances in a mixture',{exact:true}).locator('..').locator('input');
  await chromat.focus();await p.keyboard.press('Space');
  await p.locator('#act').press('Enter');await p.locator('#fb').waitFor({state:'visible'});
  const question=await p.locator('#qf legend').innerText(),checked=await p.locator('#fb').innerText();
  await p.getByRole('link',{name:'Learn',exact:true}).press('Enter');
  await p.getByRole('link',{name:'Return to your question',exact:true}).waitFor();
  await p.getByRole('navigation',{name:'More for this lesson'}).getByRole('link',{name:/^Required practical \d+$/}).press('Enter');
  await p.locator('#chromatography-pilot').waitFor();
  const rp7Simulation=p.getByRole('link',{name:/Open simulation/});
  assert.equal(await rp7Simulation.getAttribute('target'),'_blank');
  assert.match(await p.locator('#'+await rp7Simulation.getAttribute('aria-describedby')).innerText(),/opens in a new tab/i);
  const [rp7Tab]=await Promise.all([p.waitForEvent('popup'),rp7Simulation.press('Enter')]);
  await rp7Tab.waitForLoadState();
  assert.match(rp7Tab.url(),/\/alevel\/chromatography\/$/);
  await rp7Tab.close();
  await p.goBack();await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
  await p.locator('#qf').waitFor();assert.equal(await p.locator('#qf legend').innerText(),question);
  assert(await chromat.isChecked(),'RP7 return restores answer');assert.equal(await p.locator('#fb').innerText(),checked,'RP7 return restores feedback');
  // RP9 full simulation opens separately while the original question remains recoverable.
  await p.goto(app+'#lesson-a5-respiro');
  if(await p.locator('#go').count())await p.locator('#go').press('Enter');
  const oxygen=p.getByText('Oxygen',{exact:true}).locator('..').locator('input');
  await oxygen.focus();await p.keyboard.press('Space');
  await p.getByRole('link',{name:'Learn',exact:true}).press('Enter');
  await p.getByRole('link',{name:'Return to your question',exact:true}).waitFor();
  await p.getByRole('navigation',{name:'More for this lesson'}).getByRole('link',{name:/^Required practical \d+$/}).press('Enter');
  await p.locator('#rp-activity').waitFor();
  const rp9Simulation=p.getByRole('link',{name:'Open simulation',exact:true});
  assert.equal(await rp9Simulation.getAttribute('target'),'_blank');
  assert.match(await p.locator('#'+await rp9Simulation.getAttribute('aria-describedby')).innerText(),/opens in a new tab/i);
  const [rp9Tab]=await Promise.all([p.waitForEvent('popup'),rp9Simulation.press('Enter')]);
  await rp9Tab.waitForLoadState();assert.match(rp9Tab.url(),/\/alevel\/respiration\/$/);
  await rp9Tab.close();await p.goBack();
  await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
  await p.locator('#qf').waitFor();assert(await oxygen.isChecked(),'RP9 simulator leaves original draft intact');
  const seekTarget=async(id,href,alternate,related=false)=>{
   await p.goto(app+'#topic-a5');await p.locator(`h3 a[href="${learnHref(id)}"]`).waitFor();
   await p.goto(app+`#lesson-a5-${id}`);
   if(await p.locator('#go').count())await p.locator('#go').press('Enter');
   await p.locator('#qf').waitFor();
   for(let step=0;step<75;step++){
    if(await p.locator('#rtgo').count()){await p.locator('#rtgo').press('Enter');continue;}
    if(!await p.locator('#qf').count())break;
    if(await p.locator(`#qf a:not([data-fallback])[href="${href}"]${related?':has-text("(related)")':''}`).count())return href;
    if(alternate&&await p.locator(`#qf a:not([data-fallback])[href="${alternate}"]`).count())return alternate;
    await p.locator('#idk').press('Enter');await p.locator('#act').press('Enter');
   }
   assert.fail(`${id}: ${href} question not reached`);
  };
  // A specific worked calculation, another practice question, and the original draft.
  await seekTarget('respiro','#practice-respvol');
  const originalQuestion=await p.locator('#qf legend').first().innerText();
  await p.locator('#numin').fill('9.87');
  await p.locator('#qf a:not([data-fallback])[href="#practice-respvol"]').press('Enter');
  await p.getByRole('link',{name:'Return to your topic question',exact:true}).waitFor();
  assert.match(await p.locator('main').innerText(),/Volume = πr²l/,'matching capillary-volume worked example');
  await p.getByRole('button',{name:'Now try one'}).press('Enter');
  const practiceQuestion=await p.locator('#qf legend').first().innerText();
  // The first level is one calculation in steps. Finished steps must survive leaving and coming back.
  const working=p.locator('#steps .stepwork li'),number=text=>Number(/([\d.]+)/.exec(text)[1]);
  const moved=number(/moved ([\d.]+)/.exec(practiceQuestion)[0]),minutes=number(/in ([\d.]+) minutes/.exec(practiceQuestion)[0]),radius=number(/diameter of ([\d.]+)/.exec(practiceQuestion)[0])/2;
  const volume=3.14*radius*radius*moved;
  await p.locator('#steps input[value="0"]').check();await p.locator('#act').press('Enter');
  await p.locator('#stepin').fill(String(radius));await p.locator('#stepin').press('Enter');
  assert.equal(await working.count(),2,'finished steps are kept as working');
  await p.getByRole('link',{name:'Return to your topic question',exact:true}).press('Enter');
  await p.locator('#numin').waitFor();
  await p.locator('#qf a:not([data-fallback])[href="#practice-respvol"]').press('Enter');
  await p.getByRole('link',{name:'Return to your topic question',exact:true}).waitFor();
  assert.equal(await working.count(),2,'a half-finished calculation comes back at the same step');
  await p.locator('#stepin').fill(volume.toFixed(3));await p.locator('#stepin').press('Enter');
  await p.locator('#steps input[value="0"]').check();await p.locator('#act').press('Enter');
  await p.locator('#stepin').fill((volume/minutes).toFixed(3));await p.locator('#stepin').press('Enter');
  await p.locator('#fb').waitFor({state:'visible'});
  const practiceFeedback=await p.locator('#fb').innerText();
  await p.locator('#act').press('Enter');
  assert.notEqual(await p.locator('#qf legend').first().innerText(),practiceQuestion,'another practice question opens');
  await p.locator('#qback').press('Enter');
  assert.equal(await p.locator('#qf legend').first().innerText(),practiceQuestion,'practice Back returns to first question');
  assert.equal(await working.count(),5,'practice Back restores response');
  assert.equal(await p.locator('#fb').innerText(),practiceFeedback,'practice Back restores feedback');
  await p.getByRole('link',{name:'Return to your topic question',exact:true}).press('Enter');
  await p.locator('#numin').waitFor();
  assert.equal(await p.locator('#qf legend').first().innerText(),originalQuestion);
  assert.equal(await p.locator('#numin').inputValue(),'9.87','calculation detour restores original draft');
  await p.locator('#qf a:not([data-fallback])[href="#practice-respvol"]').press('Enter');
  await p.getByRole('link',{name:'Return to your topic question',exact:true}).waitFor();
  assert.equal(await p.locator('#qf legend').first().innerText(),practiceQuestion,'reopening practice restores its question');
  assert.equal(await working.count(),5,'reopening practice restores its response');
  assert.equal(await p.locator('#fb').innerText(),practiceFeedback,'reopening practice restores feedback');
  await p.getByRole('link',{name:'Return to your topic question',exact:true}).press('Enter');
  await p.locator('#numin').waitFor();
  assert.equal(await p.locator('#numin').inputValue(),'9.87','repeated return restores original draft');
  await p.getByRole('link',{name:'Learn',exact:true}).press('Enter');
  await p.getByRole('link',{name:'Return to your question',exact:true}).waitFor();
  await p.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
  await p.locator('#numin').waitFor();
  assert.equal(await p.locator('#numin').inputValue(),'9.87','other teaching preserves original draft');
  await p.locator('#qf a:not([data-fallback])[href="#practice-respvol"]').press('Enter');
  await p.getByRole('link',{name:'Return to your topic question',exact:true}).waitFor();
  assert.equal(await p.locator('#qf legend').first().innerText(),practiceQuestion,'practice survives another teaching visit');
  assert.equal(await working.count(),5,'practice response survives another teaching visit');
  assert.equal(await p.locator('#fb').innerText(),practiceFeedback,'practice feedback survives another teaching visit');
  await p.getByRole('link',{name:'Return to your topic question',exact:true}).press('Enter');
  await p.locator('#numin').waitFor();
  assert.equal(await p.locator('#numin').inputValue(),'9.87');
  // Leaving the lesson ends its retained practice session; a fresh entry starts anew.
  await p.locator('a.exit').press('Enter');
  await p.waitForURL(/#topic-a5$/);
  await seekTarget('respiro','#practice-respvol');
  await p.locator('#numin').fill('1.23');
  await p.locator('#qf a:not([data-fallback])[href="#practice-respvol"]').press('Enter');
  await p.getByRole('link',{name:'Return to your topic question',exact:true}).waitFor();
  assert(await p.getByRole('button',{name:'Now try one'}).isVisible(),'fresh lesson starts a new worked example');
  assert.equal(await p.locator('#qf').count(),0,'prior practice question is not restored into a new lesson');
  await p.getByRole('link',{name:'Return to your topic question',exact:true}).press('Enter');
  await p.locator('#numin').waitFor();
  assert.equal(await p.locator('#numin').inputValue(),'1.23');
  for(const [example,expected] of [['npp',/NPP.*GPP.*R/i],['consumer',/N.*I.*F.*R/i],['eff',/efficiency/i]]){
   const href=`#practice-prodeff?example=${example}`;
   const destination=await seekTarget('productivity',href,example==='eff'?'#catchup-a5-ctx5':null);
   const prompt=await p.locator('#qf legend').innerText();
   await p.locator('#numin').fill('42');
   await p.locator(`#qf a:not([data-fallback])[href="${destination}"]`).press('Enter');
   const returnName=destination.startsWith('#practice-')?'Return to your topic question':'Return to your question';
   await p.getByRole('link',{name:returnName,exact:true}).waitFor();
   assert.match(await p.locator('main').innerText(),expected,`${example}: matching teaching`);
   await p.getByRole('link',{name:returnName,exact:true}).press('Enter');
   await p.locator('#numin').waitFor();
   assert.equal(await p.locator('#qf legend').innerText(),prompt);
   assert.equal(await p.locator('#numin').inputValue(),'42',`${example}: original draft`);
  }
  if(viewport.width===1280){
   for(const [id,href] of [
    ['lightdep','#catchup-a5-chemios'],['calvin','#catchup-a5-calvin'],['limiting','#catchup-a5-limiting'],
    ['chromat','#practice-rf'],['glycolysis','#catchup-a5-glycolysis'],['oxphos','#catchup-a5-oxphos'],
    ['substrates','#catchup-a5-substrates'],['substrates','#catchup-a5-chemios'],['biomass','#catchup-a5-biomass'],
    ['farming','#catchup-a5-farming'],['nitrogen','#catchup-a5-nitrogen']
   ]){
    await seekTarget(id,href,null,true);
    assert.match(await p.locator(`#qf a:not([data-fallback])[href="${href}"]`).innerText(),/\(related\)/i,`${id}: partial support is labelled related`);
   }
  }
  await p.close();
 }
 console.log(`Checked ${ids.length} Topic 5 mappings, the chemiosmosis prediction shortcut and desktop/mobile learning and RP7 journeys.`);
}finally{await browser.close();server.close();}
