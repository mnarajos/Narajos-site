(async function () {
  'use strict';
  const storage = await import('/assets/dictionary-storage.js');
  const $ = id => document.getElementById(id), content = $('content'), notice = $('notice'), course = $('course'), search = $('search');
  const key = 'narajos-dictionary-cards-v1';
  let entries = [], cards = [], view = 'browse', session = null, loadFailed = false, unreadable = false, page = 0;
  const pageSize = 50;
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
        updateFlashcardButton(action, saved, suffix);
      });
      else if (!session && !content.contains(document.activeElement)) render();
    } catch (_) { unreadable = true; warning('Saved flashcards could not be read. Changes will remain in this session so the existing data is not overwritten.'); }
  });
  const node = (tag, text) => { const el = document.createElement(tag); if (text != null) el.textContent = text; return el; };
  function button(text, handler) { const el = node('button', text); el.type = 'button'; el.addEventListener('click', handler); return el; }
  function updateFlashcardButton(action, saved, suffix) {
    const icon = node('span', saved ? '✓' : '+');
    icon.setAttribute('aria-hidden', 'true');
    icon.className = 'flashcard-icon';
    action.replaceChildren(icon, node('span', (saved ? 'Saved' : 'Flashcard') + suffix));
    action.className = 'flashcard-toggle';
    action.setAttribute('aria-pressed', String(saved));
    const label = (saved ? 'Saved — remove flashcard' : 'Add flashcard') + suffix;
    action.setAttribute('aria-label', label);
    action.title = label;
  }
  const norm = s => String(s || '').normalize('NFKC').toLocaleLowerCase('en-GB').replace(/[‐‑–—]/g, '-').replace(/’/g, "'").replace(/\s+/g, ' ').trim();
  function label(c) { return [...course.options].find(o => o.value === c)?.textContent || c; }
  function matches(e) { const q = norm(search.value); return (!q || [e.term, ...(e.aliases || [])].some(s => norm(s).includes(q))) && (course.value === 'all' || e.courses.includes(course.value)); }
  function findCard(id, c) { return cards.find(x => x.id === id && x.course === c); }
  function cardCourse(e) { return course.value !== 'all' ? course.value : e.courses.length === 1 ? e.courses[0] : ''; }
  async function toggle(e, c, shouldAdd) { if (!c) return; await change(latest => { const index = latest.findIndex(x => x.id === e.id && x.course === c); if (shouldAdd && index < 0) latest.push({id:e.id,course:c}); else if (!shouldAdd && index >= 0) latest.splice(index,1); else return false; }); render(); const action = [...content.querySelectorAll('[data-card-id]')].find(el => el.dataset.cardId === e.id && el.dataset.cardCourse === c); action?.focus(); }
  function conceal(text, term) { const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); return String(text).replace(new RegExp('(?<![\\p{L}\\p{N}])' + escaped + '(?![\\p{L}\\p{N}])', 'giu'), '…'); }
  function entryCard(e) {
    const a = node('article'), title = node('h2', e.term), meta = node('p', `${e.subject} · ${e.sense}`);
    a.className = 'dictionary-word-card';
    meta.className = 'meta'; a.append(title, meta, node('p',e.definition));
    if (e.note) a.append(node('p',e.note));
    (e.links || []).forEach(link => { if ((course.value === 'all' || !link.course || link.course === course.value) && typeof link.href === 'string' && link.href.startsWith('/') && !link.href.startsWith('//')) { const p = node('p'), l = node('a',link.label); l.href = link.href; p.append(l); a.append(p); } });
    const choices = course.value === 'all' ? e.courses : [course.value];
    choices.forEach(c => {
      const suffix = choices.length > 1 ? ` · ${label(c)}` : '';
      const action = button('', () => toggle(e, c, !findCard(e.id, c)));
      action.dataset.cardId = e.id;
      action.dataset.cardCourse = c;
      action.dataset.courseSuffix = suffix;
      updateFlashcardButton(action, Boolean(findCard(e.id, c)), suffix);
      a.append(action);
    });
    return a;
  }
  function render() {
    content.replaceChildren(); notice.textContent = '';
    $('browse').setAttribute('aria-pressed', String(view === 'browse'));
    $('collection').setAttribute('aria-pressed', String(view === 'collection'));
    if (loadFailed) { notice.textContent = 'The dictionary could not be loaded. Please try again later.'; return; }
    if (!entries.length) { notice.textContent = 'Dictionary entries are awaiting departmental review and are not yet available.'; return; }
    if (!course.value) { notice.textContent = 'Choose a course to see relevant terms, or select All sciences.'; return; }
    if (view === 'browse') {
      const found = entries.filter(matches), pages = Math.ceil(found.length / pageSize);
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
    if (session) { renderSession(); return; }
    const selected = cards.filter(c => course.value === 'all' || c.course === course.value);
    const actions = node('div'); actions.className = 'actions';
    if (selected.some(c => entries.some(e => e.id === c.id && e.courses.includes(c.course)))) {
      actions.append(button('Review flashcards', () => start(selected, false)), button('Vocabulary test', () => start(selected, true)));
    }
    content.append(actions);
    if (!selected.length) content.append(node('p','No saved flashcards for this course yet.'));
    selected.forEach(c => { const e = entries.find(x => x.id === c.id && x.courses.includes(c.course)); const a=node('article'); a.append(node('h2',e ? e.term : 'Unavailable flashcard'), node('p', e ? `${label(c.course)} · ${e.subject} · ${e.sense}` : `The saved meaning ${c.id} is no longer available. ${label(c.course)}.`), node('p', c.review?.lastGood === false ? 'Practise again' : c.review?.due && c.review.due <= Date.now() ? 'Ready to review' : c.review?.due ? 'Reviewed' : 'Not reviewed yet'), button('Remove', async () => {await change(latest => { const i=latest.findIndex(x=>x.id===c.id && x.course===c.course); if(i<0)return false; latest.splice(i,1); });render();$('collection').focus();})); content.append(a); });
  }
  function start(selected, reverse) { session={queue:selected.filter(c=>entries.some(e=>e.id===c.id && e.courses.includes(c.course))).slice(),reverse,revealed:false}; render(); content.querySelector('button')?.focus(); }
  function renderSession() {
    if (!session.queue.length) { content.append(node('h2','Review complete'),button('Return to flashcards',()=>{session=null;render();})); return; }
    const c=session.queue[0], e=entries.find(x=>x.id===c.id), a=node('article');
    a.append(node('h2', session.reverse ? 'Recall the term' : e.term), node('p',`${label(c.course)} · ${e.subject} · ${session.reverse ? conceal(e.sense,e.term) : e.sense}`), node('p', session.reverse ? conceal(e.definition,e.term) : 'Recall the definition before revealing it.'));
    if (session.revealed) {
      a.append(node('p',session.reverse ? `Answer: ${e.term}${e.aliases && e.aliases.length ? ' (also: '+e.aliases.join(', ')+')' : ''}` : e.definition));
      a.append(node('p','Compare your answer, then choose how it went.'));
      a.append(button('Got it',()=>grade(true)),button('Practise again',()=>grade(false)));
    } else a.append(button('Reveal answer',()=>{session.revealed=true;render();content.querySelector('button')?.focus();}));
    content.append(a,button('End review',()=>{session=null;render();}));
  }
  async function grade(good) { if (!session || session.saving) return; const active=session; active.saving=true; const c=active.queue.shift(); const updated=await change(latest => { const current=latest.find(x=>x.id===c.id && x.course===c.course); if (!current) return false; current.review=window.KeystoneReview.nextRecord(current.review,good,undefined,good ? 'self-rated' : 'again'); }); if (updated && !good) active.queue.push(c); if (!updated) warning('This flashcard was removed in another tab, so this review was not saved.'); active.saving=false; active.revealed=false; if (session===active) {render();content.querySelector('button')?.focus();} }
  $('browse').onclick=()=>{view='browse';session=null;render();}; $('collection').onclick=()=>{view='collection';session=null;render();};
  course.onchange=()=>{session=null;page=0;render();}; search.oninput=()=>{page=0;if(view==='browse')render();};
  const requested = new URLSearchParams(location.search).get('course'); if ([...course.options].some(o=>o.value===requested)) course.value=requested;
  fetch('/dictionary/data.json').then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>{if(data.version!==1 || !Array.isArray(data.entries))throw Error();entries=data.entries;render();}).catch(()=>{loadFailed=true;render();});
})();

