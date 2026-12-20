// Every figure drawn for an A-level Challenge keeps its labels legible on a phone (VIS-01):
// each label is at least 14 px as the student sees it (13.5 px allowed for rounding), nothing is
// clipped by the edge of the figure, no two labels overlap, and the figure fits a 390 px screen.
// Figures are collected from the shared engine (figure, graph, bars) and from the three Challenge
// modules that draw their own SVG (haemoglobin curves, replication tubes, polymer diagrams).
// Photographs have no SVG and are skipped. Add an id to EXEMPT only with a written reason.
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright';
import {servePublic} from './browser-test-site.mjs';

const MIN_PX = 13.5;
const COLUMN = 319; // text column of a 390 px phone once the page margins are taken off
const EXEMPT = new Map([]); // id -> reason

const {server, base} = await servePublic();
const browser = await chromium.launch(!existsSync(chromium.executablePath()) && existsSync('/usr/bin/chromium') ? {executablePath: '/usr/bin/chromium'} : {});
try {
  const ctx = await browser.newContext({viewport: {width: 390, height: 900}});
  // Record every engine-built figure as it is created.
  await ctx.addInitScript(() => {
    window.__figs = []; let v;
    Object.defineProperty(window, 'ALevelLessonChallenges', {configurable: true, get() { return v; }, set(o) {
      if (o && !o.__wrapped) {
        for (const k of ['figure', 'graph', 'bars']) {
          const f = o[k];
          if (typeof f === 'function') o[k] = function (...a) { const r = f.apply(this, a); try { window.__figs.push({id: String(a[0]), html: String(r)}); } catch (e) { /* ignore */ } return r; };
        }
        o.__wrapped = true;
      }
      v = o;
    }});
  });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(`${base}/alevel/`);
  await page.waitForFunction(() => window.ALevelLessonChallenges && window.__figs.length > 0, null, {timeout: 20000});
  await page.waitForTimeout(1500);

  const figs = await page.evaluate(() => {
    const seen = new Set(), out = [];
    const keep = (id, html) => { if (typeof html !== 'string' || !/<svg/.test(html)) return; const key = id + html; if (seen.has(key)) return; seen.add(key); out.push({id, html}); };
    for (const f of window.__figs) keep(f.id, f.html);
    const walk = (name, o, d) => {
      if (!o || d > 4) return;
      if (typeof o === 'string') { const re = /<figure[\s\S]*?<\/figure>/g; let m; while ((m = re.exec(o))) if (/<svg/.test(m[0]) && !seen.has(m[0])) { seen.add(m[0]); out.push({id: name, html: m[0]}); } return; }
      if (typeof o === 'object') for (const [k, v] of Object.entries(o)) walk(name + '/' + k, v, d + 1);
    };
    walk('haemoglobin', window.ALevelHaemoglobinEvidence && window.ALevelHaemoglobinEvidence.tasks, 0);
    walk('replication', window.ALevelReplicationEvidence && window.ALevelReplicationEvidence.tasks, 0);
    walk('polymer', window.ALevelPolymerEvidence && window.ALevelPolymerEvidence.lessons, 0);
    return out;
  });
  assert(figs.length >= 60, `expected at least 60 Challenge figures, found ${figs.length}`);

  const css = await page.evaluate(() => [...document.styleSheets].map(s => { try { return [...s.cssRules].map(r => r.cssText).join('\n'); } catch (e) { return ''; } }).join('\n'));
  await page.setContent(`<body style="margin:0;padding:12px;width:${COLUMN + 47}px;background:#faf9f6;font-family:sans-serif"><style>${css}</style><div id="h"></div></body>`);

  const failures = []; let checked = 0;
  for (const f of figs) {
    const exempt = [...EXEMPT.keys()].find(k => f.id.includes(k));
    const r = await page.evaluate(({html, id, column}) => {
      const host = document.getElementById('h'); host.textContent = '';
      const w = document.createElement('div'); w.style.cssText = `width:${column}px`; w.innerHTML = html; host.appendChild(w);
      const svg = w.querySelector('svg:not(.polymer-key-icon)');
      if (!svg) return {id, none: true};
      const box = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal, k = box.width / vb.width;
      const texts = [...svg.querySelectorAll('text')].filter(t => t.textContent.trim());
      const small = texts.filter(t => parseFloat(getComputedStyle(t).fontSize) * k < 13.5).map(t => `${t.textContent.trim().slice(0, 24)} (${(parseFloat(getComputedStyle(t).fontSize) * k).toFixed(1)} px)`);
      const rects = texts.map(t => { const b = t.getBoundingClientRect(); return {t: t.textContent.trim().slice(0, 24), l: b.left, r: b.right, tp: b.top, bt: b.bottom}; });
      const clipped = rects.filter(x => x.l < box.left - 1 || x.r > box.right + 1 || x.tp < box.top - 1 || x.bt > box.bottom + 1).map(x => x.t);
      const overlap = [];
      for (let a = 0; a < rects.length; a++) for (let c = a + 1; c < rects.length; c++) {
        const A = rects[a], B = rects[c], dx = Math.min(A.r, B.r) - Math.max(A.l, B.l), dy = Math.min(A.bt, B.bt) - Math.max(A.tp, B.tp);
        if (dx > 2 && dy > 3) overlap.push(`${A.t} / ${B.t}`);
      }
      return {id, width: Math.round(box.width), small, clipped, overlap};
    }, {html: f.html, id: f.id, column: COLUMN});
    if (r.none) continue;
    checked += 1;
    const problems = [];
    if (r.small.length) problems.push(`labels under ${MIN_PX} px: ${r.small.slice(0, 3).join(', ')}`);
    if (r.clipped.length) problems.push(`labels cut off by the figure edge: ${r.clipped.slice(0, 3).join(', ')}`);
    if (r.overlap.length) problems.push(`labels overlap: ${r.overlap.slice(0, 3).join('; ')}`);
    if (r.width > COLUMN + 1) problems.push(`figure is ${r.width} px wide, wider than the ${COLUMN} px phone column`);
    if (problems.length && !exempt) failures.push(`${f.id}: ${problems.join(' | ')}`);
  }
  assert.deepEqual(errors, [], 'no page errors');
  assert.deepEqual(failures, [], `Challenge figure text is not legible on a phone:\n${failures.join('\n')}`);
  console.log(`Challenge figures: ${checked} SVG figures have labels of at least 14 px at phone width, none clipped, none overlapping, none wider than the phone column (${EXEMPT.size} exempt).`);
} finally { await browser.close(); await new Promise(r => server.close(r)); }
