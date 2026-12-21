/* A calculation that ends in a percentage shows "× 100%", not "× 100" (soft rule, decided 21 December 2026).
   Magnifications (×100), "per 100 g" and other uses of 100 are not percentages and are not flagged. */
import fs from 'node:fs';
import path from 'node:path';
const problems = [];
let ok = 0;
function walk(dir) {
  for (const e of fs.readdirSync(dir, {withFileTypes: true})) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f);
    else if (/\.(js|html)$/.test(e.name)) scan(f);
  }
}
function scan(f) {
  const s = fs.readFileSync(f, 'utf8');
  for (const m of s.matchAll(/× ?100(?!\s?%)(?![0-9.,])/g)) {
    const after = s.slice(m.index + m[0].length, m.index + m[0].length + 70).replace(/<br>|<\/?(strong|u|b)>/g, '');
    const clause = after.split(/["'\n]/)[0];
    const before = s.slice(Math.max(0, m.index - 12), m.index);
    if (/\d\s?$/.test(before) && !/%/.test(clause)) continue;      // "50 × 100 cm³": plain scaling
    if (/^\s*(?:=\s*)?[−+]?[\d.,…\s]+%/.test(clause) || /^\s*(?:=\s*[\d.,…−+≈ ]+<?)*\s*=?\s*[−+]?[\d.,]+\s?%/.test(clause)) {
      problems.push(`${path.relative('public', f)}: "× 100" before a percentage result: …${s.slice(Math.max(0, m.index - 30), m.index + 40).replace(/\s+/g, ' ')}…`);
    } else ok++;
  }
}
walk('public');
if (problems.length) { console.error(problems.slice(0, 25).join('\n')); console.error(`${problems.length} calculation(s) end in a percentage but say "× 100" instead of "× 100%".`); process.exit(1); }
console.log(`Percentage calculations say "× 100%": no exceptions (${ok} other uses of × 100 are not percentages).`);
