import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server,base}=await servePublic();let browser;
try {
  const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
  browser=await chromium.launch({headless:true,...(systemChromium?{executablePath:'/usr/bin/chromium'}:{})});
  for(const width of [320,768,1280]) {
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.addInitScript(()=>{window.name='kstest';});await page.goto(base+'/gcse/',{waitUntil:'domcontentloaded'});
    // Every both-or-one question is checked. The three with corrected science are found by their items, so adding a question does not move them.
    const total=await page.evaluate(()=>window.__k.ev(`var n=0;Object.keys(DATA).forEach(t=>(DATA[t].concepts||[]).forEach(c=>(c.qs||[]).forEach(q=>{if(q.venn)n++;})));n`));
    assert.ok(total>=11,'expected at least 11 both-or-one questions, got '+total);
    const corrected=new Set();
    for(let i=0;i<total;i++) {
      const q=await page.evaluate(i=>window.__k.ev(`var found=[];Object.keys(DATA).forEach(t=>(DATA[t].concepts||[]).forEach(c=>(c.qs||[]).forEach(q=>{if(q.venn)found.push([t,c,q])})));var [t,c,q]=found[${i}];startLesson(t,c);L.queue=[q,DATA.b1.byId.cells.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase='q';showQ();L.cur.q`),i);
      if(q.venn&&q.items.some(it=>it[0].includes('genetically different'))) {
        corrected.add('meiosis');
        assert.ok(q.why.includes('usually genetically different'));
        assert.ok(q.items.some(it=>it[0]==='New cells are usually genetically different'&&it[1]===2));
        assert.ok((await page.evaluate(()=>window.__k.ev('DATA.b6.byId.meiosis.key[1]'))).includes('usually <b>genetically different</b>'));
      }
      if(q.items.some(it=>it[0].includes('lowers total resistance'))) {
        corrected.add('resistance');
        assert.deepEqual(q.items.find(it=>it[0].includes('lowers total resistance')),['Adding another path for current lowers total resistance',2]);
        assert.ok(q.why.includes('adding another path for current lowers the total resistance'));
      }
      if(q.items.some(it=>it[0].includes('stopped by a few mm of aluminium'))) {
        corrected.add('radiation');
        assert.deepEqual(q.items.find(it=>it[0].includes('aluminium')),['Passes through paper; stopped by a few mm of aluminium',2]);
        assert.ok(q.items.some(it=>it[0]==='Stopped by a sheet of paper'&&it[1]===0));
      }
      assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'static');
      const initial=await page.locator('svg.venn').getAttribute('aria-label');
      assert.ok(initial.includes(q.venn[0])&&initial.includes(q.venn[1]));
      assert.ok(!initial.includes(q.items[0][0]));
      for(let j=0;j<q.items.length;j++) {
        const radio=page.locator(`li.srow[data-i="${j}"] input[value="${q.items[j][1]}"]`);
        await radio.focus();await page.keyboard.press('Space');assert.ok(await radio.isChecked());
      }
      await page.locator('#act').focus();await page.keyboard.press('Enter');
      assert.ok((await page.locator('#fb').innerText()).includes('Correct'));
      const alt=await page.locator('svg.venn').getAttribute('aria-label');
      for(let group=0;group<3;group++) {
        const key=group===0?q.venn[0]+' only: ':group===1?'Both: ':q.venn[1]+' only: ';
        const items=q.items.filter(it=>it[1]===group).map(it=>it[0]);
        assert.ok(alt.includes(key+(items.join(', ')||'none')),q.q+': '+key);
      }
    }
    assert.deepEqual([...corrected].sort(),['meiosis','radiation','resistance']);
    await page.evaluate(()=>window.__k.ev(`var c=DATA.b1.byId.cells;startLesson("b1",c);L.queue=[c.qs[0],c.qs[1]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase="q";showQ()`));
    assert.equal(await page.locator('#qf > .actions').evaluate(e=>getComputedStyle(e).position),'sticky');
    assert.deepEqual(errors,[]);await page.close();
  }
  console.log('GCSE Venn sorting controls, keyboard feedback and completed alternatives passed.');
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
