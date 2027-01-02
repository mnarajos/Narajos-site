import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const base='data/ocr-biology-a/module3/';
const draft=JSON.parse(readFileSync(base+'xylem-learn-draft.json','utf8'));
const source=JSON.parse(readFileSync(base+'plant-transport-review.json','utf8')).lessons.find(x=>x.id==='xylem');
const root=JSON.parse(readFileSync(base+'root-pathways-draft.json','utf8'));
assert.equal(draft.status,'draft-not-for-learner-display');assert.equal(draft.sections.length,8);
assert.equal(draft.sections[0].text[0],source.concept.key[0]);assert.equal(draft.sections[1].text[0],source.concept.key[1]);assert.equal(draft.sections[2].text[0],source.concept.key[2]);
for(let i=0;i<3;i++)assert.equal(draft.sections[5+i].text[0],root.learnDraft[i].text[0]);
for(const s of draft.sections){assert.equal(s.question.options.length,4);assert.equal(s.question.options.filter(o=>o.right).length,1);assert(s.question.options.every(o=>o.right||o.why));}
assert.deepEqual(draft.sections.filter(x=>x.sourceFigure).map(x=>x.sourceFigure),['water-potential','cohesion','transpiration-air','potometer','root-pathways']);
console.log('Eight unpublished xylem and root-pathway cards retain the reviewed teaching and source figure references.');
