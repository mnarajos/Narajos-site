import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? { executablePath:'/usr/bin/chromium' } : {});
const app = base + '/alevel/';
try {
 for (const width of [320, 1280]) {
  const page = await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
  const errors = []; page.on('pageerror', error => errors.push(error.message));
  await page.goto(app+'#topic-a5');
  for (const concept of ['chemios','oxphos','lightdep','calvin']) {
   const card=page.locator('.concept').filter({has:page.locator(`h3 a[href="#catchup-a5-${concept}"]`)});
   assert.equal(await card.locator(`a[href="#challenge-a5-${concept}"]`).count(),1,`${concept}: direct Challenge`);
   assert.equal(await card.locator('a[href="#energy-practice"]').count(),1,`${concept}: assignment`);
  }
  await page.goto(app+'#catchup-a5-chemios');
  await page.locator('.learning-routes').getByRole('link',{name:'Challenge',exact:true}).press('Enter');
  let host=page.locator('#energy-challenge');
  await host.getByRole('heading',{name:'Where are protons pumped?'}).waitFor();
  assert.equal(await host.locator('.learning-routes [aria-current="page"]').innerText(),'Challenge');
  assert.equal(await host.locator('.learning-routes small').count(),0);
  const wrong=host.getByRole('radio',{name:'Into the intermembrane space'});
  await wrong.check();
  await host.getByRole('button',{name:'Check answer'}).press('Enter');
  assert.match(await host.locator('.osm-feedback').innerText(),/Not quite/i);
  assert.equal(await host.getByRole('link',{name:'Reteach',exact:true}).count(),0,'incorrect feedback does not duplicate inline Reteach');
  await host.getByRole('button',{name:'Try again'}).press('Enter');
  assert(await wrong.isChecked(),'retry keeps the response');
  await host.getByRole('radio',{name:'Into the thylakoid space'}).check();
  await host.getByRole('button',{name:'Check answer'}).press('Enter');
  assert.match(await host.locator('.osm-feedback').innerText(),/thylakoid space/i);
  await host.locator('.osm-teaching summary').press('Enter');
  assert.match(await host.locator('.osm-teaching').innerText(),/proton gradient/i);
  await host.locator('.learning-routes').getByRole('link',{name:'Learn',exact:true}).press('Enter');
  await page.locator('.learning-routes [aria-current="page"]').filter({hasText:'Learn'}).waitFor();
  await page.locator('.learning-routes').getByRole('link',{name:'Challenge',exact:true}).press('Enter');
  host=page.locator('#energy-challenge');
  await host.getByRole('heading',{name:'Where are protons pumped?'}).waitFor();
  assert(await host.getByRole('radio',{name:'Into the thylakoid space'}).isChecked(),'Challenge answer restored after Learn');

  // Each lesson has its own Challenge: choice first, mixed formats, no later content.
  const sets=await page.evaluate(()=>Object.fromEntries(Object.entries(window.ALevelEnergyActivities.lessonTasks).map(([c,t])=>[c,Object.values(t).map(x=>({kind:x.kind,text:[x.title,x.intro,x.prompt,(x.choices||[]).map(y=>y[1]).join(' '),x.model].join(' ')}))])));
  for(const [c,t] of Object.entries(sets)){assert(t.length>=7,c);assert.equal(t[0].kind,'choice',c);assert(t.some(x=>x.kind==='number')&&t.some(x=>x.kind==='written'),c);}
  assert(sets.lightdep.every(x=>!/rubisco|RuBP|\bGP\b|ATP synthase|proton gradient|glycolysis|mitochondri/i.test(x.text)),'light-dependent Challenge uses no later content');
  assert(sets.chemios.every(x=>!/glycolysis|\bNAD\b|Krebs|pyruvate|rubisco|RuBP/i.test(x.text)),'chemiosmosis Challenge uses no later content');
  for(const [concept,heading,hash,value] of [['lightdep','Where it happens','ld-calc','75'],['chemios','Where are protons pumped?','ch-ph','10000'],['calvin','Where it happens','cv-calc','80'],['oxphos','Where it happens','ox-calc','80']]){
   await page.goto(app+`#challenge-a5-${concept}?route=challenge&task=${Object.keys(await page.evaluate(c=>window.ALevelEnergyActivities.lessonTasks[c],concept))[0]}`);
   await page.locator('#energy-challenge').getByRole('heading',{name:heading}).waitFor();
   await page.goto(app+`#challenge-a5-${concept}?route=challenge&task=${hash}`);
   host=page.locator('#energy-challenge');
   await host.locator('#osmosis-answer').fill(value);
   await host.getByRole('button',{name:'Check answer'}).press('Enter');
   assert.equal(await host.locator('.osm-feedback').getAttribute('data-outcome'),'correct',`${concept} number answer`);
   if(await host.locator('.osm-table-wrap').count())assert(await host.locator('.osm-table-wrap').evaluate(el=>el.scrollWidth<=el.clientWidth+2),`${concept} table fits`);
  }
  await page.goto(app+'#challenge-a5-calvin?route=challenge&task=cv-explain');
  host=page.locator('#energy-challenge');
  await host.getByRole('heading',{name:'Explain the changes'}).waitFor();
  assert.doesNotMatch(await host.innerText(),/GP accumulates/i,'model hidden before review');
  if(width===320){
   await host.getByRole('button',{name:'Hint',exact:true}).press('Enter');
   assert.equal(await host.getByRole('button',{name:/Show answer/}).count(),0,'Help is not immediate');
   await host.getByRole('button',{name:/Show answer/}).waitFor({state:'visible',timeout:12000});
   await host.getByRole('button',{name:/Show answer/}).press('Enter');
   assert.equal(await host.locator('.osm-teaching summary').count(),1,'only one Reteach disclosure');
  }
  await host.getByRole('textbox').fill('Less ATP and reduced NADP, so GP builds up.');
  await host.getByRole('button',{name:'Review answer'}).press('Enter');
  assert.match(await host.locator('.osm-feedback').innerText(),/site has not marked your writing/i);
  assert.equal(await host.locator('.osm-feedback .osm-criteria li').count(),4,'mark points listed one at a time');
  await page.screenshot({path:`/tmp/narajos-energy-challenge-${width}.png`,fullPage:true});
  await page.goto(app+'#challenge-a5-calvin?route=challenge&task=cv-evaluate');
  await page.goto(app+'#challenge-a5-calvin?route=challenge&task=cv-explain');
  assert.equal(await page.locator('#energy-challenge').getByRole('textbox').inputValue(),'Less ATP and reduced NADP, so GP builds up.','draft restored');
  await page.locator('#energy-challenge .learning-routes').getByRole('link',{name:'Revise',exact:true}).press('Enter');
  assert.match(new URL(page.url()).hash,/lesson-a5-calvin/);

  // A checked Revise question is retained while using Challenge and its tasks.
  const question=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
  await question.goto(app+'#lesson-a5-chemios?task=proton-leak');
  const prediction=question.getByRole('radio',{name:/^It decreases/});
  await prediction.check();
  await question.getByRole('button',{name:'Check',exact:true}).press('Enter');
  const reason=question.getByRole('radio',{name:/^The proton gradient is reduced, so fewer protons pass through ATP synthase/});
  await reason.check();
  await question.getByRole('button',{name:'Check',exact:true}).press('Enter');
  await question.locator('#fb').waitFor({state:'visible'});
  await question.locator('.learning-routes').getByRole('link',{name:'Challenge',exact:true}).press('Enter');
  await question.locator('#energy-challenge').getByRole('heading',{name:'Where are protons pumped?'}).waitFor();
  await question.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
  assert(await reason.isChecked(),'Revise selection restored');
  assert.match(await question.locator('#fb').innerText(),/gradient/i,'Revise feedback restored');
  await question.close();
  await page.goto(app+'#challenge-a5-chemios');
  assert.equal(await page.getByRole('link',{name:'Passage practice: less ATP, more oxygen'}).getAttribute('href'),'#lesson-a5-pass5');

  await page.goto(app+'#energy-practice?route=practice&task=ip-compartments');
  host=page.locator('#energy-practice');
  await host.getByRole('heading',{name:'Follow substrates between compartments'}).waitFor();
  assert(await host.locator('.osm-table-wrap').evaluate(el=>el.scrollWidth<=el.clientWidth+2),'assignment table fits at narrow width');
  assert.doesNotMatch(await host.innerText(),/4 − 3 = 1/);
  assert.equal(await host.locator('nav[aria-label="Learning routes"]').count(),0,'Independent Practice is not a route');
  await host.getByRole('button',{name:'Review answer'}).press('Enter');
  assert.match(await host.locator('.osm-feedback').innerText(),/site has not marked your writing/i);
  assert.match(await host.locator('.osm-feedback').innerText(),/4 − 3 = 1.*68 − 3 = 65/s);
  assert.equal(await host.getByRole('textbox').inputValue(),'','paper review does not invent a typed answer');
  await page.reload();
  host=page.locator('#energy-practice');
  assert.match(await host.locator('.osm-feedback').innerText(),/site has not marked your writing/i,'paper review survives reload');
  await host.getByRole('link',{name:/Continue: Interpret respiration measurements/}).press('Enter');
  host=page.locator('#energy-practice');
  await host.getByRole('heading',{name:'Interpret respiration measurements'}).waitFor();
  await host.getByRole('textbox').fill('A draft written response');
  await host.getByRole('button',{name:'Review answer'}).press('Enter');
  assert.match(await host.locator('.osm-feedback').innerText(),/0\.020 cm³ min⁻¹/i);
  await host.getByRole('link',{name:'Back: Follow substrates between compartments'}).press('Enter');
  await page.locator('#energy-practice').getByRole('link',{name:/Continue: Interpret respiration measurements/}).press('Enter');
  host=page.locator('#energy-practice');
  await host.getByRole('heading',{name:'Interpret respiration measurements'}).waitFor();
  assert.equal(await host.getByRole('textbox').inputValue(),'A draft written response');
  assert.match(await host.locator('.osm-feedback').innerText(),/site has not marked your writing/i);
  await page.goBack();
  await page.locator('#energy-practice').getByRole('heading',{name:'Follow substrates between compartments'}).waitFor();
  await page.goForward();
  host=page.locator('#energy-practice');
  await host.getByRole('heading',{name:'Interpret respiration measurements'}).waitFor();
  assert.equal(await host.getByRole('textbox').inputValue(),'A draft written response','browser Forward restores draft');
  assert.match(await host.locator('.osm-feedback').innerText(),/site has not marked your writing/i,'browser Forward restores self-review');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`no page overflow at ${width}`);
  await page.addScriptTag({content:axe.source});
  const violations=await page.evaluate(async()=> (await axe.run(document.querySelector('#energy-practice'),{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.filter(v=>['critical','serious'].includes(v.impact)).map(v=>v.id+': '+v.help));
  assert.deepEqual(violations,[]);
  await page.screenshot({path:`/tmp/narajos-energy-practice-${width}.png`,fullPage:true});

  for(const [id,heading,model] of [
   ['ip-membrane','Trace an energy transfer',/matrix.*intermembrane space/i],
   ['ip-cycle','Explain a change in photosynthesis',/rubisco activity increased/i],
   ['ip-pigments','Evaluate pigment identification',/0\.60.*0\.30.*0\.70/s],
   ['ip-compare','Compare two energy-transfer systems',/thylakoid space.*stroma/i]
  ]) {
   await page.goto(app+`#energy-practice?route=practice&task=${id}`);
   host=page.locator('#energy-practice');
   await host.getByRole('heading',{name:heading}).waitFor();
   if(id==='ip-pigments')assert.match(await host.innerText(),/measurements are simulated/i);
   if(id==='ip-cycle')assert.match(await host.innerText(),/simulated investigation/i);
   await host.getByRole('button',{name:'Review answer'}).press('Enter');
   assert.match(await host.locator('.osm-feedback').innerText(),model,`${id}: model and numerical key`);
  }

  // Default written pilots must still require a typed answer.
  await page.goto(app+'#theory-a2-osmosis?route=revise&task=revise-explain');
  const ordinary=page.locator('#osmosis-theory-pilot');
  await ordinary.getByRole('heading',{name:'Explain a mass gain'}).waitFor();
  await ordinary.getByRole('button',{name:'Review answer'}).press('Enter');
  assert.match(await ordinary.locator('.osm-feedback').innerText(),/Enter or select an answer first/i);
  assert.doesNotMatch(await ordinary.locator('.osm-feedback').innerText(),/Model:/);
  assert.deepEqual(errors,[],`no page errors at ${width}`);
  await page.close();
 }
 // The live font is wider than common fallback fonts. Use repository fixtures so
 // a blocked or cached Google Fonts request cannot hide clipping in CI.
 const fontCSS = [600,700].map(weight => {
  const font = readFileSync(`scripts/fixtures/poppins/Poppins-${weight}-latin.woff2`).toString('base64');
  return `@font-face{font-family:Poppins;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:${weight}}`;
 }).join('\n');
 const tableRoutes = [
  ['challenge-a5-oxphos?route=challenge&task=ox-brown', 'respiration'],
  ['challenge-a5-chemios?route=challenge&task=ch-dark', 'chemiosmosis'],
  ['challenge-a5-calvin?route=challenge&task=cv-calc', 'photosynthesis'],
  ['challenge-a5-lightdep?route=challenge&task=ld-source', 'isotope'],
  ['energy-practice?route=practice&task=ip-compartments', 'assignment']
 ];
 for (const width of [320,1280]) {
  for (const mode of ['fallback','poppins']) {
   for (const [route, name] of tableRoutes) {
   const page = await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
   await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route=>route.abort());
   await page.goto(app+'#'+route);
   if(mode==='poppins')await page.addStyleTag({content:fontCSS});
   await page.evaluate(()=>document.fonts.ready);
   if(mode==='poppins')assert(await page.evaluate(()=>[...document.fonts].some(font=>/Source Sans 3/.test(font.family)&&font.weight==='700'&&font.status==='loaded')),'Poppins fixture loaded');
   const table=page.locator('.osm-table-wrap');
   assert(await table.evaluate(el=>el.scrollWidth<=el.clientWidth+2),`${name}: ${mode} table fits at ${width}px`);
   const cells=await table.locator('th,td,caption').evaluateAll(elements=>elements.map(el=>({text:el.innerText, clipped:el.scrollWidth>el.clientWidth+2, size:parseFloat(getComputedStyle(el).fontSize)})));
   assert(cells.every(cell=>!cell.clipped&&cell.size>=16),`${name}: table labels and values remain legible at ${width}px`);
   if(route.startsWith('challenge')){
    const nav=page.locator('#energy-challenge .learning-routes');
    const links=await nav.locator('a').evaluateAll(elements=>elements.map(el=>{const range=document.createRange();range.selectNodeContents(el);const box=el.getBoundingClientRect();return {name:el.textContent.trim(),lines:range.getClientRects().length,width:box.width,height:box.height,size:parseFloat(getComputedStyle(el).fontSize)};}));
    assert.deepEqual(links.map(link=>link.name),['Learn','Revise','Challenge']);
    assert(links.every(link=>link.lines===1&&link.height>=44&&link.size>=14),`${name}: ${mode} route labels fit and retain touch targets at ${width}px`);
    assert(Math.max(...links.map(link=>link.width))-Math.min(...links.map(link=>link.width))<2,`${name}: route controls remain equal`);
    await nav.getByRole('link',{name:'Challenge',exact:true}).focus();
    assert(await nav.getByRole('link',{name:'Challenge',exact:true}).evaluate(el=>el.matches(':focus-visible')&&parseFloat(getComputedStyle(el).outlineWidth)>=3),`${name}: route focus remains visible`);
   }
   if(width===320||name==='anaerobic')await page.screenshot({path:`/tmp/narajos-energy-${name}-${mode}-${width}.png`,fullPage:true});
   await page.close();
   }
  }
 }
 console.log('Topic 5 Challenge and Independent Practice: desktop and narrow journeys, paper self-review, state, accessibility, and Poppins table and route layouts passed.');
} finally { await browser.close(); server.close(); }
