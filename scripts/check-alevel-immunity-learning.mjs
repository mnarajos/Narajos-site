import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {servePublic} from './browser-test-site.mjs';
import {readPracticeContent} from './independent-practice-content.mjs';
import {findQuestion} from './alevel-pairs-route-checks.mjs';

const questionRows=readFileSync('public/alevel/index.html','utf8').split('\n').map(x=>x.trim()).filter(x=>x.startsWith('{"t":')).map(x=>JSON.parse(x.replace(/,$/,'')));
const helper=questionRows.find(q=>q.q==='Why can a helper T cell bind to a presented antigen?');
assert.equal(helper.opts[helper.a],'Its receptor is complementary to that antigen');
assert.match(helper.why,/More than one cell with an appropriate receptor can respond/);
const elisaQuestions=questionRows.filter(q=>q.teaching==='#immunity-hiv?route=learn&task=learn-elisa');
assert.equal(elisaQuestions.length,3,'all three existing indirect ELISA items link to the worked teaching');

const {server,base}=await servePublic();
const browser=readPracticeContent(await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {}));
const app=base+'/alevel/';
const fontCSS=[600,700].map(weight=>`@font-face{font-family:Poppins;src:url(data:font/woff2;base64,${readFileSync(`scripts/fixtures/poppins/Poppins-${weight}-latin.woff2`).toString('base64')}) format('woff2');font-weight:${weight}}`).join('\n');
const errors=[];
async function audit(page,selector,label){
  await page.addScriptTag({content:axe.source});
  const violations=await page.evaluate(async target=>(await window.axe.run(target,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}})).violations.map(({id,nodes})=>[id,nodes.map(({target})=>target)]),selector);
  assert.deepEqual(violations,[],`${label} accessibility`);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`${label} fits the viewport`);
}
async function loadFont(page){
  await page.addStyleTag({content:fontCSS});
  await page.evaluate(async()=>{await document.fonts.load('700 16px "Source Sans 3"');await document.fonts.ready;});
  assert(await page.evaluate(()=>[...document.fonts].some(f=>/Source Sans 3/.test(f.family)&&f.weight==='700'&&f.status==='loaded')),'Poppins fixture loaded');
}
async function assertTable(page,selector){
  const cells=await page.locator(selector).evaluateAll(elements=>elements.map(el=>{
    const b=el.getBoundingClientRect(),walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),words=[];let node;
    while((node=walker.nextNode()))for(const m of node.data.matchAll(/[A-Za-z]{2,}/g)){const r=document.createRange();r.setStart(node,m.index);r.setEnd(node,m.index+m[0].length);words.push({text:m[0],lines:r.getClientRects().length});}
    return {text:el.innerText,clipped:el.scrollWidth>el.clientWidth+2,left:b.left,right:b.right,size:parseFloat(getComputedStyle(el).fontSize),words};
  }));
  assert(cells.length&&cells.every(c=>!c.clipped&&c.size>=16&&c.left>=0&&c.right<=page.viewportSize().width&&c.words.every(w=>w.lines===1)),`table text fits: ${JSON.stringify(cells)}`);
}

