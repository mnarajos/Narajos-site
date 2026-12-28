(async function () {
  'use strict';
  const storage = await import('/assets/dictionary-storage.js');
  const $ = id => document.getElementById(id), content = $('content'), notice = $('notice'), course = $('course'), search = $('search');
  const key = 'narajos-dictionary-cards-v1';
  let keywordPicture = null; // assets/keyword-pictures.js: the page works without it
  let entries = [], cards = [], view = 'browse', reviewing = false, loadFailed = false, unreadable = false, page = 0;
  const pageSize = 50, setSize = 12;
  const courseKey = 'narajos-dictionary-course-v1', activeKey = 'narajos-dictionary-review-active-v1';
  const warning = message => { $('storage-warning').hidden = false; $('storage-warning').textContent = message; };
  try { cards = storage.read(); } catch (_) { unreadable = true; warning('Saved flashcards could not be read. Changes will remain in this session so the existing data is not overwritten.'); }
  // Once a write fails, keep subsequent changes in memory: silently resuming
  // persistence could discard this tab's unsaved work or another tab's edits.
  async function change(edit) {
    if (!unreadable) {
      try { const result = await storage.change(edit); cards = result.cards; return result.changed; }
      catch (_) { unreadable = true; warning('Flashcards could not be saved. Changes will remain only in this tab while it is open.'); }
    }
    return edit(cards) !== false;
  }
  window.addEventListener('storage', event => {
    if (unreadable || (event.key !== key && event.key !== null)) return;
    try {
      cards = storage.read();
      // Avoid moving focus or interrupting a review already in progress.
      if (view === 'browse') content.querySelectorAll('[data-card-id]').forEach(action => {
        const saved = Boolean(findCard(action.dataset.cardId, action.dataset.cardCourse));
        updateFlashcardButton(action, saved);
      });
      else if (!reviewing && !content.contains(document.activeElement)) render();
    } catch (_) { unreadable = true; warning('Saved flashcards could not be read. Changes will remain in this session so the existing data is not overwritten.'); }
  });
  const node = (tag, text) => { const el = document.createElement(tag); if (text != null) el.textContent = text; return el; };
  function button(text, handler) { const el = node('button', text); el.type = 'button'; el.addEventListener('click', handler); return el; }
  function updateFlashcardButton(action, saved) {
    const icon = node('span', saved ? '✓' : '+');
    icon.setAttribute('aria-hidden', 'true');
    icon.className = 'flashcard-icon';
    action.replaceChildren(icon, node('span', saved ? 'Saved' : 'Flashcard'));
    action.className = 'flashcard-toggle';
    action.setAttribute('aria-pressed', String(saved));
    const label = saved ? 'Saved — remove flashcard' : 'Add flashcard';
    action.setAttribute('aria-label', label);
    action.title = label;
  }
  const norm = s => String(s || '').normalize('NFKC').toLocaleLowerCase('en-GB').replace(/[‐‑–—]/g, '-').replace(/’/g, "'").replace(/\s+/g, ' ').trim();
  function label(c) { return [...course.options].find(o => o.value === c)?.textContent || c; }
  // Students have already chosen their course, so cards carry only a short level label (KS3, GCSE, A-level, AAQ).
  // The subject is added only when one term is offered for two courses at the same level.
  const levels = {ks3: 'KS3', gcse: 'GCSE', 'alevel-biology': 'A-level', 'alevel-chemistry': 'A-level', 'alevel-physics': 'A-level', 'ocr-biology-a-h420': 'A-level', aaq: 'AAQ'};
  const subjects = {'alevel-biology': 'Biology', 'alevel-chemistry': 'Chemistry', 'alevel-physics': 'Physics', 'ocr-biology-a-h420': 'OCR Biology'};
  function level(c, among) {
    const name = levels[c] || label(c);
    return among && among.filter(other => (levels[other] || label(other)) === name).length > 1 && subjects[c] ? `${name} ${subjects[c]}` : name;
  }
  // "General" says nothing: a meaning label is shown only when it tells two meanings of a term apart.
  const meaning = e => e && e.sense && norm(e.sense) !== 'general' ? e.sense : '';
  function matches(e) { const q = norm(search.value); return (!q || [e.term, ...(e.aliases || [])].some(s => norm(s).includes(q))) && (course.value === 'all' || e.courses.includes(course.value)); }
  function spellingSuggestions(query) {
    if (query.length < 4) return [];
    function close(word) {
      if (Math.abs(word.length - query.length) > 1) return false;
      let i = 0;
      while (i < word.length && word[i] === query[i]) i++;
      const a = word.slice(i), b = query.slice(i);
      if (a.length === b.length) return a.slice(1) === b.slice(1) || (a[0] === b[1] && a[1] === b[0] && a.slice(2) === b.slice(2));
      return a.slice(1) === b || b.slice(1) === a;
    }
    const terms = entries.filter(entry => course.value === 'all' || entry.courses.includes(course.value)).map(entry => entry.term);
    return [...new Set(terms)].filter(term => close(norm(term))).slice(0, 3);
  }
  function findCard(id, c) { return cards.find(x => x.id === id && x.course === c); }
  async function toggle(e, c, shouldAdd) {
    if (!c) return;
    await change(latest => { const index = latest.findIndex(x => x.id === e.id && x.course === c); if (shouldAdd && index < 0) latest.push({id:e.id,course:c}); else if (!shouldAdd && index >= 0) latest.splice(index,1); else return false; });
    render();
    const action = [...content.querySelectorAll('[data-card-id]')].find(el => el.dataset.cardId === e.id && el.dataset.cardCourse === c);
    action?.focus();
  }
  const conceal = window.KeystoneFlashMatch.conceal;
  function entryCard(e) {
    const a = node('article'), title = node('h2', e.term);
    a.className = 'dictionary-word-card';
    a.append(title);
    if (e.triple && course.value === 'gcse') { const tag = node('p', 'Triple only'); tag.className = 'dictionary-triple'; a.append(tag); }
    if (meaning(e)) { const meta = node('p', meaning(e)); meta.className = 'meta'; a.append(meta); }
    a.append(node('p',e.definition));
    if (e.note) a.append(node('p',e.note));
    const figure = keywordPicture && keywordPicture(e.id + '@' + course.value);
    if (figure) a.append(figure);
    (e.links || []).forEach(link => { if ((!link.course || link.course === course.value) && typeof link.href === 'string' && link.href.startsWith('/') && !link.href.startsWith('//')) { const p = node('p'), l = node('a',link.label); l.href = link.href; p.append(l); a.append(p); } });
    const action = button('', () => toggle(e, course.value, !findCard(e.id, course.value)));
    action.dataset.cardId = e.id;
    action.dataset.cardCourse = course.value;
    updateFlashcardButton(action, Boolean(findCard(e.id, course.value)));
    a.append(action);
    return a;
  }
  function render() {
    content.replaceChildren(); notice.textContent = '';
    $('browse').setAttribute('aria-pressed', String(view === 'browse'));
    $('collection').setAttribute('aria-pressed', String(view === 'collection'));
    if (loadFailed) { notice.textContent = 'The dictionary could not be loaded. Please try again later.'; return; }
    if (!entries.length) { notice.textContent = 'Dictionary entries are awaiting departmental review and are not yet available.'; return; }
    if (!course.value) { notice.textContent = 'Choose your course to see its words.'; return; }
    document.querySelector('.controls').hidden = false;
    // One word can have a different meaning or picture in each course, so words are looked up one course at a time.
    // "All sciences" is for My flashcards, where it shows every saved card together.
    const lookup = view === 'browse' && course.value !== 'all';
    search.hidden = !lookup; if (search.labels[0]) search.labels[0].hidden = !lookup;
    if (view === 'browse') {
      const query = norm(search.value);
      if (!lookup) { notice.textContent = 'Choose your course to look up a word. “All sciences” is for My flashcards.'; return; }
      const found = entries.filter(matches);
      if (query) found.sort((x, y) => Number(norm(y.term) === query) - Number(norm(x.term) === query));
      const pages = Math.ceil(found.length / pageSize);
      if (!found.length && query) {
        const suggestions = spellingSuggestions(query);
        if (suggestions.length) {
          content.append(node('p', 'Did you mean one of these terms?'));
          for (const term of suggestions) content.append(button(term, () => { search.value = term; search.focus(); render(); }));
        }
      }
      page = Math.max(0, Math.min(page, pages - 1));
      const first = page * pageSize, end = Math.min(first + pageSize, found.length);
      notice.textContent = found.length ? `Showing ${first + 1}–${end} of ${found.length} meanings.` : 'No matching meanings. Try another term or course.';
      function pager() {
        const nav = node('nav'); nav.className = 'dictionary-pages'; nav.setAttribute('aria-label', 'Dictionary results pages');
        const goTo = target => {
          page = target;
          render();
          notice.tabIndex = -1;
          notice.focus();
          notice.scrollIntoView({block:'start'});
        };
        const previous = button('‹', () => goTo(page - 1));
        const next = button('›', () => goTo(page + 1));
        previous.setAttribute('aria-label', 'Previous page');
        next.setAttribute('aria-label', 'Next page');
        previous.title = 'Previous page';
        next.title = 'Next page';
        previous.disabled = page === 0;
        next.disabled = page >= pages - 1;
        const numbers = node('div');
        numbers.className = 'dictionary-page-numbers';
        for (let index = 0; index < pages; index++) {
          const number = button(String(index + 1), () => goTo(index));
          number.setAttribute('aria-label', `Page ${index + 1}`);
          if (index === page) number.setAttribute('aria-current', 'page');
          numbers.append(number);
        }
        nav.append(previous, numbers, next);
        return nav;
      }
      if (pages > 1) content.append(pager());
      found.slice(first, end).forEach(e => content.append(entryCard(e)));
      if (pages > 1) content.append(pager());
      return;
    }
    renderCollection();
  }

  // ----- My flashcards: the shared flashcard review (assets/flashcard-runner.js) -----
  // Saved cards and their review history stay where they have always been (narajos-dictionary-cards-v1), so
  // nothing a student has saved is moved or lost. The shared review reads and writes that history through this adapter.
  const R = window.KeystoneReview, plain = R.open('science-dictionary');
  const reviewId = c => c.id + '@' + c.course;
  function cardFor(id) { const at = String(id).lastIndexOf('@'); return at < 0 ? null : findCard(id.slice(0, at), id.slice(at + 1)) || null; }
  const entryFor = c => c ? entries.find(e => e.id === c.id && e.courses.includes(c.course)) : null;
  // When a course gets its own entry for a term, the old entry loses that course. A saved card then moves to the
  // new entry and keeps its review history, but only for the reviewed pairs listed here: matching by term alone
  // could move a card to a different meaning (an electrical cell to a living cell). One line per split:
  // 'old ID|course': 'new ID'. A line does nothing until the data has made the change.
  const MOVED = {
    'SCI-0187|aaq': 'SCI-1301', // aaq-concentration
    'SCI-1159|aaq': 'SCI-1302', // aaq-microscopy-resolution
    'SCI-0638|aaq': 'SCI-1303', // aaq-pathogen
    'SCI-0035|aaq': 'SCI-1304', // aaq-allele
    'SCI-0158|aaq': 'SCI-1306', // aaq-chromatography
    'SCI-0540|aaq': 'SCI-1307', // aaq-metabolism
    'SCI-0540|alevel-biology': 'SCI-1308', // metabolism
    'SCI-0840|alevel-biology': 'SCI-1309', // solute
    'SCI-0842|alevel-biology': 'SCI-1310', // solvent
    'SCI-0549|alevel-biology': 'SCI-1311', // mitosis
    'SCI-0114|alevel-biology': 'SCI-1312', // capillary
    'SCI-0667|alevel-biology': 'SCI-1313', // phloem
    'SCI-0570|alevel-biology': 'SCI-1314', // natural-selection
    'SCI-0065|alevel-biology': 'SCI-1315', // aseptic-technique
    'SCI-0158|alevel-biology': 'SCI-1316', // chromatography
    'SCI-0865|alevel-biology': 'SCI-1317', // stationary-phase
    'SCI-0754|alevel-biology': 'SCI-1318', // sensory-receptor
    'SCI-0823|alevel-biology': 'SCI-1320', // selective-reabsorption
    'SCI-0201|alevel-biology': 'SCI-1323', // conservation
    'SCI-0390|alevel-biology': 'SCI-1324', // genetic-counselling
    'SCI-0004|alevel-biology': 'SCI-1325', // absorbance
    'SCI-0718|alevel-biology': 'SCI-1326', // proportional
    'SCI-0717|alevel-biology': 'SCI-1327', // proportion
    'SCI-0833|alevel-biology': 'SCI-1328', // significant-figures
    'SCI-0329|alevel-biology': 'SCI-1329', // error-bars
    'SCI-0219|alevel-biology': 'SCI-1330', // correlation
    'SCI-0336|alevel-biology': 'SCI-1331', // evaluate
    'SCI-0869|gcse': 'SCI-1259', // gcse-stem-cell
    'SCI-0869|ks3': 'SCI-1260', // dictionary-ks3-stem-cell
    'SCI-0092|ks3': 'SCI-1261', // dictionary-ks3-biodiversity
    'SCI-0748|gcse': 'SCI-1200', // gcse-reactant
    'SCI-0583|gcse': 'SCI-1201', // gcse-newton
    'SCI-0602|gcse': 'SCI-1202', // gcse-nucleus-cell
    'SCI-0229|gcse': 'SCI-1203', // gcse-cytoplasm
    'SCI-0617|gcse': 'SCI-1204', // gcse-organ
    'SCI-0254|gcse': 'SCI-1205', // gcse-digestion
    'SCI-0089|gcse': 'SCI-1206', // gcse-bile
    'SCI-0114|gcse': 'SCI-1207', // gcse-capillary
    'SCI-0026|gcse': 'SCI-1208', // gcse-aerobic-respiration
    'SCI-0047|gcse': 'SCI-1209', // gcse-anaerobic-respiration
    'SCI-0795|gcse': 'SCI-1210', // gcse-respiration
    'SCI-0430|gcse': 'SCI-1211', // gcse-homeostasis
    'SCI-0466|gcse': 'SCI-1212', // gcse-insulin
    'SCI-0874|gcse': 'SCI-1213', // gcse-stimulus
    'SCI-0160|gcse': 'SCI-1214', // gcse-chromosome
    'SCI-0394|gcse': 'SCI-1215', // gcse-genotype
    'SCI-0271|gcse': 'SCI-1216', // gcse-dominant
    'SCI-0756|gcse': 'SCI-1217', // gcse-recessive
    'SCI-0570|gcse': 'SCI-1218', // gcse-natural-selection
    'SCI-0177|gcse': 'SCI-1219', // gcse-community
    'SCI-0920|gcse': 'SCI-1220', // gcse-transect
    'SCI-0308|gcse': 'SCI-1221', // gcse-element
    'SCI-0223|gcse': 'SCI-1222', // gcse-covalent-bond
    'SCI-0468|gcse': 'SCI-1223', // gcse-intermolecular-forces
    'SCI-0158|gcse': 'SCI-1224', // gcse-chromatography
    'SCI-0842|gcse': 'SCI-1225', // gcse-solvent
    'SCI-0980|gcse': 'SCI-1226', // gcse-work-done
    'SCI-0790|gcse': 'SCI-1227', // gcse-resistance
    'SCI-0559|gcse': 'SCI-1228', // gcse-momentum
    'SCI-0973|gcse': 'SCI-1229', // gcse-wavelength
    'SCI-0718|gcse': 'SCI-1230', // gcse-proportional
    'SCI-0781|gcse': 'SCI-1231', // gcse-repeatable
    'SCI-0654|gcse': 'SCI-1232', // gcse-periodic-table
    'SCI-0174|gcse': 'SCI-1233', // gcse-combustion
    'SCI-0930|gcse': 'SCI-1234', // gcse-transverse-wave
    'SCI-0304|gcse': 'SCI-1235', // gcse-electronic-structure
    'SCI-0512|gcse': 'SCI-1236', // gcse-longitudinal-wave
    'SCI-0416|gcse': 'SCI-1237', // gcse-group-7
    'SCI-0588|gcse': 'SCI-1238', // gcse-noble-gases
    'SCI-0957|gcse': 'SCI-1239', // gcse-vector-physics
    'SCI-0652|gcse': 'SCI-1240', // gcse-period-wave
    'SCI-0838|gcse': 'SCI-1241', // gcse-solid
    'SCI-0510|gcse': 'SCI-1242', // gcse-liquid
    'SCI-0635|gcse': 'SCI-1243', // gcse-particle
    'SCI-0267|gcse': 'SCI-1244', // gcse-distillation
    'SCI-0482|gcse': 'SCI-1245', // gcse-joule
    'SCI-0409|gcse': 'SCI-1246', // gcse-gravity
    'SCI-0081|gcse': 'SCI-1247', // gcse-balanced-forces
    'SCI-0595|gcse': 'SCI-1248', // gcse-north-pole
    'SCI-0845|gcse': 'SCI-1249', // gcse-south-pole
    'SCI-0844|gcse': 'SCI-1250', // gcse-sound
    'SCI-0499|gcse': 'SCI-1251', // gcse-light
    'SCI-0939|gcse': 'SCI-1252', // gcse-unbalanced-forces
    'SCI-0229|ks3': 'SCI-1253', // ks3-cytoplasm
    'SCI-0636|ks3': 'SCI-1254', // ks3-particle-model
    'SCI-0144|ks3': 'SCI-1255', // ks3-change-of-state
    'SCI-0185|ks3': 'SCI-1256', // ks3-compound
    'SCI-0026|ks3': 'SCI-1257', // ks3-aerobic-respiration
    'SCI-0323|ks3': 'SCI-1258', // ks3-enzyme
    'SCI-0542|gcse': 'SCI-1199', // metallic bonding
    'SCI-0507|alevel-biology': 'SCI-1198', // lipase
    'SCI-0513|alevel-biology': 'SCI-1196', // lymphocyte
    'SCI-0827|alevel-biology': 'SCI-1197', // serial dilution
    'SCI-0940|alevel-biology': 'SCI-1195', // uncertainty
    'SCI-0940|gcse': 'SCI-1263', // GCSE uncertainty
    'SCI-0769|gcse': 'SCI-1262', // GCSE refraction
    'SCI-0453|gcse': 'SCI-1264', // GCSE independent variable
    'SCI-0846|gcse': 'SCI-1194', // specialised cell
    'SCI-0720|alevel-biology': 'SCI-1193', // protein
    'SCI-0716|alevel-biology': 'SCI-1192', // prokaryotic cell
    'SCI-0678|alevel-biology': 'SCI-1190', // plasmid
    'SCI-0157|alevel-biology': 'SCI-1191', // chloroplast
    'SCI-0890|gcse': 'SCI-1189', // surface area
    'SCI-0388|gcse': 'SCI-1188', // gene
    'SCI-0179|alevel-biology': 'SCI-1187', // compare
    'SCI-1159|alevel-biology': 'SCI-1186', // resolving power
    'SCI-0548|alevel-biology': 'SCI-1182', // mitochondrion
    'SCI-0802|alevel-biology': 'SCI-1183', // ribosome
    'SCI-0269|alevel-biology': 'SCI-1184', // DNA
    'SCI-0057|alevel-biology': 'SCI-1185', // antibody
    'SCI-0214|gcse': 'SCI-1181', // control variable
    'SCI-0015|alevel-chemistry': 'SCI-1180', // activation energy
    'SCI-0057|aaq': 'SCI-1179', // antibody
    'SCI-0622|gcse': 'SCI-1177', // osmosis
    'SCI-0622|ks3': 'SCI-1177', // osmosis
    'SCI-0670|gcse': 'SCI-1178', // photosynthesis
    'SCI-0670|ks3': 'SCI-1178', // photosynthesis
    'SCI-0686|alevel-biology': 'SCI-1168', // polymer
    'SCI-0092|gcse': 'SCI-1169', // biodiversity
    'SCI-0430|alevel-biology': 'SCI-1170', // homeostasis
    'SCI-0394|alevel-biology': 'SCI-1171', // genotype
    'SCI-0666|alevel-biology': 'SCI-1172', // phenotype
    'SCI-0688|alevel-biology': 'SCI-1173', // population
    'SCI-0897|gcse': 'SCI-1174', // systematic error
    'SCI-0897|alevel-chemistry': 'SCI-1174', // systematic error
    'SCI-0897|alevel-biology': 'SCI-1174', // systematic error
    'SCI-0561|alevel-biology': 'SCI-1175', // monomer
    'SCI-0388|alevel-biology': 'SCI-1153', // gene
    'SCI-0058|alevel-biology': 'SCI-1155', // antigen
    'SCI-0340|alevel-biology': 'SCI-1165', // evolution
    'SCI-0534|alevel-biology': 'SCI-1166', // meiosis
    'SCI-0568|alevel-biology': 'SCI-1167', // mutation
    'SCI-0391|gcse': 'SCI-1157', // genetic engineering
    'SCI-0870|gcse': 'SCI-1158', // stent
    'SCI-0793|gcse': 'SCI-1159', // resolving power
    'SCI-1094|gcse': 'SCI-1160', // species
    'SCI-0235|gcse': 'SCI-1161', // decomposer
    'SCI-0400|gcse': 'SCI-1162', // glycogen
    'SCI-0135|gcse': 'SCI-1163', // cell differentiation
    'SCI-0574|gcse': 'SCI-1164', // negative feedback
  };
  function successor(c) {
    if (entryFor(c)) return null;
    const id = MOVED[c.id + '|' + c.course];
    return id ? entries.find(e => e.id === id && e.courses.includes(c.course)) || null : null;
  }
  async function carryOver() {
    if (!cards.some(successor)) return;
    await change(latest => {
      let moved = false;
      for (const c of latest.slice()) {
        const next = successor(c); if (!next) continue;
        const there = latest.find(x => x.id === next.id && x.course === c.course);
        // Already saved under the new entry as well: keep one card, with whichever history has more reviews.
        if (there) { if (((c.review && c.review.seen) || 0) > ((there.review && there.review.seen) || 0)) there.review = c.review; latest.splice(latest.indexOf(c), 1); }
        else c.id = next.id;
        moved = true;
      }
      return moved ? undefined : false;
    });
  }
  const esc = text => String(text).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const engine = {
    get: id => cardFor(id)?.review || null,
    due(id, when) { const n = engine.get(id); return !!(n && n.seen && n.due <= (Number.isFinite(when) ? when : Date.now())); },
    secure(id) { const n = engine.get(id); return !!(n && n.seen && n.stage >= 4); },
    weak(id) { const n = engine.get(id); return !!(n && n.again > 0 && (n.stage < 3 || n.good / Math.max(1, n.seen) < .8)); },
    stats(ids, when) {
      const a = {total: ids.length, seen: 0, due: 0, weak: 0, retained: 0, new: 0};
      ids.forEach(id => { const n = engine.get(id); if (!n || !n.seen) { a.new++; return; } a.seen++; if (engine.due(id, when)) a.due++; if (engine.weak(id)) a.weak++; if (n.stage >= 3) a.retained++; });
      return a;
    },
    matches: plain.matches,
    mark(id, gotIt, when, evidence) {
      const c = cardFor(id), before = c?.review || null, next = R.nextRecord(before, gotIt, when, evidence);
      if (!c) { warning('This flashcard was removed in another tab, so this review was not saved.'); return next; }
      const cardId = c.id, cardCourse = c.course;
      c.review = next; // shown at once; the saved copy below is worked out from the latest stored history
      change(latest => {
        const current = latest.find(x => x.id === cardId && x.course === cardCourse);
        if (!current) return false;
        // Another tab may have reviewed this card since this tab read it: advance from what is stored now.
        current.review = R.nextRecord(current === c ? before : current.review, gotIt, when, evidence);
      }).then(saved => { if (!saved) warning('This flashcard was removed in another tab, so this review was not saved.'); });
      return next;
    }
  };
  const matcher = window.KeystoneFlashMatch.create({otherTermRejects: false, terms: () => entries.flatMap(e => [e.term, ...(e.aliases || [])])});
  const runner = window.KeystoneFlashRunner.create({
    engine, storageKey: activeKey, modeKey: 'narajos-dictionary-review-mode-v1',
    render: html => { content.innerHTML = html; }, esc, fmt: esc,
    lookup(id) { const e = entryFor(cardFor(id)); return e ? {id, deck: 'dict', front: conceal(e.definition, e.term), back: e.term, aliases: e.aliases || [], note: ''} : null; },
    // A long term cannot be typed word for word, so those cards use Flip it even in Type it mode.
    typeable: base => String(base.back).trim().split(/\s+/).length <= 5,
    learn(base) { const c = cardFor(base.id), e = entryFor(c), l = e && (e.links || []).find(x => (!x.course || x.course === c.course) && typeof x.href === 'string' && x.href.startsWith('/') && !x.href.startsWith('//')); return l ? {href: l.href} : null; },
    leaveHref: '#saved', leaveLabel: '✕ Leave flashcards',
    context(base) { const c = cardFor(base.id), e = entryFor(c); return e ? [course.value === 'all' ? level(c.course) : '', conceal(meaning(e), e.term)].filter(Boolean).join(' · ') : ''; },
    fmatch: matcher.match, fnote: matcher.note, freject: matcher.reject, fhintAuto: matcher.hintAuto,
    reportsUrl: () => '/api/answer-reports',
    reportRef: base => ({deck: 'dict', id: 'dict:' + String(base.id).split('@')[0].toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 16)}),
    quips: ['Word power! 📖', 'Another set secured! 🌟', 'Recall power activated! ⚡', 'That is learning sticking! 🧠'],
    finishLinks(ctx) {
      const fresh = pool().filter(c => !c.review?.seen).length;
      return {back: '#saved', more: ctx.good && fresh ? {href: '#review-new', label: 'Learn ' + Math.min(setSize, fresh) + ' new cards'} : null};
    }
  });
  function pool() { return cards.filter(c => (course.value === 'all' || c.course === course.value) && entryFor(c)); }
  function shuffled(list) { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  // A set left part-way through, if its cards are still saved.
  function pausedSet() {
    try {
      const saved = JSON.parse(localStorage.getItem(activeKey) || 'null');
      if (!saved || saved.over || !Array.isArray(saved.queue) || !Array.isArray(saved.original)) return null;
      saved.queue = saved.queue.filter(id => entryFor(cardFor(id)));
      return saved.queue.length ? saved : null;
    } catch (_) { return null; }
  }
  function choose(kind) {
    const all = pool(), id = reviewId;
    if (kind === 'due') return all.filter(c => engine.due(id(c)) && !engine.secure(id(c))).sort((x, y) => x.review.due - y.review.due);
    if (kind === 'new') return all.filter(c => !c.review?.seen);
    if (kind === 'secure') return all.filter(c => engine.secure(id(c)) && engine.due(id(c)));
    return shuffled(all);
  }
  function showReview(active) {
    reviewing = true; view = 'collection';
    $('browse').setAttribute('aria-pressed', 'false'); $('collection').setAttribute('aria-pressed', 'true');
    document.querySelector('.controls').hidden = true; notice.textContent = '';
    // A review set gets the whole screen: the page heading, introduction and view buttons step aside.
    $('main').classList.add('is-reviewing');
    runner.adopt(active);
    window.scrollTo(0, 0);
  }
  function startReview(kind) {
    const paused = kind === 'resume' ? pausedSet() : null;
    if (paused) return showReview(paused);
    const picked = choose(kind === 'resume' ? 'due' : kind).slice(0, setSize).map(reviewId);
    if (!picked.length) return go('saved');
    const active = {route: 'dict-' + kind, original: picked.slice(), queue: picked.slice(), first: {}, complete: 0, over: false, phase: 'front',
      mode: runner.getMode(), secureAtStart: cards.filter(c => engine.secure(reviewId(c))).map(reviewId)};
    try { localStorage.setItem(activeKey, JSON.stringify(active)); } catch (_) {}
    showReview(active);
  }
  function renderCollection() {
    const all = pool(), id = reviewId;
    const selected = cards.filter(c => course.value === 'all' || c.course === course.value);
    const due = choose('due').length, secure = all.filter(c => engine.secure(id(c))), secureDue = choose('secure').length;
    const fresh = choose('new').length, paused = pausedSet(), acts = [];
    if (paused) acts.push({id: 'resume', href: '#review-resume', label: `Resume your review (${paused.queue.length} left)`});
    if (due) acts.push({id: 'due', href: '#review-due', label: `Start today’s review (${due} due)`});
    if (fresh) acts.push({id: 'new', href: '#review-new', label: 'Learn new cards'});
    if (secureDue) acts.push({id: 'secure', href: '#review-secure', label: `Check secure cards (${secureDue} ready)`});
    if (all.length) acts.push({id: 'all', href: '#review-all', label: 'Practise any saved cards'});
    const lead = acts[0] && acts[0].id !== 'all' ? acts[0] : null;
    const visible = acts.filter(a => a !== lead && a.id === 'secure'), more = acts.filter(a => a !== lead && a.id !== 'secure');
    const link = (a, primary) => `<a href="${a.href}" class="btn${primary ? ' primary' : ''}">${esc(a.label)}</a>`;
    if (all.length) {
      const panel = node('section'); panel.className = 'kr-entry kr-lively';
      panel.innerHTML = '<h2>Flashcard review</h2><p class="kr-metrics"><span><strong>' + due + '</strong> due</span><span><strong>' + secure.length + '</strong> secure</span></p>' +
        (lead ? '<div class="kr-actions">' + link(lead, true) + visible.map(a => link(a)).join('') + '</div>' : '<p>You are all caught up. Come back tomorrow.</p>') +
        '<details class="kr-more"><summary>More ways to practise</summary>' + runner.modeButtons() +
        (more.length ? '<div class="kr-actions">' + more.map(a => link(a)).join('') + '</div>' : '') +
        '<p class="kr-subtle">Each card shows a definition: recall the scientific term. A card becomes secure when you recall it on four separate days. Secure cards are checked less often. If you miss one, it returns to your daily review.</p></details>';
      const modes = panel.querySelector('.kr-mode');
      if (modes) modes.onclick = event => {
        const pressed = event.target.closest ? event.target.closest('[data-krmode]') : null;
        if (!pressed) return;
        runner.setMode(pressed.getAttribute('data-krmode')); render();
        const again = content.querySelector('.kr-more'); if (again) again.open = true;
      };
      content.append(panel);
    }
    if (!selected.length) content.append(node('p', 'No saved flashcards for this course yet. Find a term in the Dictionary and choose “Flashcard” to save it.'));
    else content.append(node('h2', 'Saved cards'));
    selected.forEach(c => {
      const e = entries.find(x => x.id === c.id && x.courses.includes(c.course)), a = node('article'); a.className = 'dictionary-word-card';
      const state = engine.secure(id(c)) ? 'Secure' : (c.review?.again || 0) >= 4 ? 'Needs more work 💪🏼' : c.review?.seen && c.review.due <= Date.now() ? 'Ready to review' : c.review?.seen ? 'Reviewed' : 'Not reviewed yet';
      a.append(node('h2', e ? e.term : 'Unavailable flashcard'), node('p', e ? [course.value === 'all' ? level(c.course) : '', meaning(e), state].filter(Boolean).join(' · ') : `The saved meaning ${c.id} is no longer available. ${level(c.course)}.`),
        button('Remove', async () => { await change(latest => { const i = latest.findIndex(x => x.id === c.id && x.course === c.course); if (i < 0) return false; latest.splice(i, 1); }); render(); $('collection').focus(); }));
      content.append(a);
    });
  }

  // ----- Views and addresses: #saved is My flashcards, #review-… is a review set -----
  function go(hash) {
    if (location.hash.slice(1) === hash) return route();
    if (hash) location.hash = hash; else { history.replaceState(null, '', location.pathname + location.search); route(); }
  }
  function route(first) {
    const hash = location.hash.slice(1), wanted = /^review-(due|new|secure|all|resume)$/.exec(hash);
    if (wanted && entries.length && course.value) return startReview(first === true && pausedSet() ? 'resume' : wanted[1]);
    reviewing = false; $('main').classList.remove('is-reviewing');
    view = hash === 'saved' || wanted ? 'collection' : 'browse';
    render();
  }
  window.addEventListener('hashchange', () => route());
  $('browse').onclick = () => go('');
  $('collection').onclick = () => go('saved');
  course.onchange = () => { page = 0; try { localStorage.setItem(courseKey, course.value); } catch (_) {} if (reviewing) go('saved'); else render(); };
  search.oninput = () => { page = 0; if (view === 'browse' && !reviewing) render(); };
  const options = [...course.options].map(o => o.value), requested = new URLSearchParams(location.search).get('course');
  let remembered = ''; try { remembered = localStorage.getItem(courseKey) || ''; } catch (_) {}
  if (options.includes(requested)) course.value = requested; else if (remembered && options.includes(remembered)) course.value = remembered;
  const pictures = import('/assets/keyword-pictures.js').then(module => { keywordPicture = module.keywordPicture; }).catch(() => {});
  fetch('/dictionary/data.json').then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>pictures.then(()=>data)).then(data=>{if(data.version!==1 || !Array.isArray(data.entries))throw Error();entries=data.entries;return carryOver();}).then(()=>{route(true);}).catch(()=>{loadFailed=true;render();});
})();

