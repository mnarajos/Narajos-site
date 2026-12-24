// Preserve the specific course/meaning choices reviewed in earlier batches.
// Definition equality, course flags and duplicate IDs are checked by the general guard.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const reviewed = JSON.parse(read('data/science-dictionary/reviewed-senses.json'));
const links = JSON.parse(read('data/science-dictionary/glossary-links.json'));
for (const [keyword, entry] of Object.entries(reviewed)) {
  assert.equal(links[keyword]?.entry, entry, `${keyword}: reviewed dictionary sense`);
}
console.log(`Reviewed glossary senses: ${Object.keys(reviewed).length} mappings checked.`);
