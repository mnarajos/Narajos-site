import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';
import {findQuestion} from './alevel-pairs-route-checks.mjs';

// The answer families retain their two fixed variants and exact keys. The
// interactive lesson chooses between alternatives, so inspect both source
// variants and also answer a selected variant of each family in the real app.
const html=readFileSync('public/alevel/index.html','utf8');
const section=html.slice(html.indexOf('{id:"mitindex"'),html.indexOf('{id:"membrane"'));
const fixed=section.split('\n').filter(line=>/"alt":"a2-mitindex-(?:7|11)"/.test(line)).map(line=>JSON.parse(line.trim().replace(/,$/,'')));
assert.equal(fixed.length,4,'both variants of each fixed family remain');
assert.deepEqual(fixed.filter(q=>q.alt==='a2-mitindex-7').map(q=>q.a).sort((a,b)=>a-b),[3,6]);
assert.deepEqual(fixed.filter(q=>q.alt==='a2-mitindex-11').map(q=>q.a).sort((a,b)=>a-b),[12,18]);
for(const q of fixed){
  assert.equal(q.unit,'hours');
  assert.match(q.q,/representative sample of cycling/i);
  assert.match(q.q,/similar \d+-hour cycle lengths/i);
  assert.match(q.q,/approximately uniformly distributed positions within the cycle/i);
  assert.match(q.q,/estimate/i);
  assert.match(q.why,/under these assumptions/i);
}

const {server,base}=await servePublic();
const systemChromium=!existsSync(chromium.executablePath())&&existsSync('/usr/bin/chromium');
const browser=await chromium.launch({headless:true,...(systemChromium?{executablePath:'/usr/bin/chromium'}:{})});
const errors=[];
try {
  for(const width of [320,1280]){
    const page=await browser.newPage({viewport:{width,height:850},reducedMotion:'reduce'});
    page.on('pageerror',error=>errors.push(error.message));
    await page.addInitScript(()=>{window.name='kstest';});
    try {
      await page.goto(base+'/alevel/#catchup-a2-mitindex');
      const figure=page.locator('figure').filter({hasText:'Relating a sample to the cell cycle'});
      await figure.waitFor();
      const alternative=await figure.getByRole('img').getAttribute('aria-label');
      assert.match(alternative,/cycling with similar cycle lengths.*approximately uniformly distributed positions/is);
      assert.match(alternative,/not an experimental observation/i);
      assert.match(await figure.locator('figcaption').innerText(),/representative sample of cycling cells with similar cycle lengths and roughly uniform positions.*fraction in mitosis.*estimate/is);
      // The assumptions sentence is taught in its own Learn step.
      const assumption=/representative sample of cycling cells with similar cycle lengths and approximately uniformly distributed positions/i;
      await page.getByRole('button',{name:'Start step by step'}).click();
      for(let i=0;i<10&&!assumption.test(await page.locator('main').innerText());i++) await page.getByRole('button',{name:'Next step',exact:true}).click();
      assert.match(await page.locator('main').innerText(),assumption);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
      await figure.scrollIntoViewIfNeeded();await page.screenshot({path:`/tmp/mitotic-assumptions-figure-${width}.png`,fullPage:true});

      // Exercise every input combination of the generator, not only a
      // convenient random sample. Restore Math.random before other tests.
      const generated=await page.evaluate(()=>{
        const sizes=[50,80,100,120,150,200,250,300,400],fractions=[0.1,0.12,0.15,0.2,0.25,0.3],cycles=[12,16,20,24],all=[];
        const random=Math.random;
        try {
          for(let i=0;i<sizes.length;i++)for(let j=0;j<fractions.length;j++)for(let k=0;k<cycles.length;k++){
            let step=0;const samples=[(i+.5)/sizes.length,(j+.5)/fractions.length,(k+.5)/cycles.length];
            Math.random=()=>samples[(step++)%samples.length];
            const q=window.__k.gq('mitidx',true);
            const fraction=Math.round(Math.round(sizes[i]*fractions[j])/sizes[i]*1000)/1000;
            all.push({q,fraction,cycle:cycles[k]});
          }
        } finally {Math.random=random;}
        return all;
      });
      assert.equal(generated.length,216);
      for(const {q,fraction,cycle} of generated){
        const match=/mitotic index is ([\d.]+)\. Assume similar (\d+)-hour/.exec(q.q);
        assert(match,`generated premise: ${q.q}`);
        assert.match(q.q,/representative sample of cycling.*approximately uniformly distributed positions/is);
        assert.equal(Number(match[1]),fraction);
        assert.equal(Number(match[2]),cycle);
        assert.equal(q.a,Math.round(fraction*cycle*60));
        assert.equal(q.unit,'minutes');
        assert.match(q.why,/under these assumptions/i);
      }
      const plain=await page.evaluate(()=>window.__k.gq('mitidx',false));
      assert.match(plain.q,/calculate the mitotic index/i);
      assert.equal(plain.unit,'');

      for(const alt of ['a2-mitindex-7','a2-mitindex-11']){
        const candidates=fixed.filter(q=>q.alt===alt);
        const target=page.locator('#qf legend').filter({hasText:alt==='a2-mitindex-7'?/mitotic index is (0\.15|0\.25)/:/480 were in interphase|360 were in interphase/});
        await findQuestion(page,base+'/alevel/#lesson-a2-mitindex',target);
        const question=await target.innerText();
        assert.match(question,/approximately uniformly distributed positions/i);
        const item=candidates.find(q=>question.includes(q.q));
        assert(item,`selected ${alt} is a known original variant`);
        await page.locator('#numin').focus();await page.keyboard.type(String(item.a));
        await page.locator('#act').focus();await page.keyboard.press('Enter');
        await page.locator('#fb').waitFor({state:'visible'});
        assert.equal(await page.locator('#fb [data-learning-feedback="correct"]').count(),1,'the numeric key is accepted with shared praise');
        assert.match(await page.locator('#fb').innerText(),/under these assumptions/i);
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
        await page.screenshot({path:`/tmp/mitotic-assumptions-${alt}-${width}.png`,fullPage:true});
      }
    } finally {await page.close();}
  }
  assert.deepEqual(errors,[],'no browser errors');
  console.log('Mitotic-index assumptions: fixed and generated variants, arithmetic/units, accessible figure and keyboard at 320/1280px passed.');
} finally {await browser.close();await new Promise(resolve=>server.close(resolve));}
