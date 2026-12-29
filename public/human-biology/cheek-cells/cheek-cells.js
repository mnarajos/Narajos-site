/* Measuring cheek cells with an eyepiece graticule (OCR Human Biology F173, lesson 2.1).
   At ×400 in this drawing, 40 eyepiece divisions = 100 µm, so one division = 2.5 µm. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg', X0 = 15, D = 7.5, EPU = 2.5;
  var widths = [24, 20, 28, 22, 26], turn = 0, start = 8, width = widths[0];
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
  function blob(svg, left, right, cy, ry, faint) {
    var w = right - left, X = function (f) { return (left + w * f).toFixed(1); }, Y = function (f) { return (cy + ry * f).toFixed(1); };
    /* a soft irregular outline; vertical tangents keep the widest points exactly at left and right */
    var d = 'M' + X(0) + ' ' + Y(0) +
      'C' + X(0) + ' ' + Y(-0.45) + ' ' + X(0.12) + ' ' + Y(-0.95) + ' ' + X(0.4) + ' ' + Y(-0.92) +
      'C' + X(0.68) + ' ' + Y(-0.89) + ' ' + X(1) + ' ' + Y(-0.65) + ' ' + X(1) + ' ' + Y(0) +
      'C' + X(1) + ' ' + Y(0.55) + ' ' + X(0.85) + ' ' + Y(1) + ' ' + X(0.55) + ' ' + Y(0.92) +
      'C' + X(0.25) + ' ' + Y(0.84) + ' ' + X(0) + ' ' + Y(0.6) + ' ' + X(0) + ' ' + Y(0) + 'Z';
    add(svg, 'path', { d: d, fill: faint ? '#e3edf8' : '#c7daf2', stroke: faint ? '#9bb3d3' : '#2f4f86', 'stroke-width': faint ? 1 : 2.5 });
    add(svg, 'ellipse', { cx: (left + right) / 2 + w * 0.06, cy: cy + (faint ? 0 : 26), rx: w * 0.09, ry: ry * 0.18, fill: faint ? '#a9bfdd' : '#2b3f77' });
  }
  function cell() {
    var svg = $('cellview'), left = X0 + start * D, right = left + width * D;
    svg.textContent = '';
    blob(svg, 8, 92, 40, 30, true);
    blob(svg, 232, 322, 226, 30, true);
    blob(svg, left, right, 130, Math.min(96, width * D * 0.46), false);
    graticule(svg, 130);
    [left, right].forEach(function (x) { add(svg, 'line', { x1: x, y1: 134, x2: x, y2: 178, stroke: '#2f4f86', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }); });
    svg.setAttribute('aria-label', 'A cheek cell with its nucleus, behind the eyepiece graticule. Dashed lines mark its left and right edges.');
    $('words').textContent = 'The left edge of the cell is at graticule mark ' + start + '. The right edge is at mark ' + (start + width) + '.';
  }
  function num(id) { var v = $(id).value.trim().replace(',', '.').replace(/\s*(µm|um)$/i, ''); return v === '' ? NaN : Number(v); }
  function check(form, out, fn) {
    $(form).addEventListener('submit', function (e) { e.preventDefault(); $(out).textContent = fn(); });
  }
  check('f1', 's1', function () {
    var v = num('a1');
    if (isNaN(v)) return 'Type a number.';
    if (v === EPU) return 'Correct: one eyepiece division is 2.5 µm.';
    return v === 10 ? '10 µm is one stage micrometer gap. How many eyepiece divisions fit into the whole 100 µm?' : 'Not yet. Find the known length, then divide by the number of eyepiece divisions.';
  });
  check('f2', 's2', function () {
    var v = num('a2');
    if (isNaN(v)) return 'Type a number.';
    if (v === width) return 'Correct: ' + width + ' divisions.';
    return v === start + width ? 'That is the mark at the right edge. Take away the mark at the left edge.' : 'Not yet. Read the mark at each dashed line, then subtract.';
  });
  check('f3', 's3', function () {
    var v = num('a3');
    if (isNaN(v)) return 'Type a number.';
    if (v === width * EPU) return 'Correct: the cell is ' + width * EPU + ' µm wide.';
    return 'Not yet. Multiply the number of divisions by the length of one division.';
  });
  $('another').addEventListener('click', function () {
    turn = (turn + 1) % widths.length;
    width = widths[turn];
    start = [8, 11, 6, 13, 9][turn];
    ['a2', 'a3'].forEach(function (i) { $(i).value = ''; });
    ['s2', 's3'].forEach(function (i) { $(i).textContent = ''; });
    cell();
    $('a2').focus({ preventScroll: true });
  });
  $('choices').addEventListener('click', function (e) {
    var c = e.target.getAttribute('data-c');
    if (!c) return;
    $('s4').textContent = c === 'more' ? 'Correct. At lower magnification each division covers more of the slide, so you must calibrate again.' : 'Not this one. At ×100 the image is smaller, but the graticule looks the same. Think about how much of the slide one division now covers.';
  });
  calibration();
  cell();
})();
