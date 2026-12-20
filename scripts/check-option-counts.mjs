// Multiple-choice option counts: four options by default.
// A question may have fewer or more only when its options are a complete set
// (faster/slower/same) or a deliberate two-way choice. Mark such a question
// with "setOk":true next to its options. Everything else counts against a
// per-file baseline: the number of unmarked non-four-option lists may fall
// (lower the baseline in scripts/option-count-baseline.json) but never rise.
// KS3 and Year 9 catch-up questions written as q(prompt, answer, reasoning,
// ...distractors) deliberately keep three options (the answer and two
// distractors; a third distractor is allowed). Fewer than two distractors fails.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = new URL('../public/', import.meta.url).pathname;
const baselinePath = new URL('./option-count-baseline.json', import.meta.url).pathname;
const KEYS = /["']?(opts2?|options)["']?\s*:\s*\[/g;

function files(dir, out = []) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    const st = fs.statSync(p);
    if (st.isDirectory()) { if (!/node_modules|^\.git$/.test(f)) files(p, out); }
    else if (/\.(html|js)$/.test(f)) out.push(p);
  }
  return out;
}

// Count top-level elements of the array starting at the "[" at index i.
function arrayInfo(src, i) {
  let depth = 0, count = 0, seen = false, q = null;
  for (let j = i; j < src.length; j++) {
    const c = src[j];
    if (q) { if (c === '\\') j++; else if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; if (depth === 1 && !seen) { seen = true; count++; } continue; }
    if (c === '[' || c === '{' || c === '(') { depth++; if (depth > 1 && !seen) { seen = true; count++; } continue; }
    if (c === ']' || c === '}' || c === ')') { depth--; if (depth === 0) return { count, end: j }; continue; }
    if (depth === 1) {
      if (c === ',') seen = false;
      else if (!/\s/.test(c) && !seen) { seen = true; count++; }
    }
  }
  return null;
}

const found = {};
for (const f of files(root)) {
  const src = fs.readFileSync(f, 'utf8');
  if (!/opts2?|options/.test(src)) continue;
  let m, n = 0;
  KEYS.lastIndex = 0;
  while ((m = KEYS.exec(src))) {
    const info = arrayInfo(src, m.index + m[0].length - 1);
    if (!info) continue;
    if (info.count < 2 || info.count > 8) continue; // not a question option list
    if (info.count === 4) continue;
    const tail = src.slice(info.end, info.end + 400).split(/"q"|"t"|\bq:|\bt:/)[0];
    if (/["']?setOk["']?\s*:\s*true/.test(tail)) continue;
    n++;
  }
  if (n) found[path.relative(root, f)] = n;
}

if (process.argv.includes('--write')) {
  fs.writeFileSync(baselinePath, JSON.stringify(found, null, 1) + '\n');
  console.log('Baseline written:', Object.values(found).reduce((a, b) => a + b, 0), 'lists in', Object.keys(found).length, 'files');
  process.exit(0);
}


// KS3 / catch-up question helper: q("prompt", "answer", "reasoning", distractor, distractor, ...)
function ks3Calls(dir) {
  const bad = [];
  for (const f of fs.readdirSync(dir).filter(n => /\.js$/.test(n))) {
    const src = fs.readFileSync(path.join(dir, f), 'utf8');
    if (!/\bq\(|\bquestion\(/.test(src)) continue;
    const re = /(^|[^\w.$])(q|question)\(\s*(?=["'`])/g;
    let m;
    while ((m = re.exec(src))) {
      const open = m.index + m[0].length - m[0].slice(m[0].indexOf(m[2])).length + m[2].length;
      let depth = 0, args = 1, spread = false, quote = null, end = -1;
      for (let j = open; j < src.length; j++) {
        const c = src[j];
        if (quote) { if (c === '\\') j++; else if (c === quote) quote = null; continue; }
        if (c === '"' || c === "'" || c === '`') { quote = c; continue; }
        if (c === '(' || c === '[' || c === '{') { depth++; continue; }
        if (c === ')' || c === ']' || c === '}') { depth--; if (depth === 0) { end = j; break; } continue; }
        if (depth === 1 && c === ',') { args++; if (src.slice(j + 1, j + 8).trim().startsWith('...')) spread = true; }
      }
      if (end < 0 || spread) continue;
      if (/,\s*$/.test(src.slice(open + 1, end))) args--; // trailing comma
      if (args < 3) continue; // not a q(prompt, answer, reasoning, ...) call
      const distractors = args - 3;
      if (distractors < 2) bad.push(`${path.relative(root, path.join(dir, f))}: line ${src.slice(0, m.index).split('\n').length} has ${distractors + 1} options. KS3 questions keep three: the answer and two distractors tied to real misconceptions.`);
    }
  }
  return bad;
}

const base = JSON.parse(fs.readFileSync(baselinePath, 'utf8'));
const problems = [];
let lower = 0;
for (const [f, n] of Object.entries(found)) {
  const b = base[f] || 0;
  if (n > b) problems.push(`${f}: ${n} option lists without four options (baseline ${b}). Add a fourth option tied to a real misconception, or mark a complete set or deliberate two-way choice with "setOk":true.`);
}
for (const [f, b] of Object.entries(base)) if ((found[f] || 0) < b) lower += b - (found[f] || 0);
problems.push(...ks3Calls(path.join(root, 'assets')));
assert.equal(problems.length, 0, '\n' + problems.join('\n'));
console.log('Option counts: no new questions without four options.' + (lower ? ` ${lower} fewer than the baseline; run with --write to lower it.` : ''));
