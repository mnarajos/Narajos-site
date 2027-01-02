import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const draft=JSON.parse(readFileSync('data/ocr-biology-a/module3/carbon-dioxide-transport-draft.json','utf8'));
assert.equal(draft.status,'draft-not-for-learner-display');
assert.equal(draft.sections.length,6);
assert.equal(draft.takeHome.length,4);
for(const section of draft.sections){
 assert(section.title&&section.text.length&&section.question.ask&&section.question.hint&&section.question.why);
 assert.equal(section.question.options.length,4);
 assert.equal(section.question.options.filter(option=>option.right).length,1);
 assert(section.question.options.every(option=>option.right||option.why));
}
for(const term of ['carbonic anhydrase','haemoglobinic acid','hydrogencarbonate','chloride shift'])assert(JSON.stringify(draft.sections).toLowerCase().includes(term));
console.log('Six unpublished carbon-dioxide transport cards cover the OCR specification terms.');
