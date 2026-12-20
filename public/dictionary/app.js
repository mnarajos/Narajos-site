(async function () {
  'use strict';
  const storage = await import('/assets/dictionary-storage.js');
  const $ = id => document.getElementById(id), content = $('content'), notice = $('notice'), course = $('course'), search = $('search');
  const key = 'narajos-dictionary-cards-v1';
  let entries = [], cards = [], view = 'browse', session = null, loadFailed = false, unreadable = false, page = 0;
  const pageSize = 50, roundSize = 5;
  const roundKey = scope => 'narajos-dictionary-round-v1:' + scope;
  const courseKey = 'narajos-dictionary-course-v1';
  const pausedRounds = new Map();
  function pausedRound(scope) {
    if (!pausedRounds.has(scope)) {
      let saved;
      try { saved = JSON.parse(sessionStorage.getItem(roundKey(scope))); } catch (_) {}
      pausedRounds.set(scope, saved?.scope === scope && Array.isArray(saved.queue) ? saved : null);
    }
    return pausedRounds.get(scope);
  }
  function rememberRound(round) {
    const queued = round.queue.length ? round : null;
    pausedRounds.set(round.scope, queued);
    try {
      if (queued && !unreadable) sessionStorage.setItem(roundKey(round.scope), JSON.stringify(round));
      else sessionStorage.removeItem(roundKey(round.scope));
    } catch (_) {
      warning('This review can continue now, but its place may be lost if you reload.');
    }
  }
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
        const suffix = action.dataset.courseSuffix || '';
        action.textContent = (saved ? 'Remove flashcard' : 'Add flashcard') + suffix;
      });
      else if (!session && !content.contains(document.activeElement)) render();
    } catch (_) { unreadable = true; warning('Saved flashcards could not be read. Changes will remain in this session so the existing data is not overwritten.'); }
  });
  const node = (tag, text) => { const el = document.createElement(tag); if (text != null) el.textContent = text; return el; };
  function button(text, handler) { const el = node('button', text); el.type = 'button'; el.addEventListener('click', handler); return el; }
  const norm = s => String(s || '').normalize('NFKC').toLocaleLowerCase('en-GB').replace(/[‐‑–—]/g, '-').replace(/’/g, "'").replace(/\s+/g, ' ').trim();
  function label(c) { return [...course.options].find(o => o.value === c)?.textContent || c; }
  function spellingSuggestions(query) {
    if (query.length < 4) return [];
    function close(word) {
      if (Math.abs(word.length - query.length) > 1) return false;
      let i = 0;
      while (i < word.length && word[i] === query[i]) i++;
      const a = word.slice(i), b = query.slice(i);
      if (a.length === b.length) return a.slice(1) === b.slice(1) ||
        (a[0] === b[1] && a[1] === b[0] && a.slice(2) === b.slice(2));
      return a.slice(1) === b || b.slice(1) === a;
    }
    const terms = entries.filter(entry => course.value === 'all' || entry.courses.includes(course.value))
      .map(entry => entry.term);
    return [...new Set(terms)].filter(term => close(norm(term))).slice(0, 3);
  }
  function matches(e) { const q = norm(search.value); return (!q || [e.term, ...(e.aliases || [])].some(s => norm(s).includes(q))) && (course.value === 'all' || e.courses.includes(course.value)); }
  function findCard(id, c) { return cards.find(x => x.id === id && x.course === c); }
  async function toggle(e, c, shouldAdd) { if (!c) return; await change(latest => { const index = latest.findIndex(x => x.id === e.id && x.course === c); if (shouldAdd && index < 0) latest.push({id:e.id,course:c}); else if (!shouldAdd && index >= 0) latest.splice(index,1); else return false; }); render(); const picker = [...content.querySelectorAll('[data-picker-id]')].find(el => el.dataset.pickerId === e.id); if (picker) { picker.open = true; const select = picker.querySelector('select'); select.value = c; select.onchange(); } const action = [...content.querySelectorAll('[data-card-id]')].find(el => el.dataset.cardId === e.id && el.dataset.cardCourse === c); action?.focus(); }
  function conceal(text, term) { const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); return String(text).replace(new RegExp('(?<![\\p{L}\\p{N}])' + escaped + '(?![\\p{L}\\p{N}])', 'giu'), '…'); }
  function entryCard(e) {
    const a = node('article'), title = node('h2', e.term), meta = node('p', `${e.subject} · ${e.sense}`); meta.className = 'meta'; a.append(title, meta, node('p',e.definition));
    if (e.note) a.append(node('p',e.note));
    (e.links || []).forEach(link => { if ((course.value === 'all' || !link.course || link.course === course.value) && typeof link.href === 'string' && link.href.startsWith('/') && !link.href.startsWith('//')) { const p = node('p'), l = node('a',link.label); l.href = link.href; p.append(l); a.append(p); } });
    const choices = course.value === 'all' ? e.courses : [course.value];
    if (choices.length === 1) {
      const c = choices[0];
      const action = button(findCard(e.id,c) ? 'Remove flashcard' : 'Add flashcard',
        () => toggle(e,c, !action.textContent.startsWith('Remove')));
      action.dataset.cardId = e.id;
      action.dataset.cardCourse = c;
      a.append(action);
    } else {
      const picker = node('details');
      const summary = node('summary', 'Save by course');
      const form = node('form');
      const select = node('select');
      select.setAttribute('aria-label', 'Course for ' + e.term);
      const prompt = node('option', 'Choose a course');
      prompt.value = '';
      select.append(prompt);
      for (const c of choices) {
        const option = node('option', label(c));
        option.value = c;
        select.append(option);
      }
      const action = button('Add flashcard', () => {
        if (select.value) toggle(e, select.value, action.textContent === 'Add flashcard');
      });
      function update() {
        action.disabled = !select.value;
        action.dataset.cardId = e.id;
        action.dataset.cardCourse = select.value;
        action.textContent = findCard(e.id, select.value) ? 'Remove flashcard' : 'Add flashcard';
      }
      select.onchange = update;
      form.addEventListener('submit', event => { event.preventDefault(); action.click(); });
      form.append(select, action);
      picker.append(summary, form);
      picker.dataset.pickerId = e.id;
      a.append(picker);
      update();
    }
    return a;
  }
  function render() {
    content.replaceChildren(); notice.textContent = '';
    $('browse').setAttribute('aria-pressed', String(view === 'browse'));
    $('collection').setAttribute('aria-pressed', String(view === 'collection'));
    if (loadFailed) { notice.textContent = 'The dictionary could not be loaded. Please try again later.'; return; }
    if (!entries.length) { notice.textContent = 'Dictionary entries are awaiting departmental review and are not yet available.'; return; }
    document.querySelector('.controls').hidden = Boolean(session);
    $('search').hidden = $('search').labels[0].hidden = view !== 'browse';
    if (view === 'browse') {
      const query = norm(search.value);
      if (course.value === 'all' && !query) {
        notice.textContent = 'Search for a science term or choose a course to browse.';
        return;
      }
      const found = entries.filter(matches);
      if (query) found.sort((a,b) => Number(norm(b.term) === query) - Number(norm(a.term) === query));
      const pages = Math.ceil(found.length / pageSize);
      page = Math.max(0, Math.min(page, pages - 1));
      const first = page * pageSize, end = Math.min(first + pageSize, found.length);
      notice.textContent = found.length ? `Showing ${first + 1}–${end} of ${found.length} meanings.` : 'No matching meanings. Try another term or course.';
      if (!found.length && query) {
        const suggestions = spellingSuggestions(query);
        if (suggestions.length) {
          content.append(node('p', 'Did you mean one of these terms?'));
          for (const term of suggestions) content.append(button(term, () => {
            search.value = term;
            search.focus();
            render();
          }));
        }
      }
      function pager() {
        const nav = node('nav'); nav.className = 'dictionary-pages'; nav.setAttribute('aria-label', 'Dictionary results pages');
        const move = delta => { page += delta; render(); notice.tabIndex = -1; notice.focus(); notice.scrollIntoView({block:'start'}); };
        const previous = button('Previous 50', () => move(-1)), next = button('Next 50', () => move(1));
        previous.disabled = page === 0; next.disabled = page >= pages - 1;
        nav.append(previous, node('span', `Page ${page + 1} of ${pages}`), next);
        return nav;
      }
      if (pages > 1) content.append(pager());
      found.slice(first, end).forEach(e => content.append(entryCard(e)));
      if (pages > 1) content.append(pager());
      return;
    }
    if (session) { renderSession(); return; }
    const selected = cards.filter(c => course.value === 'all' || c.course === course.value);
    const available = selected.filter(availableCard);
    const now = Date.now();
    const due = available.filter(c => c.review?.due <= now).sort((a,b) => a.review.due - b.review.due);
    const ready = [...due, ...available.filter(c => !c.review)].slice(0, roundSize);
    const actions = node('div'); actions.className = 'actions';
    const paused = pausedRound(course.value);
    const canResume = paused?.queue.some(availableInCollection);
    if (canResume) {
      const resumeAction = button('Continue review', resume);
      resumeAction.disabled = Boolean(paused.saving);
      actions.append(resumeAction);
    } else if (ready.length) {
      actions.append(button('Review ' + ready.length + (ready.length === 1 ? ' ready card' : ' ready cards'), () => start(ready, false)));
    } else if (available.length) {
      content.append(node('p', 'No cards are due yet.'));
      actions.append(button('Extra practice', () => start(available, false, false)));
    }
    if (actions.firstElementChild) actions.firstElementChild.classList.add('dictionary-primary');
    if (available.length) {
      if (!canResume) actions.append(button('Vocabulary test', () => start(ready.length ? ready : available, true, Boolean(ready.length))));
      content.append(actions);
      if (!canResume) content.append(node('p', 'Vocabulary test gives you the definition. Recall the scientific term.'));
    }
    if (!selected.length) content.append(node('p','No saved flashcards for this course yet.'));
    selected.forEach(c => { const e = entries.find(x => x.id === c.id && x.courses.includes(c.course)); const a=node('article'); a.append(node('h2',e ? e.term : 'Unavailable flashcard'), node('p', e ? `${label(c.course)} · ${e.subject} · ${e.sense}` : `The saved meaning ${c.id} is no longer available. ${label(c.course)}.`), node('p', c.review?.lastGood === false ? 'Practise again' : c.review?.due && c.review.due <= Date.now() ? 'Ready to review' : c.review?.due ? 'Reviewed' : 'Not reviewed yet'), button('Remove', async () => {await change(latest => { const i=latest.findIndex(x=>x.id===c.id && x.course===c.course); if(i<0)return false; latest.splice(i,1); });render();$('collection').focus();})); content.append(a); });
  }
  function availableCard(card) {
    return entries.some(entry => entry.id === card.id && entry.courses.includes(card.course));
  }
  function availableInCollection(card) {
    return card && availableCard(card) && Boolean(findCard(card.id, card.course));
  }
  function start(selected, reverse, scheduled = true) {
    const queue = selected.slice(0, roundSize).map(({id, course}) => ({id, course, retry: false}));
    session = {queue, reverse, scheduled, scope: course.value, total: queue.length, completed: 0, reviewed: 0, later: 0};
    rememberRound(session);
    showPrompt();
  }
  function resume() {
    const paused = pausedRound(course.value);
    session = {...paused, queue: paused.queue.filter(availableInCollection), saving: false};
    session.total = session.completed + session.queue.filter(card => !card.retry).length;
    rememberRound(session);
    showPrompt();
  }
  function showPrompt() {
    render();
    content.querySelector('[data-review-focus]')?.focus();
  }
  function reviewFocus(tag, text) {
    const el = node(tag, text);
    el.tabIndex = -1;
    el.dataset.reviewFocus = '';
    return el;
  }
  function renderSession() {
    if (!session.queue.length) {
      const summary = session.later
        ? session.later + (session.later === 1 ? ' card needs' : ' cards need') + ' another try. Come back for another round later.'
        : session.reviewed + (session.reviewed === 1 ? ' card reviewed.' : ' cards reviewed.');
      const upcoming = cards.filter(c => (session.scope === 'all' || c.course === session.scope) && availableCard(c));
      const now = Date.now();
      const ready = upcoming.some(c => !c.review || c.review.due <= now);
      const next = Math.min(...upcoming.map(c => c.review?.due).filter(due => due > now));
      content.append(reviewFocus('h2', 'Review complete'), node('p', summary));
      if (ready) content.append(node('p', 'More cards are ready when you want another round.'));
      else if (Number.isFinite(next)) {
        const when = new Date(next).toLocaleString('en-GB', {day:'numeric', month:'short', hour:'2-digit', minute:'2-digit'});
        content.append(node('p', 'Next card due ' + when + '.'));
      }
      content.append(button('Return to flashcards', () => {session = null; render(); $('collection').focus();}));
      return;
    }
    const card = session.queue[0], entry = entries.find(e => e.id === card.id), panel = node('article');
    panel.append(node('p', card.retry ? 'One more try' : 'Card ' + (session.completed + 1) + ' of ' + session.total));
    const title = session.reverse ? 'Recall the term' : entry.term;
    panel.append(session.revealed ? node('h2', title) : reviewFocus('h2', title));
    const sense = entry.sense === 'General' ? '' : (session.reverse ? conceal(entry.sense, entry.term) : entry.sense);
    panel.append(node('p', [course.value === 'all' ? label(card.course) : '', entry.subject, sense].filter(Boolean).join(' · ')));
    panel.append(node('p', session.reverse ? conceal(entry.definition, entry.term) : 'Recall the definition before revealing it.'));
    if (session.revealed) {
      const answer = session.reverse ? [entry.term, ...entry.aliases || []].join(' / ') : entry.definition;
      panel.append(reviewFocus('p', answer), node('p', 'Compare this with what you recalled.'));
      panel.append(button('Got it', () => grade(true)), button('Practise again', () => grade(false)));
    } else {
      panel.append(button('Reveal answer', () => { session.revealed = true; showPrompt(); }));
    }
    content.append(panel, button('Pause review', () => { session = null; render(); $('collection').focus(); }));
  }
  async function grade(good) {
    if (!session || session.saving) return;
    const active = session;
    active.saving = true;
    const card = active.queue[0];
    let updated = availableInCollection(card);
    if (active.scheduled || !good) {
      updated = await change(latest => {
        const current = latest.find(c => c.id === card.id && c.course === card.course);
        if (!current) return false;
        current.review = window.KeystoneReview.nextRecord(current.review, good, undefined, good ? 'self-rated' : 'again');
      });
    }
    active.queue.shift();
    if (!card.retry) active.completed++;
    if (!updated) warning('This flashcard was removed in another tab, so this review was not saved.');
    else if (!good && !card.retry && active.queue.length) active.queue.push({...card, retry: true});
    else {
      active.reviewed++;
      if (!good) active.later++;
    }
    active.saving = active.revealed = false;
    if (pausedRound(active.scope) === active) rememberRound(active);
    if (session === active) showPrompt();
    else if (!session && view === 'collection') render();
  }
  $('browse').onclick=()=>{view='browse';session=null;render();}; $('collection').onclick=()=>{view='collection';session=null;render();};
  course.onchange=()=>{session=null;page=0;try {localStorage.setItem(courseKey, course.value);} catch (_) {} render();}; search.oninput=()=>{page=0;if(view==='browse')render();};
  let preferred;
  try { preferred = localStorage.getItem(courseKey); } catch (_) {}
  const requested = new URLSearchParams(location.search).get('course') || preferred;
  course.value = [...course.options].some(option => option.value && option.value === requested) ? requested : 'all';
  course.querySelector('option[value=""]').remove();
  fetch('/dictionary/data.json').then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>{if(data.version!==1 || !Array.isArray(data.entries))throw Error();entries=data.entries;render();}).catch(()=>{loadFailed=true;render();});
})();

