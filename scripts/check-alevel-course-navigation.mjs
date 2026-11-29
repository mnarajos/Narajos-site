import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import {createRequire} from 'node:module';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const {server,base}=await servePublic();
const screenshots=process.env.ALEVEL_NAV_SCREENSHOTS;
const axeScript=createRequire(import.meta.url).resolve('axe-core/axe.min.js');
let browser;
try {
  if(screenshots) await mkdir(screenshots,{recursive:true});
  browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
  for(const [device,width,height] of [['desktop',1280,900],['phone',375,812]]) {
    const touch=device==='phone';
    const page=await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch,reducedMotion:'reduce'});
    await page.route(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//,route=>route.abort());
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    const main=page.getByRole('main');
    const link=(name)=>main.getByRole('link',{name,exact:typeof name==='string'});
    const heading=(name)=>main.getByRole('heading',{name,exact:true,level:1}).waitFor();
    const activate=async locator=>{
      if(touch) await locator.tap();
      else {await locator.focus();await locator.press('Enter');}
    };
    const hashes=locator=>locator.evaluateAll(links=>links.map(a=>a.hash));
    const crumb=()=>main.locator('.crumb a');
    const home=async()=>{await activate(crumb());await heading('Choose where to start');};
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
    await page.goto(base+'/');
    await activate(page.locator('main a[href="/alevel/"]'));
    await heading('Choose where to start');
    await capture('course');
    await checkAccessibility();
    const shortcuts=main.getByRole('navigation',{name:'Study shortcuts'});
    assert.deepEqual(await hashes(shortcuts.getByRole('link')),['#exam','#flashcards']);
    assert.equal(await main.locator('a[href="#quick"]').count(),0);
    for(const action of await shortcuts.getByRole('link').all()) {
      const box=await action.boundingBox();
      assert(box && box.width>=44 && box.height>=44,device+' shortcut touch target');
    }
    assert.deepEqual(await hashes(main.locator('.course-destinations a')),['#topics','#practicals']);
    const examBounds=await link('Exam Skills').boundingBox();
    assert(examBounds.y+examBounds.height<height,device+' Exam Skills visible on arrival');
    assert.equal(await link('Catch up').count(),0);
    await activate(link(/^Topics\b/));
    await heading('Topics');
    assert.equal(await main.locator('.topics a').count(),8);
    const cells=link(/Topic 2\s*Cells/);
    await activate(cells);
    await heading('Topic 2: Cells');
    await activate(crumb());
    await heading('Topics');
    await home();

    const paperRegion=page.getByRole('region',{name:'Browse by paper'});
    const paper=id=>paperRegion.getByRole('link',{name:new RegExp('^Paper '+id+'\\b')});
    const ranges=[[1,2,3,4],[5,6,7,8],[1,2,3,4,5,6,7,8]];
    for(const [index,topics] of ranges.entries()) {
      const number=index+1;
      await activate(paper(number));
      await heading('Paper '+number);
      assert.deepEqual(await hashes(main.locator('.topics a[href^="#topic-a"]')),topics.map(t=>'#topic-a'+t));
      assert.equal(await link('Catch up').count(),0);
      assert.equal(await link('Practicals').getAttribute('href'),'#prac-p'+number);
      assert.equal(await link('Exam Skills').getAttribute('href'),'#exam');
      if(number===1) {
        await capture('paper-1');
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
        assert.match(await main.locator('h1').innerText(),/essay/i);
        assert.equal(await crumb().getAttribute('href'),'#paper-p3');
        await activate(crumb());
        await heading('Paper 3');
      }
      await home();
    }
    await activate(link('Exam Skills'));
    await heading('Exam Skills');
    await activate(link('Essay skills'));
    await page.waitForURL('**/#exam-essaywriting');
    await main.locator('.al-paper-practice h1').waitFor();
    assert.equal(await crumb().getAttribute('href'),'#exam');
    await activate(crumb());
    await heading('Exam Skills');
    await home();

    await activate(link(/^Required practicals/));
    await activate(link(/Glucose calibration/));
    await page.waitForURL('**/#practical-11');
    await main.getByRole('heading',{name:/Glucose calibration/i,level:1}).waitFor();
    await page.goBack();
    await main.locator('.rp-entry').first().waitFor();
    await home();

    await activate(link('Flashcards'));
    await heading('Flashcards');
    const round=link(/^Two-minute round/);
    assert.equal(await round.getAttribute('href'),'#quick');
    await activate(round);
    await page.waitForURL('**/#quick');
    await activate(main.getByRole('button',{name:'Tap to start'}));
    await main.locator('#gf #gq').waitFor();
    assert.match(await main.locator('#tm').innerText(),/^(2 min|1 min \d+ s)$/);
    await activate(main.getByRole('button',{name:/Stop/}));
    await heading('Flashcards');
    assert.equal(await round.getAttribute('href'),'#quick');
    await home();
    const search=main.getByRole('searchbox');
    await search.fill('water potential');
    const theory=main.locator('a[href="#theory-a2-osmosis"]');
    assert.match(await theory.innerText(),/Learn/);
    assert.equal(await main.locator('a[href="#catchup-a2-osmosis"]').count(),1);
    await activate(theory);
    await heading('Osmosis and water potential');
    await page.goBack();
    await heading('Choose where to start');
    await search.fill('Monomers');
    await activate(main.locator('a[href="#catchup-a1-monopoly"]'));
    await main.locator('h1').filter({hasText:/monomers/i}).waitFor();
    await page.goto(base+'/alevel/#ptopics-p1');
    await heading('Paper 1 topics');
    await activate(cells);
    await heading('Topic 2: Cells');
    assert.equal(await crumb().getAttribute('href'),'#ptopics-p1');
    assert.deepEqual(errors,[]);
    console.log(device+' passed public home, Cells, all three papers, named RP11, both essay entrances, timed flashcards and legacy teaching');
    await page.close();
  }
} finally {
  await browser?.close();
  await new Promise(resolve=>server.close(resolve));
}
