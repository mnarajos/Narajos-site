/* Gives the OCR A course front the same shape as the AQA one: a keystone header, a greeting and one coloured
   card for each module, with the lessons on the module's own screen (#module-2). The words and links stay in
   index.html, and without this script the page is the plain list. */
(function () {
  'use strict';
  const main = document.getElementById('main');
  const modules = main && [...main.querySelectorAll('section.course-module')];
  const header = document.querySelector('body > header');
  if (!header || !modules || !modules.length) return;

  const lesson = document.querySelector('template#ocr-logo');
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  document.body.classList.add('ocr-front');
  header.insertAdjacentHTML('afterbegin', '<a class="ocr-brand" href="/ocr-biology-a/">' + lesson.innerHTML +
    '<span><span class="ocr-eyebrow">narajos keystone</span>OCR A Biology</span></a>');

  const home = document.createElement('div');
  home.className = 'ocr-home';
  const banner = '/assets/own-photos/banners/pink-flower-';
  home.innerHTML = '<figure class="cf-photo"><img src="' + banner + '900.webp" srcset="' + banner + '900.webp 900w, ' + banner + '1800.webp 1800w" sizes="(min-width: 48rem) 46rem, 100vw" width="1800" height="600" alt="A pink flower with dark spots and yellow stamens.">' +
    '<button type="button" class="cf-photo-button" aria-expanded="false" aria-controls="ocr-photo-note" aria-label="About this photo"><span aria-hidden="true">i</span></button>' +
    '<figcaption class="cf-photo-note" id="ocr-photo-note">Brightly coloured petals attract insect pollinators, which carry pollen between flowers. <a href="/terms/">Author’s own photograph</a></figcaption></figure>' +
    '<p class="ocr-greet">' + greeting + '</p><h1 tabindex="-1">What are we revising today?' +
    '<svg class="ocr-squiggle" viewBox="0 0 150 10" aria-hidden="true"><path d="M2 6C22 0 36 9 58 6S96 1 116 5s24 1 32-1"/></svg></h1>' +
    '<p class="ocr-note">All lessons are in development.</p><h2>Modules</h2><ul class="ocr-cards"></ul>';
  home.querySelector('.cf-photo-button').addEventListener('click', event => {
    const button = event.currentTarget, open = button.parentNode.classList.toggle('is-open');
    button.setAttribute('aria-expanded', String(open));
    button.firstChild.textContent = open ? '×' : 'i';
  });
  modules.forEach((module, index) => {
    const title = module.querySelector('h2');
    const [code, ...name] = title.textContent.split(': ');
    const ready = module.querySelector('.lesson-list a');
    const card = document.createElement('li');
    card.innerHTML = '<a class="ocr-card ocr-m' + (index + 1) + '" href="#' + module.id + '"><span class="ocr-code"></span><span></span></a>';
    const [codeSpan, nameSpan] = card.firstChild.children;
    codeSpan.textContent = code;
    nameSpan.textContent = name.join(': ');
    if (!ready) nameSpan.insertAdjacentHTML('beforeend', '<small>No lessons yet</small>');
    home.querySelector('.ocr-cards').append(card);

    module.classList.add('ocr-m' + (index + 1));
    const heading = document.createElement('h1');
    heading.tabIndex = -1;
    heading.innerHTML = '<span class="ocr-code"></span> ';
    heading.firstChild.textContent = code;
    heading.append(name.join(': '));
    title.replaceWith(heading);
    heading.insertAdjacentHTML('beforebegin', '<p class="ocr-back"><a href="#modules">\u2190 All modules</a></p>');
    if (ready) heading.insertAdjacentHTML('afterend', '<p class="ocr-note">All lessons are in development.</p>');
  });
  if (Object.values((window.OcrFlashcards || {}).cards || {}).some(deck => deck.length)) {
    home.querySelector('.ocr-note').insertAdjacentHTML('afterend', '<a class="ocr-flash" href="/ocr-biology-a/flashcards/">Flashcards <span aria-hidden="true">\u2192</span></a>');
  }
  home.querySelector('.ocr-note').insertAdjacentHTML('afterend', '<a class="ocr-flash" href="/dictionary/?course=ocr-biology-a-h420">Dictionary <span aria-hidden="true">\u2192</span></a>');
  main.querySelectorAll('.lesson-list .status, .lesson-list ~ p.status').forEach(status => status.classList.add('ocr-sr'));
  [...main.children].forEach(child => { if (!child.matches('section.course-module')) child.remove(); });
  main.prepend(home);

  const show = moved => {
    const open = modules.find(module => '#' + module.id === location.hash);
    home.hidden = Boolean(open);
    modules.forEach(module => { module.hidden = module !== open; });
    if (moved) { window.scrollTo(0, 0); (open || home).querySelector('h1').focus({preventScroll: true}); }
  };
  /* Settings sits top right, as on AQA, in place of the footer link. */
  const settings = document.querySelector('.site-overlay-settings');
  if (settings) {
    const summary = settings.querySelector('summary');
    summary.setAttribute('aria-label', 'Settings');
    summary.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>';
    header.append(settings);
  }
  window.addEventListener('hashchange', () => show(true));
  show(false);
})();