try {
  for(const width of [1280,320]){
    const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
    page.on('pageerror',e=>errors.push(e.message));
    await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,route=>route.abort());
    await page.clock.install();
    const pilot=page.locator('#immunity-pilot');
    try {
      await page.goto(app+'#topic-a2');
      for(const [concept,heading] of [['cellmed','Recognise the antigen'],['humoral','From B cell to antibodies'],['vaccines','How a vaccine works']]){
        const card=page.locator('.concept').filter({has:page.locator(`h3 a[href="#immunity-${concept}?route=learn"]`)});
        assert.equal(await card.count(),1,`${concept} Learn entry`);
        assert.equal(await card.getByRole('link',{name:/^Revise/}).getAttribute('href'),`#lesson-a2-${concept}`);
        // Lesson hub: Challenge and Independent Practice are reached from the lesson page.
        {const hints=await card.locator('.lesson-icon .sr-only').allTextContents();assert(hints.includes('Independent Practice')&&hints.at(-1)==='Challenge');}
        await card.locator('h3 a').press('Enter');
        await pilot.getByRole('heading',{name:heading}).waitFor();
        assert.equal(await pilot.locator('.osm-routes').getByRole('link',{name:'Challenge',exact:true}).getAttribute('href').then(href=>href.split('&')[0]),`#immunity-${concept}?route=challenge`);
        assert.equal(await page.getByRole('navigation',{name:'More for this lesson'}).getByRole('link',{name:/^Independent Practice/}).getAttribute('href'),'/alevel/independent-practice/immunity-evidence/');
        assert.equal(await pilot.locator('.osm-routes [aria-current="page"]').innerText(),'Learn');
        assert.equal(await pilot.locator('.osm-routes').getByRole('link',{name:'Revise',exact:true}).getAttribute('href'),`#lesson-a2-${concept}`);
        await page.goto(app+'#topic-a2');
      }
      await page.goto(app+'#immunity-cellmed?route=learn&task=learn-recognition');
      await loadFont(page);
      const writtenChecks=await page.evaluate(()=>Object.entries(window.ALevelImmunityLearning.tasks).filter(([,task])=>task.kind==='written'&&task.route==='learn').map(([id,task])=>({id,criteria:task.criteria,model:task.model})));
      assert.deepEqual(writtenChecks.map(x=>x.id).sort(),['learn-cm-apply','learn-herd','learn-transfer']);
      assert(writtenChecks.every(x=>x.model.length>40),'each written Learn task has a model answer');
      assert(await pilot.getByRole('img',{name:/antigen-presenting cell displays a foreign antigen/i}).isVisible(),'existing antigen-presentation figure reused');
      assert.match(await pilot.innerText(),/Learn · 1 of 3/);
      const routes=await pilot.locator('.osm-routes a').evaluateAll(xs=>xs.map(x=>{const r=document.createRange();r.selectNodeContents(x);const b=x.getBoundingClientRect();return {text:x.textContent.trim(),width:b.width,height:b.height,lines:[...r.getClientRects()].filter(q=>q.width>0).reduce((o,q)=>q.top>=o.bottom-2?{n:o.n+1,bottom:q.bottom}:{n:o.n,bottom:Math.max(o.bottom,q.bottom)},{n:0,bottom:-1e9}).n,clipped:x.scrollWidth>x.clientWidth+1};}));
      assert.deepEqual(routes.map(x=>x.text),['Learn','Revise','Challenge']);
      assert(routes.every(x=>x.lines===1&&x.height>=44&&!x.clipped),'route labels fit on one line');
      assert(Math.max(...routes.map(x=>x.width))-Math.min(...routes.map(x=>x.width))<2,'route choices are equal width');
      await pilot.locator('.osm-routes').getByRole('link',{name:'Challenge',exact:true}).focus();
      assert(await pilot.locator('.osm-routes').getByRole('link',{name:'Challenge',exact:true}).evaluate(el=>el.matches(':focus-visible')&&parseFloat(getComputedStyle(el).outlineWidth)>=3),'keyboard focus is visible');
      await audit(page,'#immunity-pilot',`Learn ${width}`);
      await page.screenshot({path:`/tmp/narajos-immune-learning-${width}.png`,fullPage:true});
      await pilot.getByRole('radio',{name:'A red blood cell carrying haemoglobin'}).check();
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      assert.match(await pilot.locator('.osm-feedback').innerText(),/not quite/i);
      assert.equal(await pilot.getByText('Reteach',{exact:true}).count(),1);
      await pilot.getByRole('button',{name:'Try again'}).press('Enter');
      assert(await pilot.getByRole('radio',{name:'A red blood cell carrying haemoglobin'}).isChecked(),'retry retains answer');
      await pilot.getByRole('radio',{name:'A matching helper T cell'}).check();
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      await pilot.getByRole('link',{name:/Continue: What helper T cells stimulate/}).press('Enter');
      await pilot.getByRole('heading',{name:'What helper T cells stimulate'}).waitFor();
      assert.doesNotMatch(await pilot.innerText(),/ELISA|memory cell/i,'T-cell Learn stays within its lesson');
      await pilot.getByRole('radio',{name:'A cytotoxic T cell'}).check();
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      await pilot.getByRole('link',{name:/Continue: Your turn: describe the response/}).press('Enter');
      await pilot.getByRole('heading',{name:'Your turn: describe the response'}).waitFor();
      await pilot.locator('textarea').fill('The phagocyte presents antigen; a helper T cell binds and divides.');
      await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
      assert.match(await pilot.locator('.osm-criteria').innerText(),/complementary receptor/);
      assert.equal(await pilot.getByRole('link',{name:/Continue:/}).count(),0,'cellmed Learn ends after three steps');

      await page.goto(app+'#immunity-humoral?route=learn');
      await pilot.getByRole('heading',{name:'From B cell to antibodies'}).waitFor();
      assert(await pilot.getByRole('img',{name:/clone differentiates into antibody-secreting plasma cells and memory cells/i}).isVisible(),'existing branching figure reused');
      await pilot.getByRole('radio',{name:'Plasma cell',exact:true}).check();
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      await pilot.getByRole('link',{name:/Continue: Antibody structure/}).press('Enter');
      await pilot.getByRole('heading',{name:'Antibody structure'}).waitFor();
      await pilot.getByRole('radio',{name:/variable region has a binding site/}).check();
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      await pilot.getByRole('link',{name:/Continue: Compare later exposure/}).press('Enter');
      await pilot.getByRole('heading',{name:'Compare later exposure'}).waitFor();
      assert(await pilot.getByRole('img',{name:/illustrative graph of antibody concentration/i}).isVisible(),'existing response graph reused');
      await pilot.getByRole('radio',{name:/P memory cells can respond rapidly/}).check();
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      await pilot.getByRole('link',{name:/Back: Antibody structure/}).press('Enter');
      assert(await pilot.getByRole('radio',{name:/variable region has a binding site/}).isChecked(),'Back restores checked answer');
      assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'correct');

      await page.goto(app+'#immunity-vaccines?route=learn');
      await pilot.getByRole('heading',{name:'How a vaccine works'}).waitFor();
      await pilot.getByRole('radio',{name:/Memory cells produce a rapid secondary response/}).check();await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      await pilot.getByRole('link',{name:/Continue: Active or passive/}).press('Enter');await pilot.getByRole('heading',{name:'Active or passive?'}).waitFor();
      await pilot.getByRole('radio',{name:/This is passive immunity/}).check();await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      await pilot.getByRole('link',{name:/Continue: Your turn: herd immunity/}).press('Enter');await pilot.getByRole('heading',{name:'Your turn: herd immunity'}).waitFor();

      await page.goto(app+'#immunity-hiv?route=learn');
      await pilot.getByRole('heading',{name:'How HIV replicates'}).waitFor();
      await pilot.getByRole('radio',{name:'Makes DNA from the viral RNA'}).check();await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      await pilot.getByRole('link',{name:/Continue: Work through an indirect ELISA/}).press('Enter');
      await pilot.getByRole('heading',{name:'Work through an indirect ELISA'}).waitFor();
      assert.match(await pilot.innerText(),/patient antibodies.*not antigen/i);
      assert.match(await pilot.innerText(),/sandwich ELISA example/i);
      await pilot.getByRole('radio',{name:/reduce signal from unbound/}).check();
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      await pilot.getByRole('link',{name:/Continue: Apply the evidence/}).press('Enter');
      await pilot.getByRole('heading',{name:'Apply the evidence'}).waitFor();
      await pilot.locator('textarea').fill('The result supports binding to R; memory cells can respond later, but illness was not measured.');
      await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
      assert.match(await pilot.locator('.osm-feedback').innerText(),/has not marked your writing/i);
      await pilot.getByRole('link',{name:/Back: Work through an indirect ELISA/}).press('Enter');
      assert(await pilot.getByRole('radio',{name:/reduce signal from unbound/}).isChecked(),'Back restores checked answer');

      // The original Humoral question remains intact through both new teaching
      // and a detour to the existing sandwich ELISA explanation.
      await page.goto(app+'#lesson-a2-humoral');
      await page.locator('main').getByText('B lymphocytes and antibodies',{exact:false}).first().waitFor();
      await page.locator('#go, #qf').first().waitFor();
      if(await page.locator('#go').count())await page.locator('#go').press('Enter');
      const original=page.locator('#qf input[type=radio]').first();await original.check();
      const originalValue=await original.inputValue();
      await page.locator('#act').press('Enter');
      const originalFeedback=await page.locator('#fb').innerText(), originalQuestion=await page.locator('#qf legend').first().innerText();
      await page.locator('.learning-routes').getByRole('link',{name:'Learn',exact:true}).press('Enter');
      await pilot.getByRole('heading',{name:'From B cell to antibodies'}).waitFor();
      await pilot.locator('.osm-contents summary').press('Enter');
      await pilot.getByRole('link',{name:'Compare later exposure',exact:true}).press('Enter');
      await pilot.getByRole('heading',{name:'Compare later exposure'}).waitFor();
      await page.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
      assert.equal(await page.locator('#qf legend').first().innerText(),originalQuestion);
      const restored=page.locator('#qf input[type=radio]:checked');
      assert.equal(await restored.count(),1,`original Humoral response restored: ${await page.locator('#qf').innerText()}`);
      assert.equal(await restored.inputValue(),originalValue,'original selected option restored');
      assert.equal(await page.locator('#fb').innerText(),originalFeedback,'original feedback restored through a Learn detour');

      for(const [concept,question] of [['cellmed','Why can a helper T cell bind to a presented antigen?'],['vaccines','What is herd immunity?']]){
        await page.goto(app+'#topic-a2');
        await page.locator(`h3 a[href="#immunity-${concept}?route=learn"]`).waitFor();
        await findQuestion(page,app+`#lesson-a2-${concept}`,page.locator('#qf legend').filter({hasText:question}));
        const input=page.locator('#qf input[type=radio]').first();await input.check();
        const selected=await input.inputValue(),prompt=await page.locator('#qf legend').first().innerText();
        await page.locator('#act').press('Enter');
        const feedback=await page.locator('#fb').innerText();
        await page.locator('.learning-routes').getByRole('link',{name:'Challenge',exact:true}).press('Enter');
        await pilot.getByRole('heading',{name:{cellmed:'Which cell is attacked?',humoral:'Different antibodies',vaccines:'What does the vaccine contain?'}[concept]}).waitFor();
        await page.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
        assert.equal(await page.locator('#qf legend').first().innerText(),prompt);
        assert.equal(await page.locator('#qf input[type=radio]:checked').inputValue(),selected,`${concept} answer restored`);
        assert.equal(await page.locator('#fb').innerText(),feedback,`${concept} feedback restored`);
      }

      // Existing indirect-ELISA questions link specifically to the worked
      // antibody test and retain their checked answer after route switching.
      await findQuestion(page,app+'#lesson-a2-hiv',page.locator('#qf legend').filter({hasText:'In an indirect ELISA for patient antibodies, a negative control'}));
      const choice=page.getByText('Unbound antibody with the enzyme attached was not washed away',{exact:true}).locator('..').locator('input');
      await choice.check();await page.locator('#act').press('Enter');
      const elisaFeedback=await page.locator('#fb').innerText();
      await page.getByRole('link',{name:'Reteach: indirect ELISA'}).press('Enter');
      await pilot.getByRole('heading',{name:'Work through an indirect ELISA'}).waitFor();
      assert.match(page.url(),/#immunity-hiv\?route=learn&task=learn-elisa/);
      await pilot.locator('.osm-routes').getByRole('link',{name:'Challenge',exact:true}).press('Enter');
      await pilot.getByRole('heading',{name:'Interpret a control'}).waitFor();
      await page.getByRole('link',{name:'Return to your question',exact:true}).press('Enter');
      assert(await choice.isChecked(),'indirect ELISA response restored');
      assert.equal(await page.locator('#fb').innerText(),elisaFeedback,'indirect ELISA feedback restored');

      await page.goto(app+'#immunity-hiv?route=challenge&task=challenge-vaccines');
      await loadFont(page);
      assert.match(await pilot.innerText(),/simulated vaccines/i);
      assert.equal(await pilot.locator('.osm-routes').getByRole('link',{name:'Revise',exact:true}).getAttribute('href'),'#lesson-a2-hiv');
      const counts=await pilot.locator('.immunity-table tbody tr').nth(1).locator('td').allInnerTexts();
      const rates=counts.map(value=>{const m=/^(\d+) of (\d+)$/.exec(value);assert(m);return Number(m[1])/Number(m[2])*100;});
      assert.deepEqual(rates,[6,4],'infection rates agree with the displayed dataset');
      await pilot.locator('textarea').fill('A: 6%; B: 4%. The groups and exposure are not specified.');
      await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
      const review=await pilot.locator('.osm-feedback').innerText();
      const criteria=await pilot.locator('.osm-feedback p').nth(1).innerText();
      assert.match(criteria,/both infection percentages.*antibody levels.*missing design or uncertainty/i);
      assert.doesNotMatch(criteria,/12 ÷|8 ÷|6%|4%/,'criteria do not repeat the worked calculation');
      assert(criteria.length<140,'criteria remain concise');
      assert.match(review,/6%.*4%/s);assert.match(review,/2 percentage points/);
      assert.match(review,/do not establish.*statistically significant/s);
      assert.match(review,/has not marked your writing/i);
      await assertTable(page,'.immunity-table th,.immunity-table td');
      await audit(page,'#immunity-pilot',`Challenge ${width}`);
      await page.screenshot({path:`/tmp/narajos-immune-challenge-${width}.png`,fullPage:true});
      await pilot.locator('.osm-routes').getByRole('link',{name:'Learn',exact:true}).press('Enter');
      await pilot.getByRole('heading',{name:'Apply the evidence'}).waitFor();
      await pilot.locator('.osm-routes').getByRole('link',{name:'Challenge',exact:true}).press('Enter');
      await pilot.getByRole('heading',{name:'Compare antibody and infection evidence'}).waitFor();
      assert.match(await pilot.locator('textarea').inputValue(),/A: 6%/,'route switch restores draft');
      assert.match(await pilot.locator('.osm-feedback').innerText(),/has not marked your writing/i,'route switch restores review');

      await page.goto(app+'#immunity-hiv?route=challenge&task=challenge-change');
      await pilot.locator('textarea').fill('The changed binding site may fit less well; other responses may still contribute.');
      await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
      assert.match(await pilot.locator('.osm-feedback').innerText(),/other immune responses may still contribute/i);
      await page.goto(app+'#immunity-hiv?route=challenge&task=challenge-control');
      await pilot.getByRole('button',{name:'Hint',exact:true}).press('Enter');
      assert.equal(await pilot.getByRole('button',{name:/Show answer/}).count(),0);
      await page.clock.fastForward(10001);
      await pilot.getByRole('button',{name:/Show answer/}).press('Enter');
      assert.match(await pilot.locator('.osm-hints').innerText(),/negative-control/i);
      assert.doesNotMatch(await pilot.locator('.osm-feedback').innerText(),/correct/i,'Help alone remains neutral');
      assert.equal(await pilot.getByText('Reteach',{exact:true}).count(),1);
      await pilot.getByRole('radio',{name:/Report every patient as protected/}).check();
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      assert.match(await pilot.locator('.osm-feedback').innerText(),/failed negative control/i);
      await pilot.getByRole('button',{name:'Try again'}).press('Enter');
      await pilot.getByRole('radio',{name:/Investigate the unexpected control signal/}).check();
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      assert.match(await pilot.locator('.osm-feedback').innerText(),/unbound enzyme-linked antibody/i);
      await page.goto(app+'#immunity-hiv?route=challenge&task=challenge-signal');
      await pilot.locator('textarea').fill('X has a stronger signal, but exact concentration and clinical protection are not established.');
      await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
      assert.match(await pilot.locator('.osm-feedback').innerText(),/without appropriate calibration.*exact antibody concentration/is);
      assert.match(await pilot.locator('.osm-feedback').innerText(),/does not establish.*ill or transmit/is);
      // Each lesson has its own Challenge, using only that lesson and earlier ones.
      const sets=await page.evaluate(()=>Object.fromEntries(Object.entries(window.ALevelImmunityLearning.challengeSets).map(([c,t])=>[c,Object.values(t).map(x=>({kind:x.kind,text:[x.title,x.intro,x.prompt,(x.choices||[]).map(y=>y[1]).join(' '),x.model].join(' ')}))])));
      assert.deepEqual(Object.fromEntries(Object.entries(sets).map(([c,t])=>[c,t.length])),{cellmed:8,humoral:8,vaccines:7});
      for(const [concept,tasks] of Object.entries(sets)){
        assert.equal(tasks[0].kind,'choice',`${concept} starts with an accessible choice question`);
        assert(tasks.some(x=>x.kind==='number')&&tasks.some(x=>x.kind==='written'),`${concept} mixes formats`);
      }
      assert(sets.cellmed.every(x=>!/memory cell|ELISA|vaccin|secondary response/i.test(x.text)),'T-cell Challenge uses no later content');
      assert(sets.humoral.every(x=>!/ELISA|vaccin|herd|passive/i.test(x.text)),'B-cell Challenge uses no later content');
      for(const [concept,heading] of [['cellmed','Which cell is attacked?'],['humoral','Different antibodies'],['vaccines','What does the vaccine contain?']]){
        await page.goto(app+`#challenge-a2-${concept}`);
        await pilot.getByRole('heading',{name:heading}).waitFor();
        assert.equal(await pilot.locator('.osm-eyebrow').innerText(),`Challenge · 1 of ${sets[concept].length}`);
        await audit(page,'#immunity-pilot',`${concept} Challenge ${width}`);
      }
      await page.goto(app+'#immunity-cellmed?route=challenge&task=cm-rounds');
      await pilot.locator('#osmosis-answer').fill('6');
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'correct');
      await page.goto(app+'#immunity-vaccines?route=challenge&task=va-herdcalc');
      await pilot.locator('#osmosis-answer').fill('97.5');
      await pilot.getByRole('button',{name:'Check answer'}).press('Enter');
      assert.equal(await pilot.locator('.osm-feedback').getAttribute('data-outcome'),'correct');
      await page.goto(app+'#immunity-humoral?route=challenge&task=hu-explain');
      await pilot.locator('textarea').fill('Memory cells divide rapidly into plasma cells.');
      await pilot.getByRole('button',{name:'Review answer'}).press('Enter');
      assert.equal(await pilot.locator('.osm-feedback .osm-criteria li').count(),3,'mark points listed one at a time');
      assert.equal(await pilot.locator('.lesson-challenge-figure svg[role=img]').count(),1,'antibody response graph is shown');
      await page.goto(app+'#immunity-humoral?route=challenge&task=hu-ratio');
      await pilot.getByRole('heading',{name:'Compare the responses'}).waitFor();
      await assertTable(page,'.immunity-table th,.immunity-table td');

      await page.goto(base+'/alevel/independent-practice/immunity-evidence/');
      await loadFont(page);
      assert.match(await page.locator('main').innerText(),/25–45 minutes/);
      assert.equal(await page.locator('details.answer').count(),10);
      const day8=await page.locator('#memory table tbody tr').last().locator('td').allInnerTexts();
      assert.equal(Number(day8[0])/Number(day8[1]),3,'the displayed day-8 antibody ratio is three');
      assert.equal(await page.locator('details.answer[open]').count(),0);
      assert.deepEqual(await page.locator('details.answer summary').evaluateAll(xs=>xs.map(x=>x.getAttribute('aria-label'))),Array.from({length:10},(_,i)=>`Review answer ${i+1}`));
      await page.getByLabel('Review answer 8').press('Enter');
      assert.match(await page.locator('details.answer[open]').innerText(),/8.75%.*15%.*6.25 percentage points/s);
      assert.equal(await page.getByLabel('Review answer 9').locator('..').evaluate(el=>el.open),false,'reviews reveal independently');
      await page.getByLabel('Review answer 3').press('Enter');
      assert.match(await page.getByLabel('Review answer 3').locator('..').innerText(),/36\s+12\s*= 3 times/);
      await page.getByLabel('Review answer 6').press('Enter');
      assert.match(await page.getByLabel('Review answer 6').locator('..').innerText(),/0.68 versus 0.21/);
      await assertTable(page,'.data th,.data td');
      await audit(page,'main',`Independent Practice ${width}`);
      await page.screenshot({path:`/tmp/narajos-immune-practice-${width}.png`,fullPage:true});
      await page.goto(app+'#lesson-a2-pass2b');
      await page.locator('#go, #qf').first().waitFor();
      await page.goto(app+'#practice-logs');
      assert.match(await page.locator('main').innerText(),/logarithm/i,'existing logarithm practice opens');
    } finally {await page.close();}
  }
  const unavailable=await browser.newPage({viewport:{width:320,height:850}});
  try {
    await unavailable.addInitScript(()=>{Object.defineProperty(window,'sessionStorage',{get(){throw new DOMException('Unavailable','SecurityError');}})});
    await unavailable.goto(app+'#immunity-humoral?route=learn');
    assert.match(await unavailable.locator('#immunity-pilot .osm-storage').innerText(),/kept on this page only/i);
    assert.equal(await unavailable.locator('#immunity-pilot .osm-teaching summary').innerText(),'Reteach');
  } finally {await unavailable.close();}
  assert.deepEqual(errors,[],'no runtime errors');
  console.log('Immunity Learn, Challenge, indirect ELISA and Independent Practice: desktop/320px, Poppins, checks, support and returns passed.');
} finally {await browser.close();await new Promise(resolve=>server.close(resolve));}
