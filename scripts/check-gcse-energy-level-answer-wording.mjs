// Keep the electron-shell and reaction-profile senses in their own GCSE topics.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const c={window:{}};
runInNewContext(readFileSync(new URL('../public/assets/vocabulary-school-data.js',import.meta.url),'utf8'),c);
const shell=c.window.SiteVocabularyData.find(x=>x.id==='gcse-energy-level');
const profile=c.window.SiteVocabularyData.find(x=>x.id==='gcse-energy-level-profile');
assert(shell&&profile,'both energy-level senses exist');
assert.deepEqual(Array.from(shell.topics),['c1']);
assert.deepEqual(Array.from(profile.topics),['c5','c6']);
assert.equal(shell.meaning,'A shell in an atom where electrons are found.');
assert.equal(profile.meaning,'The relative energy of reactants or products, shown by the height of the line on a reaction profile.');
assert(new RegExp(shell.match.cue,'i').test('electron shell'));
assert(new RegExp(profile.match.cue,'i').test('reaction profile'));
console.log('GCSE energy-level senses are scoped to the right topics.');
