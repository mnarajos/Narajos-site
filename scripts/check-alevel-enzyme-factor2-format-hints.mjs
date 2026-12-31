import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium')
  ? { executablePath: '/usr/bin/chromium' } : {});
try {
  for (const width of [320, 1280]) for (const index of [3,8,10,11]) {
    const p = await browser.newPage({ viewport: { width, height: 900 } });
    await p.route('**/alevel/', async route => {
      const response = await route.fetch();
      let html = await response.text();
      const marker = 'if(window.name==="kstest")window.__k=';
      assert(html.includes(marker));
      html = html.replace(marker, `window.__lipidFormatAudit=()=>{const c=DATA.a1.byId.enzfactors2;startLesson('a1',c);L.queue=[c.qs[${index}],DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();return L.cur.q;};window.__lipidDraft=()=>{const q=L.cur.q,all=s=>[...document.querySelectorAll(s)];if(q.t==='tap')return all('#qf .tgt').map(e=>[e.dataset.k,e.textContent,e.classList.contains('full'),e.classList.contains('sel'),e.getAttribute('aria-pressed')]);if(q.t==='order')return all('.oitem .otext').map(e=>e.textContent);if(q.t==='table')return all('#qf select').map(e=>e.value);if(q.t==='match')return all('#qf select').map(e=>e.value);if(q.t==='sort')return all('#qf input:checked').map(e=>[e.name,e.value]);if(q.t==='cloze')return all('.gap').map(e=>e.value);if(q.t==='short')return document.querySelector('#sa').value;if(q.t==='pick')return document.querySelector('.tok.sel')?.dataset.w;if(q.t==='pairs')return L.cur.pm;};` + marker);
      await route.fulfill({ response, body: html });
    });
    await p.addInitScript(() => window.name = 'kstest');
    // Hint wording is under test here, not the 10 s wait: switch the wait off (see hintWait in the app).
    await p.addInitScript(() => window.__hintWaitOff = true);
    await p.clock.install();
    await p.goto(`${base}/alevel/#lesson-a1-enzfactors2`);
    const q = await p.evaluate(() => window.__lipidFormatAudit());
    if (q.t === 'tap' && q.mode === 'spot') await p.locator('.tgt[data-k="0"]').press('Space');
    else if (q.t === 'tap') {
      await p.locator('.chip[data-l="0"]').press('Space');
      await p.locator('.tgt[data-k="0"]').press('Space');
    } else if(q.t==='match')await p.locator('#m0').selectOption('2');
    else if(q.t==='order')await p.locator('.mv[data-d="1"]').first().press('Enter');
    else if(q.t==='table'){const values=await p.locator('#qf select').first().locator('option').evaluateAll(es=>es.map(e=>e.value).filter(Boolean));await p.locator('#qf select').first().selectOption(values.at(-1));}
    else if (q.t === 'sort') await p.locator('input[name="s0"][value="1"]').press('Space');
    else if(q.t==='cloze'){const values=await p.locator('.gap').first().locator('option').evaluateAll(es=>es.map(e=>e.value).filter(Boolean));await p.locator('.gap').first().focus();await p.keyboard.press('End');assert.equal(await p.locator('.gap').first().inputValue(),values.at(-1));}
    else if (q.t === 'short') await p.locator('#sa').fill('Plot the amount of product against time.');
    else if (q.t === 'pick') await p.locator('.tok').first().press('Enter');
    else if (q.t === 'pairs') {
      await p.locator('.ptile[data-l="2"]').press('Space');
      await p.locator('.ptile[data-r="2"]').press('Space');
    }
    const snapshot = () => p.evaluate(() => JSON.stringify(window.__lipidDraft()));
    const original = await snapshot(), hints = [];
    for (let i = 0; i < 8 && await p.locator('#hint').isVisible(); i++) {
      await p.clock.fastForward(10001);
      await p.locator('#hint').press('Enter');
      hints.push(await p.locator('#hintbox').innerText());
      assert.equal(await snapshot(), original);
    }
    assert(hints[0].includes(q.hintPrompt));assert(!/___|Memory cue:|Key words you could use:/.test(hints.join(' ')));
    console.log(JSON.stringify({ width, index, type: q.t, hints }));
    const hintHTML = await p.locator('#hintbox').innerHTML();
    await p.locator('.q-reteach').press('Enter');
    await p.getByRole('link', { name: 'Return to your question', exact: true }).first().press('Enter');
    await p.locator('#qf').waitFor();
    await p.waitForFunction(original => JSON.stringify(window.__lipidDraft()) === original, original);
    assert.equal(await p.locator('#hintbox').innerHTML(), hintHTML);
    if (q.t === 'tap' && q.mode === 'spot') await p.locator(`.tgt[data-k="${q.a}"]`).press('Space');
    else if (q.t === 'tap') for (let i = 1; i < q.labels.length; i++) {
      await p.locator(`.chip[data-l="${i}"]`).press('Space');
      await p.locator(`.tgt[data-k="${i}"]`).press('Space');
    } else if(q.t==='match')for(let i=0;i<q.pairs.length;i++)await p.locator('#m'+i).selectOption(String(i));
    else if(q.t==='order')for(const [i,item]of q.items.entries())while((await p.locator('.oitem .otext').allTextContents()).indexOf(item)>i)await p.getByRole('button',{name:'Move up: '+item,exact:true}).press('Enter');
    else if(q.t==='table'){const answers=q.rows.flatMap(row=>row.flatMap(cell=>[...String(cell).matchAll(/\{([^}|]+)[^}]*\}/g)].map(m=>m[1])));for(const [i,answer]of answers.entries())await p.locator('#qf select').nth(i).selectOption(answer);}
    else if (q.t === 'sort') for (const [i, item] of q.items.entries()) await p.locator(`input[name="s${i}"][value="${item[1]}"]`).press('Space');
    else if (q.t === 'cloze') for (const [i, m] of [...q.text.matchAll(/\{([^}|]+)[^}]*\}/g)].entries()) await p.locator('.gap').nth(i).selectOption(m[1]);
    else if (q.t === 'pick') await p.locator(`.tok[data-w="${q.asks[0][1].toLowerCase()}"]`).first().press('Enter');
    else if (q.t === 'pairs') for (let i = 0; i < q.pairs.length; i++) if (i !== 2) {
      await p.locator(`.ptile[data-l="${i}"]`).press('Space');
      await p.locator(`.ptile[data-r="${i}"]`).press('Space');
    }
    if (q.t === 'pairs') await p.clock.fastForward(400);
    else await p.locator('#act').press('Enter');
    if (q.t === 'short') {
      assert(await p.locator('#ms').getByRole('heading', { name: 'Compare your answer with the model points' }).isVisible());
      assert.equal(await p.locator('#ms label.opt').count(), 4);
      await p.locator('#ms input[name="mk"]').first().press('Space');
      await p.locator('#act').press('Enter');
      const feedback = await p.locator('#fb').innerText();
      assert.match(feedback, /Written response self-reviewed/);
      assert.match(feedback, /1 of 4 model points/);
      assert.doesNotMatch(feedback, /Correct!/);
    } else assert(await p.locator('#fb.good').isVisible());
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2));
    console.log(JSON.stringify({ width, index, retainedAndCompleted: true }));
    await p.close();
  }
} finally {
  await browser.close();
  server.close();
}
