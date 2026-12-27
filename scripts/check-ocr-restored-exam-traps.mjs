import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const routes = {
  atp:'atp', nucleic:'nucleic', active:'active', mitosis:'mitosis', meiosis:'meiosis',
  osmosis:'osmosis', membrane:'membranes', meiosisvar:'meiosis-variation',
  polysac:'polysaccharides', proteins:'proteins', tests:'tests', diffusion:'diffusion',
  lipids:'lipids', mitindex:'mitindex', 'model-cell-aqa':'model-cell',
};
const guided = new Set(['active','membranes','diffusion','mitindex']);
const {server, base} = await servePublic();
let browser;
try {
  browser = await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH});
  for (const width of [390,1280]) {
    const page = await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    page.setDefaultNavigationTimeout(90000);
    for (const [source,route] of Object.entries(routes)) {
      const original = JSON.parse(readFileSync(`data/ocr-biology-a/module2/${source}-source.json`,'utf8'));
      const errors=[]; const onError=e=>errors.push(e.message); page.on('pageerror',onError);
      await page.goto(`${base}/ocr-biology-a/module2/${route}/`);
      if (guided.has(route)) {
        await page.getByRole('button',{name:'Start step by step'}).click();
        await page.locator('.al-contents summary').click();
        await page.locator('.al-contents').getByRole('button',{name:'Exam traps'}).click();
      } else await page.locator('[data-exam-traps]').click();
      const box=page.locator('.exam-traps'); await box.waitFor({state:'visible',timeout:90000});
      const questions=await page.evaluate(()=>window.OcrExamTraps[window.OcrExamTrapKey]);
      let position=0;
      for(const item of original.examTraps) {
        const index=questions.findIndex(q=>q.from===item.from);
        assert(index>=position,`${source}: original question and source retained`);
        while(position<index){await box.locator('[data-et="next"]').click();position++;}
        const q=questions[index];
        assert((await box.locator('.et-exam').innerText()).includes(q.exam.slice(0,35)),`${source}: restored prompt displayed`);
        await box.locator(`input[value="${q.a}"]`).check();
        await box.locator('[data-et="check"]').click();
        assert.match(await box.locator('.et-fb').innerText(),/Correct/);
        assert.doesNotMatch(await box.innerText(),/AQA/);
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),`${source}: page fits`);
      }
      assert.deepEqual(errors,[]);page.off('pageerror',onError);
      console.log(`${source} restored exam practice passed at ${width}px.`);
    }
    await page.close();
  }
} finally {await browser?.close();await new Promise(resolve=>server.close(resolve));}
