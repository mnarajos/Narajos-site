/* Gives the OCR A course front the same parts as the AQA one: greeting, Flashcards card, shortcuts, modules,
   exam countdown and search. Each module, the practicals and the papers open on their own screen (#module-2,
   #practicals, #papers). The lessons stay in index.html, and without this script the page is the plain list. */
(function () {
  'use strict';
  const main = document.getElementById('main');
  const modules = main && [...main.querySelectorAll('section.course-module')];
  const header = document.querySelector('body > header');
  const front = window.NarajosCourseFront, finder = window.NarajosTopicFinder;
  if (!header || !modules || !modules.length || !front || !window.OcrCourse) return;

  document.body.classList.add('ocr-front');
  document.body.toggleAttribute('data-skin-dark', true);
  window.OcrCourse.buildHeader(header);

  /* Modules with every lesson in place. The others open too, and say how many lessons they have so far. */
  const COMPLETE = ['module-2'];
  const soFar = module => { const n = module.querySelectorAll('.lesson-list li').length; return COMPLETE.includes(module.id) ? '' : n ? n + (n === 1 ? ' lesson' : ' lessons') + ' so far' : 'Coming soon'; };
  /* Names and modules: H420 specification, assessment overview. */
  const PAPERS = [
    ['p1', 'Paper 1', 'Biological processes', [1, 2, 3, 5], '100 marks · 2 hours 15 minutes · 37% of the A-level'],
    ['p2', 'Paper 2', 'Biological diversity', [1, 2, 4, 6], '100 marks · 2 hours 15 minutes · 37% of the A-level'],
    ['p3', 'Paper 3', 'Unified biology', [1, 2, 3, 4, 5, 6], '70 marks · 1 hour 30 minutes · 26% of the A-level'],
  ];
  /* Grouped by OCR's practical activity groups (docs/ocr-biology-a/module2-practical-map.md). */
  const PRACTICALS = [
    ['Microscopy', [['Root-tip squash', 'module2/mitosis/root-tip/'], ['Preparing slides and using a graticule', 'cells/microscopy/']]],
    ['Rates of enzyme-controlled reactions', [['Rate of an enzyme-controlled reaction', 'module2/enzymes/practical/']]],
    ['Colorimeter', [['Glucose calibration curve', 'module2/tests/calibration/'], ['Enzyme rate with a colorimeter', 'module2/enzymes/practical/colorimeter/']]],
    ['Chromatography', [['Chromatography of leaf pigments', 'module2/chromatography/practical/']]],
    ['Transport into and out of cells', [['Water potential of potato tissue', 'module2/osmosis/practical/'], ['Membrane permeability in beetroot', 'module2/membranes/practical/'], ['Diffusion in model cells', 'module2/model-cell/']]],
    ['Qualitative testing', [['Biochemical tests', 'module2/tests/'], ['DNA extraction', 'module2/nucleic/extraction/']]],
  ];

  /* The Flashcards icon on AQA's topic pages (alevel/lesson-hub.js). */
  const FLASH_ICON = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="7.5" y="3.5" width="13" height="13" rx="2" fill="#f2c94c"/><rect x="3.5" y="7.5" width="13" height="13" rx="2" fill="var(--icon-paper)"/><path d="M7 12h6M7 15.5h3.5"/></svg>';

  const names = modules.map(module => module.querySelector('h2').textContent.split(': '));
  const card = index => {
    const [code, name] = names[index], note = soFar(modules[index]);
    return '<li><a class="ocr-card ocr-m' + (index + 1) + '" href="#module-' + (index + 1) + '"><span class="ocr-code">' + code + '</span><span>' + name +
      (note ? '<small>' + note + '</small>' : '') + '</span></a></li>';
  };
  const screen = (id, html) => {
    const section = document.createElement('section');
    section.id = id;
    section.className = 'ocr-page';
    section.innerHTML = '<p class="ocr-back"><a href="#">← OCR A course</a></p>' + html;
    return section;
  };

  const home = document.createElement('div');
  home.className = 'ocr-home cf-front';
  home.innerHTML = front.heading('What are we revising today?') + front.flashcards('/ocr-biology-a/flashcards/') +
    front.label('Or go straight to') + '<nav class="cf-row" aria-label="Course content"><a href="#practicals">Practicals</a><a href="/ocr-biology-a/exam-skills/">Exam Skills</a><a href="#papers">By paper</a></nav>' +
    '<h2 class="cf-section">Modules</h2><ul class="ocr-cards">' + names.map((_, index) => card(index)).join('') + '</ul>' +
    '<exam-countdown data-course="ocr-biology-a" data-layout="panel" hidden></exam-countdown>' +
    (finder ? front.label('Looking for something?') + finder.markup : '');
  home.querySelector('h1').tabIndex = -1;

  const entries = [];
  modules.forEach((module, index) => {
    const title = module.querySelector('h2'), [code, name] = names[index];
    module.classList.add('ocr-m' + (index + 1));
    const heading = document.createElement('h1');
    heading.tabIndex = -1;
    heading.innerHTML = '<span class="ocr-code">' + code + ':</span> ' + name;
    title.replaceWith(heading);
    heading.insertAdjacentHTML('beforebegin', '<p class="ocr-back"><a href="#">← OCR A course</a></p>');
    const papers = PAPERS.filter(paper => paper[3].includes(index + 1)).map(paper => paper[1]);
    heading.insertAdjacentHTML('afterend', '<p class="ocr-note">' + papers.join(', ').replace(/, ([^,]*)$/, ' and $1') + '</p>' +
      '<p><a class="ocr-pill" href="/ocr-biology-a/flashcards/">' + FLASH_ICON + 'Flashcards</a></p>' + (COMPLETE.includes(module.id) || module.querySelector('.course-topic:not(:has(.lesson-list))') ? '' : '<p class="ocr-note">More lessons are coming soon.</p>'));
    module.querySelectorAll('.lesson-list li').forEach(item => {
      const link = item.querySelector('a'), path = link.getAttribute('href');
      item.querySelector('.status')?.classList.add('ocr-sr');
      const slug = path.split('/').at(-2);
      /* The enzyme-rate page is Challenge questions only, so it has no Revise button. */
      const revise = path.includes('/enzymes/practical/') ? '' : /\/practical\/|\/root-tip\//.test(path) ? path + '#revise' :
        (/\/module[3456]\//.test(path) ? path + 'revise/' : '/ocr-biology-a/cells/revise/') + '?lesson=' + slug;
      if (revise) link.insertAdjacentHTML('afterend', '<a class="ocr-pill" href="' + revise + '">Revise<span class="ocr-sr">: ' + link.textContent + '</span></a>');
      const icons = (window.OcrLessonLinks || {})[path];
      if (icons) item.insertAdjacentHTML('beforeend', '<span class="lesson-row-icons"><span class="ocr-sr">This lesson also has: </span>' + icons.map(([kind, href, name]) =>
        '<a class="lesson-icon" data-icon="' + kind + '" data-tip="' + name + '" href="' + href + '">' + window.OcrCourse.icon(kind, 'currentColor', 'ocr-row-icon') +
        '<span class="ocr-sr">' + name + ': ' + link.textContent + '</span></a>').join('') + '</span>');
      if (!entries.some(entry => entry.path === path)) entries.push({path, title: link.textContent, context: code + ': ' + name,
        keywords: item.closest('.course-topic').querySelector('h3').textContent, actions: [['Learn', path], ...(revise ? [['Revise', revise]] : [])]});
    });
    /* Finished lessons come first. The topics still to come are one short list at the end. */
    const waiting = [...module.querySelectorAll('.course-topic')].filter(topic => !topic.querySelector('.lesson-list'));
    module.querySelectorAll('.course-topic > p.status').forEach(status => status.remove());
    waiting.forEach(topic => topic.remove());
    if (waiting.length) module.insertAdjacentHTML('beforeend', '<section class="ocr-waiting"><h2>Coming soon</h2><ul>' + waiting.map(topic => '<li>' + topic.querySelector('h3').innerHTML + '</li>').join('') + '</ul></section>');
  });

  /* Parts of the module: headings one level under the title, and a "Jump to" list as on AQA. */
  modules.forEach(module => {
    const parts = [...module.querySelectorAll('.course-topic h3')].map(old => {
      const part = document.createElement('h2');
      part.innerHTML = old.innerHTML;
      part.tabIndex = -1;
      old.replaceWith(part);
      return part;
    });
    if (parts.length < 3) return;
    const jump = document.createElement('details');
    jump.className = 'ocr-jump';
    jump.innerHTML = '<summary>Jump to\u2026</summary><ul>' + parts.map(part => '<li><a href="#' + module.id + '">' + part.innerHTML + '</a></li>').join('') + '</ul>';
    jump.addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!link) return;
      event.preventDefault();
      const part = parts[[...jump.querySelectorAll('a')].indexOf(link)];
      jump.open = false;
      part.scrollIntoView();
      part.focus({preventScroll: true});
    });
    parts[0].closest('.course-topic').before(jump);
  });

  const practicals = screen('practicals', '<h1 tabindex="-1">Practicals</h1>' + PRACTICALS.map(([group, items]) =>
    '<h2 class="cf-section">' + group + '</h2><ul class="ocr-rows">' + items.map(([name, path]) => '<li><a href="/ocr-biology-a/' + path + '">' + name + '</a></li>').join('') + '</ul>').join(''));
  PRACTICALS.forEach(([group, items]) => items.forEach(([title, path]) => {
    if (!entries.some(entry => entry.path === '/ocr-biology-a/' + path)) entries.push({title, context: 'Practical', keywords: group, actions: [['Open', '/ocr-biology-a/' + path]]});
  }));
  const papers = screen('papers', '<h1 tabindex="-1">By paper</h1>' + PAPERS.map(([id, name, title, list, facts]) =>
    '<section class="ocr-paper"><h2>' + name + ': ' + title + '</h2><p class="ocr-note">' + facts + '</p><exam-countdown data-course="ocr-biology-a" data-paper="' + id + '" hidden></exam-countdown><ul class="ocr-cards">' +
    list.map(number => card(number - 1)).join('') + '</ul></section>').join(''));

  [...main.children].forEach(child => { if (!modules.includes(child)) child.remove(); });
  main.prepend(home, practicals, papers);
  if (finder) finder.mount(home, {groups: [], entries});

  const screens = [home, practicals, papers, ...modules];
  const show = moved => {
    const open = screens.find(section => section.id && '#' + section.id === location.hash) || home;
    screens.forEach(section => { section.hidden = section !== open; });
    if (moved) { window.scrollTo(0, 0); open.querySelector('h1').focus({preventScroll: true}); }
  };
  window.addEventListener('hashchange', () => show(true));
  show(false);
  /* A shared link such as #module-2 opens at the top, with the header in view. */
  if (location.hash) window.addEventListener('load', () => setTimeout(() => window.scrollTo(0, 0), 0));
})();
