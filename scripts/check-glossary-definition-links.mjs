// Run once the reviewed link inventory and definition alignment are ready.
// `differs` is a deliberate, documented exception; empty reasons do not count.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

export function checkDefinitionLinks(keywords, entries, links) {
  const keywordsById = new Map();
  const entriesById = new Map();
  for (const keyword of keywords) {
    assert(!keywordsById.has(keyword.id), `duplicate keyword: ${keyword.id}`);
    keywordsById.set(keyword.id, keyword);
  }
  for (const entry of entries) {
    assert(!entriesById.has(entry.id), `duplicate dictionary entry: ${entry.id}`);
    entriesById.set(entry.id, entry);
  }
  for (const id of keywordsById.keys()) {
    assert(Object.hasOwn(links, id), `missing inventory record: ${id}`);
  }
  for (const [id, link] of Object.entries(links)) {
    const keyword = keywordsById.get(id);
    assert(keyword, `unknown keyword: ${id}`);
    assert(link && typeof link === 'object' && !Array.isArray(link), `invalid link: ${id}`);
    if (Object.hasOwn(link, 'differs')) {
      assert(typeof link.differs === 'string' && link.differs.trim(), `empty difference reason: ${id}`);
    }
    if (Object.hasOwn(link, 'reason')) {
      assert(link.entry === null && typeof link.reason === 'string' && link.reason.trim(), `invalid missing-entry reason: ${id}`);
    }
    if (link.entry === null) {
      assert(!Object.hasOwn(link, 'differs'), `unlinked keyword cannot have a difference reason: ${id}`);
      continue;
    }
    assert(typeof link.entry === 'string', `missing entry for ${id}`);
    const entry = entriesById.get(link.entry);
    assert(entry, `unknown dictionary entry ${link.entry} for ${id}`);
    assert(Array.isArray(keyword.courses) && keyword.courses.length > 0 && keyword.courses.every(course => entry.courses.includes(course)), `wrong course for ${id}`);
    assert(typeof keyword.meaning === 'string' && typeof entry.definition === 'string', `missing definition for ${id}`);
    if (keyword.meaning !== entry.definition) {
      assert(typeof link.differs === 'string' && link.differs.trim(), `different definitions with no reason: ${id} → ${link.entry}`);
    }
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
  const context = {window: {}};
  vm.createContext(context);
  for (const path of ['public/assets/vocabulary-school-data.js', 'public/alevel/vocabulary-topics-1-4.js', 'public/alevel/vocabulary-topics-5-8.js', 'public/alevel/vocabulary-skills.js']) {
    vm.runInContext(read(path), context);
  }
  const keywords = [
    ...context.window.SiteVocabularyData,
    ...context.window.ALevelVocabularyData.map(keyword => ({...keyword, courses: ['alevel-biology']})),
  ];
  const entries = JSON.parse(read('public/dictionary/data.json')).entries;
  const links = JSON.parse(read('data/science-dictionary/glossary-links.json'));
  checkDefinitionLinks(keywords, entries, links);
  console.log(`Definition links: ${Object.keys(links).length} records checked.`);
}
