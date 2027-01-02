/* Photosynthesis and respiration equations contain reactants and products only (owner decision, 2 January 2027).
   Light, chlorophyll, energy, ATP and heat are never written in the equation: not above the arrow, not beside it
   and not as a term. Text must not say that they belong there either. */
import fs from 'node:fs';
import path from 'node:path';
const EXTRA = '(?:sun)?light(?: energy)?|chlorophyll|energy|ATP|heat';
const TAG = '(?:\\s|<[^>]+>|&nbsp;)*';
const ARROW = '(?:→|⟶|&rarr;|\\\\u2192|-->)';
const rules = [
  ['an extra word beside the arrow', new RegExp(`carbon dioxide${TAG}\\+${TAG}water${TAG}\\(?(?:${EXTRA})\\)?${TAG}${ARROW}|carbon dioxide${TAG}\\+${TAG}water${TAG}${ARROW}${TAG}\\(?(?:${EXTRA})\\)?${TAG}${ARROW}?${TAG}glucose`, 'i')],
  ['an extra term in photosynthesis', new RegExp(`(?:${EXTRA})${TAG}\\+${TAG}carbon dioxide${TAG}\\+${TAG}water|carbon dioxide${TAG}\\+${TAG}water${TAG}\\+${TAG}\\(?(?:${EXTRA})|glucose${TAG}\\+${TAG}oxygen${TAG}(?![^.]{0,4}${ARROW})\\(?\\+${TAG}\\(?(?:${EXTRA})`, 'i')],
  ['an extra term in respiration', new RegExp(`${ARROW}${TAG}(?:carbon dioxide${TAG}\\+${TAG}water|water${TAG}\\+${TAG}carbon dioxide|lactic acid|ethanol${TAG}\\+${TAG}carbon dioxide|carbon dioxide${TAG}\\+${TAG}ethanol)${TAG}\\(?${TAG}\\+${TAG}\\(?${TAG}(?:${EXTRA})\\b`, 'i')],
  ['a label on the arrow', new RegExp(`\\barrow["']?\\s*:\\s*["'](?:${EXTRA})`, 'i')],
  ['text saying it goes on the arrow', new RegExp(`(?:photosynth|respir|light|chlorophyll|energy)[^"'\`]{0,160}(?:written|shown|goes|put|placed)[^"'\`.]{0,20}(?:above|over|on) the arrow`, 'i')],
];
const problems = []; let files = 0;
(function walk(dir) {
  for (const e of fs.readdirSync(dir, {withFileTypes: true})) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) { walk(f); continue; }
    if (!/\.(js|html|json|svg)$/.test(e.name)) continue;
    const s = fs.readFileSync(f, 'utf8'); files++;
    for (const [name, re] of rules) { const m = re.exec(s); if (m) problems.push(`${path.relative('public', f)}: ${name}: …${s.slice(Math.max(0, m.index - 40), m.index + m[0].length + 30).replace(/\s+/g, ' ')}…`); }
  }
})('public');
if (problems.length) { console.error(problems.join('\n')); console.error(`${problems.length} photosynthesis or respiration equation(s) include something that is not a reactant or a product.`); process.exit(1); }
console.log(`Photosynthesis and respiration equations name only reactants and products (${files} files checked).`);
