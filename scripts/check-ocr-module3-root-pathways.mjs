import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const base='data/ocr-biology-a/module3/';
const draft=JSON.parse(readFileSync(base+'root-pathways-draft.json','utf8'));
const source=JSON.parse(readFileSync(base+'plant-transport-source.json','utf8'));
assert.equal(draft.status,'draft-not-for-learner-display');assert.equal(draft.learnDraft.length,3);assert.equal(draft.questions.length,4);
for(const q of draft.questions){assert.equal(q.opts.length,4);assert.equal(q.fb.length,4);assert.equal(q.fb[q.a],null);assert(q.fb.every((x,i)=>i===q.a||typeof x==='string'&&x.length));}
const bank=Object.fromEntries(source.plantQuestionBank.sets.map(s=>[s.id,s]));
for(const [i,id] of ['stretch_apoplast_cellulose','stretch_plasmodesmata','stretch_casparian_barrier'].entries())assert.equal(draft.learnDraft[i].text[0],bank[id].context[0]);
console.log('Root pathway draft preserves three source explanations and checks four questions.');
