import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const {server, base} = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
try {
  for (const width of [320, 1280]) for (const colorScheme of ['light','dark']) {
    const page = await browser.newPage({viewport:{width,height:900},colorScheme,reducedMotion:'reduce'});
    await page.route('**/alevel/', async route => {
      const response = await route.fetch();
      const html = (await response.text()).replace('if(window.name==="kstest")window.__k=',
        'if(window.name==="kstest")window.__auditShow=(c,f,i=0)=>{const cc=DATA.a2.byId[c];startLesson("a2",cc);L.queue=[cc.qs.filter(q=>q.fig===f)[i],DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase="q";showQ()};if(window.name==="kstest")window.__k=');
      await route.fulfill({response,body:html});
    });
    await page.addInitScript(() => { window.name = 'kstest'; });
    await page.goto(base + '/alevel/');
    for (const [concept, fig, labels] of [
      ['euk','eukCell',['nucleolus','rough endoplasmic reticulum','Golgi apparatus','mitochondrion','lysosome','cell-surface membrane']],
      ['prok','prokA',['capsule','cell wall','flagellum','plasmid','circular DNA','ribosome']],
      ['membrane','fluidMosaic',['glycoprotein','channel protein','cholesterol','glycolipid','carrier protein','phospholipid']],
      ['humoral','antibodyFig',['antigen-binding site','variable region','constant region','disulfide bridge','light chain','heavy chain']],
      ['hiv','hivFig',['attachment protein','lipid envelope','capsid','RNA','reverse transcriptase']]
    ]) {
      await page.evaluate(([c,f]) => window.__auditShow(c,f),[concept,fig]);
      const svg = page.locator('svg[role="img"]').last();
      assert.match(await svg.getAttribute('aria-label'), /Positions 1 to [456] point, respectively/);
      if (fig === 'prokA') {
        const clarity = await svg.evaluate(root => {
          const luminance = colour => {
            const [r,g,b] = colour.match(/[\d.]+/g).slice(0,3).map(Number).map(v => {
              v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
            });
            return .2126*r + .7152*g + .0722*b;
          };
          const contrast = (a,b) => {
            const [low,high] = [luminance(a),luminance(b)].sort((x,y) => x-y);
            return (high+.05)/(low+.05);
          };
          const cytoplasm = getComputedStyle(root.querySelector('rect.f-cyto')).fill;
          const dna = [...root.querySelectorAll('.f-dna')];
          const ribosomes = [...root.querySelectorAll('circle:not([class])')];
          const membrane = root.querySelector('rect[fill="none"]') || [...root.querySelectorAll('rect')].find(n => getComputedStyle(n).fill === 'none');
          const boundary = contrast(getComputedStyle(membrane).stroke,cytoplasm);
          return {
            dna:dna.length, ribosomes:ribosomes.length, boundary,
            minDNA:Math.min(...dna.map(n => contrast(getComputedStyle(n).stroke,cytoplasm))),
            minRibosome:Math.min(...ribosomes.map(n => contrast(getComputedStyle(n).fill,cytoplasm)))
          };
        });
        assert.equal(clarity.dna,3);
        assert.equal(clarity.ribosomes,6);
        assert.ok(clarity.boundary >= 3 && clarity.minDNA >= 3 && clarity.minRibosome >= 3,
          `Prokaryotic features need contrast against cytoplasm, ${width}px ${colorScheme}: ${JSON.stringify(clarity)}`);
      }
      if (fig === 'antibodyFig') {
        for (const name of [...labels,'receptor protein']) {
          await page.getByRole('button',{name,exact:true}).press('Enter');
          await page.getByRole('button',{name:'Position 1: empty',exact:true}).press('Enter');
          const visible = await svg.evaluate(e => {
            const w=e.closest('.tapwrap'),t=w.querySelector('[data-k="0"]').getBoundingClientRect();
            const cups=e.querySelector('path.f-ink').getBoundingClientRect(),box=w.closest('figure').getBoundingClientRect();
            const overlaps=t.left<cups.right&&t.right>cups.left&&t.top<cups.bottom&&t.bottom>cups.top;
            return !overlaps&&t.left>=box.left&&t.right<=box.right&&t.top>=box.top&&t.bottom<=box.bottom;
          });
          assert.ok(visible,`Binding tips remain visible with ${name}, ${width}px ${colorScheme}`);
          await page.getByRole('button',{name:`Position 1: ${name}. Tap to remove.`,exact:true}).press('Enter');
        }
        const connected = await svg.evaluate(e => {
          const paths=[...e.querySelectorAll('path.f-thin')];
          const segments=paths.flatMap(path=>(path.getAttribute('d').match(/M[^M]+/g)||[]).map(part=>{const points=[...part.matchAll(/[ML]([\d.-]+) ([\d.-]+)/g)].map(m=>new DOMPoint(+m[1],+m[2]));return {path,start:points[0],end:points.at(-1)};}));
          const targets=[...e.closest('.tapwrap').querySelectorAll('.tgt')];
          const endInTarget=targets.every(t=>{const r=t.getBoundingClientRect();return segments.some(s=>{const p=s.end.matrixTransform(s.path.getScreenCTM());return p.x>=r.left&&p.x<=r.right&&p.y>=r.top&&p.y<=r.bottom;});});
          const on=(segment,part)=>part.isPointInStroke(segment.start.matrixTransform(segment.path.getScreenCTM()).matrixTransform(part.getScreenCTM().inverse()));
          const bridge=e.querySelector('path[d^="M145 137H155"]'),cups=e.querySelector('path.f-ink');
          return segments.length===6&&endInTarget&&segments.some(s=>on(s,bridge))&&segments.some(s=>on(s,cups));
        });
        assert.ok(connected,'Leaders meet the binding-site symbol, disulfide link and answer targets');
      }

      for (const [i,name] of labels.entries()) {
        await page.getByRole('button',{name,exact:true}).click();
        await page.getByRole('button',{name:`Position ${i+1}: empty`}).click();
      }
      await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
      if (fig === 'hivFig') {
        const clarity = await svg.evaluate(root => {
          const luminance = colour => {
            const [r,g,b] = colour.match(/[\d.]+/g).slice(0,3).map(Number).map(v => {
              v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
            });
            return .2126*r + .7152*g + .0722*b;
          };
          const contrast = (a,b) => {
            const [low,high] = [luminance(a),luminance(b)].sort((x,y) => x-y);
            return (high+.05)/(low+.05);
          };
          const envelope = root.querySelector('circle.f-cyto');
          const capsid = root.querySelector('polygon.f-n');
          const rna = root.querySelector('path.f-dna');
          const interior = getComputedStyle(envelope).fill;
          const capsidFill = getComputedStyle(capsid).fill;
          const contrasts = [
            contrast(getComputedStyle(envelope).stroke,interior),
            contrast(getComputedStyle(capsid).stroke,interior),
            contrast(getComputedStyle(capsid).stroke,capsidFill),
            contrast(getComputedStyle(root.querySelector('path.f-thin')).stroke,interior),
            contrast(getComputedStyle(rna).stroke,capsidFill)
          ];
          return {minimum:Math.min(...contrasts),strands:(rna.getAttribute('d').match(/M/g)||[]).length};
        });
        assert.equal(clarity.strands,2);
        assert.ok(clarity.minimum >= 3,
          `HIV boundaries, leaders and RNA need contrast against adjacent fills, ${width}px ${colorScheme}: ${JSON.stringify(clarity)}`);
      }
      if (fig === 'fluidMosaic') {
        const clear = await svg.evaluate(e => {
          const drawing=e.querySelector('g').getBoundingClientRect();
          const frame=e.closest('figure').getBoundingClientRect();
          return [...e.closest('.tapwrap').querySelectorAll('.tgt')].every((t,i)=>{
            const r=t.getBoundingClientRect();
            return (![1,2,4,5].includes(i)||!(r.left<drawing.right&&r.right>drawing.left&&r.top<drawing.bottom&&r.bottom>drawing.top))
              &&r.left>=frame.left&&r.right<=frame.right&&r.top>=frame.top&&r.bottom<=frame.bottom;
          });
        });
        assert.ok(clear,`Filled membrane labels leave the bilayer visible, ${width}px ${colorScheme}`);
      }
    }
    await page.evaluate(() => window.__auditShow('osmosis','wpConcentrationGraph'));
    const graph = page.locator('svg[role="img"]').last();
    const graphAlt = await graph.getAttribute('aria-label');
    assert.match(graphAlt, /0.2, −6% at 0.4/);
    assert.doesNotMatch(graphAlt, /0.3/);
    await page.getByLabel('Your answer',{exact:true}).fill('0.3');
    await page.getByRole('button',{name:'Check',exact:true}).click();
    await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    for (const index of [0,1]) {
      await page.evaluate(i => window.__auditShow('mitosis','mitosisFig',i),index);
      const svg = page.locator('svg[role="img"]').last();
      // Four separate chromatids travel towards each pole in the anaphase cell.
      for (const y of [50,63,76,89]) {
        assert.equal(await svg.locator(`path[d="M280 ${y-4}L272 ${y}L280 ${y+4}"]`).count(),1);
        assert.equal(await svg.locator(`path[d="M300 ${y-4}L308 ${y}L300 ${y+4}"]`).count(),1);
      }
      if (index === 0) {
        for (const [position,cell] of ['Cell C','Cell A','Cell D','Cell B'].entries()) {
          while (await page.locator('#ord .otext').allTextContents().then(items => items.indexOf(cell)) > position)
            await page.getByRole('button',{name:`Move up: ${cell}`}).press('Enter');
        }
      } else {
        await page.getByRole('radio',{name:'Cell D',exact:true}).press('Space');
      }
      await page.getByRole('button',{name:'Check',exact:true}).press('Enter');
      await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
    }
    await page.close();
  }
  console.log('A-level cell figure alternatives and answer checks passed.');
} finally {
  await browser.close();
  server.close();
}
