import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const data = JSON.parse(readFileSync(new URL('../public/dictionary/data.json', import.meta.url), 'utf8'));
const ids = ['SCI-0137','SCI-0138','SCI-1203','SCI-0802','SCI-1194','SCI-0519','SCI-0917','SCI-1204','SCI-0618','SCI-1205','SCI-0387','SCI-0278','SCI-0688','SCI-1219','SCI-0620','SCI-0417','SCI-1029','SCI-0046','SCI-0025','SCI-0548'];
for (const id of ids) {
  const rows = data.entries.filter(entry => entry.id === id);
  assert.equal(rows.length, 1, `${id}: unique entry`);
  assert(rows[0].courses.includes('gcse'), `${id}: GCSE course flag`);
  const sameTerm = data.entries.filter(entry => entry.id !== id && entry.term.toLowerCase() === rows[0].term.toLowerCase() && entry.courses.includes('gcse'));
  assert.equal(sameTerm.length, 0, `${id}: no duplicate GCSE term`);
}
console.log(`GCSE Biology dictionary: ${ids.length} course flags checked.`);
