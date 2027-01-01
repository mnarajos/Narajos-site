/* Gives an OCR A lesson the same opening screen as an AQA lesson: course header, Learn / Revise / Challenge
   in one row, then a "More:" line. It only moves the page's own controls, so their behaviour is unchanged.
   Icons and logo are the ones the AQA course uses. */
(() => {
  'use strict';
  const ICONS = {"maths": "<rect x=\"4.5\" y=\"2.5\" width=\"15\" height=\"19\" rx=\"2.5\" fill=\"var(--icon-paper)\"/><rect x=\"7.5\" y=\"5.5\" width=\"9\" height=\"4\" rx=\"1\" fill=\"#57b86b\"/><path d=\"M8.5 13.5h.01M12 13.5h.01M15.5 13.5h.01M8.5 17.5h.01M12 17.5h.01M15.5 17.5h.01\" stroke-width=\"2.2\"/>", "video": "<rect x=\"2.5\" y=\"4.5\" width=\"19\" height=\"15\" rx=\"3\" fill=\"var(--icon-paper)\"/><path d=\"M10 8.8l5.2 3.2-5.2 3.2z\" fill=\"#d94f4f\"/>", "learn": "<path d=\"M11.900 5.100C10.800 3.300 8 3.200 6.900 5c-2 .2-3.200 2.100-2.600 3.900-1.700 1.200-1.800 3.800-.1 5 -.3 2 1.300 3.700 3.200 3.500 1 1.700 3.500 1.800 4.500.2z\" fill=\"#f08aa6\"/><path d=\"M12.100 5.100C13.200 3.300 16 3.200 17.100 5c2 .2 3.200 2.100 2.600 3.900 1.700 1.200 1.800 3.800.1 5 .3 2-1.300 3.700-3.200 3.500-1 1.700-3.500 1.800-4.500.2z\" fill=\"#f08aa6\"/><path d=\"M12 5v12.700M6.800 8.300c1.300-.3 2.300.3 2.700 1.400M5.300 12.400c1.400.2 2.600-.3 3.300-1.300M8.600 15.400c.2-1 .900-1.700 1.900-1.900M17.200 8.300c-1.300-.3-2.300.3-2.700 1.400M18.700 12.400c-1.400.2-2.600-.3-3.300-1.300M15.400 15.400c-.2-1-.9-1.700-1.900-1.900\" stroke-width=\"1.200\"/><path d=\"M12 17.700v2.800\" />", "revise": "<path d=\"M19.500 12a7.500 7.500 0 0 1-13.200 4.900M4.500 12a7.500 7.500 0 0 1 13.200-4.900\" stroke=\"#00a38a\" stroke-width=\"2.800\"/><path d=\"M18.100 3.200v4.200h-4.200M5.900 20.800v-4.200h4.200\" stroke=\"#00a38a\" stroke-width=\"2.800\"/>", "challenge": "<path d=\"M12 2.8l2.75 5.75 6.25.85-4.55 4.4 1.1 6.25L12 17.1l-5.55 2.95 1.1-6.25L3 9.4l6.25-.85z\" fill=\"#e8823f\"/>", "practical": "<path d=\"M9.2 3h5.6M10 3v5.8L5.2 18.3A1.8 1.8 0 0 0 6.8 21h10.4a1.8 1.8 0 0 0 1.6-2.7L14 8.8V3z\" fill=\"var(--icon-paper)\"/><path d=\"M7.9 14.5h8.2l1.9 3.7a.9.9 0 0 1-.8 1.3H6.8a.9.9 0 0 1-.8-1.3z\" fill=\"#2fa7a0\" stroke=\"none\"/>", "simulation": "<rect x=\"2.5\" y=\"3.5\" width=\"19\" height=\"17\" rx=\"2.5\" fill=\"var(--icon-paper)\"/><path d=\"M6 9h12M6 15h12\"/><circle cx=\"9.5\" cy=\"9\" r=\"2.4\" fill=\"#3b82c4\"/><circle cx=\"14.8\" cy=\"15\" r=\"2.4\" fill=\"#3b82c4\"/>", "exam": "<rect x=\"5\" y=\"4.500\" width=\"14\" height=\"16\" rx=\"2\" fill=\"var(--icon-paper)\"/><rect x=\"9\" y=\"2.800\" width=\"6\" height=\"3.400\" rx=\"1.200\" fill=\"#e0a526\"/><path d=\"M8.500 13.200l2.400 2.400 4.600-5.200\" stroke=\"#2f9e5b\" stroke-width=\"2.200\"/>", "practice": "<path d=\"M3.5 21h9\"/><path d=\"M19.6 3.6a2 2 0 0 1 1.9 3.3L10 19.5l-4.6 1.4 1.2-4.7z\" fill=\"#8a63d2\"/><path d=\"M16.2 6.2l3 3\"/>"};
  const LOGO = "<svg class=\"logo\" viewBox=\"4 12 92 60\" aria-hidden=\"true\" focusable=\"false\"><path class=\"lg-arch\" stroke-width=\"2.6\" stroke-linejoin=\"round\" d=\"M6 70 A44 44 0 0 1 7.7 57.9 L28 65.1 A22.5 22.5 0 0 0 27.5 70 ZM92.3 57.9 A44 44 0 0 1 94 70 L72.5 70 A22.5 22.5 0 0 0 72 65.1 ZM9.5 52.8 A44 44 0 0 1 14.4 44.1 L31.1 57.9 A22.5 22.5 0 0 0 29.9 60 ZM85.6 44.1 A44 44 0 0 1 90.5 52.8 L70.2 60 A22.5 22.5 0 0 0 69 57.9 ZM17.8 40 A44 44 0 0 1 25.1 33.8 L36.2 52.2 A22.5 22.5 0 0 0 34.5 53.7 ZM74.9 33.8 A44 44 0 0 1 82.2 40 L65.5 53.7 A22.5 22.5 0 0 0 63.8 52.2 Z\"/><path fill=\"#F97316\" stroke=\"#F97316\" stroke-width=\"2.6\" stroke-linejoin=\"round\" d=\"M26.6 21 Q50 13 73.4 21 L61.6 48 L38.4 48 Z\"/><circle cx=\"42.4\" cy=\"38.6\" r=\"5.2\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.9\"/><path d=\"M46.3 35.1 L58 24.6\" stroke=\"#fff\" stroke-width=\"3.9\" stroke-linecap=\"round\"/><path d=\"M53.2 28.8 l2.9 3.3\" stroke=\"#fff\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><path d=\"M56.7 25.8 l2.9 3.3\" stroke=\"#fff\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></svg>";
  const svg = (kind, stroke, cls) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" ' + (cls ? 'class="' + cls + '" aria-hidden="true" focusable="false" ' : '') + 'fill="none" stroke="' + stroke + '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + ICONS[kind] + '</svg>';
  /* One header for the course front and every lesson: course name, Narajos home, dictionary, settings. */
  const DICTIONARY = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5V5.5"/><path d="M8.5 7h7M8.5 10h4"/><circle cx="14" cy="14.2" r="2.6"/><path d="M16 16.2l2.2 2.2"/></svg>';
  const SETTINGS = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>';
  const buildHeader = header => {
    header.classList.add('ocr-bar');
    header.insertAdjacentHTML('afterbegin', '<a class="ocr-brand" href="/ocr-biology-a/">' + LOGO + '<span><span class="ocr-eyebrow">narajos keystone</span>OCR A-level Biology A</span></a>');
    header.insertAdjacentHTML('beforeend', '<a class="ocr-bar-button" href="/dictionary/?course=ocr-biology-a-h420" aria-label="Science Dictionary" title="Science Dictionary">' + DICTIONARY + '</a>');
    /* The settings control is made by coloured-overlay.js, which runs after a lesson's own scripts. */
    const place = () => {
      const settings = document.querySelector('.site-overlay-settings');
      if (!settings) return false;
      const summary = settings.querySelector('summary');
      summary.setAttribute('aria-label', 'Settings');
      summary.innerHTML = SETTINGS;
      header.append(settings);
      return true;
    };
    if (!place()) document.addEventListener('DOMContentLoaded', place, {once: true});
  };
  const MODULES = {2: 'Foundations', 3: 'Exchange and transport', 4: 'Biodiversity and disease', 5: 'Communication and energy', 6: 'Genetics and ecosystems'};
  window.OcrCourse = {buildHeader, icon: svg, modules: MODULES};
  const main = document.querySelector('main');
  const nav = main && main.querySelector('nav.ocr-routes');
  const header = document.querySelector('body > header');
  if (!main || !header) return;
  if (!nav) {
    /* An activity linked from a lesson: the same header, a way back, then its title. Its own task engine makes the routes. */
    const line = main.querySelector('p.course'), back = line && line.previousElementSibling, note = line && line.nextElementSibling;
    if (!back || !back.matches('p') || !back.querySelector('a')) return;
    document.body.classList.add('ocr-screen', 'ocr-activity');
    buildHeader(header);
    back.classList.add('ocr-back');
    if (note && note.textContent.trim() === 'In development') { note.classList.add('ocr-status'); note.textContent = 'Lesson in development'; main.querySelector('h1').after(note); }
    main.querySelectorAll('a').forEach(link => { link.innerHTML = link.innerHTML.replace('', '<span class="ocr-sr"></span>'); });
    return;
  }
  document.body.classList.add('ocr-screen');

  buildHeader(header);

  const heading = main.querySelector('h1');
  const course = main.querySelector('p.course');
  const next = course && course.nextElementSibling;
  const status = next && /^In development$/.test(next.textContent.trim()) ? next : null;
  /* Back goes to the module's list of lessons, as AQA goes back to its topic. */
  const number = (location.pathname.match(/\/module(\d)\//) || [0, 2])[1];
  course.insertAdjacentHTML('beforebegin', '<p class="ocr-back"><a href="/ocr-biology-a/#module-' + number + '">\u2190 Module ' + number + ': ' + MODULES[number] + '</a></p>');
  if (status && status.textContent.trim() === 'In development') status.classList.add('ocr-status');

  /* "In development" is said once, under the title. It stays in each control's name for screen readers. */
  const quiet = element => {
    const text = element.textContent, at = text.indexOf(' \u00b7 In development');
    if (at < 0) return;
    element.textContent = text.slice(0, at);
    const rest = document.createElement('span');
    rest.className = 'ocr-sr';
    rest.textContent = text.slice(at);
    element.append(rest);
  };

  const list = document.createElement('span');
  list.className = 'ocr-more-list';
  const add = (element, kind) => {
    quiet(element);
    element.classList.remove('btn');
    element.classList.add('ocr-more-link');
    element.dataset.kind = kind;
    element.insertAdjacentHTML('afterbegin', svg(kind, 'currentColor', 'ocr-more-icon'));
    list.append(element);
  };
  const extra = nav.nextElementSibling && nav.nextElementSibling.matches('p') ? nav.nextElementSibling : null;
  /* The icon follows what the link is. A link back to the parent lesson sits with the other back link. */
  const SIMULATIONS = /\/(?:(?:enzymes|osmosis|membranes|chromatography)\/practical|mitosis\/root-tip|tests\/calibration)\/$/;
  const kindOf = link => {
    const text = link.textContent, path = link.pathname;
    if (SIMULATIONS.test(path)) return 'simulation';
    if (/evidence|thermal/.test(path) || /evidence challenge/i.test(text)) return 'challenge';
    if (/\/(?:practical|root-tip)\/learn\/$/.test(path)) return 'practical';
    return /practice|questions/i.test(text) ? 'practice' : /video/i.test(text) ? 'video' : /investigation|practical/i.test(text) ? 'practical' : /passage|exam/i.test(text) ? 'exam' : 'learn';
  };
  if (extra) [...extra.querySelectorAll('a')].forEach(link => {
    if (link.textContent.trim().startsWith('\u2190')) { quiet(link); main.querySelector('.ocr-back').replaceChildren(link); }
    else add(link, kindOf(link));
  });
  nav.querySelectorAll('[data-route="questions"]').forEach(button => add(button, 'practice'));
  nav.querySelectorAll('[data-exam-traps]').forEach(button => add(button, 'exam'));
  if (extra) extra.remove();

  nav.querySelectorAll('[data-route]').forEach(button => {
    quiet(button);
    const art = svg(button.dataset.route, getComputedStyle(document.body).color);
    button.style.setProperty('--route-icon', 'url("data:image/svg+xml,' + encodeURIComponent(art) + '")');
  });
  const more = document.createElement('div');
  more.className = 'ocr-more';
  more.innerHTML = '<span class="ocr-more-label">More:</span>';
  more.append(list);
  /* As on AQA: exam traps and the follow-on lesson come after the teaching, and the
     enzyme-rate investigation belongs to the enzyme activity lessons, not this one. */
  const after = document.createElement('div');
  after.className = 'ocr-more ocr-after';
  after.innerHTML = '<span class="ocr-more-label">Next:</span><span class="ocr-more-list"></span>';
  if (location.pathname.includes('/module2/enzymes/')) list.querySelector('a[href="practical/"]')?.remove();
  /* OCR A papers set no comprehension passage, so that AQA activity is not offered here. */
  list.querySelectorAll('a[href*="-passage"]').forEach(link => link.remove());
  after.lastChild.append(...list.querySelectorAll('a[href^="polymer/"]'), ...list.querySelectorAll('[data-exam-traps]'));
  if (after.lastChild.children.length) main.append(after);
  /* The lesson teaches the idea; a separate "Why it matters" paragraph only adds reading. */
  main.querySelectorAll('p').forEach(p => { if (p.textContent.trim().startsWith('Why it matters:')) p.hidden = true; });
  if (list.children.length) nav.after(more);
  if (status && status.textContent.trim() === 'In development') status.textContent = 'Lesson in development';
  heading.after(...[status].filter(Boolean));
  const notes = main.querySelector('#take-home')?.closest('details');
  if (notes) (list.children.length ? more : nav).after(notes);

  /* Videos the AQA lesson shows. An animation goes above the named figure where the lesson has one. */
  const lesson = main.querySelector('#lesson');
  const page = location.pathname.replace(/index\.html$/, '');
  const ANIMATIONS = {
    '/ocr-biology-a/module2/enzymes/': [['enzyme-binding', 'Induced fit at the active site']],
    '/ocr-biology-a/module2/diffusion/': [['membrane-simple-diffusion', 'Two routes down a concentration gradient'], ['membrane-channel-protein', 'Two routes down a concentration gradient']],
    '/ocr-biology-a/module5/homeostasis/': [['own-thermal-imaging-camera', 'When an enzyme']],
  }[page] || [];
  const VIDEOS = {
    'active': [['zn9ypKnhQZA', 'Co-transport']],
    'enzyme-factors': [['53lF5xi-eWk', 'Factors affecting enzyme activity']],
    'enzyme-inhibitors': [['53lF5xi-eWk', 'Enzyme concentration and inhibitors']],
    'replication': [['QNZmc5aJgSI', 'DNA replication']],
    'meiosis': [['EoA82wF_dhQ', 'Meiosis']],
    'meiosis-variation': [['EoA82wF_dhQ', 'Meiosis and genetic variation']],
    'mitindex': [['nKRT0zWEEGw', 'Root-tip squash and mitotic index']],
    'gene-transcription': [['7ghUcw1c9ws', 'Transcription and RNA processing']],
    'gene-translation': [['7ghUcw1c9ws', 'Protein synthesis'], ['gG7uCskUOrA', 'Follow a tRNA through the ribosome (1:48 to 2:20)', '&t=108s']],
  }[page.replace('/ocr-biology-a/module2/', '').replace(/\/$/, '')] || [];
  VIDEOS.forEach(([id, name, start]) => {
    const link = document.createElement('a');
    link.href = 'https://www.youtube.com/watch?v=' + id + (start || '');
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'ocr-more-link';
    link.dataset.kind = 'video';
    link.textContent = name;
    link.insertAdjacentHTML('afterbegin', svg('video', 'currentColor', 'ocr-more-icon') + '<span class="ocr-sr">Video: </span>');
    link.insertAdjacentHTML('beforeend', '<span class="ocr-sr"> (opens YouTube in a new tab)</span>');
    list.append(link);
    if (!more.isConnected) nav.after(more);
  });
  /* Practicals and maths skills that the AQA lesson links to and this page's own HTML does not. */
  const slug = page.replace('/ocr-biology-a/', '').replace(/\/$/, '');
  const LINKS = {
    'cells/microscopy': [['practice', '/ocr-biology-a/independent-practice/microscopy/', 'Microscope calculations'], ['maths', 'magu', 'Magnification and units']],
    'module2/tests': [['maths', 'dil', 'Dilution series']],
    'module2/chromatography': [['maths', 'rf', 'Rf values']],
    'module2/nucleic': [['practical', '/ocr-biology-a/module2/nucleic/extraction/', 'DNA extraction'], ['maths', 'basefreq', 'Base frequencies in DNA']],
    'module2/atp': [['practice', '/ocr-biology-a/module2/active/practice/#kidney', 'ATP use in active transport']],
    'module2/enzyme-factors': [['maths', 'arate', 'Rates from enzyme results']],
    'module2/enzyme-inhibitors': [['maths', 'perr', 'Uncertainty and percentage error']],
    'module2/osmosis': [['maths', 'pct', 'Percentage change in mass'], ['exam', '/ocr-biology-a/exam-skills/#water-potential', 'Water potential']],
    'module2/model-cell': [['maths', 'savc', 'Surface area to volume ratio']],
    'module2/mitindex': [['maths', 'mitidx', 'Mitotic index']],
    'module2/meiosis': [['maths', 'chromo', 'Chromosome numbers in mitosis and meiosis']],
  }[slug] || [];
  LINKS.forEach(([kind, target, name]) => {
    const link = document.createElement('a');
    link.href = kind === 'maths' ? '/ocr-biology-a/maths/?from=' + slug + '#practice-' + target : target;
    if ([...list.children].some(other => other.getAttribute('href') === target)) return;
    link.className = 'ocr-more-link';
    link.dataset.kind = kind;
    link.innerHTML = svg(kind, 'currentColor', 'ocr-more-icon') + '<span class="ocr-sr">' + {maths: 'Maths skill: ', practical: 'Practical: ', practice: 'Independent practice: ', exam: 'Exam skill: '}[kind] + '</span>';
    link.append(name);
    list.append(link);
    if (!more.isConnected) nav.after(more);
  });
  if (ANIMATIONS.length) {
    if (!customElements.get('lesson-animation') && !document.querySelector('script[src="/assets/lesson-animation.js"]')) {
      document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="/assets/lesson-animation.css">');
      const script = document.createElement('script');
      script.src = '/assets/lesson-animation.js';
      document.body.append(script);
    }
  }

  /* A photograph for the first screen of a lesson that opens with a question. */
  const OPENING = {
    '/ocr-biology-a/module2/specialised-cells/': ['/assets/catchup-photos/blood-film-neutrophil.webp', 300, 300, 'A stained blood smear. One cell has a dark purple nucleus with several lobes. The pink cells around it have no nucleus.', 'A neutrophil among erythrocytes. The two types of cell have different structures and different functions.', 'Photograph: <a href="https://commons.wikimedia.org/wiki/File:Blood-neutrophil1.jpg">Echinaceapallida</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, cropped'],
    '/ocr-biology-a/module2/cell-differentiation/': ['/assets/own-photos/plant-stem-tissues-low-power.webp', 720, 754, 'A section of a plant stem. Large, thin-walled cells surround several round bundles of smaller cells with thick, red-stained walls.', 'Different types of cell in a plant stem. They all developed from meristem cells.', '<a href="/terms/">Author\u2019s own work</a>'],
  }[page];
  let opening = null;
  if (OPENING && lesson) {
    const [src, width, height, alt, caption, credit] = OPENING;
    opening = document.createElement('figure');
    opening.className = 'ocr-opening';
    opening.innerHTML = '<img src="' + src + '" width="' + width + '" height="' + height + '" alt="' + alt + '"><figcaption>' + caption + ' <span>' + credit + '</span></figcaption>';
    lesson.before(opening);
  }

  const onLearn = () => main.querySelector('[data-route="learn"]')?.getAttribute('aria-pressed') !== 'false';
  const open = (details, title) => {
    const section = document.createElement('section');
    section.className = details.className + ' ocr-open';
    const h2 = document.createElement('h2');
    h2.textContent = title;
    section.append(h2, ...[...details.childNodes].filter(node => node.nodeName !== 'SUMMARY'));
    details.replaceWith(section);
    return section;
  };
  if (notes && notes.tagName === 'DETAILS') open(notes, 'Take home messages');
  const takeHome = main.querySelector('#take-home')?.closest('section');
  /* AQA lessons have no separate "Review key ideas" box: the lesson itself teaches them. */
  const review = main.querySelector('#catchup')?.closest('details');
  if (review) {
    review.hidden = true;
  }
  const plain = element => element.textContent.replace(/\s+/g, ' ').trim();

  /* Anything in the old review box that the lesson does not already say stays on the page, shown open. */
  /* Review-box points the guided steps already teach in other words, matched by how they open.
     Judged by hand: a reworded point shows again until it is checked. */
  const REPEATS = {
    '/ocr-biology-a/cells/eukaryotic/': ['Every later topic', 'The nucleus contains chromosomes', 'Mitochondria are the site', 'Ribosomes make proteins', 'The Golgi apparatus modifies', 'Plants and algae have', 'In complex multicellular'],
    '/ocr-biology-a/cells/microscopy/': ['Use consistent units', 'Magnification =', 'Resolution is the minimum', 'Electron microscopes use a beam', 'A transmission electron microscope passes', 'An eyepiece graticule is calibrated'],
    '/ocr-biology-a/cells/prokaryotic/': ['Bacteria have no membrane-bound', 'Some bacteria also have', 'Viruses are acellular'],
    '/ocr-biology-a/module2/active/': ['Co-transport is an example', 'Active transport moves substances', 'Co-transport: a carrier', 'Absorption of glucose in the ileum', 'Endocytosis brings material'],
    '/ocr-biology-a/module2/diffusion/': ['Facilitated diffusion uses membrane', 'Simple diffusion:', 'Facilitated diffusion uses channel', 'Both are passive', 'With other conditions unchanged'],
    '/ocr-biology-a/module2/membranes/': ['Membrane structure helps', 'The basic structure of all', 'It is fluid because', 'Membranes can contain', 'Investigate how a named', 'Membranes act as partially'],
    '/ocr-biology-a/module2/mitindex/': ['This links practical skills', 'Prepare a stained squash', 'Root tips are used', 'The tip is put in', 'For a representative sample', 'When observing a stained'],
  }[page] || [];
  const repeated = element => REPEATS.some(start => plain(element).startsWith(start));

  let ideas = null;
  const keepUntaught = () => {
    if (!review || ideas) return;
    const rest = main.cloneNode(true);
    rest.querySelector('#catchup')?.closest('details')?.remove();
    const seen = plain(rest);
    const untaught = [...review.querySelectorAll('#catchup p, #catchup ul, #catchup ol, #catchup table')]
      .filter(e => !e.closest('figure') && !e.parentElement.closest('ul, ol') && plain(e).length > 25 && !seen.includes(plain(e)))
      .map(e => {
        const copy = e.cloneNode(true);
        copy.querySelectorAll('li').forEach(item => { if (repeated(item)) item.remove(); });
        return copy;
      })
      .filter(e => !repeated(e) && (!e.matches('ul, ol') || e.children.length));
    /* Review-box diagrams that no Learn step shows (found by stepping through each lesson). */
    const names = {
      '/ocr-biology-a/cells/microscopy/': ['Resolution and magnification', 'Calculate magnification', 'Inside a cell by TEM', 'Light and electron microscopy', 'TEM and SEM', 'Calibrating an eyepiece graticule'],
      '/ocr-biology-a/cells/eukaryotic/': ['A chloroplast in plant and algal cells', 'Other roles in the endomembrane system'],
      '/ocr-biology-a/cells/prokaryotic/': ['Bacterial envelope and peptidoglycan', 'A model of HIV', 'HIV genetic material enters a helper T cell'],
      '/ocr-biology-a/module2/membranes/': ['Testing beetroot membrane permeability'],
      '/ocr-biology-a/module2/active/': ['Glucose absorption by an ileum cell'],
      '/ocr-biology-a/module2/mitindex/': ['A stained root tip squash'],
    }[page] || [];
    const figures = [...review.querySelectorAll('#catchup figure')]
      .filter(e => !e.parentElement.closest('figure') && names.some(name => plain(e).startsWith(name)));
    ideas = document.createElement('section');
    ideas.className = 'ocr-open ocr-guidance';
    if (!untaught.length && !figures.length) return;
    ideas.innerHTML = '<h2>Key ideas</h2>';
    ideas.append(...untaught, ...figures);
    review.before(ideas);
  };

  const tidy = () => {
    if (takeHome) takeHome.hidden = !onLearn();
    if (opening) opening.hidden = !onLearn();
    after.hidden = !onLearn();
    /* AQA lessons show exam guidance open, on Learn only. */
    [...main.querySelectorAll('details')].filter(d => d.querySelector(':scope > summary')?.textContent.trim() === 'Exam reminder')
      .forEach(d => open(d, 'Exam guidance').classList.add('ocr-guidance'));
    main.querySelectorAll('.ocr-guidance').forEach(section => { section.hidden = !onLearn(); });
    if (!lesson) return;
    if (!onLearn() || !plain(lesson)) return;
    const carded = lesson.querySelector('.ocr-sections');
    /* A lesson with question cards teaches first, so its messages come once, after the last question and before the return to the opening one.
       It says everything in its sections: nothing is added from the old review box. */
    if (carded) {
      const back = lesson.querySelector('.ocr-return');
      if (takeHome && back && back.previousElementSibling !== takeHome) back.before(takeHome);
      else if (takeHome && !back && lesson.nextElementSibling !== takeHome) lesson.after(takeHome);
    }
    if (!carded) keepUntaught();
    if (ideas) ideas.hidden = false;
    /* Step-by-step lessons: the messages come last, after the steps and the key ideas. */
    if (!carded && takeHome) {
      const last = review || lesson;
      if (last.nextElementSibling !== takeHome) last.after(takeHome);
    }
    /* Practice and pilot tasks carry their own animations. */
    (lesson.querySelector('.osm-task form') ? [] : ANIMATIONS).forEach(([name, before]) => {
      if (lesson.querySelector('lesson-animation[resource="' + name + '"]')) return;
      const animation = document.createElement('lesson-animation');
      animation.setAttribute('resource', name);
      const figure = before && [...lesson.querySelectorAll('figure')].find(e => plain(e).includes(before));
      if (figure) figure.before(animation);
      /* A named figure belongs to one step, so the animation stays with it. */
      else if (before) return;
      else (lesson.querySelector('.al-teaching, .osm-explanation') || lesson.lastElementChild)?.before(animation);
    });
  };
  let queued = false;
  const observer = new MutationObserver(() => {
    if (queued) return;
    queued = true;
    setTimeout(() => { queued = false; tidy(); observer.takeRecords(); }, 0);
  });
  if (lesson) observer.observe(lesson, { childList: true, subtree: true });
  nav.addEventListener('click', () => setTimeout(tidy, 0));
  tidy();
  /* The star on the module page opens the lesson at its Challenge (address ending #challenge). */
  if (/^#(challenge|revise)$/.test(location.hash)) window.addEventListener('load', () => nav.querySelector('[data-route="' + location.hash.slice(1) + '"]')?.click(), {once: true});
})();
