import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const r=JSON.parse(readFileSync('data/ocr-biology-a/module3/phloem-loading-draft.json','utf8'));
assert.equal(r.status,'draft-not-for-learner-display');assert.equal(r.questions.length,4);assert.equal(r.learnDraft.length,3);
for(const q of r.questions){assert.equal(q.opts.length,4);assert.equal(q.fb.length,4);assert.equal(q.fb[q.a],null);assert(q.fb.every((x,i)=>i===q.a||typeof x==='string'&&x.length));}
assert(r.questions.some(q=>/gradient/.test(q.opts[q.a])));assert(r.evidence.some(x=>x.use.includes('co-transport')));
console.log('Four OCR phloem-loading questions and three Learn cards checked.');
