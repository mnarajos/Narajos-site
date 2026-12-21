// The A-level practical pages draw their own paired-example and task diagrams (PAIRS and DIAG).
// On a 320 px phone each label must be at least 14 px as displayed (13.5 px allowed for rounding,
// as in check-alevel-challenge-figure-text.mjs), nothing may be clipped by the edge of the figure,
// and no two labels may overlap (VIS-01, docs/diagram-standard.md). The tables are private to each
// page, so the ids are read from the page source and drawn with the page's own pairHTML/diagHTML.
// A page is listed in PAGES once its figures meet the rule; add the rest as they are fixed.
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const MIN_PX = 13.5;
const PAGES = ['beetroot', 'respiration']; // still to do: glucose-calibration, water-potential, chromatography
const EXEMPT = new Map([]); // "page:kind:id" -> written reason

function keys(page, name) {
  const src = readFileSync(`public/alevel/${page}/index.html`, 'utf8');
  const start = src.indexOf(`const ${name}={`);
  if (start < 0) return [];
  const out = []; let depth = 0;
  for (let i = src.indexOf('{', start); i < src.length; i++) {
    const ch = src[i];
    if ('{(['.includes(ch)) depth++;
    if ('})]'.includes(ch)) { depth--; if (depth === 0) break; }
    if (depth === 1 && ch === '\n') { const m = src.slice(i + 1, i + 40).match(/^\s*(\w+):/); if (m) out.push(m[1]); }
  }
  return out;
}

const {server, base} = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath: '/usr/bin/chromium'} : {});
const failures = []; let figures = 0;
try {
  for (const name of PAGES) {
    const page = await browser.newPage({viewport: {width: 320, height: 900}});
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(`${base}/alevel/${name}/`);
    const ids = {pairHTML: keys(name, 'PAIRS'), diagHTML: keys(name, 'DIAG')};
    assert(ids.pairHTML.length + ids.diagHTML.length >= 4, `${name}: found no figures`);
    const rows = await page.evaluate(({ids, MIN_PX}) => {
      const host = document.createElement('div');
      host.style.cssText = 'padding:0 12px;max-width:100%';
      (document.querySelector('main') || document.body).appendChild(host);
      const out = [];
      for (const [fn, list] of Object.entries(ids)) for (const id of list) {
        let html; try { html = window[fn](id); } catch (e) { out.push({id: `${fn}.${id}`, problems: [`could not draw: ${e.message}`]}); continue; }
        host.innerHTML = html;
        const problems = [];
        for (const svg of host.querySelectorAll('svg')) {
          const vb = svg.viewBox.baseVal, box = svg.getBoundingClientRect(), s = box.width / vb.width;
          const items = [];
          for (const t of svg.querySelectorAll('text')) {
            const word = (t.textContent || '').trim(); if (!word) continue;
            const px = parseFloat(getComputedStyle(t).fontSize) * s;
            if (px < MIN_PX) problems.push(`"${word.slice(0, 24)}" is ${px.toFixed(1)}px`);
            const r = t.getBoundingClientRect();
            if (r.left < box.left - 0.5 || r.right > box.right + 0.5 || r.top < box.top - 0.5 || r.bottom > box.bottom + 0.5) problems.push(`"${word.slice(0, 24)}" is clipped by the edge of the figure`);
            items.push({word, l: r.left + r.width * .03, r: r.right - r.width * .03, t: r.top + r.height * .25, b: r.bottom - r.height * .25});
          }
          for (let a = 0; a < items.length; a++) for (let b = a + 1; b < items.length; b++) {
            const p = items[a], q = items[b];
            if (p.l < q.r && q.l < p.r && p.t < q.b && q.t < p.b) problems.push(`"${p.word.slice(0, 20)}" overlaps "${q.word.slice(0, 20)}"`);
          }
        }
        out.push({id: `${fn === 'pairHTML' ? 'PAIRS' : 'DIAG'}.${id}`, problems});
      }
      return out;
    }, {ids, MIN_PX});
    for (const r of rows) {
      figures++;
      if (EXEMPT.has(`${name}:${r.id}`)) continue;
      if (r.problems.length) failures.push(`${name} ${r.id}: ${[...new Set(r.problems)].slice(0, 6).join('; ')}`);
    }
    assert.deepEqual(errors, [], `${name}: page errors`);
    await page.close();
  }
  assert.deepEqual(failures, [], `Practical figures below the label rule at 320 px:\n${failures.join('\n')}`);
  console.log(JSON.stringify({pages: PAGES, figures, minPx: MIN_PX}));
} finally {
  await browser.close();
  server.close();
}
