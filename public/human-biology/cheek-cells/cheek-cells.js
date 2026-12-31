/* Measuring cheek cells with an eyepiece graticule (OCR Human Biology F173, lesson 2.1).
   At ×400 in this drawing, 40 eyepiece units = 100 µm, so one eyepiece unit = 2.5 µm (set for practice: the photograph has no measured scale).
   Photographs: the author's own. Magnification was not recorded, so each is sized from a typical cheek cell width (an estimate). */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg', X0 = 15, D = 7.5, EPU = 2.5;
  /* Each photograph is cropped and sized so the cell's left edge is at x = 25 and its width matches. */
  var LEFT = 25;
  var CELLS = [
    { name: 'A', y: 135, width: 20, from: [8, 235] },
    { name: 'B', y: 92, width: 24, from: [12, 250] },
    { name: 'C', y: 125, width: 22, from: [8, 245] }
  ];
  var DIV = 7.7, turn = 0, width = CELLS[0].width, pos, scale, drag = null;
  var $ = function (id) { return document.getElementById(id); };
  function add(svg, tag, attrs, text) {
    var el = document.createElementNS(NS, tag);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    if (text != null) el.textContent = text;
    svg.appendChild(el);
    return el;
  }
  function graticule(svg, y) {
    add(svg, 'line', { x1: X0, y1: y, x2: X0 + 40 * D, y2: y, stroke: '#111', 'stroke-width': 1.2 });
    for (var i = 0; i <= 40; i++) {
      var long = i % 5 === 0;
      add(svg, 'line', { x1: X0 + i * D, y1: y, x2: X0 + i * D, y2: y - (long ? 14 : 8), stroke: '#111', 'stroke-width': long ? 1.4 : 0.8 });
      if (long) add(svg, 'text', { x: X0 + i * D, y: y - 18, 'text-anchor': 'middle', 'font-size': 11, fill: '#111', stroke: '#fff', 'stroke-width': 3, 'paint-order': 'stroke' }, i);
    }
  }
  function calibration() {
    var svg = $('calview');
    graticule(svg, 62);
    add(svg, 'line', { x1: X0, y1: 90, x2: X0 + 40 * D, y2: 90, stroke: '#7a1f1f', 'stroke-width': 2 });
    for (var i = 0; i <= 10; i++) add(svg, 'line', { x1: X0 + i * 4 * D, y1: 62, x2: X0 + i * 4 * D, y2: 108, stroke: '#7a1f1f', 'stroke-width': 2 });
    add(svg, 'text', { x: X0, y: 132, 'font-size': 12, fill: '#7a1f1f' }, 'Stage micrometer: each gap = 10 µm');
  }
  function scaleGroup() {
    var g = document.createElementNS(NS, 'g');
    function line(x1, y1, x2, y2, w) {
      add(g, 'line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: '#fff', 'stroke-width': w + 2, 'stroke-opacity': 0.75 });
      add(g, 'line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: '#111', 'stroke-width': w });
    }
    line(0, 0, 40 * DIV, 0, 1.2);
    for (var i = 0; i <= 40; i++) {
      var long = i % 5 === 0;
      line(i * DIV, 0, i * DIV, long ? -16 : -9, long ? 1.6 : 0.9);
      if (long) add(g, 'text', { x: i * DIV, y: -20, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#111', stroke: '#fff', 'stroke-width': 3, 'paint-order': 'stroke' }, i);
    }
    return g;
  }
  function place(x, y) {
    var c = CELLS[turn];
    pos = { x: Math.max(0, Math.min(100, x)), y: Math.max(40, Math.min(270, y)) };
    scale.setAttribute('transform', 'translate(' + pos.x + ' ' + pos.y + ')');
    $('lined').textContent = Math.abs(pos.x - LEFT) <= 4 && Math.abs(pos.y - c.y) <= 16 ? '0 is on the left edge. Now read the right edge.' : '';
  }
  function cell() {
    var svg = $('cellview'), c = CELLS[turn];
    width = c.width;
    svg.textContent = '';
    add(svg, 'image', { href: '/assets/micrographs/own-cheek-' + c.name.toLowerCase() + '.webp', width: 345, height: 285 });
    add(svg, 'circle', { cx: 325, cy: 20, r: 13, fill: '#111', stroke: '#fff' });
    add(svg, 'text', { x: 325, y: 25, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: '#fff' }, c.name);
    scale = scaleGroup();
    svg.appendChild(scale);
    place(c.from[0], c.from[1]);
    svg.setAttribute('aria-label', 'Photograph of a stained cheek cell with a movable eyepiece scale. Measure cell ' + c.name + '. Use the arrow keys or the buttons to move the scale.');
    $('task').textContent = c.name === 'C' ? 'Measure the top cell, C.' : 'Measure cell ' + c.name + '.';
    $('words').textContent = 'With 0 on the left edge of cell ' + c.name + ', its right edge is at mark ' + c.width + '.';
  }
  function point(e) {
    var m = $('cellview').getScreenCTM().inverse();
    return { x: m.a * e.clientX + m.e, y: m.d * e.clientY + m.f };
  }
  var view = $('cellview');
  view.addEventListener('pointerdown', function (e) {
    var p = point(e);
    drag = { dx: pos.x - p.x, dy: pos.y - p.y };
    view.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  view.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var p = point(e);
    place(p.x + drag.dx, p.y + drag.dy);
  });
  ['pointerup', 'pointercancel'].forEach(function (t) { view.addEventListener(t, function () { drag = null; }); });
  function move(dx, dy) { place(pos.x + dx * DIV / 2, pos.y + dy * DIV); }
  view.addEventListener('keydown', function (e) {
    var k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (k) { e.preventDefault(); move(k[0], k[1]); }
  });
  [].forEach.call(document.querySelectorAll('[data-move]'), function (btn) {
    btn.addEventListener('click', function () { var k = btn.getAttribute('data-move').split(','); move(+k[0], +k[1]); });
  });
  function num(id) { var v = $(id).value.trim().replace(',', '.').replace(/\s*(µm|um)$/i, ''); return v === '' ? NaN : Number(v); }
  function check(form, out, fn) {
    $(form).addEventListener('submit', function (e) { e.preventDefault(); $(out).textContent = fn(); });
  }
  check('f1', 's1', function () {
    var v = num('a1');
    if (isNaN(v)) return 'Type a number.';
    if (v === EPU) return 'Correct: 1 eyepiece unit = 2.5 µm.';
    return v === 10 ? '10 µm is one stage micrometer gap. How many eyepiece units line up with the whole 100 µm?' : 'Not yet. Write eyepiece units : µm, then divide both sides by the number of eyepiece units.';
  });
  /* a real cell edge is soft, so one eyepiece unit either way is accepted */
  check('f2', 's2', function () {
    var v = num('a2');
    if (isNaN(v)) return 'Type a number.';
    if (Math.abs(v - width) <= 1) return 'Correct: the cell is about ' + width + ' eyepiece units wide.';
    return 'Not yet. Put 0 on the left edge, level with the nucleus, then read the right edge.';
  });
  check('f3', 's3', function () {
    var v = num('a3'), d = num('a2'), read = Math.abs(d - width) <= 1 ? d : width;
    if (isNaN(v)) return 'Type a number.';
    if (v === read * EPU) return 'Correct: the cell is about ' + v + ' µm wide.';
    return 'Not yet. Multiply the number of eyepiece units by the length of one eyepiece unit.';
  });
  $('another').addEventListener('click', function () {
    turn = (turn + 1) % CELLS.length;
    ['a2', 'a3'].forEach(function (i) { $(i).value = ''; });
    ['s2', 's3'].forEach(function (i) { $(i).textContent = ''; });
    cell();
    $('cellview').focus({ preventScroll: true });
  });
  $('choices').addEventListener('click', function (e) {
    var c = e.target.getAttribute('data-c');
    if (!c) return;
    $('s4').textContent = c === 'more' ? 'Correct. At lower magnification each eyepiece unit covers more of the slide (about 10 µm instead of 2.5 µm), so you must calibrate again.' : 'Not this one. At ×100 the image is smaller, but the graticule looks the same. Think about how much of the slide one eyepiece unit now covers.';
  });
  calibration();
  cell();
})();
