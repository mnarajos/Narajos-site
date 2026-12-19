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
    if (block.includes('÷')) problems.push(`${dir.name}: "÷" used in a marking point or model answer; use the stacked fraction`);
    for (const m of block.matchAll(/<li>([^<]*\d\/\d[^<]*)<\/li>/g)) problems.push(`${dir.name}: bare number/number in a point: ${m[1]}`);
    for (const m of block.matchAll(/<span class="frac"([^>]*)>/g)) {
      fractions++;
      if (!/role="math"/.test(m[1]) || !/aria-label="[^"]+ over [^"]+"/.test(m[1])) problems.push(`${dir.name}: fraction without role="math" and an "x over y" aria-label`);
    }
  }
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`Fractions OK: ${fractions} stacked fractions, none written with ÷ or a bare slash.`);
