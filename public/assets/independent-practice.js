/* Independent Practice: commit, then self-mark one point at a time.
 *
 * A page supplies window.NARAJOS_IP before this script runs (see
 * docs/independent-practice.md). The page's own HTML stays usable without
 * JavaScript: each <article class="practice-card"> keeps its questions and its
 * <details class="answer"> review. With JavaScript, this script:
 *   - adds the start panel (materials, how it works, Do now, print);
 *   - chooses and remembers a problem set, and fills in its values;
 *   - replaces each review with "I've written my answers", then the mark
 *     scheme one point at a time (I got that / I didn't get that);
 *   - opens each block only after the one before has been marked;
 *   - saves progress on this device, and ends with next steps.
 * It never claims to have marked the learner's work.
 */
(function () {
  'use strict';
  var cfg = window.NARAJOS_IP;
  if (!cfg || !document.querySelector) return;

  var RATINGS = [
    ['met', 'I got that'],
    ['work', "I didn't get that"]
  ];
  var TERMS = {
    accept: ['Accept', "This isn't the usual mark scheme wording, but you can get the mark for saying this."],
    allow: ['Allow', 'Means the same as accept.'],
    reject: ['Reject', 'This wording does not get the mark at all, usually because it is factually incorrect or ambiguous.'],
    notaccept: ['Do not accept', 'Means the same as reject.'],
    ignore: ['Ignore', "This wording is not relevant to the question, so mark the rest of the answer as though it wasn't there."],
    max: ['Max', 'There are several ways to score marks for this question, but you can only have this many marks in total.'],
    ecf: ['Error carried forward', 'If you used your own wrong answer from an earlier step correctly, you can still get the marks for the later step.']
  };
  var DICTIONARY = '/dictionary/?course=alevel';

  /* ---------- storage ---------- */
  var KEY = 'narajos-ip:' + cfg.id;
  var storageOk = true;
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
    catch (e) { storageOk = false; return {}; }
  }
  var store = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); }
    catch (e) { storageOk = false; }
  }

  /* ---------- problem set ---------- */
  var sets = cfg.problemSets || null;
  function chooseSet() {
    if (!sets) return null;
    var asked = (new URLSearchParams(location.search).get('set') || '').toUpperCase();
    if (sets.indexOf(asked) > -1) return asked;
    if (store.current && sets.indexOf(store.current) > -1) return store.current;
    return sets[Math.floor(Math.random() * sets.length)];
  }
  var setLetter = chooseSet();
  store.current = setLetter;
  store.sets = store.sets || {};
  var stateKey = setLetter || 'only';
  var state = store.sets[stateKey] = store.sets[stateKey] || {};
  state.ratings = state.ratings || {};
  state.committed = state.committed || {};
  state.done = state.done || {};
  if (!state.started) state.started = today();
  save();

  var values = cfg.derive ? cfg.derive(setLetter) : {};
  function fill(text) {
    return String(text).replace(/\{(\w+)\}/g, function (m, k) {
      return Object.prototype.hasOwnProperty.call(values, k) ? values[k] : m;
    });
  }
  function today() {
    var d = new Date();
    function two(n) { return (n < 10 ? '0' : '') + n; }
    return two(d.getDate()) + '/' + two(d.getMonth() + 1) + '/' + String(d.getFullYear()).slice(2);
  }

  /* ---------- small DOM helpers ---------- */
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'cls') n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  var live = el('p', { cls: 'ip-sr', 'aria-live': 'polite' });
  document.body.appendChild(live);
  function say(t) { live.textContent = ''; setTimeout(function () { live.textContent = t; }, 30); }

  function termButton(key) {
    var t = TERMS[key];
    var id = 'ip-term-' + key + '-' + Math.random().toString(36).slice(2, 7);
    var btn = el('button', { type: 'button', cls: 'ip-term', 'aria-expanded': 'false', 'aria-controls': id, text: t[0] });
    var def = el('span', { cls: 'ip-term-def', id: id, hidden: '' }, [
      el('strong', { text: t[0] + ': ' }), t[1] + ' ',
      el('a', { href: DICTIONARY, text: 'Dictionary' })
    ]);
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (open) def.setAttribute('hidden', ''); else def.removeAttribute('hidden');
    });
    return [btn, def];
  }

  /* ---------- values in the page ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-ip-v]'), function (n) {
    var k = n.getAttribute('data-ip-v');
    if (Object.prototype.hasOwnProperty.call(values, k)) n.textContent = values[k];
  });

  /* ---------- start panel ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.ip-legacy'), function (n) { n.hidden = true; });
  var hero = document.querySelector('.page-hero');
  if (hero) {
    var how = el('ol', { cls: 'ip-how' }, [
      el('li', { text: 'Answer each group of questions in your book, without your notes.' }),
      el('li', { text: "Tick “I've written my answers” to open the mark scheme." }),
      el('li', { text: 'Self-mark one point at a time in your marking colour.' }),
      el('li', { text: 'Correct your answer underneath, without rubbing anything out.' })
    ]);
    var title = cfg.title + (setLetter ? ', problem set ' + setLetter : '');
    var start = el('section', { cls: 'ip-start', 'aria-label': 'Before you start' }, [
      el('p', { cls: 'ip-time', text: 'Independent Practice · ' + cfg.time }),
      el('p', {}, [el('strong', { text: 'You need: ' }), cfg.materials]),
      el('p', { cls: 'ip-label' }, [el('strong', { text: 'How it works:' })]),
      how,
      el('p', { cls: 'ip-donow' }, [el('strong', { text: 'Do now: ' }), 'write the date and title in your book: ',
        el('span', { cls: 'ip-title-line', text: state.started + ' ' + title })]),
      cfg.note ? el('p', { cls: 'ip-note', text: cfg.note }) : null
    ]);
    var printBtn = el('button', { type: 'button', cls: 'ip-secondary ip-noprint', text: 'Print the questions' });
    printBtn.addEventListener('click', function () { window.print(); });
    start.appendChild(el('p', { cls: 'ip-noprint' }, [printBtn]));
    if (!storageOk) start.appendChild(el('p', { cls: 'ip-warn', role: 'status', text: "Your progress can't be saved on this device, so it will be lost if you close this page." }));
    var h1 = hero.querySelector('h1');
    hero.insertBefore(start, h1 ? h1.nextSibling : hero.firstChild);
  }

  /* ---------- blocks ---------- */
  var cards = cfg.blocks.map(function (b) { return document.getElementById(b.section); });
  var reviewEls = [];

  cfg.blocks.forEach(function (block, bi) {
    var card = cards[bi];
    if (!card) return;
    var old = card.querySelector('details.answer');
    if (old) old.remove();
    var review = el('div', { cls: 'ip-review', 'data-block': block.id });
    card.appendChild(review);
    reviewEls[bi] = review;
  });

  function blockFinished(bi) { return !!state.done[cfg.blocks[bi].id]; }
  function firstOpen() {
    for (var i = 0; i < cfg.blocks.length; i++) if (!blockFinished(i)) return i;
    return cfg.blocks.length;
  }

  function renderAll() {
    var open = firstOpen();
    cfg.blocks.forEach(function (block, bi) {
      var card = cards[bi];
      if (!card) return;
      var locked = bi > open;
      card.classList.toggle('ip-locked', locked);
      var lockNote = card.querySelector('.ip-lock-note');
      if (locked && !lockNote) {
        var prev = cfg.blocks[bi - 1];
        lockNote = el('p', { cls: 'ip-lock-note ip-noprint', text: block.label + ' open after you have marked ' + prev.label.toLowerCase() + '.' });
        card.insertBefore(lockNote, card.querySelector('h2') ? card.querySelector('h2').nextSibling : card.firstChild);
      } else if (!locked && lockNote) lockNote.remove();
      renderReview(bi);
    });
    renderEnd();
  }

  function renderReview(bi) {
    var block = cfg.blocks[bi], review = reviewEls[bi];
    if (!review) return;
    review.textContent = '';
    if (cards[bi].classList.contains('ip-locked')) return;
    if (!state.committed[block.id]) {
      var go = el('button', { type: 'button', cls: 'ip-primary', text: "I've written my answers" });
      go.addEventListener('click', function () {
        state.committed[block.id] = true; save(); renderReview(bi);
        var first = review.querySelector('.ip-point-current');
        if (first) first.focus();
        say('Mark scheme open for ' + block.label.toLowerCase() + '.');
      });
      review.appendChild(el('p', { cls: 'ip-commit-help', text: 'Answer ' + block.label.toLowerCase() + ' in your book first. The mark scheme opens when you tick this.' }));
      review.appendChild(go);
      return;
    }
    review.appendChild(el('h3', { cls: 'ip-review-h', text: 'Mark scheme · ' + block.label.toLowerCase() }));
    if (block.answerFigure) {
      var fig = el('figure', { cls: 'ip-answer-figure' }, [
        el('img', { src: block.answerFigure.src, alt: block.answerFigure.alt }),
        el('figcaption', { text: block.answerFigure.caption })
      ]);
      review.appendChild(fig);
    }
    var current = null;
    block.questions.forEach(function (q) {
      if (current) return;
      var qBox = el('section', { cls: 'ip-question', 'aria-label': 'Question ' + q.n });
      review.appendChild(qBox);
      var marks = q.marks + (q.marks === 1 ? ' mark' : ' marks');
      qBox.appendChild(el('h4', { text: 'Question ' + q.n + ' · ' + marks }));
      if (q.points.length > q.marks) {
        var maxLine = el('p', { cls: 'ip-max' }, ['Worth ' + marks + '. There are ' + q.points.length + ' points; you can count up to ' + q.marks + '. ']);
        termButton('max').forEach(function (n) { maxLine.appendChild(n); });
        qBox.appendChild(maxLine);
      }
      var r = state.ratings[q.n] = state.ratings[q.n] || {};
      for (var pi = 0; pi < q.points.length; pi++) {
        if (!r[pi]) { current = { q: q, pi: pi, box: qBox }; break; }
        qBox.appendChild(pointDone(q, pi, r[pi], bi));
        (q.notes || []).forEach(function (note) {
          if (note.after === pi + 1) qBox.appendChild(el('p', { cls: 'ip-feedback-note', text: fill(note.text) }));
        });
      }
      if (!current) qBox.appendChild(questionSummary(q, r));
    });
    if (current) {
      current.box.appendChild(pointCard(current.q, current.pi, bi));
      return;
    }
    var finished = el('div', { cls: 'ip-block-end' });
    var next = cfg.blocks[bi + 1];
    if (!blockFinished(bi)) {
      var btn = el('button', { type: 'button', cls: 'ip-primary', text: next ? 'Continue to ' + next.label.toLowerCase() : 'Finish' });
      btn.addEventListener('click', function () {
        state.done[block.id] = true; save(); renderAll();
        var target = next ? cards[bi + 1] : document.getElementById('ip-end');
        if (target) {
          target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
          var h = target.querySelector('h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
        }
      });
      finished.appendChild(btn);
    }
    review.appendChild(finished);
  }

  function pointText(q, pi) { return fill(q.points[pi].text); }

  function pointCard(q, pi, bi) {
    var p = q.points[pi];
    var card = el('div', { cls: 'ip-point ip-point-current', tabindex: '-1', role: 'group', 'aria-label': 'Question ' + q.n + ', point ' + (pi + 1) + ' of ' + q.points.length });
    card.appendChild(el('p', { cls: 'ip-point-count', text: 'Point ' + (pi + 1) + ' of ' + q.points.length }));
    card.appendChild(el('p', { cls: 'ip-ask', text: q.ask || 'Did you say:' }));
    card.appendChild(el('p', { cls: 'ip-point-text', text: pointText(q, pi) }));
    [['accept', p.accept], ['reject', p.reject], ['ignore', p.ignore]].forEach(function (pair) {
      if (!pair[1] || !pair[1].length) return;
      var line = el('p', { cls: 'ip-line ip-line-' + pair[0] });
      var t = termButton(pair[0]);
      line.appendChild(t[0]);
      line.appendChild(document.createTextNode(' ' + pair[1].map(fill).join('; ')));
      card.appendChild(line);
      card.appendChild(t[1]);
    });
    var choices = el('div', { cls: 'ip-ratings', role: 'group', 'aria-label': 'Did your answer include this point?' });
    RATINGS.forEach(function (rt) {
      var b = el('button', { type: 'button', cls: 'ip-rate ip-rate-' + rt[0], text: rt[1] });
      b.addEventListener('click', function () {
        state.ratings[q.n][pi] = rt[0]; save(); renderReview(bi);
        var nextCard = reviewEls[bi].querySelector('.ip-point-current') || reviewEls[bi].querySelector('.ip-summary:last-of-type') || reviewEls[bi].querySelector('.ip-block-end button');
        if (nextCard) { if (!nextCard.hasAttribute('tabindex') && nextCard.tagName !== 'BUTTON') nextCard.setAttribute('tabindex', '-1'); nextCard.focus(); }
        say(rt[1] + '.');
      });
      choices.appendChild(b);
    });
    card.appendChild(choices);
    return card;
  }

  function pointDone(q, pi, rating, bi) {
    var label = RATINGS.filter(function (r) { return r[0] === rating; })[0][1];
    var row = el('div', { cls: 'ip-point-done ip-done-' + rating }, [
      el('span', { cls: 'ip-done-text', text: (pi + 1) + '. ' + pointText(q, pi) }),
      el('span', { cls: 'ip-done-rating', text: label })
    ]);
    var change = el('button', { type: 'button', cls: 'ip-link-btn', text: 'Change', 'aria-label': 'Change your rating for question ' + q.n + ', point ' + (pi + 1) });
    change.addEventListener('click', function () {
      // Clear this point and the ones after it in this question, so they are asked again in order.
      for (var i = pi; i < q.points.length; i++) delete state.ratings[q.n][i];
      delete state.done[cfg.blocks[bi].id];
      save(); renderAll();
      var c = reviewEls[bi].querySelector('.ip-point-current'); if (c) c.focus();
    });
    row.appendChild(change);
    return row;
  }

  function questionSummary(q, r) {
    var met = 0, work = 0;
    q.points.forEach(function (_, i) { if (r[i] === 'met') met++; else work++; });
    var score = Math.min(met, q.marks);
    var box = el('div', { cls: 'ip-summary', tabindex: '-1' });
    var lead = q.points.length > q.marks && met > q.marks
      ? 'You included ' + met + ' points; you can count up to ' + q.marks + '.'
      : 'You included ' + met + ' of ' + q.points.length + ' points.';
    box.appendChild(el('p', {}, [lead + ' Write ', el('strong', { text: score + '/' + q.marks }), ' next to question ' + q.n + ' in your marking colour.']));
    if (work) box.appendChild(el('p', { text: 'Correct your answer underneath in your marking colour.' }));
    return box;
  }

  /* ---------- end ---------- */
  function renderEnd() {
    var end = document.getElementById('ip-end');
    var all = cfg.blocks.every(function (_, i) { return blockFinished(i); });
    if (!all) { if (end) end.remove(); return; }
    if (!end) {
      end = el('section', { id: 'ip-end', cls: 'practice-card ip-end ip-noprint' });
      var last = cards[cards.length - 1];
      last.parentNode.insertBefore(end, last.nextSibling);
    }
    end.textContent = '';
    end.appendChild(el('h2', { text: 'Finished' }));
    end.appendChild(el('p', { text: 'Check you have marked every point in your marking colour and corrected at least one answer.' }));
    var goOver = [], seen = {};
    cfg.blocks.forEach(function (b) {
      b.questions.forEach(function (q) {
        q.points.forEach(function (p, i) {
          var r = (state.ratings[q.n] || {})[i];
          if (r !== 'met' && p.learn && !seen[p.learn.href]) { seen[p.learn.href] = 1; goOver.push(p.learn); }
        });
      });
    });
    var allMet = cfg.blocks.every(function (b) {
      return b.questions.every(function (q) { return q.points.every(function (_, i) { return (state.ratings[q.n] || {})[i] === 'met'; }); });
    });
    if (goOver.length) {
      end.appendChild(el('h3', { text: 'Go over these next' }));
      end.appendChild(el('ul', { cls: 'ip-next' }, goOver.map(function (l) { return el('li', {}, [el('a', { href: l.href, text: l.label })]); })));
    }
    if (allMet || (!goOver.length && cfg.next)) {
      end.appendChild(el('h3', { text: allMet ? 'You included every point' : 'Next' }));
      var list = el('ul', { cls: 'ip-next' });
      if (cfg.next && cfg.next.practice) list.appendChild(el('li', {}, [el('a', { href: cfg.next.practice.href, text: cfg.next.practice.label })]));
      if (allMet && cfg.next && cfg.next.video) list.appendChild(el('li', {}, [videoLink(cfg.next.video)]));
      if (list.children.length) end.appendChild(list);
    }
    if (sets && sets.length > 1) {
      var other = sets[(sets.indexOf(setLetter) + 1) % sets.length];
      var again = el('a', { cls: 'ip-secondary', href: location.pathname + '?set=' + other, text: 'Try problem set ' + other });
      end.appendChild(el('p', { text: 'For revision later, the same questions with different data: ' }, []));
      end.lastChild.appendChild(again);
    }
    if (cfg.back) end.appendChild(el('p', {}, [el('a', { href: cfg.back.href, text: cfg.back.label })]));
  }

  function videoLink(v) {
    return el('a', { cls: 'ip-video', href: v.href, target: '_blank', rel: 'noopener noreferrer' }, [
      el('span', { cls: 'ip-video-icon', 'aria-hidden': 'true', text: '▶' }),
      el('span', { cls: 'ip-video-text' }, [
        el('span', { cls: 'ip-video-kicker', text: 'Beyond the specification · video by ' + v.creator }),
        el('span', { cls: 'ip-video-title', text: v.title })
      ]),
      el('span', { cls: 'ip-video-out', 'aria-hidden': 'true', text: '↗' }),
      el('span', { cls: 'ip-sr', text: ' (opens ' + v.site + ' in a new tab)' })
    ]);
  }

  document.documentElement.classList.add('ip-ready');
  renderAll();
})();
