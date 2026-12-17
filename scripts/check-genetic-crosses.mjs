import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const {server,base}=await servePublic();
const systemChromium = !existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium');
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || (systemChromium ? '/usr/bin/chromium' : undefined);
const browser=await chromium.launch({executablePath,headless:true,args:['--no-sandbox']});
const url=base+'/alevel/inheritance-carrier/';
// Independent expected cases, with reversed alleles and scaled ratios where relevant.
const cases={
 mono:{key:'P',parent:'pP',gametes:'p,P',offspring:'pp,pP',ratio:'2:2'},
 probability:{p:'4/6'}, lethal:{p:'66.7%'},
 codominance:{parent:'CWCᴿ',offspring:'CWCR,CRCR',ratio:'2:2'},
 abo:{parent:'IBIA',gametes:'IB,IA',offspring:'IOIB,IOIA',ratio:'2:2'},
 'abo-transfer':{a:'IOIA',b:'IOIB',p:'25%'},
 'sex-linkage':{gametes:'Xʰ,Xᴴ',sons:'YXh,YXH',joint:'0.25',conditional:'2/4'},
 'sex-transfer':{daughter:'XnXN',son:'0'},
 dihybrid:{gametes1:'ba,bA',gametes2:'ba,Ba',offspring:'aabb,baAb,Bbaa,bAaB',p:'25%'},
 linkage:{parental:'BA,ba',recombinant:'bA,Ba',frequency:'10%'},
 epistasis:{mapping:'cream',ratio:'18:6:8',p:'1/4'},
 'abo-rhesus':{abo:'IOIA',rh:'dD',joint:'2/32'}
};
const wrong={
 mono:{key:'p',parent:'PP',gametes:'Pp',offspring:'PP,pp',ratio:'3:1'},
 probability:{p:'1/2'},lethal:{p:'3/4'},
 codominance:{parent:'CRCR',offspring:'CRCW,CWCW',ratio:'2:1'},
 abo:{parent:'IAIA',gametes:'IAIO',offspring:'IAIB,IOIO',ratio:'3:1'},
 'abo-transfer':{a:'IAIA',b:'IBIB',p:'1/2'},
 'sex-linkage':{gametes:'XHXh',sons:'XHXh,XhXh',joint:'1/2',conditional:'1/4'},
 'sex-transfer':{daughter:'XNXN',son:'1/2'},
 dihybrid:{gametes1:'AB,Ab',gametes2:'AB,ab',offspring:'AaBb,Aabb,aaBb,aaBB',p:'1/2'},
 linkage:{parental:'Ab,aB',recombinant:'AB,ab',frequency:'1/5'},
 epistasis:{mapping:'brown',ratio:'9:3:3:1',p:'3/4'},
 'abo-rhesus':{abo:'IAIA',rh:'DD',joint:'1/4'}
};
try {
 for(const width of [1280,375]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url);await page.evaluate(()=>localStorage.clear());await page.reload();
  const ids=await page.evaluate(()=>window.GeneticCrossesTasks.map(t=>t.id));
  assert.equal(ids.length,19);assert.equal(new Set(ids).size,ids.length);
  for(const id of ids){
   await page.goto(url+'#'+id);await page.waitForSelector('#step-title');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,`${id} overflow at ${width}`);
   if(cases[id]){
    assert.equal(await page.locator('#help').count(),0,`${id}: help hidden initially`);
    if(width===1280){
     for(const [field,value] of Object.entries(wrong[id]))await page.locator('#field-'+field).fill(value);
     await page.getByRole('button',{name:'Check',exact:true}).click();
     for(const field of Object.keys(wrong[id]))assert.match(await page.locator('#feedback-'+field).innerText(),/Not quite.+Try again/s,`${id}.${field} wrong feedback`);
     if(id==='mono'){const text=await page.locator('#feedback-ratio').innerText();assert.match(text,/Which offspring genotypes/);assert.doesNotMatch(text,/Map Pp and pp/);}
     if(id==='dihybrid'){for(const field of ['gametes1','gametes2']){const text=await page.locator('#feedback-'+field).innerText();assert.match(text,/alleles can the/);assert.doesNotMatch(text,/as well as/);}assert.doesNotMatch(await page.locator('#feedback-p').innerText(),/only in aabb/);}
     if(id==='sex-transfer')assert.doesNotMatch(await page.locator('#feedback-son').innerText(),/receives Y.*Xᴺ/);
    }
    for(const [field,value] of Object.entries(cases[id]))await page.locator('#field-'+field).fill(value);
    await page.getByRole('button',{name:'Check',exact:true}).click();
    assert.match(await page.locator('#check-status').innerText(),/All parts checked/,`${id} cases`);
    assert.equal(await page.locator('.field-feedback .wrong').count(),0,id);
   } else {
    const review=page.locator('#review');assert.equal(await review.evaluate(e=>e.open),false,id);
    await page.locator('#draft').fill('My own working');
    await review.locator('summary').focus();await page.keyboard.press('Enter');
    assert.equal(await review.evaluate(e=>e.open),true,id);
    assert.match(await review.innerText(),/Self-check/);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,`${id} model overflow`);
    await page.getByRole('button',{name:'I have compared my answer'}).click();
   }
  }
  assert.deepEqual(errors,[]);
  const data=await page.evaluate(()=>JSON.parse(localStorage.getItem('narajos-alevel-genetic-crosses-v1')));
  assert.equal(data.tasks.mono.result,width===1280?'retried':'independent');assert.equal(data.tasks.diagram.reviewed,true);
  await page.goto(url+'#mono');await page.locator('#field-parent').fill('PP');await page.getByRole('button',{name:'Check',exact:true}).click();
  assert.match(await page.locator('#feedback-parent').innerText(),/white offspring/i);
  await page.getByRole('button',{name:'Try again'}).click();assert.equal(await page.locator('#field-parent').evaluate(e=>document.activeElement===e),true);
  await page.locator('#field-parent').fill('Pp');
  await page.getByRole('link',{name:/Continue: Construct a complete diagram/}).click();
  await page.getByRole('link',{name:/Back: Build a cross/}).click();
  assert.equal(await page.locator('#field-parent').inputValue(),'Pp');
  const checks=await page.evaluate(()=>{
   const tasks=window.GeneticCrossesTasks, C=window.GeneticCrossesCheck;
   const find=(id,f)=>tasks.find(t=>t.id===id).fields.find(x=>x.id===f);
   return [
    C.checkField(find('probability','p'),'1/2').ok,
    C.checkField(find('probability','p'),'0.67').ok,
    C.checkField(find('probability','p'),'2/0').ok,
    C.checkField(find('abo','parent'),'IAIA').ok,
    C.checkField(find('dihybrid','gametes1'),'A,a').ok,
    C.checkField(find('epistasis','ratio'),'9:3:3:1').ok,
    C.checkField(find('abo-rhesus','joint'),'0.2').ok,
    C.checkField(find('sex-linkage','joint'),'1/2').ok
   ];
  });assert.deepEqual(checks,[false,true,false,false,false,false,false,false]);
  await page.close();console.log(`${width}px: all 19 steps, answer cases, review, feedback, navigation and reflow passed`);
 }
 // Direct Learn entrances preserve their source and practice work across steps and return.
 const entries = {genterms:['mono','Build a cross from evidence'],codom:['codominance','Map alleles to a phenotype'],sexlink:['sex-linkage','Keep sex and phenotype together'],dihybrid:['dihybrid','Combine independent gametes'],linkage:['linkage','Predict linked gamete frequencies'],epistasis:['epistasis','Map genotype classes before ratios'],pedigree:['diagram','Construct a complete diagram'],chisq:['evaluate','Evaluate an inheritance claim']};
 for (const width of [1280,375]) {
  const p=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
  for (const [concept,[step,title]] of Object.entries(entries)) {
   await p.goto(base+'/alevel/#catchup-a7-'+concept);
   const practice=p.getByRole('link',{name:'Independent Practice: genetic crosses — '+title+' (opens in a new tab)',exact:true});
   assert.equal(await practice.count(),1,concept+': Learn link');
   assert.equal(await practice.getAttribute('target'),'_blank');
   const [activity]=await Promise.all([p.waitForEvent('popup'),practice.click()]);
   await activity.locator('#step-title').waitFor();
   assert.equal(new URL(activity.url()).searchParams.get('return'),concept);
   assert.equal(new URL(activity.url()).hash,'#'+step);
   assert.equal(await activity.locator('#step-title').innerText(),title);
   const field=activity.locator('#activity input[data-field], #draft').first();
   await field.fill('my practice draft');
   await activity.locator('#task-menu').evaluate(el=>el.closest('details').open=true);
   await activity.locator('#task-menu a[href="#mono"]').click();
   await activity.getByRole('heading',{name:'Build a cross from evidence',exact:true}).waitFor();
   assert.equal(new URL(activity.url()).searchParams.get('return'),concept,concept+': source survives step navigation');
   await activity.getByRole('link',{name:/Return to .* Learn/}).focus();
   await Promise.all([activity.waitForEvent('close'),activity.keyboard.press('Enter').catch(error=>{if(!activity.isClosed())throw error;})]);
   assert.equal(new URL(p.url()).hash,'#catchup-a7-'+concept);
   const [again]=await Promise.all([p.waitForEvent('popup'),practice.click()]);
   assert.equal(await again.locator('#activity input[data-field], #draft').first().inputValue(),'my practice draft',concept+': practice draft restored');
   await again.close();
  }
  await p.goto(url+'?return=https%3A%2F%2Fexample.com%2F#mono');
  assert.equal(await p.locator('#learn-return').isVisible(),false,'unrecognised origins do not create links');
  await p.goto(url+'#mono');assert.equal(await p.locator('#learn-return').isVisible(),false,'standalone entry keeps Topic 7 navigation');
  await p.close();
 }
 const noStorage=await browser.newPage();
 await noStorage.addInitScript(()=>{Storage.prototype.setItem=function(){throw new Error('blocked');};});
 await noStorage.goto(url+'?return=genterms#mono');await noStorage.locator('#field-key').fill('P');
 noStorage.once('dialog',dialog=>dialog.dismiss());
 await noStorage.getByRole('link',{name:/Return to .* Learn/}).click();
 assert.equal(new URL(noStorage.url()).pathname,'/alevel/inheritance-carrier/','cancel preserves work when storage is unavailable');
 assert.equal(await noStorage.locator('#field-key').inputValue(),'P');await noStorage.close();
 console.log('Learn-to-practice round trips, retained drafts, safe origin validation and blocked storage passed');
 const context=await browser.newContext();const page=await context.newPage();await page.clock.install();await page.goto(url+'#probability');
 await page.evaluate(()=>localStorage.clear());await page.reload();
 await page.locator('#hint summary').focus();await page.keyboard.press('Enter');
 assert.equal(await page.locator('#help').count(),0);await page.clock.fastForward(10001);
 await page.getByText('Show answer').focus();await page.keyboard.press('Enter');
 assert.match(await page.locator('#help').innerText(),/2\/3/);
 await page.locator('#field-p').fill('2/3');await page.getByRole('button',{name:'Check',exact:true}).click();
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('narajos-alevel-genetic-crosses-v1')).tasks.probability.result),'supported');
 await page.reload();assert.equal(await page.locator('#field-p').inputValue(),'2/3');
 assert.equal(await page.locator('#help').evaluate(e=>e.open),true);
 const link=page.getByRole('link',{name:/Reteach: family trees/});assert.equal(await link.getAttribute('target'),'_blank');
 const popupPromise=page.waitForEvent('popup');await link.click();const popup=await popupPromise;await popup.waitForLoadState();assert.match(popup.url(),/#catchup-a7-pedigree/);await popup.close();
 assert.equal(await page.locator('#field-p').inputValue(),'2/3');
 const course=await page.context().newPage();await course.goto(base+'/alevel/#settings');await course.locator('#reset').click();await course.locator('#reset-yes').click();
 await page.getByText(/cleared by the A-level progress reset/).waitFor();assert.equal(await page.locator('#field-p').inputValue(),'');await course.close();await page.close();await context.close();
 const keyboard=await browser.newPage({viewport:{width:375,height:850}});await keyboard.goto(url+'#mono');
 let reached=false;for(let i=0;i<30;i++){await keyboard.keyboard.press('Tab');if(await keyboard.evaluate(()=>document.activeElement?.matches('#field-key'))){reached=true;break;}}assert.equal(reached,true,'keyboard tab reaches first answer');
 await keyboard.keyboard.type('P');assert.equal(await keyboard.locator('#field-key').inputValue(),'P');
 await keyboard.locator('.scenario summary').focus();await keyboard.keyboard.press('Enter');assert.equal(await keyboard.locator('.scenario details').evaluate(e=>e.open),true);assert.equal(await keyboard.locator('#retry').isVisible(),false);await keyboard.close();
 const blocked=await browser.newPage();await blocked.addInitScript(()=>{Storage.prototype.setItem=function(){throw new Error('blocked');};});await blocked.goto(url);assert.match(await blocked.locator('#storage-status').innerText(),/unavailable/i);await blocked.close();
 console.log('Support timing, keyboard, storage, restore and teaching return passed');
} finally {await browser.close();server.close();}
