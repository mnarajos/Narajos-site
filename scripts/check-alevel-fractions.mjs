// Checks that A-level Independent Practice pages write division as the shared stacked fraction
// (rule A13): no "÷" in marking points or working, every fraction has an accessible name,
// and no marking point or working line is built from a bare "number/number".
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('../public/alevel/independent-practice/', import.meta.url).pathname;
const problems = [];
let fractions = 0;
for (const dir of readdirSync(root, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue;
  const file = join(root, dir.name, 'index.html');
  if (!existsSync(file)) continue;
  const html = readFileSync(file, 'utf8');
  const blocks = [...html.matchAll(/<div class="(?:model-points|model-answer)"[\s\S]*?<\/div>/g)].map((m) => m[0]);
  for (const block of blocks) {
    if (block.startsWith('<div class="model-points"') && / \/ /.test(block.replace(/<[^>]+>/g, ''))) problems.push(`${dir.name}: " / " used for alternatives in a marking point; write "or"`);
    if (block.includes('÷')) problems.push(`${dir.name}: "÷" used in a marking point or model answer; use the stacked fraction`);
    for (const m of block.matchAll(/<li>([^<]*\d\/\d[^<]*)<\/li>/g)) problems.push(`${dir.name}: bare number/number in a point: ${m[1]}`);
    for (const m of block.matchAll(/<span class="frac"([^>]*)>/g)) {
      fractions++;
      if (!/role="math"/.test(m[1]) || !/aria-label="[^"]+ over [^"]+"/.test(m[1])) problems.push(`${dir.name}: fraction without role="math" and an "x over y" aria-label`);
    }
  }
}
// Worked solutions in the course apps use the marker ⟦numerator|denominator⟧, which assets/fractions.js
// turns into the same stacked fraction. Check the markers are well formed, that every page that has one
// loads the script, and that the script's fallback CSS is the same as the .frac rules in site.css.
const publicDir = new URL('../public/', import.meta.url).pathname;
let markers = 0;
const walk = (dir) => readdirSync(dir, {withFileTypes: true}).flatMap((e) => e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]);
const sources = walk(publicDir).filter((f) => /\.(js|html)$/.test(f) && !/assets\/(fractions|vocabulary-engine)\.js$/.test(f));
for (const file of sources) {
  const rel = file.slice(publicDir.length);
  const text = readFileSync(file, 'utf8');
  if (!text.includes('⟦')) continue;
  for (const m of text.matchAll(/⟦([^⟧]*)⟧/g)) {
    markers++;
    const parts = m[1].split('|');
    if (parts.length !== 2 || !parts[0].trim() || !parts[1].trim() || /[<>^]/.test(m[1])) problems.push(`${rel}: malformed fraction marker ⟦${m[1]}⟧`);
  }
}
// Every page loads the converter, so a marker in any shared script is turned into a fraction.
for (const file of walk(publicDir).filter((f) => f.endsWith('.html'))) {
  if (!readFileSync(file, 'utf8').includes('/assets/fractions.js')) problems.push(`${file.slice(publicDir.length)}: does not load /assets/fractions.js`);
}
const siteCss = readFileSync(join(publicDir, 'assets/site.css'), 'utf8');
const script = readFileSync(join(publicDir, 'assets/fractions.js'), 'utf8');
for (const rule of [...script.matchAll(/'(\.frac[^']*)'/g)].map((m) => m[1])) {
  if (!siteCss.includes(rule)) problems.push(`fractions.js fallback CSS differs from site.css: ${rule}`);
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`Fractions OK: ${fractions} stacked fractions on practice pages, ${markers} fraction markers across the site, none written with ÷ or a bare slash on practice pages.`);
