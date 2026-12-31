/* Independent Practice: write an answer, then self-mark it against short marking points.
 *
 * A page supplies window.NARAJOS_IP before this script runs (see
 * docs/independent-practice.md). Each question is a <section class="ip-q"
 * id="q1"> inside a <article class="practice-card">, and each card keeps a
 * <details class="answer"> review for use without JavaScript. This script:
 *   - adds the start panel (materials, how it works, Do now, problem set, print);
 *   - opens on problem set A, or the set chosen earlier, and fills in its values;
 *   - replaces each review with "I've written my answers", then that question's
 *     marking points as tick boxes, followed by the model answer, as set out in
 *     "Marking points and model answers for written self-review" in
 *     docs/learning-and-ui-standards.md;
 *   - opens each question only after the one before has been marked;
 *   - saves progress on this device, and ends with next steps.
 * A page whose marking.js has no `questions` keeps its marking points and model answers
 * in its own reviews, and they are read from there. Those points are counted as points,
 * not marks, unless the page states the marks.
 * It never claims to have marked the learner's work.
 */
(function () {
  'use strict';
  var cfg = window.NARAJOS_IP;
  if (!cfg || !document.querySelector) return;
  var questions = cfg.questions || readPage();
  // Every page offers answer lines, a separate mark scheme and the printed-sheet layout.
  var extras = cfg.printExtras !== false;

  /* ---------- questions held in the page ---------- */
  function readPage() {
    return Array.prototype.map.call(document.querySelectorAll('.ip-q'), function (sec) {
      var n = Number(sec.id.slice(1)), parts = [], part = null, examples = null;
      function begin(title) {
        var marks = /^(\d) marks?$/.exec(title), limit = /\bany (one|two)\b/i.exec(title);
        examples = null;
        if (/^Creditworthy examples$/.test(title)) { examples = part.examples = []; return; }
        part = { id: n + '-' + (parts.length + 1), title: marks ? '' : title, unit: marks ? 'mark' : 'point', limit: limit ? (limit[1].toLowerCase() === 'one' ? 1 : 2) : 0, points: [] };
        parts.push(part);
      }
      Array.prototype.forEach.call(sec.querySelector('.model-points').children, function (child) {
        if (child.matches('.model-points-group')) { begin(child.textContent.trim()); return; }
        if (!part) begin('');
        Array.prototype.forEach.call(child.querySelectorAll('li'), function (li) {
          if (examples) { examples.push(li); return; }
          var small = li.querySelector('small');
          if (small) small.remove();
          part.points.push({ node: li, small: small ? small.textContent : '' });
        });
      });
      parts.forEach(function (p) { p.marks = Math.min(p.points.length, p.limit || p.points.length); });
      return { n: n, parts: parts, modelNode: sec.querySelector('.model-answer'), fromPage: true };
    });
  }

  /* ---------- storage ---------- */
  var KEY = 'narajos-ip3:' + cfg.id;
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

  /* ---------- problem set: from ?set=, else the last one used here, else the first ---------- */
  var sets = cfg.problemSets || null;
  function chooseSet() {
    if (!sets) return null;
    var asked = (new URLSearchParams(location.search).get('set') || '').toUpperCase();
    if (sets.indexOf(asked) > -1) return asked;
    if (sets.indexOf(store.current) > -1) return store.current;
    return sets[0];
  }
  var setLetter = chooseSet();
  var stateKey = setLetter || 'only';
  store.current = setLetter;
  store.sets = store.sets || {};
  var state = store.sets[stateKey] = store.sets[stateKey] || {};
  if (!state.started) state.started = today();
  state.q = state.q || {};
  save();
  function qState(q) { return state.q[q.n] = state.q[q.n] || { t: {} }; }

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
  // Text with **bold** marking points and __underlined__ essential words.
  function rich(tag, text, attrs) {
    var node = el(tag, attrs || {});
    fill(text).split('**').forEach(function (part, i) {
      var host = i % 2 ? node.appendChild(el('strong')) : node;
      part.split('__').forEach(function (bit, k) { if (bit) host.appendChild(k % 2 ? el('u', { text: bit }) : document.createTextNode(bit)); });
    });
    return node;
  }
  function button(cls, text, onclick) {
    var b = el('button', { type: 'button', cls: cls, text: text });
    b.addEventListener('click', onclick);
    return b;
  }

  // Reject, Accept and Ignore, in the owner's wording. In the small line under a point
  // they can be tapped for their meaning, which opens under the line so that the
  // sentence is never broken up. Returns the line, then its meanings.
  var TERMS = {
    Accept: "This isn't the usual mark scheme wording, but you can get the mark for saying this.",
    Reject: 'This wording does not get the mark at all, usually because it is factually incorrect or ambiguous.',
    Ignore: "This wording is not relevant to the question, so mark the rest of the answer as though it wasn't there."
  };
  var lineCount = 0;
  function smallLine(cls, text) {
    var line = el('p', { cls: cls, id: 'ip-line-' + (++lineCount) }), meanings = [];
    text.split(/\b(Accept|Reject|Ignore)\b/).forEach(function (piece, i) {
      if (!piece) return;
      if (i % 2 === 0) {
        // The black Reject box needs no colon after it.
        var last = line.lastChild;
        // Its colon stays for screen readers and copied text, out of sight.
        if (last && last.classList && last.classList.contains('ip-reject') && piece.charAt(0) === ':') {
          line.appendChild(el('span', { cls: 'ip-sr', text: ':' }));
          piece = piece.slice(1);
        }
        line.appendChild(rich('span', piece));
        return;
      }
      var meaning = el('p', { cls: 'ip-term-def', id: line.id + '-' + i, hidden: '' }, [el('strong', { text: piece + ': ' }), TERMS[piece]]);
      var word = button('ip-term', piece, function () {
        meaning.hidden = !meaning.hidden;
        word.setAttribute('aria-expanded', String(!meaning.hidden));
      });
      if (extras && piece === 'Reject') word.classList.add('ip-reject');
      word.setAttribute('aria-expanded', 'false');
      word.setAttribute('aria-controls', meaning.id);
      line.appendChild(word);
      meanings.push(meaning);
    });
    return [line].concat(meanings);
  }
  function contentsOf(node) {
    var span = el('span');
    Array.prototype.forEach.call(node.childNodes, function (n) { span.appendChild(n.cloneNode(true)); });
    return span;
  }
  function marksText(n) { return n + (n === 1 ? ' mark' : ' marks'); }
  var live = el('p', { cls: 'ip-sr', 'aria-live': 'polite' });
  document.body.appendChild(live);
  function say(t) { live.textContent = ''; setTimeout(function () { live.textContent = t; }, 30); }

  /* ---------- the set's values in the page ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-ip-v]'), function (n) {
    var k = n.getAttribute('data-ip-v');
    if (Object.prototype.hasOwnProperty.call(values, k)) n.textContent = values[k];
  });
  if (cfg.draw) cfg.draw(values, document);

  /* ---------- start panel ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.ip-legacy'), function (n) { n.hidden = true; });
  var hero = document.querySelector('.page-hero');
  if (hero) {
    var title = cfg.title + (setLetter ? ', problem set ' + setLetter : '');
    var start = el('section', { cls: 'ip-start', 'aria-label': 'Before you start' }, [
      el('p', { cls: 'ip-time', text: 'Independent Practice · ' + cfg.time }),
      el('p', {}, [el('strong', { text: 'You need: ' }), cfg.materials]),
      el('p', { cls: 'ip-label ip-noprint' }, [el('strong', { text: 'How it works:' })]),
      el('ol', { cls: 'ip-how ip-noprint' }, [
        'Answer one question in your book, without your notes.',
        'Tap “I’ve written my answers” to open its marking points.',
        'Tick each point you made, and mark your work in your marking colour.',
        'Correct your answer underneath, without rubbing anything out.'
      ].map(function (t) { return el('li', { text: t }); })),
      el('div', { cls: 'ip-donow' }, [
        el('p', { cls: 'ip-donow-lead' }, [el('strong', { text: 'Do now:' }), ' write the title and date in your book.']),
        el('p', { cls: 'ip-title-line', text: extras ? title : title + ' · ' + state.started })
      ])
    ]);
    if (sets && sets.length > 1) {
      start.appendChild(el('p', { cls: 'ip-sets ip-noprint' }, ['Problem set: '].concat(sets.map(function (s) {
        var a = el('a', { href: location.pathname + '?set=' + s, text: s, 'aria-label': 'Problem set ' + s });
        if (s === setLetter) a.setAttribute('aria-current', 'true');
        return a;
      }))));
    }
    var printRow = el('p', { cls: 'ip-noprint ip-print' }, [button('ip-link-btn', 'Print the questions', function () { printAs(''); })]);
    if (extras) {
      printRow.appendChild(button('ip-link-btn', 'Print with answer lines', function () { printAs('ip-print-lines'); }));
      printRow.appendChild(el('a', { cls: 'ip-scheme-link', href: location.pathname + (setLetter ? '?set=' + setLetter + '&' : '?') + 'view=mark-scheme', text: 'Mark scheme to read or print' }));
    }
    start.appendChild(printRow);
    if (!storageOk) start.appendChild(el('p', { cls: 'ip-warn', role: 'status', text: "Your progress can't be saved on this device, so it will be lost if you close this page." }));
    var h1 = hero.querySelector('h1');
    hero.insertBefore(start, h1 ? h1.nextSibling : hero.firstChild);
  }

  /* ---------- questions ---------- */
  var cards = [];
  questions.forEach(function (q) {
    q.el = document.getElementById('q' + q.n);
    q.card = q.el.closest('.practice-card');
    if (cards.indexOf(q.card) < 0) cards.push(q.card);
    q.review = el('div', { cls: 'ip-review' });
    q.el.appendChild(q.review);
  });
  cards.forEach(function (card) {
    var old = card.querySelector('details.answer');
    while (old) { old.remove(); old = card.querySelector('details.answer'); }
  });

  function finished(q) { return !!qState(q).done; }
  function pointOf(pt) { return typeof pt === 'string' ? { short: pt } : pt; }
  function ticks(q, p) {
    var t = qState(q).t, mine = t[p.id] = t[p.id] || [];
    mine.length = p.points.length; // saved ticks may be from before the page was edited
    return mine;
  }
  // A 6- or 9-mark question (`levels: true`) is marked by levels: the student ticks the points
  // made, then chooses the level and the mark. The wording is our own guide.
  var LEVELS = {
    6: [[3, [6, 5], 'I explained several points in detail. I linked the information in the question to biology, with the correct terms.'],
      [2, [4, 3], 'I made some correct points, but I only stated some of them, or I did not link them to this case.'],
      [1, [2, 1], 'I made one or two simple points, or I mostly repeated the question.']],
    9: [[3, [9, 8, 7], 'I explained points on both sides for this case. I finished with a clear recommendation and my reasons.'],
      [2, [6, 5, 4], 'I wrote about both sides, but I did not explain every point, or my recommendation had weak reasons.'],
      [1, [3, 2, 1], 'I listed a few points, mostly on one side or copied from the question, with little or no recommendation.']]
  };
  var levelSource = 'This is our own guide to how these questions are marked. It is not OCR’s mark scheme.';
  function levelRange(l) { return l[1][l[1].length - 1] + ' to ' + l[1][0] + ' marks'; }

  // Marks for a part: one for each ticked point, up to the marks available.
  function score(q, p) {
    if (p.levels) return Number((qState(q).level || {})[p.id]) || 0;
    var mine = ticks(q, p), met = mine.filter(Boolean).length;
    // `needs.point` is one point, or a list of groups with at least one tick needed
    // in each group (for example one point that supports and one that does not).
    var groups = p.needs ? (Array.isArray(p.needs.point) ? p.needs.point : [[p.needs.point]]) : [];
    var ok = groups.every(function (g) { return g.some(function (i) { return mine[i]; }); });
    var limit = ok ? p.marks : p.needs.otherwiseMax;
    return Math.min(met, limit);
  }

  // A question opens once the one before it is marked. One already opened stays open,
  // and a link straight to a question, or to a section (…#kidney), opens it or the
  // section's first question.
  var linked = document.getElementById(location.hash.slice(1));
  function locked(i) {
    var q = questions[i];
    return i > 0 && !finished(questions[i - 1]) && !qState(q).open &&
      !(linked && (q.el.contains(linked) || (!linked.closest('.ip-q') && q.card === linked.closest('.practice-card') && questions[i - 1].card !== q.card)));
  }
  function padlock() {
    var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'ip-padlock');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    [['rect', { x: 4, y: 10.5, width: 16, height: 11, rx: 2 }], ['path', { d: 'M7.5 10.5V7a4.5 4.5 0 0 1 9 0v3.5' }]].forEach(function (part) {
      var node = document.createElementNS(ns, part[0]);
      Object.keys(part[1]).forEach(function (k) { node.setAttribute(k, part[1][k]); });
      svg.appendChild(node);
    });
    return svg;
  }
  function renderAll() {
    var shut = questions.map(function (_, i) { return locked(i); });
    Array.prototype.forEach.call(document.querySelectorAll('.ip-lock-note'), function (n) { n.remove(); });
    questions.forEach(function (q, i) {
      q.el.classList.toggle('ip-q-locked', shut[i]);
      renderReview(q, i);
      // One note in each section that is still shut, and one where a part-open section stops.
      if (!shut[i] || (shut[i - 1] && questions[i - 1].card === q.card)) return;
      var before = questions[i - 1], sameCard = before.card === q.card;
      q.card.insertBefore(el('p', { cls: 'ip-lock-note ip-noprint' }, [padlock(),
        el('span', { text: (sameCard ? 'Q' + q.n + ' unlocks' : 'Unlocks') + ' after you have marked Q' + before.n + '.' })]),
        sameCard ? q.el : q.card.querySelector('h2').nextSibling);
    });
    cards.forEach(function (card) {
      card.classList.toggle('ip-locked', questions.every(function (q, i) { return q.card !== card || shut[i]; }));
    });
    renderEnd();
  }

  function focusOn(node) {
    if (!node) return;
    if (!/^(BUTTON|INPUT)$/.test(node.tagName) && !node.hasAttribute('tabindex')) node.setAttribute('tabindex', '-1');
    node.focus();
  }

  function summaryText(q) {
    if (q.fromPage) {
      var got = 0, of = 0;
      q.parts.forEach(function (p) { got += score(q, p); of += p.marks; });
      return 'Q' + q.n + ': ' + got + '/' + of;
    }
    return q.parts.map(function (p) { return 'Q' + p.id + ': ' + score(q, p) + '/' + p.marks; }).join(', ');
  }

  function renderReview(q, qi) {
    var s = qState(q), review = q.review;
    review.textContent = '';
    if (q.el.classList.contains('ip-q-locked')) return;
    if (!s.open) {
      var label = q.parts.length > 1 && !q.fromPage ? "I've written my answers" : "I've written my answer";
      review.appendChild(button('ip-primary', label, function () {
        s.open = true; save(); renderReview(q, qi);
        focusOn(review.querySelector('.ip-pen') || review.querySelector('input'));
        say('Marking points open for question ' + q.n + '.');
      }));
      return;
    }
    if (!s.pen && !s.done) {
      review.appendChild(button('ip-pen', 'Switch to a different colour for marking', function () {
        s.pen = true; save(); renderReview(q, qi);
        focusOn(review.querySelector('input'));
      }));
    }
    var group = el('fieldset', { cls: 'model-points-check' }, [
      el('legend', { text: 'Mark your answer' }),
      el('p', { cls: 'model-points-guide', text: 'Tick each point you made. Different correct wording counts. Underlined words are essential.' })
    ]);
    var result = el('p', { cls: 'ip-summary', role: 'status' });
    function show() {
      result.textContent = '';
      result.appendChild(document.createTextNode('Write in your marking colour: '));
      // Each part stays on one line; the list wraps between parts on a narrow screen.
      var strong = el('strong');
      summaryText(q).split(', ').forEach(function (part, i) {
        if (i) strong.appendChild(document.createTextNode(', '));
        strong.appendChild(el('span', { text: part }));
      });
      result.appendChild(strong);
      result.appendChild(document.createTextNode('. This is your own review; the site has not marked your writing.'));
    }
    q.parts.forEach(function (p) {
      var mine = ticks(q, p), head = 'Q' + p.id + ' · ' + marksText(p.marks);
      if (p.any) head += ' · ' + p.any;
      if (q.fromPage) head = (p.title || 'Q' + q.n) + ' · ' + p.marks + ' ' + p.unit + (p.marks === 1 ? '' : 's');
      group.appendChild(el('p', { cls: 'model-points-group', text: head }));
      // For longer parts: what the question wants, so the points read as an argument and not a list to copy.
      if (p.ask) group.appendChild(el('p', { cls: 'ip-ask' }, [el('strong', { text: 'How to read the question: ' }), p.ask]));
      p.points.forEach(function (raw, i) {
        var pt = pointOf(raw), box = el('input', { type: 'checkbox' });
        box.checked = !!mine[i];
        box.addEventListener('change', function () { mine[i] = box.checked; save(); show(); if (s.done) renderEnd(); });
        var tick = el('div', { cls: 'ip-tick' }, [el('label', {}, [box, pt.node ? contentsOf(pt.node) : rich('span', pt.short)])]);
        // The small line sits outside the label, so tapping a word in it never ticks the box.
        if (pt.small) {
          var small = smallLine('ip-small', pt.small);
          box.setAttribute('aria-describedby', small[0].id);
          small.forEach(function (n) { tick.appendChild(n); });
        }
        group.appendChild(tick);
      });
      if (p.levels) {
        var pick = el('div', { cls: 'ip-levels', role: 'radiogroup', 'aria-label': 'Level and mark for Q' + p.id }, [
          el('p', { cls: 'ip-ask' }, [el('strong', { text: 'Now choose your mark. ' }), 'Find the level that fits your answer best. Take the higher mark if all of it fits. You do not need every point above.'])
        ]);
        LEVELS[p.marks].forEach(function (l) {
          pick.appendChild(el('p', { cls: 'ip-level' }, [el('strong', { text: 'Level ' + l[0] + ' (' + levelRange(l) + '): ' }), l[2]]));
          pick.appendChild(el('div', { cls: 'ip-level-marks' }, l[1].map(function (m) {
            var r = el('input', { type: 'radio', name: 'ip-level-' + p.id, value: String(m) });
            r.checked = score(q, p) === m;
            r.addEventListener('change', function () { s.level = s.level || {}; s.level[p.id] = m; save(); show(); if (s.done) renderEnd(); });
            return el('label', {}, [r, String(m), el('span', { cls: 'ip-sr', text: m === 1 ? ' mark' : ' marks' })]);
          })));
        });
        pick.appendChild(el('p', { cls: 'ip-part-note', text: levelSource }));
        group.appendChild(pick);
      }
      if (p.examples) {
        group.appendChild(el('p', { cls: 'ip-part-note', text: 'Examples that count:' }));
        group.appendChild(el('ul', { cls: 'ip-examples' }, p.examples.map(function (li) { return li.cloneNode(true); })));
      }
      if (p.note) smallLine('ip-part-note', p.note).forEach(function (n) { group.appendChild(n); });
    });
    review.appendChild(group);
    show();
    review.appendChild(result);
    if (q.answerFigure) {
      review.appendChild(el('figure', { cls: 'ip-answer-figure' }, [
        el('img', { src: q.answerFigure.src, alt: q.answerFigure.alt }),
        el('figcaption', { text: q.answerFigure.caption })
      ]));
    }
    review.appendChild(q.modelNode || el('div', { cls: 'model-answer' }, [
      el('p', { cls: 'model-answer-label', text: 'Model answer' }),
      el('ul', {}, q.model.map(function (line) { return rich('li', line); }))
    ]));
    if (s.done) return;
    var next = questions[qi + 1];
    review.appendChild(el('p', { cls: 'ip-block-end' }, [button('ip-primary', next ? 'Continue to Q' + next.n : 'Finish', function () {
      s.done = true; save(); renderAll();
      var target = next ? (next.card === q.card ? next.el : next.card) : document.getElementById('ip-end');
      var smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
      var h = target.querySelector('h2, h3');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    })]));
  }

  /* ---------- end ---------- */
  function renderEnd() {
    var end = document.getElementById('ip-end');
    if (!questions.every(finished)) { if (end) end.remove(); return; }
    if (!end) {
      end = el('section', { id: 'ip-end', cls: 'practice-card ip-end ip-noprint' });
      var last = cards[cards.length - 1];
      last.parentNode.insertBefore(end, last.nextSibling);
    }
    end.textContent = '';
    var got = 0, total = 0, goOver = [], seen = {};
    questions.forEach(function (q) {
      q.parts.forEach(function (p) {
        var mine = score(q, p), links = [].concat(p.learn || cfg.learn || []);
        got += mine; total += p.marks;
        if (mine < p.marks) links.forEach(function (link) { if (!seen[link.href]) { seen[link.href] = 1; goOver.push(link); } });
      });
    });
    var full = got === total;
    end.appendChild(el('h2', { text: 'Finished' }));
    end.appendChild(el('p', {}, ['Write your total in your marking colour: ', el('strong', { text: got + '/' + total }), '. This is your own marking; the site has not marked your work.']));
    if (goOver.length) {
      end.appendChild(el('h3', { text: 'Go over these next' }));
      end.appendChild(el('ul', { cls: 'ip-next' }, goOver.map(function (l) { return el('li', {}, [el('a', { href: l.href, text: l.label })]); })));
    }
    if (full && cfg.next) {
      end.appendChild(el('h3', { text: (questions[0].fromPage ? 'You ticked every point' : 'You got every mark') + '. Try next' }));
      var list = el('ul', { cls: 'ip-next' });
      if (cfg.next.practice) list.appendChild(el('li', {}, [el('a', { href: cfg.next.practice.href, text: cfg.next.practice.label })]));
      if (cfg.next.video) list.appendChild(el('li', {}, [videoLink(cfg.next.video)]));
      end.appendChild(list);
    }
    if (sets && sets.length > 1) {
      var other = sets[(sets.indexOf(setLetter) + 1) % sets.length];
      end.appendChild(el('p', {}, ['For revision later, the same questions with different data: ',
        el('a', { href: location.pathname + '?set=' + other, text: 'Try problem set ' + other })]));
    }
    end.appendChild(el('p', {}, [button('ip-link-btn', 'Clear my marking and start again', function () {
      delete store.sets[stateKey]; save(); location.reload();
    })]));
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

  /* ---------- extra print layouts, for pages that ask for them ---------- */
  function printAs(mode) {
    var root = document.documentElement;
    root.classList.remove('ip-print-lines');
    if (mode) root.classList.add(mode);
    window.print();
  }
  // A header on every printed sheet and a footer with page numbers, where the browser supports them.
  function printFrame(label) {
    var text = function (t) { return '"' + String(t).replace(/["\\]/g, '') + '"'; };
    var box = 'font: 9pt sans-serif; color: #333;';
    document.head.appendChild(el('style', { text: '@page { size: A4; margin: 16mm 14mm;' +
      ' @top-left { content: ' + text('Narajos · ' + (cfg.course || 'AQA A-level Biology')) + '; ' + box + ' }' +
      ' @top-right { content: ' + text(label) + '; ' + box + ' }' +
      ' @bottom-left { content: "narajos.com"; ' + box + ' }' +
      ' @bottom-right { content: "Page " counter(page) " of " counter(pages); ' + box + ' } }' }));
  }
  // Each part keeps its wording and its answer lines together on one sheet.
  function answerLines() {
    questions.forEach(function (q) {
      var part = 0, block = null;
      Array.prototype.slice.call(q.el.children).forEach(function (child) {
        if (child === q.review) return;
        if (child.tagName === 'H3') {
          block = q.el.insertBefore(el('div', { cls: 'ip-part' }), child);
          block.ipMarks = (q.parts[part++] || { marks: 2 }).marks;
        }
        if (block) block.appendChild(child);
      });
    });
    // A question with no part headings gets its lines at the end.
    questions.forEach(function (q) {
      if (q.el.querySelector('.ip-part')) return;
      var whole = el('div', { cls: 'ip-part' });
      whole.ipMarks = q.parts.reduce(function (sum, p) { return sum + p.marks; }, 0);
      q.el.insertBefore(whole, q.review);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.ip-part'), function (block) {
      var lines = el('div', { cls: 'ip-lines', 'aria-hidden': 'true' });
      for (var i = 0; i < Math.max(3, block.ipMarks * 2); i++) lines.appendChild(el('span'));
      if (block.ipMarks > 5) block.classList.add('ip-part-long');
      block.appendChild(lines);
    });
  }
  // The mark scheme on its own page (?view=mark-scheme), kept apart from the questions.
  function markScheme() {
    var main = document.getElementById('main');
    var sheet = el('div', { cls: 'ip-scheme' }, [
      el('p', { cls: 'breadcrumb ip-noprint' }, [el('a', { href: location.pathname + (setLetter ? '?set=' + setLetter : ''), text: '← Back to the questions' })]),
      el('h1', { text: 'Mark scheme: ' + cfg.title + (setLetter ? ', problem set ' + setLetter : '') }),
      el('p', { cls: 'ip-noprint' }, [button('ip-primary', 'Print the mark scheme', function () { window.print(); })])
    ]);
    questions.forEach(function (q) {
      q.parts.forEach(function (p) {
        var head = q.fromPage
          ? (p.title || 'Q' + q.n) + ' · ' + p.marks + ' ' + p.unit + (p.marks === 1 ? '' : 's')
          : 'Q' + p.id + ' · ' + marksText(p.marks) + (p.any ? ' · ' + p.any : '');
        var block = el('section', { cls: 'ip-scheme-part' }, [el('h2', { text: head })]);
        block.appendChild(el('ul', {}, p.points.map(function (raw) {
          var pt = pointOf(raw), li = el('li', {}, [pt.node ? contentsOf(pt.node) : rich('span', pt.short)]);
          if (pt.small) {
            var rejected = /^Reject:\s*/;
            var small = rich('small', pt.small.replace(rejected, ''));
            if (rejected.test(pt.small)) small.insertBefore(el('b', { cls: 'ip-reject', text: 'Reject' }), small.firstChild);
            li.appendChild(small);
          }
          return li;
        })));
        if (p.levels) {
          block.appendChild(el('p', {}, [el('strong', { text: 'Choose a level' })]));
          block.appendChild(el('ul', {}, LEVELS[p.marks].map(function (l) { return el('li', {}, [el('strong', { text: 'Level ' + l[0] + ' (' + levelRange(l) + '): ' }), l[2]]); })));
          block.appendChild(el('small', { text: levelSource }));
        }
        if (p.examples) {
          block.appendChild(el('p', { text: 'Examples that count:' }));
          block.appendChild(el('ul', {}, p.examples.map(function (li) { return li.cloneNode(true); })));
        }
        if (p.note) block.appendChild(rich('small', p.note));
        sheet.appendChild(block);
      });
      if (q.answerFigure) {
        sheet.appendChild(el('figure', { cls: 'ip-scheme-part' }, [
          el('img', { src: q.answerFigure.src, alt: q.answerFigure.alt }),
          el('figcaption', { text: q.answerFigure.caption })
        ]));
      }
      var model = q.modelNode ? q.modelNode.cloneNode(true)
        : el('div', {}, [el('ul', {}, q.model.map(function (line) { return rich('li', line); }))]);
      var label = model.querySelector('.model-answer-label');
      if (label) label.remove();
      sheet.appendChild(el('section', { cls: 'ip-scheme-part ip-scheme-model' }, [
        el('p', {}, [el('strong', { text: 'Model answer for Q' + q.n })]), model
      ]));
    });
    main.textContent = '';
    main.appendChild(sheet);
    document.title = 'Mark scheme: ' + cfg.title + ' | Narajos';
  }

  document.documentElement.classList.add('ip-ready');
  var schemeView = extras && new URLSearchParams(location.search).get('view') === 'mark-scheme';
  if (extras) {
    printFrame((schemeView ? 'Mark scheme: ' : '') + cfg.title + (setLetter ? ' · set ' + setLetter : ''));
    document.documentElement.classList.add('ip-framed');
    window.addEventListener('afterprint', function () { document.documentElement.classList.remove('ip-print-lines'); });
  }
  if (schemeView) { markScheme(); return; }
  renderAll();
  if (extras) {
    answerLines();
    document.querySelector('.ip-start').appendChild(el('p', { cls: 'ip-name' }, [el('span', { text: 'Name:' }), el('span', { text: 'Date:' })]));
  }
})();
