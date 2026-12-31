/* Question cards inside an A-level Learn lesson: a short explanation, its picture, then one question.
   Controls follow docs/learning-and-ui-standards.md: Check and Hint at once, Show answer 10 seconds after Hint. */
window.ALevelLessonChecks = (() => {
  'use strict';
  const WAIT = 10000;
  let made = 0;
  const el = (tag, className, html) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (html) node.innerHTML = html;
    return node;
  };
  const button = (text, primary) => {
    const node = el('button', 'btn' + (primary ? ' primary' : ''), text);
    node.type = 'button';
    return node;
  };
  /* A card, with the question's own photo above it and its working below it, where it has them. */
  const card = (question, state = {}) => {
    const box = plain(question, state);
    const shot = question.photo;
    if (shot) box.prepend(el('figure', 'al-card-photo', '<img src="' + shot.src + '" width="' + shot.width + '" height="' + shot.height + '" loading="lazy" alt="' + shot.alt + '"><figcaption><span class="al-card-credit">' + shot.credit + '</span></figcaption>'));
    if (question.worked) box.append(el('details', 'al-card-worked', '<summary>Show the working</summary><ol>' + question.worked.map(line => '<li>' + line + '</li>').join('') + '</ol>'));
    return box;
  };
  const plain = (question, state) => {
    if (question.number !== undefined) return typed(question, state);
    if (question.points) return written(question, state);
    const id = 'al-card-check-' + (++made);
    const box = el('section', 'al-card-check');
    const form = el('form');
    const label = el('p', 'al-card-check-label', 'Question');
    const field = el('fieldset');
    const legend = el('legend', '', question.ask);
    field.append(legend);
    const order = state.order || (state.order = window.NarajosOptionOrder ? window.NarajosOptionOrder.order(question.options.map(option => option.text), () => shuffle(question.options.length)) : shuffle(question.options.length));
    order.forEach(index => {
      const line = el('label', 'al-card-check-option');
      const input = el('input');
      input.type = 'radio'; input.name = id; input.value = index;
      input.checked = state.pick === index;
      line.append(input, el('span', '', question.options[index].text));
      field.append(line);
    });
    const row = el('div', 'al-card-check-actions');
    const check = button('Check', true), hint = button('Hint'), show = button('Show answer');
    check.type = 'submit'; show.hidden = true;
    row.append(check, hint, show);
    const hintText = el('p', 'al-card-check-hint', '<strong>Hint:</strong> ' + question.hint);
    hintText.hidden = true;
    const feedback = el('div', 'al-card-check-feedback');
    feedback.setAttribute('role', 'status');
    const right = question.options.findIndex(option => option.right);
    const finish = shown => {
      state.done = shown ? 'shown' : 'right';
      field.disabled = true; row.hidden = true; hintText.hidden = true;
      field.querySelector('input[value="' + right + '"]').closest('label').classList.add('is-right');
      feedback.className = 'al-card-check-feedback is-right';
      feedback.innerHTML = (shown ? '<p><strong>Answer: ' + question.options[right].text + '</strong></p>' : '<p><strong>' + (window.KeystoneFeedback?.markup('correct', { key: made }) || 'Correct!') + '</strong></p>') + '<p>' + question.why + '</p>';
    };
    form.addEventListener('change', event => {
      state.pick = Number(event.target.value);
      feedback.className = 'al-card-check-feedback'; feedback.replaceChildren();
      field.querySelectorAll('.is-wrong').forEach(line => line.classList.remove('is-wrong'));
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (state.pick === undefined) { feedback.innerHTML = '<p>Choose an answer first.</p>'; return; }
      if (state.pick === right) { finish(false); return; }
      field.querySelector('input:checked').closest('label').classList.add('is-wrong');
      feedback.className = 'al-card-check-feedback is-wrong';
      feedback.innerHTML = '<p><strong>Not quite.</strong> ' + (question.options[state.pick].why ? question.options[state.pick].why + ' ' : 'Use the hint. ') + 'Try again.</p>';
    });
    hint.addEventListener('click', () => {
      hintText.hidden = false; hint.disabled = true;
      setTimeout(() => { if (!state.done) show.hidden = false; }, WAIT);
    });
    show.addEventListener('click', () => { finish(true); feedback.tabIndex = -1; feedback.focus(); });
    form.append(label, field, row, hintText, feedback);
    box.append(form);
    if (state.done) finish(state.done === 'shown');
    return box;
  };
  /* A calculation: the student types the number. */
  function typed(question, state) {
    const id = 'al-card-check-' + (++made);
    const box = el('section', 'al-card-check');
    const form = el('form');
    const input = el('input');
    input.id = id; input.type = 'text'; input.inputMode = 'decimal'; input.autocomplete = 'off'; input.value = state.text || '';
    const line = el('p', 'al-card-check-number');
    line.append(input);
    if (question.unit) line.append(el('span', '', question.unit));
    const label = el('label', 'al-card-check-ask', question.ask);
    label.htmlFor = id;
    const row = el('div', 'al-card-check-actions');
    const check = button('Check', true), hint = button('Hint'), show = button('Show answer');
    check.type = 'submit'; show.hidden = true;
    row.append(check, hint, show);
    const guide = el('p', 'al-card-check-guide', question.unit ? 'Type the number. The unit is given.' : 'Type the number.');
    const hintText = el('p', 'al-card-check-hint', '<strong>Hint:</strong> ' + question.hint);
    hintText.hidden = true;
    const feedback = el('div', 'al-card-check-feedback');
    feedback.setAttribute('role', 'status');
    const finish = shown => {
      state.done = shown ? 'shown' : 'right';
      input.disabled = true; row.hidden = true; hintText.hidden = true;
      feedback.className = 'al-card-check-feedback is-right';
      feedback.innerHTML = (shown ? '<p><strong>Answer: ' + question.number + (question.unit ? ' ' + question.unit : '') + '</strong></p>' : '<p><strong>' + (window.KeystoneFeedback?.markup('correct', { key: made }) || 'Correct!') + '</strong></p>') + '<p>' + question.why + '</p>';
    };
    input.addEventListener('input', () => { state.text = input.value; feedback.className = 'al-card-check-feedback'; feedback.replaceChildren(); });
    form.addEventListener('submit', event => {
      event.preventDefault();
      const raw = input.value.replace(/[\s,×]/g, '');
      if (!raw || !Number.isFinite(Number(raw))) { feedback.innerHTML = '<p>Enter a number, without units.' + (question.unit ? ' The unit given is ' + question.unit + '.' : '') + '</p>'; return; }
      if (Math.abs(Number(raw) - question.number) < 1e-9) { finish(false); return; }
      feedback.className = 'al-card-check-feedback is-wrong';
      feedback.innerHTML = '<p><strong>Not quite.</strong> ' + (question.wrong?.[raw] || 'Use the hint.') + ' Try again.</p>';
    });
    hint.addEventListener('click', () => {
      hintText.hidden = false; hint.disabled = true;
      setTimeout(() => { if (!state.done) show.hidden = false; }, WAIT);
    });
    show.addEventListener('click', () => { finish(true); feedback.tabIndex = -1; feedback.focus(); });
    form.append(el('p', 'al-card-check-label', 'Question'), label, guide, line, row, hintText, feedback);
    box.append(form);
    if (state.done) finish(state.done === 'shown');
    return box;
  }
  /* A longer answer: the student writes, then compares with the points. */
  function written(question, state) {
    const id = 'al-card-check-' + (++made);
    const box = el('section', 'al-card-check');
    const label = el('label', 'al-card-check-ask', question.ask);
    label.htmlFor = id;
    const answer = el('textarea');
    answer.id = id; answer.rows = 4; answer.value = state.text || '';
    answer.addEventListener('input', () => { state.text = answer.value; });
    const row = el('div', 'al-card-check-actions');
    const hint = button('Hint'), show = button('Show model answer');
    row.append(hint, show);
    const hintText = el('p', 'al-card-check-hint', '<strong>Hint:</strong> ' + question.hint);
    hintText.hidden = true;
    const model = el('div', 'al-card-model', '<h3>A good answer includes</h3><ul>' + question.points.map(point => '<li>' + point + '</li>').join('') + '</ul>');
    model.hidden = !state.open; show.hidden = !!state.open;
    hint.addEventListener('click', () => { hintText.hidden = false; hint.disabled = true; });
    show.addEventListener('click', () => { state.open = true; model.hidden = false; show.hidden = true; model.tabIndex = -1; model.focus(); });
    box.append(el('p', 'al-card-check-label', 'Question'), label, answer, row, hintText, model);
    return box;
  }
  function shuffle(length) {
    const order = Array.from({ length }, (_, index) => index);
    for (let i = length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    return order;
  }
  const photo = picture => '<figure class="al-card-photo"><img src="' + picture.src + '" width="' + picture.width + '" height="' + picture.height +
    '" loading="lazy" alt="' + picture.alt + '"><figcaption>' + picture.caption + ' <span class="al-card-credit">' + picture.credit + '</span></figcaption></figure>';
  /* figures: returns the lesson's own drawing for a section, as HTML. */
  const lesson = (sections, figures, states, big, more) => {
    const box = el('div', 'al-card-sections');
    if (big) box.append(el('p', 'al-card-big', big.ask));
    sections.forEach((section, index) => {
      const part = el('section', 'al-card-section', '<h2>' + section.title + '</h2><div class="companion-chunk">' + section.text.flatMap(text => text.split('\n')).map(text => '<p>' + text + '</p>').join('') + '</div>' +
        (section.animations || []).map(name => '<lesson-animation resource="' + name + '"></lesson-animation>').join('') + (section.photo ? photo(section.photo) : '') + (section.figure || section.ref ? figures(section) : '') + (section.photos ? section.photos.map(name => window.ALevelLessonPhotos.figure(name)).join('') : '') + (section.html || '') +
        (section.drawing ? '<figure class="al-card-photo al-card-drawing">' + section.drawing.svg + '<figcaption>' + section.drawing.caption + '</figcaption></figure>' : '') +
        (section.example ? '<div class="al-card-example"><h3>Worked example</h3>' + section.example.map(text => '<p>' + text + '</p>').join('') + '</div>' : ''));
      if (section.table) part.append(el('div', 'al-card-table', section.table));
      if (section.question) part.append(card(section.question, states[index] || (states[index] = {})));
      box.append(part);
    });
    if (more?.length) {
      const extra = el('details', 'al-card-more', '<summary>More practice questions (' + more.length + ')</summary>');
      more.forEach((question, index) => extra.append(card(question, states['more' + index] || (states['more' + index] = {}))));
      extra.open = !!states.moreOpen;
      extra.addEventListener('toggle', () => { states.moreOpen = extra.open; });
      box.append(extra);
    }
    if (big) box.append(back(big, states.big || (states.big = {})));
    return box;
  };
  /* The lesson returns to its opening question: the student writes first, then compares. */
  function back(big, state) {
    const id = 'al-card-back-' + (++made);
    const part = el('section', 'al-card-section al-card-return', '<h2>Back to the first question</h2><label for="' + id + '">' + big.ask + '</label>');
    const answer = el('textarea');
    answer.id = id; answer.rows = 4; answer.value = state.text || '';
    answer.addEventListener('input', () => { state.text = answer.value; });
    const show = button('Show model answer');
    const model = el('div', 'al-card-model', '<h3>Model answer</h3><p>' + big.model + '</p>');
    model.hidden = !state.open; show.hidden = !!state.open;
    show.addEventListener('click', () => { state.open = true; model.hidden = false; show.hidden = true; model.tabIndex = -1; model.focus(); });
    part.append(answer, show, model);
    return part;
  }
  const stored = {};
  /* Fills a Learn page from window.OcrLearn. The drawings stay in the lesson's review notes, found by title. */
  const page = (host, key, notes) => {
    const learn = window.ALevelCardLessons[key];
    const figures = section => {
      /* A step drawing is named "Registry:group/number", or "family/number" for the guided drawings. */
      if (section.ref) {
        const [registry, rest] = section.ref.includes(':') ? section.ref.split(':') : [null, section.ref];
        const [group, number] = rest.split('/');
        const html = registry ? window[registry]?.render('a2', group, Number(number)) : window.ALevelGuidedFigures?.render(group, Number(number));
        if (!html) throw new Error('No drawing called ' + section.ref);
        const holder = document.createElement('div');
        holder.innerHTML = html;
        return holder.firstElementChild.outerHTML;
      }
      const found = [...notes.querySelectorAll('figure')].find(node => node.textContent.trim().startsWith(section.figure));
      if (!found) throw new Error('No drawing called ' + section.figure);
      const copy = found.cloneNode(true);
      if (section.name) {
        const walk = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
        while (walk.nextNode()) if (walk.currentNode.data.includes(section.figure)) walk.currentNode.data = walk.currentNode.data.replace(section.figure, section.name);
      }
      if (section.caption) {
        const captions = copy.matches('figure') ? copy.querySelectorAll('figcaption') : [];
        if (!captions.length) throw new Error('No caption in ' + section.figure);
        captions.forEach((caption, index) => { if (index) caption.remove(); else caption.textContent = section.caption; });
      }
      return copy.outerHTML;
    };
    const states = stored[key] || (stored[key] = {});
    const box = lesson(learn.sections, figures, states, learn.big, learn.more);
    const simulations = [...notes.querySelectorAll('.kc-simulation-links')].map(node => node.cloneNode(true));
    box.querySelector('.al-card-return').before(...simulations);
    host.append(box);
  };
  return { card, lesson, page };
})();
