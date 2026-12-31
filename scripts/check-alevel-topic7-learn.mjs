import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const {server, base} = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath:'/usr/bin/chromium'} : {});
const cases = [
  ['sexlink', 'carrier', '0.5', /half receive Xʰ/i],
  ['pedigree', 'Which family evidence', /Two unaffected parents have an affected daughter/, /Both parents are unshaded/i],
  ['varsel', 'resistant insects', /resistance allele may increase/i, /pass the allele/i],
  ['fieldwork', '0.5 m² quadrat', '6', /3\s+0\.5\s*= 6/],
  ['mrrc', 'second sample', '0.2', /12\s+60\s*= 0\.2/],
  ['codom', 'gametes', /Iᴬ or Iᴼ/, /either Iᴬ or Iᴼ/],
  ['linkage', 'recombinant allele', /Ab and aB/, /different homologues/],
  ['speciation', 'river separates', /Gene flow between/, /reducing gene flow/],
  ['succession', 'bare rock', /Developing soil retains/, /retain water and mineral ions/],
  ['genterms', 'dwarf plant', /^Tt$/, /must pass on t/],
  ['epistasis', 'eeBb', /No pigment/, /no pigment is made/],
  ['chisq', '3:1 model', '30', /120 = 30/],
  ['ecosys', 'community in a pond', /All populations of different species/, /populations of different species/],
  ['interact', 'predator numbers peak', /survival and reproduction respond/, /respond to increased food/],
  ['conserve', 'young shrubs', /maintain open conditions/, /maintain open/],
];
try {
  for (const width of [375, 1280]) {
    const page = await browser.newPage({viewport:{width,height:850}, reducedMotion:'reduce'});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const [route, question, answer, explanation] of cases) {
      await page.goto(`${base}/alevel/#catchup-a7-${route}`);
      const host = page.locator('.al-catchup-journey');
      await host.getByRole('heading',{name:'Key idea'}).waitFor();
      assert(await host.getByRole('img').count(), `${route}: teaching figure`);
      if (route === 'varsel') {
        const figure = host.locator('figure').filter({hasText:'From parental genotypes to offspring'}).first();
        assert(await figure.isVisible(), 'the maintained sperm-and-egg illustration is visible in Learn');
        assert.match(await figure.innerText(), /one sperm fuses with one egg/i);
      }
      await host.getByRole('button',{name:/^(See worked example|Start step by step)$/}).click();
      while (await host.getByRole('button',{name:'Next step'}).count()) {
        if (route === 'succession' && await host.getByRole('heading',{name:'Towards a climax community',exact:true}).isVisible()) {
          assert.match(await host.innerText(),/Woodland is one possible outcome/);
          const check = host.locator('.al-step-check');
          await check.getByRole('radio',{name:'One species out-competes all the others'}).check();
          await check.getByRole('button',{name:'Check',exact:true}).press('Enter');
          assert.match(await check.getByRole('status').innerText(),/species richness falls/);
          await check.getByRole('radio',{name:'The site develops a wider range of habitats'}).check();
          await check.getByRole('button',{name:'Try again',exact:true}).press('Enter');
          assert.match(await check.getByRole('status').innerText(),/outcome depends on the site/);
        }
        if (route === 'conserve' && await host.getByRole('heading',{name:'Why manage succession',exact:true}).isVisible()) {
          const check = host.locator('.al-step-check');
          await check.getByRole('radio',{name:'Shrubs compete with the flowers for light'}).check();
          await check.getByRole('button',{name:'Check',exact:true}).press('Enter');
          assert.match(await check.getByRole('status').innerText(),/limiting their photosynthesis and growth/);
        }
        await host.getByRole('button',{name:'Next step'}).click();
      }
      await host.getByRole('button',{name:'Go to the questions'}).click();
      assert.match(await host.innerText(), new RegExp(question, 'i'));
      if (route === 'sexlink') {
        await host.getByRole('textbox').fill('0.5');
        await host.getByRole('link',{name:'Reteach',exact:true}).click();
        await page.getByRole('link',{name:/Return to your question/}).click();
        assert.equal(await host.getByRole('textbox').inputValue(), '0.5');
        await host.getByRole('button',{name:'Hint',exact:true}).click();
        const help = host.getByRole('button',{name:'Show answer'});
        assert.equal(await help.count(), 0, 'answer-revealing help is initially hidden');
        await host.getByRole('button',{name:'Show answer'}).waitFor({state:'visible', timeout:12000});
      }
      if (answer instanceof RegExp) await host.getByRole('radio',{name:answer}).check();
      else await host.getByRole('textbox').fill(answer);
      await host.getByRole('button',{name:'Check',exact:true}).click();
      assert.match(await host.innerText(), explanation);
      await host.getByRole('button',{name:'Next task'}).click();
      assert(await host.getByRole('heading',{name:route==='pedigree'?'With support':'Your turn'}).isVisible());
      if (route === 'varsel') {
        await host.getByRole('textbox').fill('Deeper beaks help birds feed, so they may leave more offspring.');
        await host.getByRole('button',{name:'Review answer'}).click();
        assert.match(await host.innerText(), /heritable variation in beak depth/i);
        assert.equal(await host.getByRole('radio',{name:'Included'}).count(), 4);
      }
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), `${route}: page reflow`);
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
  console.log('Topic 7 Learn: worked examples, guided checks and independent transitions verified at phone and desktop widths.');
} finally {
  await browser.close();
  server.close();
}
