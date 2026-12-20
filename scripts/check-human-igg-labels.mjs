import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const { server, base } = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? { executablePath: '/usr/bin/chromium' } : {});
try {
  for (const colorScheme of ['light', 'dark']) for (const width of [320, 390, 768, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 1000 }, colorScheme, reducedMotion: 'reduce' });
    await page.goto(base + '/human-biology/#catchup/f171/a3');
    const image = page.locator('img[src="/human-biology/f171-igg-structure.svg"]');
    await image.scrollIntoViewIfNeeded();
    await image.evaluate(img => img.decode());
    const geometry = await image.evaluate(async image => {
      // Measure the served external SVG's own fonts, outside the lesson's inline-SVG rules.
      const holder = document.createElement('div');
      holder.style.cssText = 'position:absolute;left:-10000px;width:400px';
      holder.innerHTML = await (await fetch(image.src)).text();
      document.body.append(holder);
      try {
        const svg = holder.querySelector('svg'), vb = svg.viewBox.baseVal;
        const scale = image.getBoundingClientRect().width / vb.width;
        const labels = [...svg.querySelectorAll('text')].map(text => {
          const box = text.getBBox();
          return { box: { x: box.x, y: box.y, width: box.width, height: box.height },
            size: parseFloat(getComputedStyle(text).fontSize) * scale,
            inside: box.x >= 0 && box.y >= 0 && box.x + box.width <= vb.width && box.y + box.height <= vb.height };
        });
        const overlap = labels.some((a, i) => labels.slice(i + 1).some(b =>
          a.box.x < b.box.x + b.box.width && a.box.x + a.box.width > b.box.x &&
          a.box.y < b.box.y + b.box.height && a.box.y + a.box.height > b.box.y));
        const heavy = [...svg.querySelectorAll('path[stroke="#205b89"]')];
        const light = [...svg.querySelectorAll('path[stroke="#9b5426"]')];
        return { labels, overlap, heavy: heavy.length, light: light.length,
          shorterLight: Math.max(...light.map(p => p.getTotalLength())) < Math.min(...heavy.map(p => p.getTotalLength())) };
      } finally { holder.remove(); }
    });
    assert.ok(geometry.labels.every(l => l.size >= 14 && l.inside), 'All default-view labels must be readable and inside the figure');
    assert.equal(geometry.overlap, false, 'Labels must not collide');
    assert.equal(geometry.heavy, 2);
    assert.equal(geometry.light, 2);
    assert.equal(geometry.shorterLight, true, 'Retain two shorter light chains');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);

    const form = page.locator('form').filter({ has: page.getByText('Which parts of one IgG antibody form an antigen-binding site?', { exact: true }) });
    const wrong = form.getByRole('radio', { name: 'Only the constant region at the base of the molecule.', exact: true });
    await wrong.focus();
    await page.keyboard.press('Space');
    await form.getByRole('button', { name: 'Check', exact: true }).press('Enter');
    assert.match(await form.locator('.hb-feedback').innerText(), /base|constant|arm tip/i);
    await form.getByRole('button', { name: 'Reteach', exact: true }).press('Enter');
    assert.equal(await wrong.isChecked(), true, 'Reteach retains the response');
    await form.getByRole('radio', { name: 'Variable parts of a heavy and a light chain at an arm tip.', exact: true }).focus();
    await page.keyboard.press('Space');
    await form.getByRole('button', { name: 'Check', exact: true }).press('Enter');
    await form.locator('[data-learning-feedback="correct"]').waitFor();
    assert.match(await form.locator('.hb-feedback').innerText(), /same specificity/i);
    await page.close();
  }
  console.log('IgG labels, structure counts, keyboard feedback and Reteach checks passed.');
} finally {
  await browser.close();
  server.close();
}
