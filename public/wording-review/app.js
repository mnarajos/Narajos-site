// Wording review: picks ten terms and shows their wording in the dictionary, glossary and flashcards.
// Read-only. It loads the same data files the student pages use, so it always shows the live wording.
(async function () {
  const $ = id => document.getElementById(id);
  const items = $('items'), status = $('status'), course = $('course');
  const norm = s => String(s || '').toLowerCase().replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
  const same = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const levelOf = c => /^alevel/.test(c) ? 'alevel' : c;
  const names = { ks3: 'KS3', gcse: 'GCSE', alevel: 'A-level', aaq: 'AAQ' };
  const node = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };

  let data;
  try { data = await (await fetch('/dictionary/data.json')).json(); }
  catch (error) { status.textContent = 'The dictionary could not be loaded. Reload the page to try again.'; return; }

  // term key -> { term, rows: [{ where, levels, text, ref, definition }] }
  const terms = new Map(), alias = new Map();
  const slot = (key, term) => { if (!terms.has(key)) terms.set(key, { term, rows: [] }); return terms.get(key); };
  for (const e of data.entries) {
    const key = norm(e.term); if (!key) continue;
    slot(key, e.term).rows.push({ where: 'Dictionary', levels: [...new Set(e.courses.map(levelOf))], text: e.definition, definition: true,
      ref: e.id + (e.sense && e.sense !== 'General' ? ' · ' + e.sense : '') });
    for (const a of e.aliases || []) if (norm(a) && !alias.has(norm(a))) alias.set(norm(a), key);
  }
  for (const g of window.SiteVocabularyData || []) {
    if (!g || !g.term || !g.meaning) continue;
    let key = norm(g.term); if (!terms.has(key) && alias.has(key)) key = alias.get(key);
    slot(key, g.term).rows.push({ where: 'Glossary', levels: [...new Set((g.courses || []).map(levelOf))], text: g.meaning, definition: true, ref: g.id || '' });
    for (const v of g.variants || []) if (norm(v) && !alias.has(norm(v)) && !terms.has(norm(v))) alias.set(norm(v), key);
  }
  const find = text => { const key = norm(text); return terms.has(key) ? key : alias.get(key) || ''; };
  // A flashcard belongs to a term when its answer is the term, or its clue asks for the term's definition.
  const card = (level, ref, clue, answer) => {
    const asked = /^(?:define|what is meant by|what is|what are)\s+(?:the term\s+)?(?:an?\s+|the\s+)?(.+?)\??$/i.exec(String(clue).trim());
    const key = find(answer) || (asked ? find(asked[1]) : '');
    if (key) terms.get(key).rows.push({ where: 'Flashcard', levels: [level], text: clue + ' → ' + answer, ref });
  };
  try { for (const [deck, list] of Object.entries(CARDS)) list.forEach((c, i) => card('alevel', 'A-level deck ' + deck + ', card ' + (i + 1), c[0], c[1])); } catch (error) { /* deck not loaded */ }
  for (const [deck, list] of Object.entries(window.KeystoneGcseDecks || {})) list.forEach((c, i) => card('gcse', 'GCSE deck ' + deck + ', card ' + (i + 1), c[0], c[1]));
  for (const group of window.KeystoneF171Recall || []) (group[2] || []).forEach((c, i) => card('aaq', 'Human Biology ' + group[0] + ' ' + group[1] + ', card ' + (i + 1), c[0], c[1]));

  const order = { Dictionary: 0, Glossary: 1, Flashcard: 2 };
  const all = [...terms.entries()].filter(([, t]) => t.rows.length > 1).sort((a, b) => a[0] < b[0] ? -1 : 1).map(([, t]) => t);
  all.forEach(t => t.rows.sort((a, b) => order[a.where] - order[b.where]));

  // A small seeded shuffle, so a set number always gives the same ten terms.
  function pick(list, seed) {
    let a = seed >>> 0; const rand = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const copy = list.slice(); for (let i = copy.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; }
    return copy.slice(0, 10);
  }
  const label = row => row.where + (row.levels.length ? ' · ' + row.levels.map(l => names[l] || l).join(', ') : '');
  let shown = [], set = 0;

  function render() {
    const pool = all.filter(t => course.value === 'all' || t.rows.some(r => r.levels.includes(course.value)));
    shown = pick(pool, set);
    items.replaceChildren();
    for (const t of shown) {
      const box = node('article', '', 'wr-item'); box.append(node('h2', t.term));
      const defs = [...new Set(t.rows.filter(r => r.definition).map(r => same(r.text)))];
      if (t.rows.filter(r => r.definition).length > 1) box.append(node('p', defs.length > 1 ? 'Definitions differ' : 'Definitions match', 'wr-tag' + (defs.length > 1 ? ' differs' : '')));
      for (const r of t.rows) { const row = node('div', '', 'wr-row'); row.append(node('h3', label(r)), node('p', r.text)); if (r.ref) row.append(node('p', r.ref, 'wr-ref')); box.append(row); }
      items.append(box);
    }
    status.textContent = shown.length ? 'Set ' + set + ': ' + shown.length + ' terms, from ' + pool.length + ' that appear in two or more places.' : 'No terms appear in two or more places for this course.';
    const url = new URL(location.href); url.searchParams.set('set', set); if (course.value === 'all') url.searchParams.delete('course'); else url.searchParams.set('course', course.value);
    history.replaceState(null, '', url);
  }
  const fresh = () => 1000 + Math.floor(Math.random() * 9000);
  const params = new URLSearchParams(location.search);
  if ([...course.options].some(o => o.value === params.get('course'))) course.value = params.get('course');
  set = /^\d{1,9}$/.test(params.get('set') || '') ? Number(params.get('set')) : fresh();
  course.addEventListener('change', render);
  $('another').addEventListener('click', () => { set = fresh(); render(); $('status').scrollIntoView({ block: 'nearest' }); });
  $('copy').addEventListener('click', async () => {
    const text = 'Wording review, set ' + set + (course.value === 'all' ? '' : ' (' + names[course.value] + ')') + '\n\n' + shown.map((t, i) => (i + 1) + '. ' + t.term + '\n' + t.rows.map(r => '   ' + label(r) + (r.ref ? ' [' + r.ref + ']' : '') + ': ' + r.text).join('\n')).join('\n\n');
    try { await navigator.clipboard.writeText(text); status.textContent = 'Set ' + set + ' copied. Paste it into your chat.'; }
    catch (error) { status.textContent = 'Copying is not available in this browser. Select the text on the page instead.'; }
  });
  render();
})();
