/* Opening of an OCR A Revise or maths page, matched to AQA: back to the module, the lesson's name, then
   Learn / Revise / Challenge. The page's own link to its lesson becomes Learn. */
(() => {
  'use strict';
  const head = document.querySelector('.ocr-prototype-head');
  const course = window.OcrCourse;
  if (!head || !course) return;
  const learn = head.querySelector('#ocr-back'), label = head.querySelector('p');
  /* "In development" is said on the lesson itself. Here it stays for screen readers. */
  label.innerHTML = label.innerHTML.replace('OCR Biology A', 'OCR A-level Biology A')
    .replace(/ \(In development\)/, '<span class="ocr-sr"> (In development)</span>').replace(/ · Revise$/, '<span class="ocr-sr"> · Revise</span>');
  const lesson = new URL(learn.href).pathname;
  if (location.pathname.includes('/maths/') || lesson === '/ocr-biology-a/') return;
  const number = (lesson.match(/\/module(\d)\//) || [0, 2])[1];
  const back = document.createElement('a');
  back.href = '/ocr-biology-a/#module-' + number;
  back.textContent = '← Module ' + number + ': ' + course.modules[number];
  const routes = document.createElement('nav');
  routes.className = 'ocr-routes';
  routes.setAttribute('aria-label', 'Lesson routes');
  const icon = kind => course.icon(kind, 'currentColor', 'ocr-route-icon');
  head.prepend(back);
  head.append(routes);
  learn.innerHTML = icon('learn') + 'Learn';
  routes.append(learn);
  routes.insertAdjacentHTML('beforeend', '<a href="' + location.pathname + location.search + '" aria-current="page">' + icon('revise') + 'Revise</a>' +
    '<a href="' + lesson + '#challenge">' + icon('challenge') + 'Challenge</a>');
})();
