/* Question cards inside an OCR A Learn lesson: a short explanation, its picture, then one question.
   Controls follow docs/learning-and-ui-standards.md: Check and Hint at once, Show answer 10 seconds after Hint. */
window.OcrLessonChecks = (() => {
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
  const card = (question, state = {}) => {
    const id = 'ocr-check-' + (++made);
    const box = el('section', 'ocr-check');
    const form = el('form');
    const label = el('p', 'ocr-check-label', 'Question');
    const field = el('fieldset');
    const legend = el('legend', '', question.ask);
    field.append(legend);
    const order = state.order || (state.order = window.NarajosOptionOrder ? window.NarajosOptionOrder.order(question.options.map(option => option.text), () => shuffle(question.options.length)) : shuffle(question.options.length));
    order.forEach(index => {
      const line = el('label', 'ocr-check-option');
      const input = el('input');
      input.type = 'radio'; input.name = id; input.value = index;
      input.checked = state.pick === index;
      line.append(input, el('span', '', question.options[index].text));
      field.append(line);
    });
    const row = el('div', 'ocr-check-actions');
    const check = button('Check', true), hint = button('Hint'), show = button('Show answer');
    check.type = 'submit'; show.hidden = true;
    row.append(check, hint, show);
    const hintText = el('p', 'ocr-check-hint', '<strong>Hint:</strong> ' + question.hint);
    hintText.hidden = true;
    const feedback = el('div', 'ocr-check-feedback');
    feedback.setAttribute('role', 'status');
    const right = question.options.findIndex(option => option.right);
    const finish = shown => {
      state.done = shown ? 'shown' : 'right';
      field.disabled = true; row.hidden = true; hintText.hidden = true;
      field.querySelector('input[value="' + right + '"]').closest('label').classList.add('is-right');
      feedback.className = 'ocr-check-feedback is-right';
      feedback.innerHTML = (shown ? '<p><strong>Answer: ' + question.options[right].text + '</strong></p>' : '<p><strong>' + (window.KeystoneFeedback?.markup('correct', { key: made }) || 'Correct!') + '</strong></p>') + '<p>' + question.why + '</p>';
    };
    form.addEventListener('change', event => {
      state.pick = Number(event.target.value);
      feedback.className = 'ocr-check-feedback'; feedback.replaceChildren();
      field.querySelectorAll('.is-wrong').forEach(line => line.classList.remove('is-wrong'));
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (state.pick === undefined) { feedback.innerHTML = '<p>Choose an answer first.</p>'; return; }
      if (state.pick === right) { finish(false); return; }
      field.querySelector('input:checked').closest('label').classList.add('is-wrong');
      feedback.className = 'ocr-check-feedback is-wrong';
      feedback.innerHTML = '<p><strong>Not quite.</strong> ' + question.options[state.pick].why + ' Try again.</p>';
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
  function shuffle(length) {
    const order = Array.from({ length }, (_, index) => index);
    for (let i = length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    return order;
  }
  const photo = picture => '<figure class="ocr-photo"><img src="' + picture.src + '" width="' + picture.width + '" height="' + picture.height +
    '" loading="lazy" alt="' + picture.alt + '"><figcaption>' + picture.caption + ' <span class="ocr-credit">' + picture.credit + '</span></figcaption></figure>';
  /* figures: returns the lesson's own drawing for a section, as HTML. */
  const lesson = (sections, figures, states, big) => {
    const box = el('div', 'ocr-sections');
    if (big) box.append(el('p', 'ocr-big', big.ask));
    sections.forEach((section, index) => {
      const part = el('section', 'ocr-section', '<h2>' + section.title + '</h2><div class="companion-chunk">' + section.text.map(text => '<p>' + text + '</p>').join('') + '</div>' +
        (section.photo ? photo(section.photo) : '') + (section.figure ? figures(section) : '') +
        (section.drawing ? '<figure class="ocr-photo ocr-drawing">' + section.drawing.svg + '<figcaption>' + section.drawing.caption + '</figcaption></figure>' : '') +
        (section.example ? '<div class="ocr-example"><h3>Worked example</h3>' + section.example.map(text => '<p>' + text + '</p>').join('') + '</div>' : ''));
      if (section.table) part.append(el('div', 'ocr-table', section.table));
      part.append(card(section.question, states[index] || (states[index] = {})));
      box.append(part);
    });
    if (big) box.append(back(big, states.big || (states.big = {})));
    return box;
  };
  /* The lesson returns to its opening question: the student writes first, then compares. */
  function back(big, state) {
    const id = 'ocr-back-' + (++made);
    const part = el('section', 'ocr-section ocr-return', '<h2>Back to the first question</h2><label for="' + id + '">' + big.ask + '</label>');
    const answer = el('textarea');
    answer.id = id; answer.rows = 4; answer.value = state.text || '';
    answer.addEventListener('input', () => { state.text = answer.value; });
    const show = button('Show model answer');
    const model = el('div', 'ocr-model', '<h3>Model answer</h3><p>' + big.model + '</p>');
    model.hidden = !state.open; show.hidden = !!state.open;
    show.addEventListener('click', () => { state.open = true; model.hidden = false; show.hidden = true; model.tabIndex = -1; model.focus(); });
    part.append(answer, show, model);
    return part;
  }
  const states = {};
  /* Fills a Learn page from window.OcrLearn. The drawings stay in the lesson's review notes, found by title. */
  const page = (host, notes) => {
    const learn = window.OcrLearn;
    const list = document.getElementById('take-home');
    if (list) list.innerHTML = learn.takeHome.map(text => '<li>' + text + '</li>').join('');
    const figures = section => {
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
    const box = lesson(learn.sections, figures, states, learn.big);
    const simulations = [...notes.querySelectorAll('.kc-simulation-links')].map(node => node.cloneNode(true));
    box.querySelector('.ocr-return').before(...simulations);
    host.append(box);
  };
  return { card, lesson, page };
})();
