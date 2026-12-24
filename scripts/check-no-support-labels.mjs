// A correct answer is never labelled by how much help it took (owner decision, 24 December 2026;
// docs/learning-and-ui-standards.md, "Progress, simulations and accessibility"). Flashcard totals are separate.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
const LABEL = /right after support|right first time, without help|(answered )?correct(ly)? (with support|after (support|another try|feedback, a hint))|answered correctly first time|class="badge[^"]*">right first time/i;
const files = [];
(function walk(dir) { for (const e of readdirSync(dir, { withFileTypes: true })) { const p = join(dir, e.name); if (e.isDirectory()) walk(p); else if (/\.(html|js)$/.test(p)) files.push(p); } })('public');
const found = files.flatMap(f => readFileSync(f, 'utf8').split('\n').flatMap((line, i) => LABEL.test(line) ? [`${f}:${i + 1} ${line.match(LABEL)[0]}`] : []));
assert.deepEqual(found, [], 'pages label a correct answer by the help used');
console.log(`Support labels: none in ${files.length} page and script files.`);
