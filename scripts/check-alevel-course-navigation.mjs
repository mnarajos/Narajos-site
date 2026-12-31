import {alevelSource} from './alevel-source.mjs';
import assert from 'node:assert/strict';
import {mkdir, readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {createRequire} from 'node:module';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const {server,base}=await servePublic();
const screenshots=process.env.ALEVEL_NAV_SCREENSHOTS;
const axeScript=createRequire(import.meta.url).resolve('axe-core/axe.min.js');
const source=alevelSource();
const cardData={};(await import('node:vm')).runInNewContext(await readFile(new URL('../public/alevel/flashcard-data.js',import.meta.url),'utf8'),cardData);
const cards=cardData.CARDS;
let browser;
try {
  if(screenshots) await mkdir(screenshots,{recursive:true});
  browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
  for(const [device,width,height] of [['desktop',1280,900],['phone',320,850]]) {
    const touch=device==='phone';
    const page=await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch,reducedMotion:'reduce'});
    await page.addInitScript(() => { window.name='kstest'; });
    await page.route(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//,route=>route.abort());
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    const main=page.getByRole('main');
    const link=(name)=>main.getByRole('link',{name,exact:typeof name==='string'});
    const heading=(name)=>main.getByRole('heading',{name,exact:typeof name==='string',level:1}).waitFor();
    const activate=async locator=>{
      if(touch) await locator.tap();
      else await locator.press('Enter');
    };
    const hashes=locator=>locator.evaluateAll(links=>links.map(a=>a.hash));
    const crumb=()=>main.locator('.crumb a');
    const go=hash=>page.goto(base+'/alevel/'+hash);
    // The course front greets the student and asks what to revise; other course pages keep the course name.
    const frontHeading='What are we revising today?';
    const home=async()=>{await go('');await heading(frontHeading);};
    const shortcuts=main.getByRole('navigation',{name:'Course content',exact:true});
    const courseTabs=main.getByRole('navigation',{name:'Course content',exact:true});
    const ranges=[[1,2,3,4],[5,6,7,8],[1,2,3,4,5,6,7,8]];
    async function checkAccessibility() {
      if(!await page.evaluate(()=>Boolean(window.axe))) await page.addScriptTag({path:axeScript});
      const violations=await page.evaluate(async()=>(await window.axe.run('main',{
        runOnly:['wcag2a','wcag2aa','wcag21aa']
      })).violations.map(v=>[v.id,v.nodes.map(n=>n.target)]));
      assert.deepEqual(violations,[]);
    }
    async function capture(screen) {
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),device+' '+screen+' overflow');
      if(screenshots) await page.screenshot({path:join(screenshots,screen+'-'+device+'.png'),fullPage:true});
    }
    async function checkPaperCards(number) {
      await page.waitForURL('**/#cards-p'+number);
      await main.locator('#fcin').waitFor();
      assert.equal(await main.getByRole('button',{name:'Tap to start'}).count(),0);
      const see=new Set(ranges[number-1].flatMap(t=>cards['a'+t]).map(card=>card[0]+'|'+card[1]));
      const card=await page.evaluate(()=>window.__k.fcc());
      assert(see.has(card[0]+'|'+card[1]),'The first card comes from this paper');
      assert.match(await main.locator('.spec').innerText(),new RegExp('Paper '+number+' flashcards · 0 of '+see.size+' done'));
    }
    async function leaveCards() {
      await activate(link(/Leave flashcards/));
      assert.equal(await page.locator('.navleave-overlay').count(),0,'No leave box: the deck is saved');
    }
    await page.goto(base+'/');
    await activate(page.locator('main a[href="/alevel/"]'));
    await heading(frontHeading);
    assert.match(await main.locator('.cf-greet').innerText(),/^Good (morning|afternoon|evening)$/);
    assert.equal(await main.locator('.cf-sub').count(),0,'the course name is in the top bar only');
    await capture('course');
    await checkAccessibility();
    const shortcutLinks=shortcuts.getByRole('link');
    // Flashcards has its own card above the row; the row holds the other course sections.
    const flashCard=main.getByRole('link',{name:'Flashcards',exact:true});
    assert.equal(await flashCard.getAttribute('href'),'#flashcards');
    assert.match(await flashCard.innerText(),/Practise little and often\./);
    assert.deepEqual(await shortcutLinks.evaluateAll(links=>links.map(a=>[a.textContent.trim(),a.getAttribute('href')])),[
      ['Practicals','#practicals'],['Exam Skills','#exam'],['By paper','#papers']
    ]);
    const dictionary=page.getByRole('banner').getByRole('link',{name:'Dictionary and flashcards',exact:true});
    assert.equal(await dictionary.getAttribute('href'),'/dictionary/?course=alevel-biology');
    if(!touch) {
      await shortcutLinks.first().focus();
      for(let index=1;index<3;index++) {
        await page.keyboard.press('Tab');
        assert(await shortcutLinks.nth(index).evaluate(el=>el===document.activeElement),'Shortcuts must follow their visible keyboard order');
      }
      await dictionary.focus();
      await page.keyboard.press('Enter');
    } else await dictionary.tap();
    await page.waitForURL(base+'/dictionary/?course=alevel-biology');
    await page.getByRole('heading',{name:'Science Dictionary',exact:true}).waitFor();
    await page.waitForFunction(()=>document.querySelector('#course')?.value==='alevel-biology');
    await home();
    assert.deepEqual(await hashes(courseTabs.getByRole('link')),['#practicals','#exam','#papers']);
    assert.equal(await main.locator('.topics a').count(),8);
    for(const action of [flashCard,...await shortcuts.getByRole('link').all()]) {
      const box=await action.boundingBox();
      assert(box && box.width>=44 && box.height>=44 && box.y+box.height<height,device+' shortcuts near the heading');
    }
    const cells=link(/Topic 2\s*Cells/);
    await activate(cells);
    await heading('Topic 2: Cells');
    assert.equal(await crumb().getAttribute('href'),'#topics');
    // Lesson hub: on Topic 2 flashcards are two buttons under the topic title.
    assert(await main.locator('.topic-flash').getByRole('link',{name:'Flashcards',exact:true}).isVisible());
    assert.equal(await main.locator('.topic-exam-technique a[href="#lesson-a2-osmchain"]').count(),1,'Topic 2 retains its answer-construction activity');
    const content=main.locator('.stage').filter({has:page.locator('a[href="#lesson-a2-ctx2"]')});
    assert.equal(await content.getByRole('heading',{name:'Mixed revision'}).count(),1);
    assert(await content.locator('a[href="#lesson-a2-ctx2"]').first().isVisible());
    assert(await content.locator('a.lesson-row-title[href="#catchup-a2-ctx2"]').isVisible());
    await activate(crumb());
    await heading(frontHeading);
    await activate(main.getByRole('link',{name:'Flashcards',exact:true}));
    await heading('Flashcards');
    await capture('flashcards');
    assert.deepEqual(await hashes(main.locator('.resource-choices a')),['#cards-p1','#cards-p2','#cards-p3','#flash-topics']);
    await activate(link(/^Paper 1\b/));
    await checkPaperCards(1);
    await capture('paper-1-cards');
    await page.reload();
    await checkPaperCards(1);
    await leaveCards();
    await heading('Flashcards');
    await activate(link('By topic'));
    await heading('Flashcards by topic');
    assert.equal(await main.locator('a[href*="?direct=1"]').count(),8);
    await activate(link(/^Biological molecules/));
    await main.locator('#fcin').waitFor();
    assert.equal(await main.getByRole('button',{name:'Tap to start'}).count(),0);
    await leaveCards();
    await heading('Flashcards by topic');
    await activate(crumb());
    await heading('Flashcards');
    await activate(link(/^Two-minute round/));
    await page.waitForURL('**/#quick');
    await activate(main.getByRole('button',{name:'Tap to start'}));
    await main.locator('#gf #gq').waitFor();
    await activate(main.getByRole('button',{name:/Stop/}));
    await heading('Flashcards');
    await home();

    await activate(shortcuts.getByRole('link',{name:'By paper',exact:true}));
    await heading('By paper');
    for(const [index,topics] of ranges.entries()) {
      const number=index+1;
      await activate(link(new RegExp('^Paper '+number+'\\b')));
      await heading('Paper '+number);
      assert.deepEqual(await hashes(main.locator('.topics a[href^="#topic-a"]')),topics.map(t=>'#topic-a'+t+'?paper=p'+number));
      assert.equal(await link('Exam Skills').getAttribute('href'),'#exam-p'+number);
      assert.equal(await link('Required practicals').getAttribute('href'),'#prac-p'+number);
      assert.equal(await link('Maths Skills').count(),0);
      if(number===1) {
        await capture('paper-1');
        await activate(link('Flashcards'));
        await checkPaperCards(1);
        await leaveCards();
        await heading('Paper 1');
        await activate(link('Questions'));
        await heading('Paper 1 questions');
        await activate(link(/^Biological molecules/));
        await heading('Biological molecules questions');
        assert(await link(/Monomers, polymers/).isVisible());
        await go('#paper-p1');
        await activate(cells);
        await heading('Topic 2: Cells');
        assert.equal(await crumb().getAttribute('href'),'#paper-p1');
        await page.reload();
        await heading('Topic 2: Cells');
        await activate(crumb());
        await heading('Paper 1');
      }
      if(number===3) {
        await checkAccessibility();
        await activate(link(/Essay skills/));
        await page.waitForURL('**/#exam-essaywriting');
        await main.locator('.al-paper-practice h1').waitFor();
        assert.equal(await crumb().getAttribute('href'),'#paper-p3');
        await activate(crumb());
        await heading('Paper 3');
      }
      await activate(crumb());
      await heading('By paper');
    }
    await home();
    await activate(courseTabs.getByRole('link',{name:'Practicals',exact:true}));
    await courseTabs.locator('[aria-current="page"]').getByText('Practicals',{exact:true}).waitFor();
    assert.equal(await main.locator('.rp-entry').count(),12);
    await capture('practicals');
    await activate(link(/Glucose calibration/));
    await heading(/Glucose calibration/);
    await page.goBack();
    await main.locator('.rp-entry').first().waitFor();
    await home();
    const search=main.getByRole('searchbox');
    await search.fill('water potential');
    const theory=main.locator('a[href="#theory-a2-osmosis"]');
    assert.match(await theory.innerText(),/Learn/);
    await activate(theory);
    await heading('Osmosis and water potential');
    await go('#ptopics-p1');
    await heading('Paper 1 topics');
    await activate(cells);
    await heading('Topic 2: Cells');
    assert.equal(await crumb().getAttribute('href'),'#ptopics-p1');

    await go('#lesson-a1-monopoly');
    const answer=main.getByText('Glucose',{exact:true}).locator('..').locator('input');
    await answer.check();
    const learningRoutes=main.getByRole('navigation',{name:'Learning routes'});
    await activate(learningRoutes.getByRole('link',{name:/Challenge/}));
    await main.locator('#lesson-challenge-heading').waitFor();
    assert.equal(await main.locator('#lesson-challenge-heading').innerText(),'Monomers, polymers, condensation, and hydrolysis');
    await activate(link('Return to your question'));
    await answer.waitFor();
    assert(await answer.isChecked(),'returning from the lesson Challenge preserves the response');

    const bookmarked=await browser.newPage({viewport:{width,height}});
    await bookmarked.goto(base+'/alevel/#cards-p1');
    await bookmarked.locator('#fcin').waitFor();
    assert.match(await bookmarked.locator('main .spec').innerText(),/^Paper 1 flashcards/);
    await bookmarked.close();
    assert.deepEqual(errors,[]);
    console.log(device+' passed default topics, practicals, direct paper cards, questions, Paper 3 essay, and bookmarked routes');
    await page.close();
  }
} finally {
  await browser?.close();
  await new Promise(resolve=>server.close(resolve));
}
