/* Gives an OCR A lesson the same opening screen as an AQA lesson: course header, Learn / Revise / Challenge
   in one row, then a "More:" line. It only moves the page's own controls, so their behaviour is unchanged.
   Icons and logo are the ones the AQA course uses. */
(() => {
  'use strict';
  const ICONS = {"learn": "<path d=\"M11.900 5.100C10.800 3.300 8 3.200 6.900 5c-2 .2-3.200 2.100-2.600 3.900-1.700 1.200-1.800 3.800-.1 5 -.3 2 1.300 3.700 3.200 3.500 1 1.700 3.500 1.800 4.500.2z\" fill=\"#f08aa6\"/><path d=\"M12.100 5.100C13.200 3.300 16 3.200 17.100 5c2 .2 3.200 2.100 2.600 3.900 1.700 1.200 1.800 3.800.1 5 .3 2-1.300 3.700-3.200 3.500-1 1.700-3.500 1.800-4.500.2z\" fill=\"#f08aa6\"/><path d=\"M12 5v12.700M6.800 8.300c1.300-.3 2.300.3 2.700 1.400M5.300 12.400c1.400.2 2.600-.3 3.300-1.300M8.600 15.400c.2-1 .900-1.700 1.900-1.900M17.200 8.300c-1.300-.3-2.300.3-2.700 1.400M18.700 12.400c-1.400.2-2.600-.3-3.300-1.300M15.400 15.400c-.2-1-.9-1.700-1.900-1.900\" stroke-width=\"1.200\"/><path d=\"M12 17.700v2.800\" />", "revise": "<path d=\"M19.500 12a7.500 7.500 0 0 1-13.200 4.900M4.500 12a7.500 7.500 0 0 1 13.200-4.900\" stroke=\"#00a38a\" stroke-width=\"2.800\"/><path d=\"M18.100 3.200v4.200h-4.200M5.900 20.800v-4.200h4.200\" stroke=\"#00a38a\" stroke-width=\"2.800\"/>", "challenge": "<path d=\"M12 2.8l2.75 5.75 6.25.85-4.55 4.4 1.1 6.25L12 17.1l-5.55 2.95 1.1-6.25L3 9.4l6.25-.85z\" fill=\"#e8823f\"/>", "practical": "<path d=\"M9.2 3h5.6M10 3v5.8L5.2 18.3A1.8 1.8 0 0 0 6.8 21h10.4a1.8 1.8 0 0 0 1.6-2.7L14 8.8V3z\" fill=\"var(--icon-paper)\"/><path d=\"M7.9 14.5h8.2l1.9 3.7a.9.9 0 0 1-.8 1.3H6.8a.9.9 0 0 1-.8-1.3z\" fill=\"#2fa7a0\" stroke=\"none\"/>", "simulation": "<rect x=\"2.5\" y=\"3.5\" width=\"19\" height=\"17\" rx=\"2.5\" fill=\"var(--icon-paper)\"/><path d=\"M6 9h12M6 15h12\"/><circle cx=\"9.5\" cy=\"9\" r=\"2.4\" fill=\"#3b82c4\"/><circle cx=\"14.8\" cy=\"15\" r=\"2.4\" fill=\"#3b82c4\"/>", "exam": "<rect x=\"5\" y=\"4.500\" width=\"14\" height=\"16\" rx=\"2\" fill=\"var(--icon-paper)\"/><rect x=\"9\" y=\"2.800\" width=\"6\" height=\"3.400\" rx=\"1.200\" fill=\"#e0a526\"/><path d=\"M8.500 13.200l2.400 2.400 4.600-5.200\" stroke=\"#2f9e5b\" stroke-width=\"2.200\"/>", "practice": "<path d=\"M3.5 21h9\"/><path d=\"M19.6 3.6a2 2 0 0 1 1.9 3.3L10 19.5l-4.6 1.4 1.2-4.7z\" fill=\"#8a63d2\"/><path d=\"M16.2 6.2l3 3\"/>"};
  const LOGO = "<svg class=\"logo\" viewBox=\"4 12 92 60\" aria-hidden=\"true\" focusable=\"false\"><path class=\"lg-arch\" stroke-width=\"2.6\" stroke-linejoin=\"round\" d=\"M6 70 A44 44 0 0 1 7.7 57.9 L28 65.1 A22.5 22.5 0 0 0 27.5 70 ZM92.3 57.9 A44 44 0 0 1 94 70 L72.5 70 A22.5 22.5 0 0 0 72 65.1 ZM9.5 52.8 A44 44 0 0 1 14.4 44.1 L31.1 57.9 A22.5 22.5 0 0 0 29.9 60 ZM85.6 44.1 A44 44 0 0 1 90.5 52.8 L70.2 60 A22.5 22.5 0 0 0 69 57.9 ZM17.8 40 A44 44 0 0 1 25.1 33.8 L36.2 52.2 A22.5 22.5 0 0 0 34.5 53.7 ZM74.9 33.8 A44 44 0 0 1 82.2 40 L65.5 53.7 A22.5 22.5 0 0 0 63.8 52.2 Z\"/><path fill=\"#F97316\" stroke=\"#F97316\" stroke-width=\"2.6\" stroke-linejoin=\"round\" d=\"M26.6 21 Q50 13 73.4 21 L61.6 48 L38.4 48 Z\"/><circle cx=\"42.4\" cy=\"38.6\" r=\"5.2\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.9\"/><path d=\"M46.3 35.1 L58 24.6\" stroke=\"#fff\" stroke-width=\"3.9\" stroke-linecap=\"round\"/><path d=\"M53.2 28.8 l2.9 3.3\" stroke=\"#fff\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><path d=\"M56.7 25.8 l2.9 3.3\" stroke=\"#fff\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></svg>";
  const svg = (kind, stroke, cls) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" ' + (cls ? 'class="' + cls + '" aria-hidden="true" focusable="false" ' : '') + 'fill="none" stroke="' + stroke + '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + ICONS[kind] + '</svg>';
  const main = document.querySelector('main');
  const nav = main && main.querySelector('nav.ocr-routes');
  const header = document.querySelector('body > header');
  if (!nav || !header) return;
  document.body.classList.add('ocr-screen');

  header.insertAdjacentHTML('afterbegin', '<a class="ocr-brand" href="/ocr-biology-a/">' + LOGO + '<span><span class="ocr-eyebrow">Narajos Keystone</span>OCR A-level Biology A</span></a>');

  const heading = main.querySelector('h1');
  const course = main.querySelector('p.course');
  const status = course && course.nextElementSibling;
  course.insertAdjacentHTML('beforebegin', '<p class="ocr-back"><a href="/ocr-biology-a/">\u2190 OCR A course</a></p>');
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
    element.insertAdjacentHTML('afterbegin', svg(kind, 'currentColor', 'ocr-more-icon'));
    list.append(element);
  };
  const extra = nav.nextElementSibling && nav.nextElementSibling.matches('p') ? nav.nextElementSibling : null;
  /* The icon follows what the link is. A link back to the parent lesson sits with the other back link. */
  const kindOf = text => /simulation/i.test(text) ? 'simulation' : /practice|questions/i.test(text) ? 'practice' : /investigation|practical/i.test(text) ? 'practical' : /passage|exam/i.test(text) ? 'exam' : 'learn';
  if (extra) [...extra.querySelectorAll('a')].forEach(link => {
    if (link.textContent.trim().startsWith('\u2190')) { quiet(link); main.querySelector('.ocr-back').replaceChildren(link); }
    else add(link, kindOf(link.textContent));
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
  if (list.children.length) nav.after(more);
  heading.after(...[status].filter(Boolean));
  const notes = main.querySelector('#take-home')?.closest('details');
  if (notes) (list.children.length ? more : nav).after(notes);
})();
