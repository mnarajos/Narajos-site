import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

// Source positions are an independent oracle for the prompt-and-tier lookup.
const audit = {
  c2: {
    'ionic-conduction': {traps:[4,5,12]},
    'molecular-melting': {traps:[11]}
  },
  p2: {
    'parallel-circuits': {traps:[2,3,4,10]},
    'current-potential-difference': {traps:[1,6,7,8,11]},
    'national-grid': {traps:[9]}
  }
};
// These lessons have their own written Learn page, so no question in them is matched to a shared lesson.
// The shared lesson still links to their question sets at its end.
const endLinksOnly = {'ionic-conduction':['ionic2','ioniccmp'], 'molecular-melting':['covalent'], 'parallel-circuits':['current','series'], 'current-potential-difference':['resistance','series','components'], 'national-grid':['power','grid']};
// A lesson with its own written Learn page: the topic row, the Learn tab and Reteach open that page.
async function writtenLesson(page,base,topic,set,title){
 await page.goto(base+'/gcse/#topic-'+topic);
 assert.match(await page.locator(`[data-lesson="${topic}-${set}"] a.hub-row-title`).getAttribute('href'),new RegExp('generic=1&topic='+topic+'-'+set+'&'));
 await page.goto(base+'/gcse/#lesson-'+topic+'-'+set);
 const lessonLearn=page.locator('#lesson-learn');await lessonLearn.waitFor();
 assert.equal(await lessonLearn.getAttribute('aria-label'),'Reteach: '+title);
 assert.equal(await page.locator('#question-learn').count(),0,set+': no question is matched to a shared lesson');
 await lessonLearn.press('Enter');
 await page.frameLocator('#gcse-learn-dialog iframe').getByRole('heading',{name:title,exact:true}).waitFor();
 await page.getByRole('button',{name:'Return to question',exact:true}).press('Enter');
 await page.locator('#gcse-learn-dialog').waitFor({state:'detached'});
}
const {server, base} = await servePublic();
let browser;
try {
  browser = await chromium.launch({headless:true, ...(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {})});
  const context = await browser.newContext({viewport:{width:360,height:800},hasTouch:true,reducedMotion:'reduce'});
  await context.route(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//, route => route.abort());
  await context.addInitScript(() => { window.name = 'kstest'; });
  const page = await context.newPage();
  const state = expression => page.evaluate(code => window.__k.ev(code), expression);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const learn = page.locator('#question-learn');
  const dialog = page.locator('#gcse-learn-dialog');
  const close = dialog.getByRole('button',{name:'Return to question',exact:true});
  const frame = dialog.frameLocator('iframe');
  for (const [topic, lessons] of Object.entries(audit)) {
    await page.goto(base + '/gcse/#topic-' + topic);
    const actual = await state(`DATA.${topic}.concepts.flatMap(c=>c.qs.flatMap((q,i)=>{
      if(q.t==='gen') return [];
      const target=questionLearnPair('${topic}',c.id,q,q);
      return target ? [[target.id,c.id,i+1]] : [];
    }))`);
    const expected = [];
    for (const [lesson, sets] of Object.entries(lessons)) {
      const lessonPath = '/science-catch-up/lesson/?topic=' + lesson + (topic === 'p2' ? '&year=10' : '');
      for (const [set, positions] of Object.entries(sets)) {
        expected.push(...positions.map(i => [lesson,set,i]));
        if (set !== 'traps') {
          assert.equal(await page.locator(`a[href="${lessonPath}&from=gcse&revise=${set}"]`).count(), 1);
        } else {
          const extra = page.locator('.topic-more-practice').filter({hasText: 'Exam technique'});
          assert.equal(await extra.locator(`a[href="#lesson-${topic}-traps"]`).count(), 1);
          assert.equal(await page.locator(`a[href="${lessonPath}&from=gcse&revise=traps"]`).count(), 0);
        }
      }
      const tab = await context.newPage();
      await tab.goto(base + lessonPath + '&route=revise');
      await tab.locator('.school-b1-routes').waitFor();
      assert.equal(await tab.locator('.school-breadcrumb').getAttribute('href'), '/science-catch-up/?year='+(topic==='p2'?'10':'9'));
      assert.deepEqual(await tab.locator('.school-b1-routes a').evaluateAll(nodes=>nodes.map(a=>a.hash).sort()),
        [...Object.keys(sets).filter(set=>set!=='traps'),...(endLinksOnly[lesson]||[])].map(set=>'#lesson-'+topic+'-'+set).sort());
      if (lesson === 'current-potential-difference') {
        await tab.getByRole('navigation',{name:'Learning routes',exact:true}).getByRole('link',{name:'Challenge',exact:true}).click();
        await tab.waitForURL('**/gcse/#practical-16?route=challenge');
        await tab.locator('a[href="/gcse/practicals/#current-potential-difference"]').click();
        await tab.locator('h2#current-potential-difference').waitFor();
      }
      await tab.close();
    }
    assert.deepEqual(actual.sort(), expected.sort());
  }
  async function reach(topic,set,position) {
    await page.goto(base + '/gcse/#lesson-' + topic + '-' + set);
    const index = await state(`L.queue.indexOf(L.c.qs[${position-1}])`);
    assert(index >= 0, 'Question is available for this tier');
    await state(`L.i=${index};showQ()`);
  }
  for (const mode of ['touch','keyboard']) {
    const activate = el => mode === 'touch' ? el.tap() : el.press('Enter');
    const tier = mode === 'touch' ? 'F' : 'FH';
    await page.goto(base+'/gcse/');
    await page.locator('#gear > summary').press('Enter');
    await page.getByRole('radio',{name:tier==='F'?'Foundation only':'Higher',exact:true}).check();
    await page.keyboard.press('Escape');
    for (const [topic,set,position,prompt,lesson,input,value] of [
      ['p2','traps',7,'A resistor has a potential difference of 2 V','The current–potential difference practical','#numin','20']
    ]) {
      await reach(topic,set,position);
      const legend = page.locator('#qf legend');
      const before = await legend.innerText();
      assert(before.includes(prompt));
      const response = page.locator(input);
      if(mode==='touch') await response.tap();
      else await response.focus();
      await response.fill("");
      await response.pressSequentially(value);
      const checked = input === '#numin';
      if (checked) await activate(page.locator('#act'));
      const fb = page.locator('#fb');
      const feedback = checked ? await fb.innerText() : '';
      if (checked) assert.match(feedback,/20\s*Ω/);
      await activate(learn);
      await frame.getByRole('heading',{name:lesson,exact:true}).waitFor();
      await activate(close);
      await dialog.waitFor({state:'detached'});
      assert.equal(await state('L.tier'),tier);
      assert.equal(await legend.innerText(),before);
      assert.equal(await response.inputValue(),value);
      if(checked) assert.equal(await fb.innerText(),feedback);
      else assert(await fb.isHidden());
      assert(await learn.evaluate(el=>el===document.activeElement));
    }
  }
  // Force each generator branch, then inspect the rendered prompt and destination.
  for (const [set,position,easy,random,prompt,destination] of [
    ['resistance',12,false,0.25,/Calculate its resistance/,null],
    ['resistance',12,false,0.75,/Calculate the current through it/,null],
    ['resistance',12,true,0.25,/Calculate the potential difference/,null],
    ['resistance',2,false,0.25,/Calculate the potential difference/,null]
  ]) {
    await reach('p2',set,position);
    await state(`(() => {
      const previousRandom=Math.random, previousEasy=EASY;
      try { EASY=${easy}; Math.random=()=>${random}; showQ(); }
      finally { Math.random=previousRandom; EASY=previousEasy; }
    })()`);
    assert.match(await page.locator('#qf legend').innerText(),prompt);
    if (destination) {
      await learn.press('Enter');
      const src = new URL(await dialog.locator('iframe').getAttribute('src'),base);
      assert.equal(src.searchParams.get('topic'),destination);
      assert.equal(src.searchParams.get('year'),'10');
      await close.press('Enter');
      await dialog.waitFor({state:'detached'});
    } else assert.equal(await learn.count(),0);
  }
  await writtenLesson(page,base,'c2','covalent','Covalent bonding and small molecules (part 1)');
  await writtenLesson(page,base,'p2','resistance','Potential difference and resistance');
  await writtenLesson(page,base,'p2','components','Resistors and I–V characteristics');
  await writtenLesson(page,base,'p2','series','Series and parallel circuits');
  await writtenLesson(page,base,'c2','ionic2','Ionic bonding (part 2)');
  await writtenLesson(page,base,'c2','ioniccmp','Properties of ionic compounds');
  await writtenLesson(page,base,'p2','power','Power and energy transfer');
  await writtenLesson(page,base,'p2','mains','Mains electricity');
  await writtenLesson(page,base,'p2','grid','The National Grid');
  await writtenLesson(page,base,'p2','current','Circuits, charge, and current');
  assert.deepEqual(errors,[]);
} finally {
  await browser?.close();
  server.close();
}
console.log('C2/P2 reviewed destinations, generated equations and phone returns passed.');
