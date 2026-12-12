import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? { executablePath: '/usr/bin/chromium' } : {});
try {
  for (const colorScheme of ['light', 'dark']) for (const width of [320, 390, 768, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme, reducedMotion: 'reduce' });
    // Use the two real question objects in their normal renderer, without relying on queue order.
    await page.route('**/alevel/', async route => {
      const response = await route.fetch();
      const marker = 'if(window.name==="kstest")window.__k=';
      const source = await response.text();
      assert.ok(source.includes(marker), 'The test-only hook must exist');
      const body = source.replace(marker, 'if(window.name==="kstest")window.__auditPhylo=(i)=>{const cc=DATA.a4.byId.taxonomy;startLesson("a4",cc);L.queue=[cc.qs.filter(q=>q.fig==="phyloTree")[i],DATA.a1.byId.sugars.qs[0]];L.i=0;L.total=2;L.first=new Map();L.retried=new Set();L.phase="q";showQ()};' + marker);
      await route.fulfill({ response, body });
    });
    await page.addInitScript(() => { window.name = 'kstest'; });
    await page.goto(base + '/alevel/#lesson-a4-taxonomy');
    for (const index of [0, 1]) {
      await page.evaluate(i => window.__auditPhylo(i), index);
      const figure = page.locator('#qf svg');
      const geometry = await figure.evaluate(svg => {
        const vb = svg.viewBox.baseVal, scale = svg.getBoundingClientRect().width / vb.width;
        const texts = [...svg.querySelectorAll('text')];
        return {
          labels: texts.map(t => {
            const b = t.getBBox();
            return { text: t.textContent, size: parseFloat(getComputedStyle(t).fontSize) * scale,
              fits: b.x >= 0 && b.y >= 0 && b.x + b.width <= vb.width && b.y + b.height <= vb.height };
          }),
          // Branch points retain the represented common-ancestor order in this time-directed tree.
          branchX: [...svg.querySelectorAll('line')].filter(l => l.x1.baseVal.value === l.x2.baseVal.value).map(l => l.x1.baseVal.value),
          overlap: texts.some((a, i) => texts.slice(i + 1).some(b => {
            const x = a.getBBox(), y = b.getBBox();
            return x.x < y.x + y.width && x.x + x.width > y.x && x.y < y.y + y.height && x.y + x.height > y.y;
          }))
        };
      });
      assert.deepEqual(geometry.labels.map(t => t.text), ['Species A', 'Species B', 'Species C', 'Species D', 'Species E', '← Past', 'Present →']);
      assert.ok(geometry.labels.every(t => t.size >= 14 && t.fits), 'Every label must remain readable and inside the figure');
      assert.equal(geometry.overlap, false, 'Labels must not collide');
      const [ab, de, cde, root] = geometry.branchX;
      assert.ok(de > ab && ab > cde && cde > root, 'Retain the ancestor ordering that the questions use');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);

      const wrong = page.getByRole('radio', { name: index ? 'D only' : 'A and B', exact: true });
      await wrong.focus();
      await page.keyboard.press('Space');
      if (colorScheme === 'light' && [320, 1280].includes(width)) {
        const question = await page.locator('#qf').innerText();
        const selected = await wrong.getAttribute('value');
        await page.getByRole('link', { name: 'Learn', exact: true }).press('Enter');
        await page.getByRole('link', { name: 'Return to your question', exact: true }).first().press('Enter');
        assert.equal(await page.locator('#qf').innerText(), question);
        assert.equal(await page.locator('#qf input:checked').getAttribute('value'), selected, 'Return must preserve the chosen response');
      }
      await page.getByRole('button', { name: 'Check', exact: true }).press('Enter');
      await page.locator('#fb.bad').waitFor({ state: 'visible' });
      assert.match(await page.locator('#fb').innerText(), /ancestor|branch/i);
      await page.evaluate(i => window.__auditPhylo(i), index);
      await page.getByRole('radio', { name: index ? 'D and E, equally' : 'D and E', exact: true }).focus();
      await page.keyboard.press('Space');
      await page.getByRole('button', { name: 'Check', exact: true }).press('Enter');
      await page.locator('#fb [data-learning-feedback="correct"]').waitFor();
      assert.match(await page.locator('#fb').innerText(), /common ancestor/i);
    }
    await page.close();
  }
  console.log('Phylogenetic labels, both answers, keyboard feedback and question returns passed.');
} finally {
  await browser.close();
  server.close();
}
