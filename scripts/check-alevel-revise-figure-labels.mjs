// Labels in A-level Revise question figures: readable on a phone, inside the drawing and not on top of each other.
// Figures are drawn 296px wide, as in a question on a small phone. Sizes come from growLabels() in public/alevel/index.html.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { servePublic } from './browser-test-site.mjs';

const source = readFileSync(new URL('../public/alevel/index.html', import.meta.url), 'utf8');
const names = [...new Set([...source.matchAll(/"fig":"([A-Za-z0-9_]+)"/g)].map(match => match[1]))];
const { server, base } = await servePublic();
const browser = await chromium.launch();
let checked = 0;
try {
  const page = await browser.newPage({ viewport: { width: 340, height: 900 } });
  await page.route(/^https:\/\/fonts\.(?:googleapis|gstatic)\.com\//, route => route.abort());
  await page.route('**/alevel/', async route => {
    const response = await route.fetch(), body = await response.text();
    assert(body.includes('function figHTML(name,nl){'), 'figHTML has moved: update this check');
    await route.fulfill({ response, body: body.replace('function figHTML(name,nl){', 'window.__figure=function(n){return FIGS[n]?figHTML(n):"";};function figHTML(name,nl){') });
  });
  await page.goto(base + '/alevel/');
  await page.waitForFunction(() => window.__figure);
  const faults = [];
  for (const name of names) {
    const result = await page.evaluate(figure => {
      const box = document.createElement('div');
      box.style.cssText = 'position:fixed;left:0;top:0;width:296px;background:#fff;z-index:9999';
      box.innerHTML = window.__figure(figure);
      box.querySelectorAll('.fig').forEach(el => { el.style.cssText = 'margin:0;padding:0;border:0'; });
      document.body.append(box);
      const svg = box.querySelector('svg');
      if (!svg || !box.querySelector('.fig svg text')) { box.remove(); return null; }
      const area = svg.getBoundingClientRect(), scale = area.width / svg.viewBox.baseVal.width;
      const labels = [...svg.querySelectorAll('text')].filter(el => el.textContent.trim()).map(el => ({ text: el.textContent.trim(), size: parseFloat(getComputedStyle(el).fontSize) * scale, box: el.getBoundingClientRect() }));
      const out = [];
      // A line box is taller in some fonts than the letters in it, so height is taken from the type size. Upright titles keep their box.
      const ink = label => {
        const { top, bottom, height, width } = label.box;
        if (height > width && label.text.length > 3) return { top, bottom };
        const middle = (top + bottom) / 2, half = Math.min(height, label.size) / 2;
        return { top: middle - half, bottom: middle + half };
      };
      labels.forEach((a, i) => {
        if (a.size < 13.2) out.push(`"${a.text}" is ${a.size.toFixed(1)}px`);
        if (a.box.left < area.left - 2 || a.box.right > area.right + 2 || a.box.top < area.top - 3 || a.box.bottom > area.bottom + 3) out.push(`"${a.text}" runs out of the drawing`);
        labels.slice(i + 1).forEach(b => {
          const x = Math.min(a.box.right, b.box.right) - Math.max(a.box.left, b.box.left), y = Math.min(ink(a).bottom, ink(b).bottom) - Math.max(ink(a).top, ink(b).top);
          if (x > 3 && y > 5) out.push(`"${a.text}" and "${b.text}" overlap`);
        });
      });
      box.remove();
      return out;
    }, name);
    if (!result) continue;
    checked += 1;
    result.forEach(fault => faults.push(`${name}: ${fault}`));
  }
  assert(checked > 60, `Only ${checked} figures were found`);
  assert.deepEqual(faults, []);
  console.log(`A-level Revise figure labels passed for ${checked} figures.`);
} finally { await browser.close(); server.close(); }
