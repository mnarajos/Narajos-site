/* OCR Biology A flashcards: the AQA A-level review engine with its own cards and its own saved progress. */
(function () {
  'use strict';
  const data = window.OcrFlashcards || {};
  const cards = data.cards || {};
  const groups = data.groups || [];
  const main = document.getElementById('main');
  window.OcrCourse?.buildHeader(document.querySelector('body > header'));
  const back = '<p class="crumb"><a href="/ocr-biology-a/">\u2190 OCR A course</a></p>';
  if (!Object.values(cards).some(deck => deck.length)) {
    main.insertAdjacentHTML('afterbegin', back);
    return;
  }
  const esc = text => String(text).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
  const matcher = window.KeystoneFlashMatch.create(Object.assign({board: 'OCR'}, data.rules));
  const topics = groups.flatMap(group => group.topics);
  const review = window.KeystoneFlashRunner.create({
    engineId: 'ocr-biology-a-h420',
    storageKey: 'narajos-ocr-biology-a-spaced-active-v1',
    modeKey: 'narajos-ocr-biology-a-review-mode-v1',
    topicsKey: 'narajos-ocr-biology-a-flashcard-topics-v1',
    CARDS: cards,
    topicGroups: () => groups.map(group => ({title: group.title, topics: group.topics.filter(topic => cards[topic.id])})),
    render(html, focus) {
      const home = !location.hash.startsWith('#spaced-');
      main.innerHTML = (home ? back : '') + html;
      window.scrollTo(0, 0);
      const heading = main.querySelector('h1');
      if (focus !== false && heading) { heading.tabIndex = -1; heading.focus({preventScroll: true}); }
    },
    esc,
    fmt: text => esc(text).replace(/\bNOT\b/g, '<strong>not</strong>'),
    fmatch: matcher.match,
    fnote: matcher.note,
    freject: matcher.reject,
    fhintAuto: matcher.hintAuto,
    flipOnly: matcher.flipOnly,
    homeHref: '#flashcards',
    learn(card) {
      const topic = topics.find(item => item.id === card.deck);
      return topic && topic.learn ? {href: topic.learn} : null;
    }
  });
  window.addEventListener('hashchange', () => review.route(location.hash.slice(1)));
  review.route(location.hash.slice(1));
})();
