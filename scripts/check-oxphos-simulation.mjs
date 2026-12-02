import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server, base} = await servePublic();
const browser = await chromium.launch({headless:true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? {executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH} : {})});
try {
  for (const width of [1280, 320]) {
    const page = await browser.newPage({viewport:{width,height:800}});
    const errors=[];
    page.on('pageerror', e=>errors.push(e.message));
    await page.goto(base+'/teaching/simulations/bioenergetics/');
    await page.locator('[data-top="aerobic"]').focus();
    await page.keyboard.press('Enter');
    const tab=page.getByRole('button',{name:'Oxidative phosphorylation',exact:true});
    await tab.focus();
    await page.keyboard.press('Enter');
    assert.equal(await tab.getAttribute('aria-pressed'),'true');
    assert.match(await page.locator('#facts').innerText(),/II does not/);
    const model = await page.evaluate(() => {
      const priorRandom=Math.random;
      try {
        S.sub='oxphos'; S.playing=false; S.noO2=false; S.cyanide=false; S.speed=1;
        function trial(from) {
          resetChemi('oxphos'); const c=chemiOf();
          Math.random=()=>from===0?0:0.99;
          firePhotolysis();
          const donor=c.donorEv[0];
          const origin={kind:donor.kind, at:donor.at, phase:donor.phase};
          let electrons=[], seen=new Set();
          for(let i=0;i<160;i++) {
            updateChemi(.05);
            for(const e of c.electrons) {electrons.push(e); e.pumped.forEach((v,j)=>{if(v)seen.add(j)});}
          }
          return {origin, pumped:[...seen].sort(), oxidised:c.totals.byp, electronSources:[...new Set(electrons.map(e=>e.from))]};
        }
        const nad=trial(0), fad=trial(1);
        resetChemi('oxphos'); S.playing=true; Math.random=()=>0.2;
        for(let i=0;i<2400;i++)updateChemi(.05);
        const running={atp:chemiOf().totals.atp, water:chemiOf().totals.term};
        S.playing=false; S.noO2=true; const c=chemiOf(); const count=c.totals.byp;
        firePhotolysis(); for(let i=0;i<100;i++)updateChemi(.05);
        const noOxygen={oxidised:c.totals.byp-count, blocked:chemiBlocked(CH_CFG.oxphos)};
        S.noO2=false; S.cyanide=true; const before=c.totals.byp;
        firePhotolysis(); for(let i=0;i<100;i++)updateChemi(.05);
        const cyanide={oxidised:c.totals.byp-before, blocked:chemiBlocked(CH_CFG.oxphos)};
        S.sub='ldr'; S.dark=false; S.playing=true; S.lightI=1;
        resetChemi('ldr');
        for(let i=0;i<2400;i++) updateChemi(.05);
        const light={oxygen:chemiOf().totals.byp, reducedNadp:chemiOf().totals.term};
        return {nad,fad,running,noOxygen,cyanide,light,lightThreshold:CH_CFG.ldr.needE};
      } finally {Math.random=priorRandom;}
    });
    assert.deepEqual(model.nad.origin,{kind:'reduced NAD',at:0,phase:'approach'});
    assert.deepEqual(model.fad.origin,{kind:'reduced FAD',at:1,phase:'dock'});
    assert.deepEqual(model.nad.pumped,[0,1,2]);
    assert.deepEqual(model.fad.pumped,[1,2]);
    assert.deepEqual(model.nad.electronSources,[0]);
    assert.deepEqual(model.fad.electronSources,[1]);
    assert.equal(model.nad.oxidised,1);
    assert.equal(model.fad.oxidised,1);
    assert.ok(model.running.atp>0,'ATP synthase should form ATP when electrons build a gradient');
    assert.ok(model.running.water>0,'oxygen should accept electrons and form water');
    assert.deepEqual(model.noOxygen,{oxidised:0,blocked:true});
    assert.deepEqual(model.cyanide,{oxidised:0,blocked:true});
    assert.equal(model.lightThreshold,2);
    assert.ok(model.light.oxygen>0 && model.light.reducedNadp>0,'the shared light-dependent reaction should still produce oxygen and reduced NADP');
    await page.reload();
    await page.locator('[data-top="aerobic"]').click(); await tab.click();
    await page.evaluate(()=>{const random=Math.random; Math.random=()=>0.99; firePhotolysis(); Math.random=random;});
    await page.waitForTimeout(100);
    await page.locator('#viz').screenshot({path:`/tmp/narajos-oxphos-diagram-${width}.png`});
    await page.locator('#btn-run').focus(); await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(()=>S.playing),true);
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(()=>S.playing),false);
    await page.locator('#btn-noo2').focus(); await page.keyboard.press('Enter');
    assert.match(await page.locator('#btn-noo2').innerText(),/Restore oxygen/);
    await page.locator('#btn-noo2').click();
    await page.locator('#btn-cn').focus(); await page.keyboard.press('Enter');
    assert.match(await page.locator('#btn-cn').innerText(),/Remove cyanide/);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3));
    assert.deepEqual(errors,[]);
    await page.screenshot({path:`/tmp/narajos-oxphos-${width}.png`});
    await page.close();
    console.log(`Oxidative phosphorylation ${width}px passed`);
  }
} finally {await browser.close();server.close();}
