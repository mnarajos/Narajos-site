import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server, base} = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
try {
  for (const width of [320, 1280]) {
    const page = await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    // Expose only a test fixture; the real question renderer and data remain unchanged.
    await page.route('**/alevel/', async route => {
      const response = await route.fetch();
      const html = (await response.text()).replace('if(window.name==="kstest")window.__k=',
        'if(window.name==="kstest")window.__auditShow=(c,f,i=0)=>{const cc=DATA.a1.byId[c];startLesson("a1",cc);L.queue=[cc.qs.filter(q=>q.fig===f)[i],DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase="q";showQ()};if(window.name==="kstest")window.__k=');
      await route.fulfill({response,body:html});
    });
    await page.addInitScript(() => { window.name = 'kstest'; });
    await page.goto(base + '/alevel/');
    async function load(concept, fig, index = 0) {
      await page.evaluate(([c,f,i]) => window.__auditShow(c,f,i),[concept,fig,index]);
      return page.locator('svg[role="img"]').last();
    }
    let svg = await load('lipids','triglyc');
    let alt = await svg.getAttribute('aria-label');
    assert.doesNotMatch(alt, /glycerol|ester bond|fatty acid/i);
    assert.match(alt, /Numbered leaders 1, 2 and 3/);
    for (const [i,name] of ['glycerol','ester bond','fatty acid'].entries()) {
      await page.getByRole('button',{name,exact:true}).click();
      await page.getByRole('button',{name:`Position ${i+1}: empty`}).click();
    }
    await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    svg = await load('proteins','aminoAcid');
    alt = await svg.getAttribute('aria-label');
    assert.doesNotMatch(alt, /amine group|carboxyl group|R group/i);
    assert.match(alt, /Numbered leaders 1, 2 and 3/);
    for (const [i,name] of ['amine group','carboxyl group','R group'].entries()) {
      await page.getByRole('button',{name,exact:true}).click();
      await page.getByRole('button',{name:`Position ${i+1}: empty`}).click();
    }
    await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    svg = await load('lipids','triglycS');
    assert.match(await svg.getAttribute('aria-label'), /Positions 1, 2 and 3 mark the top, middle and bottom/);
    await page.getByRole('button',{name:'Middle fatty acid chain'}).click();
    await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    svg = await load('proteins','dipeptide');
    assert.match(await svg.getAttribute('aria-label'), /Numbered circles 1 to 4 sit beside, in turn above and below, the four successive bonds/);
    await page.getByRole('button',{name:'Bond between the C=O carbon and the N'}).click();
    await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    svg = await load('nucleic','nucleotide');
    alt = await svg.getAttribute('aria-label');
    assert.match(alt, /Numbered leaders 1, 2 and 3 point to the circle, ring and rectangle/);
    async function assertNucleotideTargetsClear() {
      const collisions = await page.locator('#qf').evaluate(f => {
        const shapes = [...f.querySelectorAll('svg .f-p,svg .f-cyto,svg .f-n')];
        return [...f.querySelectorAll('.tgt')].flatMap((target, i) => {
          const t = target.getBoundingClientRect();
          return shapes.filter(shape => {
            const s = shape.getBoundingClientRect();
            return t.left < s.right && t.right > s.left && t.top < s.bottom && t.bottom > s.top;
          }).map(shape => [i + 1, shape.tagName]);
        });
      });
      assert.deepEqual(collisions, [], 'Nucleotide targets must leave its three components visible');
    }
    await assertNucleotideTargetsClear();
    assert.doesNotMatch(alt, /phosphate|sugar|base/i);
    for (const [i,name] of ['phosphate group','pentose sugar','organic base'].entries()) {
      await page.getByRole('button',{name,exact:true}).click();
      await page.getByRole('button',{name:`Position ${i+1}: empty`}).click();
    }
    await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    await assertNucleotideTargetsClear();
    for (const [index, position] of [[0,1],[1,2]]) {
      svg = await load('nucleic','dnaLadder',index);
      alt = await svg.getAttribute('aria-label');
      assert.match(alt, /Position 1 marks the link/);
      assert.match(alt, /position 2 marks the dashes/);
      assert.doesNotMatch(alt, /phosphodiester|hydrogen bonds/i);
      await page.getByRole('button',{name:position===1?'Bond between a phosphate and a sugar on the left strand':'Dashed lines between G and C',exact:true}).click();
      await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    }
    svg = await load('enzfactors','inhibGraph');
    alt = await svg.getAttribute('aria-label');
    assert.doesNotMatch(alt, /no inhibitor|same maximum/i);
    assert.match(alt, /Line B rises more slowly and reaches 86/);
    svg = await load('atp','atpFig');
    alt = await svg.getAttribute('aria-label');
    assert.match(alt, /Numbered leaders 1, 2 and 3/);
    assert.doesNotMatch(alt, /adenine|ribose|phosphate/i);
    for (const [i,name] of ['adenine','ribose','phosphate group'].entries()) {
      await page.getByRole('button',{name,exact:true}).click();
      await page.getByRole('button',{name:`Position ${i+1}: empty`}).click();
    }
    await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    svg = await load('atp','atpS');
    assert.match(await svg.getAttribute('aria-label'), /Numbered circles 1, 2 and 3 sit beside/);
    await page.getByRole('button',{name:'Bond between the second and third phosphates'}).click();
    await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    for (const index of [0,1,2]) {
      svg = await load('replication','meselson',index);
      alt = await svg.getAttribute('aria-label');
      assert.doesNotMatch(alt, /hybrid/i);
      assert.match(alt, /Tube B has one band at the middle position/);
    }
    await page.close();
  }
  console.log('A-level biomolecule figure alternatives and answer checks passed.');
} finally {
  await browser.close();
  server.close();
}
