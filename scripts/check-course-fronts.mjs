// Course front pages (GCSE, A-level, Human Biology, Key Stage 3).
// Each greets the student by time of day, puts the main choices first, gives Flashcards
// its own card, shows every exam date without a tap, and ends with search.
// See docs/course-skin-standard.md, "Course front pages".
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic({supportWait:true});
let browser;

const fronts=[
  {name:'GCSE',route:'/gcse/',heading:'What are we revising today?',sub:null,flashcards:'Flashcards',
    choices:'nav[aria-label="GCSE Science subjects"]',row:['Practicals','By paper'],
    exams:[['Bio P1','Tue 11 May'],['Chem P1','Mon 17 May'],['Phys P1','Tue 25 May'],['Bio P2','Thu 10 Jun'],['Chem P2','Tue 15 Jun'],['Phys P2','Fri 18 Jun']]},
  {name:'A-level',route:'/alevel/',heading:'What are we revising today?',sub:'A-level Biology',flashcards:'Flashcards',
    choices:'ul.topics',row:['Practicals','Exam Skills','By paper'],
    exams:[['Paper 1','Mon 7 Jun'],['Paper 2','Mon 14 Jun'],['Paper 3','Fri 18 Jun']]},
  {name:'Human Biology',route:'/human-biology/',heading:'What are we revising today?',sub:'Human Biology · Cambridge OCR AAQ',flashcards:'Flashcards',
    choices:'.k-home-units',row:null,
    exams:[['F170','Fri 8 Jan'],['F171','Wed 13 Jan']]},
  {name:'Key Stage 3',route:'/ks3/',heading:'What are we learning today?',sub:'KS3 Science. Find the science you have studied.',flashcards:null,
    choices:'.ks3-year-menu',row:null,exams:null}
];

// Contrast of a piece of text against the first solid background behind it.
const contrastOf=element=>{
  const parse=value=>{const m=value.match(/[\d.]+/g).map(Number);return {r:m[0],g:m[1],b:m[2],a:m.length>3?m[3]:1};};
  const luminance=({r,g,b})=>{const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4;};return .2126*f(r)+.7152*f(g)+.0722*f(b);};
  const ink=parse(getComputedStyle(element).color);
  let node=element,paper={r:255,g:255,b:255,a:1};
  while(node){
    const fill=parse(getComputedStyle(node).backgroundColor);
    if(fill.a>=.99){paper=fill;break;}
    node=node.parentElement;
  }
  const [light,dark]=[luminance(ink),luminance(paper)].sort((a,b)=>b-a);
  return (light+.05)/(dark+.05);
};

