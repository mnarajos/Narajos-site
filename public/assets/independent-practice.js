/* Independent Practice: write an answer, then self-mark it one point at a time.
 *
 * A page supplies window.NARAJOS_IP before this script runs (see
 * docs/independent-practice.md). Each question is a <section class="ip-q"
 * id="q1"> inside a <article class="practice-card">, and each card keeps a
 * <details class="answer"> review for use without JavaScript. This script:
 *   - adds the start panel (materials, how it works, Do now, problem set, print);
 *   - opens on problem set A, or the set chosen earlier, and fills in its values;
 *   - replaces each review with "I've written my answers", then the mark scheme
 *     for that question, one point at a time (I got that / I didn't get that);
 *   - for a calculation, asks about the final answer first, so that a correct
 *     answer gets full marks and the method points stay closed;
 *   - opens each question only after the one before has been marked;
 *   - saves progress on this device, and ends with next steps.
 * It never claims to have marked the learner's work.
 */
(function () {
  'use strict';
  var cfg = window.NARAJOS_IP;
  if (!cfg || !document.querySelector) return;

  var RATINGS = { met: 'I got that', work: "I didn't get that" };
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
  var questions = cfg.questions;

  /* ---------- storage ---------- */
  var KEY = 'narajos-ip2:' + cfg.id;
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
  function qState(q) { return state.q[q.n] = state.q[q.n] || { r: {} }; }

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
  // Text with **bold** marking points, used in model answers.
  function rich(tag, text) {
    return el(tag, {}, fill(text).split('**').map(function (part, i) {
      return i % 2 ? el('strong', { text: part }) : part;
    }));
  }
  function button(cls, text, onclick) {
    var b = el('button', { type: 'button', cls: cls, text: text });
    b.addEventListener('click', onclick);
    return b;
  }
  function marksText(n) { return n + (n === 1 ? ' mark' : ' marks'); }
  var live = el('p', { cls: 'ip-sr', 'aria-live': 'polite' });
  document.body.appendChild(live);
  function say(t) { live.textContent = ''; setTimeout(function () { live.textContent = t; }, 30); }

  var termId = 0;
  function termButton(key) {
    var t = TERMS[key], id = 'ip-term-' + (++termId);
    var def = el('span', { cls: 'ip-term-def', id: id, hidden: '' }, [
      el('strong', { text: t[0] + ': ' }), t[1] + ' ', el('a', { href: DICTIONARY, text: 'Dictionary' })
    ]);
    var btn = button('ip-term', t[0], function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      def.hidden = open;
    });
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', id);
    return [btn, def];
  }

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
        'Tap “I’ve written my answers” to open its mark scheme.',
        'Self-mark one point at a time in your marking colour.',
        'Correct your answer underneath, without rubbing anything out.'
      ].map(function (t) { return el('li', { text: t }); })),
      el('div', { cls: 'ip-donow' }, [
        el('p', { cls: 'ip-donow-lead' }, [el('strong', { text: 'Do now:' }), ' write the title and date in your book.']),
        el('p', { cls: 'ip-title-line', text: title + ' · ' + state.started })
      ])
    ]);
    if (sets && sets.length > 1) {
      start.appendChild(el('p', { cls: 'ip-sets ip-noprint' }, ['Problem set: '].concat(sets.map(function (s) {
        var a = el('a', { href: location.pathname + '?set=' + s, text: s, 'aria-label': 'Problem set ' + s });
        if (s === setLetter) a.setAttribute('aria-current', 'true');
        return a;
      }))));
    }
    start.appendChild(el('p', { cls: 'ip-noprint ip-print' }, [button('ip-link-btn', 'Print the questions', function () { window.print(); })]));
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

  // The marking steps for a question depend on the answers so far: a "No" to a
  // calculation's final answer opens that part's method points.
  function stepsFor(q) {
    var r = qState(q).r, steps = [];
    q.parts.forEach(function (p) {
      var points = p.points || [];
      if (p.answer) {
        steps.push({ key: p.id + ':answer', kind: 'answer', part: p });
        if (r[p.id + ':answer'] !== 'no') return;
      }
      if (p.pick) { steps.push({ key: p.id + ':pick', kind: 'pick', part: p }); return; }
      points.forEach(function (pt, i) { steps.push({ key: p.id + ':' + i, kind: 'point', part: p, i: i }); });
    });
    return steps;
  }
  function score(q, p) {
    var r = qState(q).r;
    if (p.answer && r[p.id + ':answer'] === 'yes') return p.marks;
    if (p.pick) return Math.min(Number(r[p.id + ':pick']) || 0, p.marks);
    // A point is worth 1 mark unless it says otherwise, for example a whole method carried forward.
    var met = (p.points || []).reduce(function (t, pt, i) { return t + (r[p.id + ':' + i] === 'met' ? pt.worth || 1 : 0); }, 0);
    var limit = p.needs && r[p.id + ':' + p.needs.point] !== 'met' ? p.needs.otherwiseMax : p.marks;
    return Math.min(met, limit);
  }

  // A question opens once the one before it is marked. One already opened stays open,
  // and a link straight to a section (…#kidney) opens that section's first question.
  var linked = document.getElementById(location.hash.slice(1));
  function locked(i) {
    var q = questions[i];
    return i > 0 && !finished(questions[i - 1]) && !qState(q).open &&
      !(linked && q.card === linked && questions[i - 1].card !== linked);
  }
  function renderAll() {
    var shut = questions.map(function (_, i) { return locked(i); });
    Array.prototype.forEach.call(document.querySelectorAll('.ip-lock-note'), function (n) { n.remove(); });
    questions.forEach(function (q, i) {
      q.el.classList.toggle('ip-q-locked', shut[i]);
      renderReview(q, i);
      if (!shut[i] || shut[i - 1]) return;
      // One note, at each point where the page currently stops.
      var before = questions[i - 1], sameCard = before.card === q.card;
      q.card.insertBefore(el('p', { cls: 'ip-lock-note ip-noprint', text: (sameCard ? 'Q' + q.n + ' opens' : 'Opens') + ' after you have marked Q' + before.n + '.' }),
        sameCard ? q.el : q.card.querySelector('h2').nextSibling);
    });
    cards.forEach(function (card) {
      card.classList.toggle('ip-locked', questions.every(function (q, i) { return q.card !== card || shut[i]; }));
    });
    renderEnd();
  }

  function focusOn(node) {
    if (!node) return;
    if (node.tagName !== 'BUTTON' && !node.hasAttribute('tabindex')) node.setAttribute('tabindex', '-1');
    node.focus();
  }

  function renderReview(q, qi) {
    var s = qState(q), review = q.review;
    review.textContent = '';
    if (q.el.classList.contains('ip-q-locked')) return;
    if (!s.open) {
      var label = q.parts.length > 1 ? "I've written my answers" : "I've written my answer";
      review.appendChild(button('ip-primary', label, function () {
        s.open = true; save(); renderReview(q, qi);
        focusOn(review.querySelector('.ip-point-current'));
        say('Mark scheme open for question ' + q.n + '.');
      }));
      return;
    }
    if (!s.pen && !s.done) {
      review.appendChild(button('ip-pen', 'Switch to a different colour for marking', function () {
        s.pen = true; save(); renderReview(q, qi);
        focusOn(review.querySelector('.ip-point-current') || review.querySelector('.ip-summary'));
      }));
    }
    review.appendChild(el('h3', { cls: 'ip-review-h', text: 'Mark scheme for Q' + q.n }));
    var steps = stepsFor(q), lastPart = null, current = null;
    steps.some(function (step, i) {
      var p = step.part;
      if (p !== lastPart) {
        lastPart = p;
        if (q.parts.length > 1) review.appendChild(el('h4', { cls: 'ip-part-h', text: 'Q' + p.id + ' · ' + marksText(p.marks) }));
        if ((p.points || []).length > p.marks) {
          var max = el('p', { cls: 'ip-max' }, ['Worth ' + marksText(p.marks) + '. There are ' + p.points.length + ' points; you can count up to ' + p.marks + '. ' + (p.needs ? p.needs.text + ' ' : '')]);
          termButton('max').forEach(function (n) { max.appendChild(n); });
          review.appendChild(max);
        }
      }
      if (s.r[step.key] === undefined) { current = step; review.appendChild(stepCard(q, qi, step)); return true; }
      review.appendChild(stepDone(q, qi, step));
      var lastOfPart = !steps[i + 1] || steps[i + 1].part !== p;
      if (lastOfPart && p.note) review.appendChild(el('p', { cls: 'ip-feedback-note', text: fill(p.note) }));
      return false;
    });
    if (!current) questionEnd(q, qi);
  }

  function lines(card, item) {
    ['accept', 'reject', 'ignore'].forEach(function (kind) {
      if (!item[kind] || !item[kind].length) return;
      var t = termButton(kind);
      card.appendChild(el('p', { cls: 'ip-line ip-line-' + kind }, [t[0], ' ' + item[kind].map(fill).join('; ')]));
      card.appendChild(t[1]);
    });
  }

  function stepText(step) {
    var p = step.part;
    if (step.kind === 'answer') return p.answer.text;
    if (step.kind === 'pick') return p.pick.text;
    var pt = p.points[step.i];
    return pt.ask ? 'Did you ' + pt.text.charAt(0).toLowerCase() + pt.text.slice(1) : pt.text;
  }

  function stepCard(q, qi, step) {
    var p = step.part, card, choices;
    function choose(value, spoken) {
      return function () {
        qState(q).r[step.key] = value; save(); renderReview(q, qi);
        focusOn(q.review.querySelector('.ip-point-current') || q.review.querySelector('.ip-summary'));
        say(spoken);
      };
    }
    card = el('div', { cls: 'ip-point ip-point-current', tabindex: '-1', role: 'group', 'aria-label': 'Q' + p.id + ' mark scheme' });
    choices = el('div', { cls: 'ip-ratings' });
    if (step.kind === 'answer') {
      card.appendChild(el('p', { cls: 'ip-ask', text: fill(p.answer.text) }));
      if (p.answer.help) card.appendChild(el('p', { cls: 'ip-help', text: fill(p.answer.help) }));
      lines(card, p.answer);
      choices.appendChild(button('ip-rate ip-rate-met', 'Yes', choose('yes', 'Yes.')));
      choices.appendChild(button('ip-rate ip-rate-work', 'No', choose('no', 'No.')));
    } else if (step.kind === 'pick') {
      card.appendChild(el('p', { cls: 'ip-ask', text: fill(p.pick.text) }));
      card.appendChild(el('ul', { cls: 'ip-pick' }, p.pick.credit.map(function (o) { return el('li', { text: fill(o) }); })));
      lines(card, p.pick);
      for (var n = p.marks; n >= 0; n--) {
        var label = n === 0 ? 'I got none' : 'I got ' + n;
        choices.appendChild(button('ip-rate ' + (n === p.marks ? 'ip-rate-met' : n ? '' : 'ip-rate-work'), label, choose(n, label + '.')));
      }
    } else {
      var pt = p.points[step.i];
      if (p.points.length > 1) card.appendChild(el('p', { cls: 'ip-point-count', text: 'Point ' + (step.i + 1) + ' of ' + p.points.length }));
      if (pt.ecf) termButton('ecf').forEach(function (node, i) { card.appendChild(i ? node : el('p', { cls: 'ip-line' }, [node])); });
      card.appendChild(el('p', { cls: 'ip-ask', text: pt.ask || 'Did you say:' }));
      card.appendChild(el('p', { cls: 'ip-point-text', text: fill(pt.text) }));
      lines(card, pt);
      ['met', 'work'].forEach(function (k) { choices.appendChild(button('ip-rate ip-rate-' + k, RATINGS[k], choose(k, RATINGS[k] + '.'))); });
    }
    card.appendChild(choices);
    return card;
  }

  // A marked step keeps its choices, so tapping the other one changes the marking.
  function stepDone(q, qi, step) {
    var s = qState(q), p = step.part, value = s.r[step.key], options = [];
    if (step.kind === 'answer') options = [['yes', 'Yes', 'met'], ['no', 'No', 'work']];
    else if (step.kind === 'pick') {
      for (var n = p.marks; n >= 0; n--) options.push([n, n === 0 ? 'I got none' : 'I got ' + n, n === p.marks ? 'met' : n ? 'part' : 'work']);
    } else options = [['met', RATINGS.met, 'met'], ['work', RATINGS.work, 'work']];
    var choices = el('div', { cls: 'ip-done-choices', role: 'group', 'aria-label': 'Your marking for Q' + p.id + (step.kind === 'point' ? ', point ' + (step.i + 1) : '') });
    options.forEach(function (o) {
      var b = button('ip-done-btn ip-done-' + o[2], o[1], function () {
        if (s.r[step.key] === o[0]) return;
        s.r[step.key] = o[0];
        // A changed answer can open method points that still need marking.
        if (stepsFor(q).some(function (st) { return s.r[st.key] === undefined; })) delete s.done;
        save(); renderAll();
        focusOn(q.review.querySelector('.ip-point-current') || q.review.querySelector('[data-step="' + step.key + '"] [aria-pressed="true"]'));
        say(o[1] + '.');
      });
      b.setAttribute('aria-pressed', value === o[0] ? 'true' : 'false');
      choices.appendChild(b);
    });
    return el('div', { cls: 'ip-point-done', 'data-step': step.key }, [el('span', { cls: 'ip-done-text', text: fill(stepText(step)) }), choices]);
  }

  function questionEnd(q, qi) {
    var s = qState(q), full = true;
    var marks = q.parts.map(function (p) {
      var got = score(q, p);
      if (got < p.marks) full = false;
      return 'Q' + p.id + ': ' + got + '/' + p.marks;
    });
    q.review.appendChild(el('div', { cls: 'ip-summary', tabindex: '-1' }, [
      el('p', {}, ['Write in your marking colour: ', el('strong', { text: marks.join(', ') })]),
      full ? null : el('p', { text: 'Then correct your answer underneath.' })
    ]));
    if (q.answerFigure) {
      q.review.appendChild(el('figure', { cls: 'ip-answer-figure' }, [
        el('img', { src: q.answerFigure.src, alt: q.answerFigure.alt }),
        el('figcaption', { text: q.answerFigure.caption })
      ]));
    }
    if (q.model) {
      q.review.appendChild(el('div', { cls: 'model-answer' }, [
        el('p', { cls: 'model-answer-label', text: 'Model answer' }),
        el('ul', {}, q.model.map(function (line) { return rich('li', line); }))
      ]));
    }
    if (s.done) return;
    var next = questions[qi + 1];
    q.review.appendChild(el('p', { cls: 'ip-block-end' }, [button('ip-primary', next ? 'Continue to Q' + next.n : 'Finish', function () {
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
        var mine = score(q, p), link = p.learn || cfg.learn;
        got += mine; total += p.marks;
        if (mine < p.marks && link && !seen[link.href]) { seen[link.href] = 1; goOver.push(link); }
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
      end.appendChild(el('h3', { text: 'You got every mark. Try next' }));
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

  document.documentElement.classList.add('ip-ready');
  renderAll();
})();
