import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const r=JSON.parse(readFileSync('data/ocr-biology-a/module3/haemoglobin-learn-draft.json','utf8'));
assert.equal(r.status,'draft-not-for-learner-display');
assert.equal(r.haemoglobin.sections.length,5);assert.equal(r.bohr.sections.length,4);
for(const section of [...r.haemoglobin.sections,...r.bohr.sections]){
 assert(section.title&&section.text.length&&section.question.ask&&section.question.hint&&section.question.why);
 assert.equal(section.question.options.length,4);assert.equal(section.question.options.filter(o=>o.right).length,1);
 assert(section.question.options.every(o=>o.right||o.why));
}
assert.deepEqual([...r.haemoglobin.sections,...r.bohr.sections].filter(x=>x.sourceFigure).map(x=>x.sourceFigure),['haemo/0','haemo/1','bohr/0','bohr/1']);
console.log('Nine unpublished haemoglobin Learn cards and four retained source figure references checked.');