try {
  browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{})});
  const open=async({width=390,height=844,scheme='light',when='2026-12-24T19:20:00Z'}={})=>{
    const context=await browser.newContext({viewport:{width,height},colorScheme:scheme,timezoneId:'Europe/London',reducedMotion:'reduce'});
    const page=await context.newPage();
    await page.clock.setFixedTime(new Date(when));
    await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//,route=>route.abort());
    const errors=[];page.on('pageerror',error=>errors.push(error.message));
    return {context,page,errors};
  };

  for(const [width,height,scheme] of [[390,844,'light'],[390,844,'dark'],[320,568,'light'],[1280,900,'dark']]) {
    const {context,page,errors}=await open({width,height,scheme});
    for(const front of fronts) {
      const where=front.name+' at '+width+' px, '+scheme;
      await page.goto(base+front.route);
      const main=page.locator('main');
      const heading=main.getByRole('heading',{level:1});
      await heading.filter({hasText:front.heading}).waitFor();
      assert.equal((await heading.innerText()).trim(),front.heading,where);
      assert.equal(await main.locator('.cf-greet').innerText(),'Good evening',where);
      assert.equal(await main.locator('h1 .cf-squiggle').getAttribute('aria-hidden'),'true',where+': the underline is decoration');
      if(front.sub) assert.equal(await main.locator('.cf-sub').innerText(),front.sub,where);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),where+' scrolls sideways');
      const top=async locator=>(await locator.first().boundingBox()).y;
      const choices=main.locator(front.choices);
      const search=main.getByRole('searchbox');
      await search.waitFor();
      assert(await top(choices)<await top(search),where+': the main choices come before search');
      assert.equal(await main.getByText('Looking for something?',{exact:true}).count(),1,where);

      const flash=main.getByRole('link',{name:'Flashcards',exact:true});
      if(front.flashcards) {
        assert.equal(await flash.count(),1,where+': one Flashcards card');
        assert.equal(await flash.getAttribute('href'),'#flashcards',where);
        assert.match(await flash.innerText(),/Flashcards\s+Practise little and often\./,where);
        assert.doesNotMatch(await flash.innerText(),/flip/i,where);
        const box=await flash.boundingBox();
        assert(box.height>=44&&box.width>=44,where+': Flashcards card is big enough to touch');
        // Flashcards is a different kind of thing from the main choices, so it stands apart from them.
        const last=await choices.locator('a').last().boundingBox();
        if(front.name==='GCSE') {
          assert(box.y-(last.y+last.height)>=40,where+': clear space between Physics and Flashcards');
          assert.equal(await main.getByText('Quick practice',{exact:true}).count(),1,where);
        }
      } else {
        assert.equal(await main.locator('.cf-flash').count(),0,where+': no Flashcards card');
      }
      if(front.row) {
        const row=main.locator('nav.cf-row');
        assert.deepEqual(await row.getByRole('link').allInnerTexts(),front.row,where);
        for(const link of await row.getByRole('link').all()) assert((await link.boundingBox()).height>=44,where+': shortcut is big enough to touch');
        assert(await top(row)>await top(flash),where+': shortcuts sit under Flashcards');
      }

      const exams=main.locator('exam-countdown[data-layout="panel"]');
      if(front.exams) {
        await exams.getByRole('heading',{name:'Your exams',exact:true}).waitFor();
        const tiles=exams.getByRole('listitem');
        // Every paper is listed with its date in view: no tap is needed to check a date.
        assert.deepEqual(await tiles.evaluateAll(items=>items.map(item=>[
          item.querySelector('.exam-panel-name [aria-hidden]').textContent,item.querySelector('time').textContent])),front.exams,where);
        for(const date of await exams.locator('time').all()) assert(await date.isVisible(),where+': a date is hidden');
        assert.equal(await exams.getByRole('button').count(),0,where+': dates need no button');
        assert.deepEqual(await exams.locator('.is-next .exam-panel-name [aria-hidden]').allInnerTexts(),[front.exams[0][0]],where+': the nearest exam is marked');
        // The "next" tag must not cover the paper's name or date.
        const hit=(a,b)=>a.x<b.x+b.width&&b.x<a.x+a.width&&a.y<b.y+b.height&&b.y<a.y+a.height;
        const tag=await exams.locator('.exam-panel-next').boundingBox();
        for(const part of ['.exam-panel-name [aria-hidden]','time']) {
          assert(!hit(tag,await exams.locator('.is-next '+part).boundingBox()),where+': "next" covers '+part);
        }
        assert(await top(exams)>await top(flash),where+': exam dates sit under Flashcards');
        assert(await top(exams)<await top(search),where+': exam dates sit above search');
      } else {
        assert.equal(await exams.count(),0,where+': no exams panel');
      }

      // Words stay readable in light and dark.
      for(const selector of ['.cf-greet','h1.cf-title','.cf-sub','.cf-label','.cf-flash strong','.cf-flash small','nav.cf-row a',
        '.exam-panel-heading','.exam-panel-name [aria-hidden]','.exam-panel-date','.exam-panel-left [aria-hidden]','.exam-panel-next']) {
        for(const node of await main.locator(selector).all()) {
          const ratio=await node.evaluate(contrastOf);
          assert(ratio>=4.5,where+': '+selector+' contrast is '+ratio.toFixed(2));
        }
      }
      // The drawings and the underline are line drawings on the page, not white boxes.
      for(const drawing of await main.locator('.cf-squiggle,.cf-drawing svg,.cf-flash-drawing').all()) {
        assert.match(await drawing.evaluate(el=>getComputedStyle(el).backgroundColor),/rgba\(0, 0, 0, 0\)|transparent/,where+': a drawing has a box behind it');
      }
    }
    assert.deepEqual(errors,[]);
    await context.close();
  }

  // The Flashcards card opens Flashcards, by touch and by keyboard.
  for(const front of fronts.filter(front=>front.flashcards)) {
    for(const touch of [true,false]) {
      const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:touch,timezoneId:'Europe/London'});
      const page=await context.newPage();
      await page.goto(base+front.route);
      const card=page.locator('main').getByRole('link',{name:'Flashcards',exact:true});
      if(touch) await card.tap(); else await card.press('Enter');
      await page.waitForURL(/#flashcards$/);
      await page.locator('main').getByRole('heading',{level:1}).filter({hasText:/flashcards/i}).waitFor();
      await context.close();
    }
  }

  // The greeting follows the clock on the device.
  for(const [when,greeting] of [['2026-12-24T05:00:00Z','Good morning'],['2026-12-24T11:59:00Z','Good morning'],['2026-12-24T12:00:00Z','Good afternoon'],
    ['2026-12-24T17:59:00Z','Good afternoon'],['2026-12-24T18:00:00Z','Good evening'],['2026-12-24T02:00:00Z','Good evening']]) {
    const {context,page}=await open({when});
    for(const route of ['/gcse/','/ks3/']) {
      await page.goto(base+route);
      await page.locator('main .cf-greet').filter({hasText:greeting}).waitFor();
    }
    await context.close();
  }

  // Human Biology moves to the summer papers once January has passed, and a panel with no exams left is not shown.
  {
    const {context,page}=await open({when:'2027-02-01T10:00:00Z'});
    await page.goto(base+'/human-biology/');
    const exams=page.locator('main exam-countdown[data-layout="panel"]');
    await exams.locator('time').first().waitFor();
    assert.deepEqual(await exams.locator('time').allInnerTexts(),['Mon 17 May','Thu 27 May']);
    await context.close();
  }
  {
    const {context,page}=await open({when:'2027-07-01T10:00:00Z'});
    for(const route of ['/gcse/','/alevel/','/human-biology/']) {
      await page.goto(base+route);
      await page.locator('main').getByRole('searchbox').waitFor();
      const exams=page.locator('main exam-countdown[data-layout="panel"]');
      assert.equal(await exams.count(),1,route);
      assert(!await exams.isVisible(),route+': an empty exams panel is shown');
    }
    await context.close();
  }
  // On the day itself the tile says "Today".
  {
    const {context,page}=await open({when:'2027-05-11T08:00:00Z'});
    await page.goto(base+'/gcse/');
    await page.locator('main .is-next .exam-panel-left').filter({hasText:'Today'}).waitFor();
    await context.close();
  }

  console.log('Course fronts passed: greeting by time of day, main choices first, Flashcards on its own card, every exam date in view with the nearest marked, search last, readable in light and dark at 320, 390 and 1280 px.');
} finally {await browser?.close();server.close();}
