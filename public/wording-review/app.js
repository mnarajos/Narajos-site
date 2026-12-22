// Wording review: for the site owner. Shows one term at a time where the dictionary, glossary and flashcards
// word the same idea differently for the same course, and collects a proposal for each to paste to Codex.
// Read-only: it loads the data files the student pages use and never writes to the site.
(async function () {
  const $ = id => document.getElementById(id);
  const step = $('step'), status = $('status'), course = $('course');
  const norm = s => String(s || '').toLowerCase().replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
  const same = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const levelOf = c => /^alevel/.test(c) ? 'alevel' : c;
  const names = { ks3: 'KS3', gcse: 'GCSE', alevel: 'A-level', aaq: 'AAQ' };
  const node = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };

  let data;
  try { data = await (await fetch('/dictionary/data.json')).json(); }
  catch (error) { status.textContent = 'The dictionary could not be loaded. Reload the page to try again.'; return; }

  // term key -> { term, rows: [{ where, levels, text, ref }] }. "text" is always the definition side.
  const terms = new Map(), alias = new Map();
  const slot = (key, term) => { if (!terms.has(key)) terms.set(key, { term, rows: [] }); return terms.get(key); };
  for (const e of data.entries) {
    const key = norm(e.term); if (!key) continue;
    slot(key, e.term).rows.push({ where: 'Dictionary', levels: [...new Set(e.courses.map(levelOf))], text: e.definition, ref: e.id });
    for (const a of e.aliases || []) if (norm(a) && !alias.has(norm(a))) alias.set(norm(a), key);
  }
  for (const g of window.SiteVocabularyData || []) {
    if (!g || !g.term || !g.meaning) continue;
    let key = norm(g.term); if (!terms.has(key) && alias.has(key)) key = alias.get(key);
    slot(key, g.term).rows.push({ where: 'Glossary', levels: [...new Set((g.courses || []).map(levelOf))], text: g.meaning, ref: g.id || '' });
    for (const v of g.variants || []) if (norm(v) && !alias.has(norm(v)) && !terms.has(norm(v))) alias.set(norm(v), key);
  }
  const find = text => { const key = norm(text); return terms.has(key) ? key : alias.get(key) || ''; };
  // A flashcard belongs to a term when its answer is the term (the clue is the definition),
  // or its clue asks for the term's definition (the answer is the definition).
  const card = (level, ref, clue, answer) => {
    const asked = /^(?:define|what is meant by|what is|what are)\s+(?:the term\s+)?(?:an?\s+|the\s+)?(.+?)\??$/i.exec(String(clue).trim());
    if (find(answer)) terms.get(find(answer)).rows.push({ where: 'Flashcard', levels: [level], text: clue, ref });
    else if (asked && find(asked[1])) terms.get(find(asked[1])).rows.push({ where: 'Flashcard', levels: [level], text: answer, ref });
  };
  try { for (const [deck, list] of Object.entries(CARDS)) list.forEach((c, i) => card('alevel', 'A-level deck ' + deck + ', card ' + (i + 1), c[0], c[1])); } catch (error) { /* deck not loaded */ }
  for (const [deck, list] of Object.entries(window.KeystoneGcseDecks || {})) list.forEach((c, i) => card('gcse', 'GCSE deck ' + deck + ', card ' + (i + 1), c[0], c[1]));
  for (const group of window.KeystoneF171Recall || []) (group[2] || []).forEach((c, i) => card('aaq', 'Human Biology ' + group[0] + ' ' + group[1] + ', card ' + (i + 1), c[0], c[1]));

  const hash = text => { let x = 2166136261; for (let i = 0; i < text.length; i++) { x ^= text.charCodeAt(i); x = Math.imul(x, 16777619); } return (x >>> 0).toString(36); };
  // One unit = one term in one course level with two or more different wordings. Identical wordings are merged.
  const order = { Dictionary: 0, Glossary: 1, Flashcard: 2 }, units = [];
  for (const key of [...terms.keys()].sort()) {
    const t = terms.get(key);
    for (const level of Object.keys(names)) {
      const wordings = [];
      for (const r of t.rows.filter(r => r.levels.includes(level)).sort((a, b) => order[a.where] - order[b.where])) {
        let w = wordings.find(w => same(w.text) === same(r.text));
        if (!w) wordings.push(w = { text: r.text, where: [], refs: [] });
        if (!w.where.includes(r.where)) w.where.push(r.where);
        if (r.ref) w.refs.push(r.where + ' ' + r.ref);
      }
      // The id changes when any wording changes, so a term comes back for review if its wording is edited later.
      if (wordings.length > 1) units.push({ term: t.term, level, wordings, id: key + '|' + level + '|' + hash(wordings.map(w => same(w.text)).sort().join('|')) });
    }
  }

  // A small seeded shuffle, so a set number always gives the same ten terms.
  function pick(list, seed) {
    let a = seed >>> 0; const rand = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const copy = list.slice(); for (let i = copy.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; }
    return copy.slice(0, 10);
  }
  // Mark the words that are not in every wording, so the difference is easy to see.
  // When most of the words differ, marking them all only adds clutter, so nothing is marked.
  function marked(text, others, on) {
    const words = s => new Set(same(s).split(' ')), rest = others.map(words), out = node('span', '', 'wr-text');
    const odd = part => { const w = same(part); return !!w && !rest.every(set => w.split(' ').every(x => set.has(x))); };
    const parts = String(text).split(/(\s+)/);
    if (on === undefined) return parts.filter(odd).length / Math.max(1, parts.filter(same).length);
    for (const part of parts) if (on && odd(part)) out.append(node('mark', part)); else out.append(part);
    return out;
  }

  let shown = [], set = 0, at = 0, answers = [], pool = 0, total = 0;
  const key = () => 'narajos-wording-review-' + set + '-' + course.value;
  const save = () => { try { sessionStorage.setItem(key(), JSON.stringify({ ids: shown.map(u => u.id), answers })); } catch (error) { /* decisions then last until the page closes */ } };
  const load = () => { try { const a = JSON.parse(sessionStorage.getItem(key()) || 'null'); return a && Array.isArray(a.ids) && Array.isArray(a.answers) ? a : null; } catch (error) { return null; } };
  // Terms already decided are remembered in this browser, so a new set only brings terms not yet decided.
  const DONE = 'narajos-wording-review-done-v1';
  const done = () => { try { const a = JSON.parse(localStorage.getItem(DONE) || '[]'); return new Set(Array.isArray(a) ? a : []); } catch (error) { return new Set(); } };
  const remember = () => { try { const d = done(); shown.forEach((u, i) => { if (answers[i] && answers[i].choice) d.add(u.id); }); localStorage.setItem(DONE, JSON.stringify([...d])); } catch (error) { /* without storage, decided terms can come round again */ } };

  function start() {
    const decided = done(), inCourse = units.filter(u => course.value === 'all' || u.level === course.value);
    const list = inCourse.filter(u => !decided.has(u.id)), kept = load();
    pool = list.length; total = inCourse.length;
    // A set in progress in this tab is kept as it was, so a reload does not lose or reshuffle it.
    const again = kept ? kept.ids.map(id => units.find(u => u.id === id)) : [];
    if (kept && again.length && again.every(Boolean)) { shown = again; answers = kept.answers; } else { shown = pick(list, set); answers = []; }
    at = 0;
    const url = new URL(location.href); url.searchParams.set('set', set); if (course.value === 'all') url.searchParams.delete('course'); else url.searchParams.set('course', course.value);
    history.replaceState(null, '', url);
    render(false);
  }

  function render(focus) {
    step.replaceChildren();
    if (!shown.length) { status.textContent = total ? 'You have decided all ' + total + ' terms with more than one wording for this course.' : 'No terms have more than one wording for this course.'; return; }
    if (at >= shown.length) return finish(focus);
    const u = shown[at], a = answers[at] || {}, box = node('section', '', 'wr-card');
    status.textContent = 'Term ' + (at + 1) + ' of ' + shown.length + ' · set ' + set + ' · ' + pool + ' of ' + total + ' terms still to decide';
    box.append(node('h2', u.term), node('p', names[u.level], 'wr-level'));
    const field = node('fieldset'); field.append(node('legend', 'Which should we use?'));
    const option = (value, content) => { const label = node('label', '', 'wr-choice'), input = node('input'); input.type = 'radio'; input.name = 'choice'; input.value = value; input.checked = a.choice === value;
      input.addEventListener('change', () => { answers[at] = Object.assign({}, answers[at], { choice: value }); save(); }); label.append(input, content); field.append(label); };
    const others = w => u.wordings.filter(x => x !== w).map(x => x.text), close = u.wordings.every(w => marked(w.text, others(w)) <= 0.4);
    u.wordings.forEach((w, i) => { const span = node('span'); span.append(node('span', w.where.join(' and '), 'wr-where'), marked(w.text, others(w), close)); option('use-' + i, span); });
    option('fine', node('span', 'Fine as they are', 'wr-plain'));
    option('discuss', node('span', 'Not sure, discuss', 'wr-plain'));
    const noteLabel = node('label', 'Note for Codex (optional)'); noteLabel.htmlFor = 'note';
    const note = node('textarea', '', 'wr-note'); note.id = 'note'; note.value = a.note || '';
    note.addEventListener('input', () => { answers[at] = Object.assign({}, answers[at], { note: note.value }); save(); });
    const nav = node('div', '', 'wr-nav'), back = node('button', 'Back', 'wr-btn'), next = node('button', at === shown.length - 1 ? 'Finish' : 'Next', 'wr-btn primary');
    back.type = next.type = 'button'; back.disabled = at === 0;
    back.addEventListener('click', () => { at--; render(true); }); next.addEventListener('click', () => { at++; render(true); });
    nav.append(back, next);
    const refs = node('details', '', 'wr-refs'); refs.append(node('summary', 'References for Codex'));
    u.wordings.forEach(w => refs.append(node('p', w.refs.join('; '))));
    box.append(field, noteLabel, note, nav, refs); step.append(box);
    if (focus) step.focus();
  }

  function report() {
    const line = (u, a, i) => {
      const all = u.wordings.map(w => '   - ' + w.refs.join('; ') + ': "' + w.text + '"').join('\n'), c = a.choice || '';
      const verdict = c === 'fine' ? 'Fine as they are.' : c === 'discuss' ? 'Not sure, discuss.' : /^use-/.test(c) ? 'Use this one: "' + u.wordings[+c.slice(4)].text + '"' : 'No decision.';
      return (i + 1) + '. ' + u.term + ' (' + names[u.level] + '): ' + verdict + (a.note && a.note.trim() ? '\n   Note: ' + a.note.trim() : '') + '\n' + all;
    };
    return 'Wording review, set ' + set + (course.value === 'all' ? '' : ' (' + names[course.value] + ')') + '\nThese are my proposals. Please check each against the evidence before changing anything.\n\n' + shown.map((u, i) => line(u, answers[i] || {}, i)).join('\n\n');
  }

  function finish(focus) {
    const count = shown.filter((u, i) => answers[i] && answers[i].choice).length, box = node('section', '', 'wr-card');
    remember();
    status.textContent = 'Set ' + set + ' finished: ' + count + ' of ' + shown.length + ' decided. Decided terms will not come up again.';
    box.append(node('h2', 'Your decisions'), node('p', 'Copy this and paste it into your chat with Codex.'));
    const out = node('textarea', '', 'wr-out'); out.readOnly = true; out.value = report(); out.setAttribute('aria-label', 'Your decisions as text');
    const nav = node('div', '', 'wr-nav'), back = node('button', 'Back', 'wr-btn'), copy = node('button', 'Copy my decisions', 'wr-btn primary'); back.type = copy.type = 'button';
    back.addEventListener('click', () => { at = shown.length - 1; render(true); });
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(out.value); status.textContent = 'Copied. Paste it into your chat with Codex.'; }
      catch (error) { out.focus(); out.select(); status.textContent = 'Copying is not available here. The text is selected so you can copy it yourself.'; }
    });
    nav.append(back, copy); box.append(out, nav); step.append(box);
    if (focus) step.focus();
  }

  const fresh = () => 1000 + Math.floor(Math.random() * 9000);
  const params = new URLSearchParams(location.search);
  if ([...course.options].some(o => o.value === params.get('course'))) course.value = params.get('course');
  set = /^\d{1,9}$/.test(params.get('set') || '') ? Number(params.get('set')) : fresh();
  course.addEventListener('change', () => { remember(); start(); });
  $('reset').addEventListener('click', () => { try { localStorage.removeItem(DONE); } catch (error) { /* nothing was stored */ } set = fresh(); start(); status.textContent = 'Decided terms are back. ' + status.textContent; });
  $('another').addEventListener('click', () => { remember(); set = fresh(); start(); });
  start();
})();
