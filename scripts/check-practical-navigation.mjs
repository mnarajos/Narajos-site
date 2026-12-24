import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { findQuestion } from './alevel-pairs-route-checks.mjs';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic();
let browser;
const pilotHost = {2:'#mitosis-pilot',3:'#osmosis-pilot',7:'#chromatography-pilot'};
const bookworkPath = {1:'enzyme-rate-evidence',5:'heart-dissection-evidence',6:'antimicrobial-evidence',12:'transect-evidence'};
try {
  browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});
  for(const [width,height,scheme] of [[1280,900,'light'],[390,844,'dark']]) {
    const page=await browser.newPage({viewport:{width,height},colorScheme:scheme,reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',error=>errors.push(error.message));
    await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,route=>route.abort());
    await page.goto(base+'/alevel/');
    // The course front has Flashcards as its own card and the other sections on one row.
    assert.deepEqual(await page.getByRole('navigation',{name:'Course content',exact:true}).getByRole('link').evaluateAll(links=>links.map(a=>a.hash)),['#practicals','#exam','#papers']);
    await page.getByRole('link',{name:/^Practicals$/}).first().click();
    await page.locator('.rp-entry').last().waitFor();
    // Inside the course, the five sections stay as tabs.
    assert.deepEqual(await page.locator('.course-content-tabs a').evaluateAll(links=>links.map(a=>a.hash)),['#topics','#practicals','#flashcards','#exam','#papers']);
    assert.equal(await page.locator('.rp-entry').count(),12);
    assert.equal(await page.locator('.rp-entry a, .rp-entry button').count(),0);
    for(let number=1;number<=12;number++) {
      const entry=page.locator(`.rp-entry[href="#practical-${number}"]`);
      await entry.waitFor();
      assert.equal(await entry.count(),1);
      await entry.click();
      await page.waitForURL(`**/#practical-${number}`);
      await page.getByRole("navigation",{name:"Learning routes"}).waitFor();
      if (pilotHost[number]) {
        const pilot=page.locator(pilotHost[number]);
        for (const route of ['Learn','Revise','Challenge']) await pilot.getByRole('link',{name:route,exact:true}).waitFor();
        assert.equal(await pilot.locator('.osm-routes [aria-current="page"]').innerText(),'Learn');
        assert.equal(await pilot.locator('.osm-routes + .rp-independent').count(),1);
        await page.locator('.rp-full-practical > summary').click();
      } else if (number===4) {
        assert.equal(await page.getByRole('link',{name:'Catch up',exact:true}).count(),0);
        const teaching=page.getByRole('link',{name:'Review membrane structure and permeability',exact:true});
        assert.equal(await teaching.getAttribute('href'),'#catchup-a2-membrane');
        const routes=page.getByRole('navigation',{name:'Learning routes'});
        assert.equal(await routes.getByRole('link').count(),3);
        assert.equal(await routes.locator('[aria-current="page"]').innerText(),'Learn');
        for (const [route,href] of [['Learn','#practical-4'],['Revise','#practical-4?route=revise'],['Challenge','#practical-4?route=challenge']]) {
          assert.equal(await routes.getByRole('link',{name:new RegExp('^'+route)}).getAttribute('href'),href);
        }
      } else if (number===5 || number===6) {
        const routes=page.getByRole('navigation',{name:'Learning routes'});
        assert.equal(await routes.getByRole('link').count(),3);
        assert.equal(await routes.locator('[aria-current="page"]').innerText(),'Learn');
        assert.equal(await routes.getByRole('link',{name:'Challenge',exact:true}).count(),1);
        await routes.getByRole('link',{name:'Challenge',exact:true}).press('Enter');
        await page.getByRole('heading',{name:number===5?'Observe and infer':'Interpret the control'}).waitFor();
        await routes.getByRole('link',{name:'Learn',exact:true}).press('Enter');
        await page.waitForURL(`**/#practical-${number}`);
      } else if (number===8) {
        const routes=page.getByRole('navigation',{name:'Learning routes'});
        await routes.getByRole('link',{name:'Challenge',exact:true}).press('Enter');
        const pilot=page.locator('#rp8-evidence-pilot');
        await pilot.getByRole('heading',{name:'Calculate an early rate'}).waitFor();
        const table=pilot.getByRole('region',{name:'Simulated DCPIP absorbance readings'});
        assert(await table.evaluate(node=>node.scrollWidth<=node.clientWidth+1),`RP8 evidence table overflow at ${width}`);
        assert.equal(await routes.locator('[aria-current="page"]').innerText(),'Challenge');
        assert.equal(await page.getByRole('link',{name:'Open simulation',exact:true}).getAttribute('href'),'#practical-8-simulation');
        const answer=pilot.getByRole('textbox');
        const check=pilot.getByRole('button',{name:'Check answer',exact:true});
        await answer.fill('0.20');
        await check.press('Enter');
        const feedback=pilot.locator('.osm-feedback');
        assert.equal(await feedback.getAttribute('data-outcome'),'retry');
        await answer.fill('0.10');
        await check.press('Enter');
        assert.equal(await feedback.getAttribute('data-outcome'),'correct');
        await pilot.getByRole('link',{name:'Continue: Interpret the control'}).press('Enter');
        await pilot.getByRole('heading',{name:'Interpret the control'}).waitFor();
        assert.equal(new URL(page.url()).hash,'#practical-8?route=challenge&task=challenge-background');
        await pilot.getByText('Reteach',{exact:true}).first().press('Enter');
        assert.match(await pilot.locator('.osm-teaching').innerText(),/equivalent background/);
        const response='A background fall of 0.01 min⁻¹ leaves an estimated difference of 0.09 min⁻¹.';
        await pilot.getByRole('textbox').fill(response);
        await pilot.getByRole('button',{name:'Review answer',exact:true}).press('Enter');
        assert.match(await feedback.innerText(),/0\.09 min⁻¹/);
        await page.reload();
        assert.equal(await pilot.getByRole('textbox').inputValue(),response);
        assert.equal(await feedback.getAttribute('data-outcome'),'review');
        await pilot.getByRole('link',{name:'Continue: Test an explanation for the slowdown'}).press('Enter');
        await pilot.getByRole('heading',{name:'Test an explanation for the slowdown'}).waitFor();
        await routes.getByRole('link',{name:'Learn',exact:true}).press('Enter');
        await page.locator('#rp-learn').waitFor({state:'visible'});
      } else if (number===9) {
        const routes=page.getByRole('navigation',{name:'Learning routes'});
        await routes.getByRole('link',{name:'Challenge',exact:true}).press('Enter');
        const pilot=page.locator('#rp9-evidence-pilot');
        await pilot.getByRole('heading',{name:'Calculate a mean rate index'}).waitFor();
        assert.equal(await routes.locator('[aria-current="page"]').innerText(),'Challenge');
        assert.equal(await page.getByRole('link',{name:'Open simulation',exact:true}).getAttribute('href'),'/alevel/respiration/');
        const calculation=pilot.getByRole('textbox');
        const check=pilot.getByRole('button',{name:'Check answer',exact:true});
        const feedback=pilot.locator('.osm-feedback');
        await calculation.fill('0.25');
        await check.press('Enter');
        assert.equal(await feedback.getAttribute('data-outcome'),'retry');
        await calculation.fill('0.26');
        await check.press('Enter');
        assert.equal(await feedback.getAttribute('data-outcome'),'correct');
        await pilot.getByRole('link',{name:'Continue: Use an observation limit'}).press('Enter');
        await pilot.getByRole('heading',{name:'Use an observation limit'}).waitFor();
        assert.equal(new URL(page.url()).hash,'#practical-9?route=challenge&task=challenge-bound');
        const response='If the endpoint is reached later, the index is below 0.10 min⁻¹.';
        await pilot.getByRole('textbox').fill(response);
        await pilot.getByRole('button',{name:'Review answer',exact:true}).press('Enter');
        assert.match(await feedback.innerText(),/upper bound/);
        await page.reload();
        assert.equal(await pilot.getByRole('textbox').inputValue(),response);
        assert.equal(await feedback.getAttribute('data-outcome'),'review');
        await pilot.getByRole('link',{name:'Continue: Assess the glucose comparison'}).press('Enter');
        await pilot.getByRole('heading',{name:'Assess the glucose comparison'}).waitFor();
        await routes.getByRole('link',{name:'Learn',exact:true}).press('Enter');
        await page.locator('#rp-learn').waitFor({state:'visible'});
      } else if (number===12) {
        const routes=page.getByRole('navigation',{name:'Learning routes'});
        await routes.getByRole('link',{name:'Challenge',exact:true}).press('Enter');
        const pilot=page.locator('#rp12-evidence-pilot');
        await pilot.getByRole('heading',{name:'Describe the evidence'}).waitFor();
        assert.equal(await routes.locator('[aria-current="page"]').innerText(),'Challenge');
        assert.equal(await page.getByRole('navigation',{name:'Learning routes'}).count(),1);
        assert.equal(await page.getByRole('link',{name:'Open simulation',exact:true}).getAttribute('href'),'/alevel/species-distribution/');
        assert.equal(await page.getByRole('link',{name:'Open soil moisture and quadrats model',exact:true}).getAttribute('href'),'#practical-12-simulation');
        assert.equal(await page.locator('main a[href="/alevel/independent-practice/transect-evidence/"]').count(),1);
        const draft=pilot.getByRole('textbox');
        const response='Cover increases by 33 percentage points. Light increases and the count of people falls.';
        await draft.fill(response);
        await pilot.getByRole('button',{name:'Review answer',exact:true}).press('Enter');
        const feedback=pilot.locator('.osm-feedback');
        assert.match(await feedback.innerText(),/33 percentage points/);
        await pilot.getByRole('link',{name:'Continue: Evaluate the claim'}).press('Enter');
        await pilot.getByRole('heading',{name:'Evaluate the claim'}).waitFor();
        assert.equal(new URL(page.url()).hash,'#practical-12?route=challenge&task=challenge-evaluate');
        await page.goBack();
        await pilot.getByRole('heading',{name:'Describe the evidence'}).waitFor();
        await page.reload();
        assert.equal(await draft.inputValue(),response);
        assert.match(await feedback.innerText(),/33 percentage points/);
        const tableRegion=pilot.getByRole('region',{name:'Simulated transect observations'});
        assert(await tableRegion.evaluate(node=>node.scrollWidth<=node.clientWidth+1),`RP12 data columns overflow at ${width}`);
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`RP12 Challenge overflow at ${width}`);
        await page.getByRole('link',{name:'Return to RP12 Learn',exact:true}).press('Enter');
        await page.locator('#rp-learn').waitFor({state:'visible'});
        for(let visit=0;visit<2;visit++){
          await routes.getByRole('link',{name:'Revise',exact:true}).press('Enter');
          await page.waitForURL('**/#lesson-a7-fieldwork');
          assert.match(await page.locator('#qf legend').first().innerText(),/which piece of equipment is used to sample plants in a field/i);
          const exit=page.locator('a.exit');
          assert.equal(await exit.getAttribute('href'),'#practical-12');
          await exit.press('Enter');
          await page.waitForURL('**/#practical-12');
          await page.locator('#rp-learn').waitFor({state:'visible'});
        }
      } else if (number===1 || number===10) {
        const routes=page.getByRole('navigation',{name:'Learning routes'});
        await routes.getByRole('link',{name:'Challenge',exact:true}).press('Enter');
        await page.getByRole('heading',{name:'Challenge activities',exact:true}).waitFor();
        const extension=page.getByRole('link',{name:number===1?/^Interpret enzyme inhibition data/:/^Apply choice-chamber evidence/});
        const [activity]=await Promise.all([page.waitForEvent('popup'),extension.press('Enter')]);
        try {
          if(number===1) {
            await activity.getByRole('heading',{name:'Enzyme inhibition evidence',exact:true}).waitFor();
            await activity.getByRole('heading',{name:'Compare the rates',exact:true}).waitFor();
            assert.equal(await page.locator('main a[href="/alevel/independent-practice/enzyme-rate-evidence/"]').count(),1);
          } else {
            await activity.getByRole('heading',{name:'Taxis or kinesis?',exact:true}).waitFor();
            assert.equal(new URL(activity.url()).searchParams.get('activity'),'apply');
            const option=activity.getByRole('radio',{name:'Blowfly larvae: a taxis. Flatworms: a kinesis',exact:true});
            await option.check();
            await activity.reload();
            assert(await option.isChecked());
            await activity.getByRole('button',{name:/^Core/}).first().press('Enter');
            assert.equal(new URL(activity.url()).searchParams.has('activity'),false);
          }
        } finally { await activity.close(); }
        assert.equal(new URL(page.url()).hash,`#practical-${number}?route=challenge`);
        await routes.getByRole('link',{name:'Learn',exact:true}).press('Enter');
        await page.locator('#rp-learn').waitFor({state:'visible'});
      } else if (number===11) {
        const routes=page.getByRole('navigation',{name:'Learning routes'});
        assert.equal(await routes.getByRole('link').count(),3);
        assert.equal(await routes.locator('[aria-current="page"]').innerText(),'Learn');
        await routes.getByRole('link',{name:'Challenge',exact:true}).press('Enter');
        await page.getByRole('heading',{name:'Challenge activities'}).waitFor();
        assert.equal(await routes.locator('[aria-current="page"]').innerText(),'Challenge');
        assert.equal(await page.getByRole('link',{name:'Design a calibration'}).getAttribute('href'),'/alevel/glucose-calibration/?activity=chal');
        assert.equal(await page.getByRole('link',{name:'Unfamiliar data'}).getAttribute('href'),'/alevel/glucose-calibration/?activity=apply');
        await routes.getByRole('link',{name:'Learn',exact:true}).press('Enter');
        await page.waitForURL('**/#practical-11');
      } else {
        const routes=page.getByRole('navigation',{name:'Learning routes'});
        assert.equal(await routes.getByRole('link').count(),3);
        assert.equal(await routes.locator('[aria-current="page"]').innerText(),'Learn');
        assert.equal(await routes.getByRole('link',{name:/^Challenge.*In development/}).count(),1);
        await page.getByRole('link',{name:'Review key ideas',exact:true}).waitFor();
        await routes.getByRole('link',{name:/^Challenge/}).press('Enter');
        await page.getByRole('heading',{name:'Site in development'}).waitFor();
        await page.getByRole('link',{name:'Open Revise',exact:true}).press('Enter');
        await page.waitForURL(`**/#practical-${number}?route=revise`);
        const questions=page.getByRole('link',{name:'Open questions',exact:true});
        await questions.waitFor();
        assert.equal(await routes.locator('[aria-current="page"]').innerText(),'Revise');
        assert.match(await questions.getAttribute('href'),/^#lesson-a[1-8]-/);
        await routes.getByRole('link',{name:'Learn',exact:true}).press('Enter');
        await page.waitForURL(`**/#practical-${number}`);
      }
      const practiceLink=page.getByRole('link',{name:number===11?'Worked practice':'Independent Practice',exact:true});
      await practiceLink.waitFor();
      const assignment=bookworkPath[number]&&`/alevel/independent-practice/${bookworkPath[number]}/`;
      assert.equal(await practiceLink.getAttribute('href'),assignment||`#practical-${number}-practice`);
      if(number===1||number===12){
        await practiceLink.press('Enter');
        await page.waitForURL(base+assignment);
        const answer=page.locator('#q1 .model-answer');
        assert.equal(await answer.count(),0);
        assert.equal(await page.locator('main input:not([type=hidden]):not([type=checkbox]),main textarea,main select').count(),0);
        await page.locator('#q1').getByRole('button',{name:"I've written my answer",exact:true}).press('Enter');
        assert(await answer.isVisible());
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
        await page.getByRole('link',{name:`Required practical ${number}`,exact:true}).press('Enter');
        await page.waitForURL(`**/#practical-${number}`);
      }
      await page.locator('#rp-activity:not([aria-busy]) h2').first().waitFor();
      if(number===6) await page.goto(base+'/alevel/#practical-6-practice');
      else if(assignment) await page.getByRole('link',{name:'Worked practice',exact:true}).press('Enter');
      else {await practiceLink.focus();await page.keyboard.press('Enter');}
      await page.waitForFunction(()=>document.activeElement?.matches('[data-rp-practice] h2'));
      assert.notEqual(await page.evaluate(()=>getComputedStyle(document.activeElement).outlineStyle),'none');
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`RP${number} overflow at ${width}`);
      await page.goto(base+'/alevel/#practicals');
    }
    // RP4's Learn route is the existing practical; its other routes have distinct destinations.
    await page.goto(base+'/alevel/#practical-4');
    await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Revise',exact:true}).click();
    await page.waitForURL('**/#practical-4?route=revise');
    await page.locator('#membrane-pilot .osm-task').waitFor();
    assert.equal(await page.locator('#membrane-pilot .osm-routes [aria-current="page"]').innerText(),'Revise');
    await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:/^Challenge/}).click();
    await page.waitForURL('**/#practical-4?route=challenge');
    await page.getByRole('heading',{name:'Challenge investigations'}).waitFor();
    assert.match(await page.locator('#membrane-pilot .osm-routes [aria-current="page"]').innerText(),/^Challenge/);
    await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Learn',exact:true}).click();
    await page.waitForURL('**/#practical-4');
    await page.locator('#rp-activity:not([aria-busy]) h2').first().waitFor();
    assert.equal(await page.locator('.osm-routes [aria-current="page"]').innerText(),'Learn');
    // RP4 Learn retains the original teaching URL and a return to the originating question.
    await page.getByRole('link',{name:'Review membrane structure and permeability',exact:true}).click();
    assert.equal(new URL(page.url()).hash,'#catchup-a2-membrane');
    await page.getByRole('heading',{name:/fluid-mosaic model and membrane permeability/i}).waitFor();
    await page.getByRole('link',{name:/^(Explore the practical|Required practical \d+)$/}).first().click();
    await page.getByRole('link',{name:/Back to membrane teaching/}).waitFor();
    assert.equal(await page.getByRole('link',{name:/Back to Catch up/}).count(),0);
    await page.goto(base+'/alevel/#catchup-a2-membrane-1');
    await page.getByRole('heading',{name:/fluid-mosaic model and membrane permeability/i}).waitFor();
    await page.goto(base+'/alevel/#practical-4?route=revise&task=revise-method');
    await page.locator('#membrane-pilot input[value="pq"]').check();
    await page.locator('#membrane-pilot .osm-teaching').getByRole('link',{name:'Reteach'}).click();
    await page.getByRole('heading',{name:'Revisit membrane permeability'}).waitFor();
    await page.getByRole('navigation',{name:'Learning routes'}).getByRole('link',{name:'Learn',exact:true}).click();
    await page.getByRole('link',{name:'Review membrane structure and permeability',exact:true}).click();
    await page.getByRole('link',{name:'Return to your question'}).click();
    await page.getByRole('heading',{name:'Compare temperature treatments'}).waitFor();
    assert(await page.locator('#membrane-pilot input[value="pq"]').isChecked());
    for(const [paper,number] of [['p1',1],['p2',7],['p3',11]]) {
      await page.goto(base+`/alevel/#prac-${paper}`);
      await page.locator(`.rp-entry[href="#practical-${number}"]`).click();
      assert.equal(new URL(page.url()).hash,`#practical-${number}`);
    }
    for(const [topic,number] of [['a5',7],['a6',11]]) {
      await page.goto(base+`/alevel/#topic-${topic}`);
      await page.locator(`main a[href="#practical-${number}"]`).click();
      assert.equal(new URL(page.url()).hash,`#practical-${number}`);
    }
    for(const [topic,number] of [['a5-chromat',7],['a6-glucal',11]]) {
      await page.goto(base+`/alevel/#catchup-${topic}`);
      await page.getByRole('link',{name:/^(Explore the practical|Required practical \d+)$/}).first().click();
      assert.equal(new URL(page.url()).hash,`#practical-${number}`);
      await page.getByRole('link',{name:/Back to Learn/}).click();
      assert.equal(new URL(page.url()).hash,`#catchup-${topic}`);
    }
    // Full RP7, RP9 and RP11 simulations open separately so the practical stays available.
    for(const [number,path,label] of [[7,'chromatography','Open simulation'],[9,'respiration','Open simulation'],[11,'glucose-calibration','Open simulation']]) {
      await page.goto(base+`/alevel/#practical-${number}`);
      const link=page.getByRole('link',{name:label,exact:true}).first();
      assert.equal(await link.getAttribute('target'),'_blank');
      assert.match(await page.locator(`#${await link.getAttribute('aria-describedby')}`).innerText(),/opens in a new tab/i);
      const [simulation]=await Promise.all([page.waitForEvent('popup'),link.click()]);
      await simulation.waitForLoadState();
      assert.match(simulation.url(),new RegExp(`/alevel/${path}/$`));
      assert.equal(new URL(page.url()).hash,`#practical-${number}`);
      await simulation.close();
    }
    // Switching destinations within the DCPIP model preserves the investigation and focus.
    await page.goto(base+'/alevel/#practical-8');
    await page.locator('#rp-activity:not([aria-busy]) select').first().selectOption('0');
    await page.getByRole('button',{name:'Advance 2 minutes'}).click();
    assert.match(await page.locator('#rp-activity [role=status]').first().innerText(),/2 min/);
    await page.getByRole('link',{name:'Open simulation',exact:true}).focus();
    await page.keyboard.press('Enter');
    await page.waitForFunction(()=>document.activeElement?.id==='rp-activity');
    assert.notEqual(await page.evaluate(()=>getComputedStyle(document.activeElement).outlineStyle),'none');
    await page.getByRole('link',{name:'Independent Practice',exact:true}).focus();
    await page.keyboard.press('Enter');
    await page.waitForFunction(()=>document.activeElement?.matches('[data-rp-practice] h2'));
    assert.notEqual(await page.evaluate(()=>getComputedStyle(document.activeElement).outlineStyle),'none');
    assert.match(await page.locator('#rp-activity [role=status]').first().innerText(),/2 min/);
    // Previous practice links retain the original evidence and draft across pilot-route changes.
    for (const number of [2,3,7]) {
      await page.goto(base+`/alevel/#practical-${number}-practice`);
      await page.locator('.rp-full-practical[open] #rp-activity:not([aria-busy]) h2').first().waitFor();
      const pilot=page.locator(pilotHost[number]);
      const draft=page.locator('#rp-activity input[type="text"]').first();
      await draft.fill('0.12');
      await pilot.getByRole('link',{name:'Revise',exact:true}).click();
      await page.waitForURL(/route=revise/);
      assert.equal(await draft.inputValue(),'0.12');
      await page.goBack();
      await page.waitForURL(`**/#practical-${number}-practice`);
      assert.equal(await draft.inputValue(),'0.12');
    }
    // Independent application can be answered without advancing either model.
    for (const [number,answer] of [[10,/negative phototaxis/],[12,/1 m intervals along a line/]]) {
      await page.goto(base+`/alevel/#practical-${number}-simulation`);
      await page.locator('#rp-activity:not([aria-busy])').waitFor();
      const independent=page.locator('#rp-activity [data-independent]');
      assert.equal(await independent.isVisible(),false);
      const evidence=number===10?page.locator('[data-time]'):page.locator('[data-status]');
      const initial=await evidence.innerText();
      await page.getByRole('link',{name:number===12?'Worked practice':'Independent Practice',exact:true}).click();
      await independent.waitFor({state:'visible'});
      assert.equal(await evidence.innerText(),initial);
      await independent.getByRole('radio',{name:answer}).check();
      await independent.getByRole('button',{name:'Check answer'}).click();
      assert.equal(await independent.getByRole('status').getAttribute('data-outcome'),'independent');
      await page.getByRole('link',{name:number===10?'Open the original choice-chamber model':'Open soil moisture and quadrats model',exact:true}).click();
      assert.equal(await independent.getByRole('status',{includeHidden:true}).getAttribute('data-outcome'),'independent');
      assert.equal(await evidence.innerText(),initial);
    }
    await page.goto(base+'/teaching/simulations/');
    for(const [number,title,destination] of [[7,'Chromatography','/alevel/chromatography/'],[8,'Chloroplast extracts','#practical-8-simulation'],[9,'Respiration','/alevel/respiration/'],[10,'Animal responses','#practical-10-simulation'],[11,'Glucose calibration','/alevel/glucose-calibration/'],[12,'Fieldwork','#practical-12-simulation']]) {
      await page.goto(base+'/teaching/simulations/');
      const link=page.getByRole('link').filter({has:page.getByRole('heading',{name:new RegExp(`^${title}(?: \\(RP${number}\\))?$`,'i')})});
      assert.equal(await link.count(),1,`RP${number}: catalogue card`);
      assert.equal(new URL(await link.getAttribute('href'),base).pathname+new URL(await link.getAttribute('href'),base).hash,
        destination.startsWith('#')?'/alevel/'+destination:destination,`RP${number}: catalogue link`);
      await link.click();
      assert(page.url().endsWith(destination),`RP${number} simulation destination: ${page.url()}`);
      if(destination.startsWith('#')) await page.locator('#rp-activity:not([aria-busy]) h2').first().waitFor();
      else await page.getByRole('link',{name:new RegExp(`Back to required practical ${number}`)}).waitFor();
    }

    for(const [number,path] of [[7,'chromatography'],[9,'respiration'],[11,'glucose-calibration']]) {
      await page.goto(base+`/alevel/${path}/`);
      const link=page.getByRole('link',{name:number===11?'Worked practice':'Independent Practice',exact:true});
      assert.equal(await link.getAttribute('href'),`/alevel/#practical-${number}-practice`);
      if(number===7) for(const route of ['Learn','Revise','Challenge']) assert(await page.getByRole('navigation',{name:'RP7 learning routes'}).getByRole('link',{name:route,exact:true}).isVisible());
      await link.click();
      await page.locator('#rp-activity:not([aria-busy]) h2').first().waitFor();
      assert.equal(new URL(page.url()).hash,`#practical-${number}-practice`);
    }
    const course=base+'/alevel/';
    const routes=page.getByRole('navigation',{name:'Learning routes'});
    for (const [topic,id,number,taskTitle] of [
      ['a3','dissect',5,'Observe and infer'],
      ['a4','aseptic',6,'Interpret the control'],
      ['a5','chromat',7,'Compare pigment movement'],
      ['a5','dcpip',8,'Calculate an early rate'],
      ['a5','respiro',9,'Calculate a mean rate index']
    ]) {
      const learn=`#catchup-${topic}-${id}`;
      const challenge=`#practical-${number}?route=challenge`;
      const oldChallenge=`#challenge-${topic}-${id}`;
      const task=page.getByRole('heading',{name:taskTitle,exact:true});
      await page.goto(course+`#topic-${topic}`);
      const row=page.locator('.concept').filter({has:page.locator(`h3 a[href="${learn}"]`)});
      await row.locator(`a.lesson-icon[href="${challenge}"]`).press('Enter');
      await page.waitForURL(course+challenge);
      await task.waitFor();
      assert.equal(await routes.locator('[aria-current="page"]').innerText(),'Challenge');
      await page.goto(course+learn);
      await routes.getByRole('link',{name:'Challenge',exact:true}).press('Enter');
      await task.waitFor();
      await page.getByRole('link',{name:'Back to Learn'}).press('Enter');
      await page.waitForURL(course+learn);
      await page.goto(course+oldChallenge);
      await task.waitFor();
      assert.equal(await routes.locator('[aria-current="page"]').innerText(),'Challenge');
    }

    const originalQuestion=page.locator('#qf legend').filter({hasText:/By how much did the absorbance fall in the light between 0 and/});
    const rp8Lesson=course+'#lesson-a5-dcpip';
    await findQuestion(page,rp8Lesson,originalQuestion);
    const questionText=await originalQuestion.innerText();
    const input=page.locator('#numin');
    const value=/10 minutes/.test(questionText)?'0.70':'0.35';
    await input.fill(value);
    const feedback=page.locator('#fb.good');
    for (const checked of [false,true]) {
      if (checked) await page.locator('#act').press('Enter');
      const message=checked?await feedback.innerText():null;
      await routes.getByRole('link',{name:'Challenge',exact:true}).press('Enter');
      await page.getByRole('heading',{name:'Calculate an early rate',exact:true}).waitFor();
      await routes.getByRole('link',{name:'Learn',exact:true}).press('Enter');
      await page.locator('#rp-learn:not([hidden])').waitFor();
      await page.getByRole('link',{name:'Return to your topic question',exact:true}).press('Enter');
      await page.waitForURL(rp8Lesson);
      assert.equal(await originalQuestion.innerText(),questionText);
      assert.equal(await input.inputValue(),value);
      if (checked) assert.equal(await feedback.innerText(),message);
    }

    const rp7Lesson=course+'#lesson-a5-chromat';
    const pigmentQuestion=page.locator('#qf legend').filter({hasText:/Calculate the Rf value of spot [A-D]/});
    await findQuestion(page,rp7Lesson,pigmentQuestion);
    const pigmentPrompt=await pigmentQuestion.innerText();
    const [,spot]=/spot ([A-D])/.exec(pigmentPrompt);
    const rf={A:'0.95',B:'0.70',C:'0.45',D:'0.30'}[spot];
    await input.fill(rf);
    await routes.getByRole('link',{name:'Challenge',exact:true}).press('Enter');
    await page.getByRole('heading',{name:'Compare pigment movement',exact:true}).waitFor();
    await routes.getByRole('link',{name:'Learn',exact:true}).press('Enter');
    await routes.locator('[aria-current="page"]').filter({hasText:'Learn'}).waitFor();
    await page.getByRole('link',{name:'Return to your topic question',exact:true}).press('Enter');
    await page.waitForURL(rp7Lesson);
    assert.equal(await pigmentQuestion.innerText(),pigmentPrompt);
    assert.equal(await input.inputValue(),rf);
    assert.deepEqual(errors,[]);
    await page.close();
  }
  console.log('Practical navigation passed: 12 entries, theory and paper routes, six simulations, direct independent activities, saved in-page state and responsive light/dark views.');
} finally {await browser?.close();server.close();}
