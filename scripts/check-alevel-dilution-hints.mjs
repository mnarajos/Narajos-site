import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const cases = [
  { id: 'lesson-serial', kind: 'serial', lesson: true },
  { id: 'skill-serial-easy', kind: 'serial', level: 2 },
  { id: 'skill-serial-direct', kind: 'serial', level: 3 },
  { id: 'skill-stock-easy', kind: 'stock', level: 4 },
  { id: 'skill-water-easy', kind: 'water', level: 4 },
  { id: 'skill-stock-direct', kind: 'stock', level: 5 },
  { id: 'skill-water-direct', kind: 'water', level: 5 },
].filter(c=>!process.env.DIL_CASE||c.id===process.env.DIL_CASE);
const { server, base } = await servePublic({supportWait:true});
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium')
  ? { executablePath: '/usr/bin/chromium' } : {});
try {
  for (const width of [320, 1280]) for (const c of cases) {
    const p = await browser.newPage({ viewport: { width, height: 900 } });
    await p.route('**/alevel/', async route => {
      const response = await route.fetch();
      let html = await response.text();
      const marker = 'if(window.name==="kstest")window.__k=';
      assert(html.includes(marker));
      const pattern = c.kind === 'serial' ? 'tenfold serial' : c.kind === 'stock' ? 'What volume of stock' : 'What volume of distilled water';
      html = html.replace(marker, `window.__dilutionAudit=()=>{if(${!!c.lesson}){const bank=DATA.a1.byId.tests;startLesson('a1',bank);L.queue=[bank.qs[8],DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();}else{const sk=SKILLS.find(s=>s.id==='dil');startSlop(sk);L.lv=${c.level || 2};L.maxLv=L.lv;const factory=GEN.dil;GEN.dil=function(h){for(let n=0;n<200;n++){const q=factory(h);if(q.q.includes(${JSON.stringify(pattern)}))return q;}throw Error('Application not generated');};try{nextSlop();}finally{GEN.dil=factory;}}const q=L.cur.q;return {q:{t:q.t,q:q.q,a:q.a,opts:q.opts,unit:q.unit,hintPrompt:q.hintPrompt,methodHint:q.methodHint},rawGenerator:L.cur.q0&&L.cur.q0.g,skill:L.slop&&L.slop.id,level:L.lv};};` + marker);
      await route.fulfill({ response, body: html });
    });
    await p.addInitScript(() => window.name = 'kstest');
    // Hint wording is under test here, not the 10 s wait: switch the wait off (see hintWait in the app).
    await p.addInitScript(() => window.__hintWaitOff = true);
    await p.clock.install();
    await p.goto(`${base}/alevel/${c.lesson ? '#lesson-a1-tests' : '#practice-dil'}`);
    const model = await p.evaluate(() => window.__dilutionAudit());
    const { q } = model;
    let expected;
    if (c.kind === 'serial') {
      const m = q.q.match(/starting from a ([\d.]+).*after (\d+) dilution/);
      assert(m);
      expected = Number(m[1]) / 10 ** Number(m[2]);
    } else {
      const m = c.kind === 'stock'
        ? q.q.match(/needs ([\d.]+) cm³ of ([\d.]+).*stock solution is ([\d.]+) m?mol/)
        : q.q.match(/needs ([\d.]+) cm³ of ([\d.]+).*made from a ([\d.]+) m?mol/);
      assert(m);
      const stock = Number(m[1]) * Number(m[2]) / Number(m[3]);
      expected = c.kind === 'stock' ? stock : Number(m[1]) - stock;
    }
    assert(q.q.includes('mmol dm^-3'), 'Plausible millimolar concentrations used consistently');
    const answer = q.t === 'mcq' ? parseFloat(q.opts[q.a]) : q.a;
    assert(Math.abs(answer - expected) < 1e-9, 'Independent amount/volume arithmetic');
    if (c.lesson) assert.equal(model.rawGenerator, 'dil');
    else assert.equal(model.skill, 'dil');
    if (q.t === 'mcq') await p.locator('input[name="a"][value="1"]').press('Space');
    else await p.locator('#numin').fill('11');
    const draft = () => q.t === 'mcq' ? p.locator('input[name="a"]:checked').inputValue() : p.locator('#numin').inputValue();
    const original = await draft(), hints = [];
    if(c.lesson)assert(await p.locator('.q-reteach').isVisible());
    assert(await p.locator('#idk').isHidden());
    for (let i = 0; i < 8 && await p.locator('#hint').isVisible(); i++) {
      await p.clock.fastForward(10001);
      /* The page re-enables Hint on a timer. If the test's clock jump lands just short of that timer on a slow runner,
         the press does nothing. Step the clock on until the button is ready before pressing it. */
      for (let k = 0; k < 20 && await p.locator('#hint').isDisabled(); k++) await p.clock.runFor(250);
      await p.locator('#hint').press('Enter');
      if(i===0)assert(await p.locator('#idk').isHidden(), 'Answer not available at first Hint');
      /* Wait for this press to be drawn before reading the box. On a slow runner the box can still show the
         previous hint when it is read, which made the "Method:" assertion fail now and then. */
      const previousHint = hints.at(-1) || '';
      await p.waitForFunction(prev => {
        const box = document.querySelector('#hintbox');
        return box && box.innerText.trim() && box.innerText !== prev;
      }, previousHint, { timeout: 5000 });
      hints.push(await p.locator('#hintbox').innerText());
      assert(hints.at(-1).includes(q.hintPrompt));
      assert(!/Memory cue:|Which equation|___/.test(hints.at(-1)));
      if(c.kind==='serial')assert(!/stock|C₁V₁|simple dilution/.test(hints.at(-1)));
      if(c.kind!=='serial')assert(!/tenfold|divide by 10/.test(hints.at(-1)));
      assert.equal(await draft(), original);
    }
    assert.equal(hints.length,2);
    const normalizeHint = text => text.replace(/[.,;:]/g, " ").replace(/\s+/g, " ").trim();
    assert(normalizeHint(hints.at(-1)).includes(normalizeHint(q.methodHint)));
    if(c.kind==='water')assert(/Subtract this from the required final volume/.test(hints.at(-1)));
    await p.clock.fastForward(10001);
    const answerAfterWait=await p.locator('#idk').isVisible();
    if(q.t!=='mcq')assert(answerAfterWait);
    if(width===320)await p.screenshot({path:`/tmp/dilution-${c.id}-${width}.png`,fullPage:true});
    const hintHTML = await p.locator('#hintbox').innerHTML();
    console.log(JSON.stringify({ width, ...c, question: q.q, expected, hints, answerAfterWait, teachingTarget: await p.locator('.q-reteach').count() ? await p.locator('.q-reteach').getAttribute('href') : null }));
    const hasReteach=await p.locator('.q-reteach').count();
    if(hasReteach){
      await p.locator('.q-reteach').press('Enter');
      await p.getByRole('link', { name: 'Return to your question', exact: true }).first().press('Enter');
      await p.locator('#qf').waitFor();
      await p.waitForFunction(({ mcq, original }) => mcq ? document.querySelector('input[name="a"]:checked')?.value === original : document.querySelector('#numin')?.value === original, { mcq: q.t === 'mcq', original });
      assert.equal(await p.locator('#hintbox').innerHTML(), hintHTML);
    }else{
      assert(!c.lesson, 'Lesson Reteach remains available');
      const example=p.locator('details.worked.wx');
      assert(await example.count());
      if(!await example.evaluate(e=>e.open))await example.locator('summary').press('Enter');
      assert.equal(await draft(),original);
      assert.equal(await p.locator('#hintbox').innerHTML(),hintHTML);
      console.log(JSON.stringify({width,id:c.id,legacyMissingReteach:true,workedExample:await example.locator('p').first().innerText()}));
    }
    if (q.t === 'mcq') await p.locator(`input[name="a"][value="${q.a}"]`).press('Space');
    else await p.locator('#numin').fill(String(Math.round(expected * 1e9) / 1e9));
    await p.locator('#act').press('Enter');
    assert(await p.locator('#fb.good').isVisible());
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));
    console.log(JSON.stringify({ width, id: c.id, teachingReturnVerified:!!hasReteach, retainedAndCompleted: true }));
    await p.close();
  }
} finally {
  await browser.close();
  server.close();
}
