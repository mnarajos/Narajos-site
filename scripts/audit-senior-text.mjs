// Prints a language audit of every Year 9, 10 and 11 catch-up lesson from the
// lesson data: sentence length, missing hints and instruction wording.
// Usage: node scripts/audit-senior-text.mjs [--all]
import { year9 } from "../public/assets/school-catchup-year9.js";
import { gcseCatchup } from "../public/assets/gcse-catchup-data.js";
import { seniorHints } from "../public/assets/school-catchup-senior-hints.js";

// These three keep their own native flows and hints.
const native = new Set(["photosynthesis-limits", "salt-electrolysis", "respiration-exercise"]);

const all = {...year9, ...gcseCatchup};
const words = text => text.trim().split(/\s+/).filter(Boolean).length;
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean);
const long = text => sentences(text).filter(sentence => words(sentence) > 25);
const rows = [];
for (const [id, lesson] of Object.entries(all)) {
  const issues = [];
  const texts = [["notice", lesson.notice], ["idea", lesson.idea], ["hook", lesson.hook]];
  lesson.steps.forEach((step, i) => {
    texts.push([`step${i + 1} prompt`, step.prompt], [`step${i + 1} reasoning`, step.reasoning]);
    if (step.teach) texts.push([`step${i + 1} teach`, step.teach[1].replaceAll("**", "")]);
    if (!native.has(id) && !seniorHints[id]?.steps?.[i]) issues.push(`step${i + 1} has no question-specific hint`);
  });
  if (lesson.retry) texts.push(["retry prompt", lesson.retry.prompt]);
  for (const [name, text] of texts) {
    if (!text) continue;
    for (const sentence of long(text)) issues.push(`${name}: ${words(sentence)} words: ${sentence.slice(0, 90)}`);
  }
  if (/\?/.test(lesson.notice)) issues.push("notice is a question");
  if (!lesson.steps.some(step => step.teach || step.worked)) issues.push("no teaching before the questions");
  const imperative = /^(find|trace|compare|look|read|use|press|choose)/i.test(lesson.notice);
  rows.push([id, lesson.year, lesson.code, lesson.steps.length, imperative ? "instr" : "other", issues]);
}
for (const [id, year, code, steps, kind, issues] of rows) {
  if (!issues.length && !process.argv.includes("--all")) continue;
  console.log(`${year} ${code} ${id} (${steps} steps, notice ${kind})`);
  for (const issue of issues) console.log("   - " + issue);
}
console.log(`\n${rows.length} lessons, ${rows.filter(row => row[5].length).length} with issues, ${rows.reduce((n, row) => n + row[5].length, 0)} issues in total`);
