/* A teachers' assessment: printable questions, and a mark scheme that opens with a password.
   The mark scheme is published only in locked form (scripts/lock-mark-scheme.mjs). */
(function () {
  'use strict';
  var root = document.documentElement, main = document.getElementById('main');
  var form = document.getElementById('ta-form'), status = document.getElementById('ta-status');
  var scheme = document.getElementById('ta-scheme');
  root.classList.add('ip-framed');

  function el(tag, attrs, kids) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') node.textContent = attrs[k]; else if (k === 'cls') node.className = attrs[k]; else node.setAttribute(k, attrs[k]);
    });
    [].concat(kids || []).forEach(function (c) { if (c != null) node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return node;
  }
  // **bold** only; everything else is plain text.
  function rich(tag, text) {
    return el(tag, {}, String(text).split('**').map(function (piece, i) { return i % 2 ? el('strong', { text: piece }) : piece; }));
  }

  var box = 'font: 9pt sans-serif; color: #333;';
  var text = function (t) { return '"' + String(t).replace(/["\\]/g, '') + '"'; };
  document.head.appendChild(el('style', { text: '@page { size: A4; margin: 16mm 14mm;' +
    ' @top-left { content: ' + text('Narajos · OCR Level 3 Human Biology · ' + (main.getAttribute('data-unit') || 'F171')) + '; ' + box + ' }' +
    ' @top-right { content: ' + text(main.getAttribute('data-title')) + '; ' + box + ' }' +
    ' @bottom-left { content: "narajos.com"; ' + box + ' }' +
    ' @bottom-right { content: "Page " counter(page) " of " counter(pages); ' + box + ' } }' }));

  Array.prototype.forEach.call(document.querySelectorAll('.ip-part'), function (part) {
    var lines = el('div', { cls: 'ip-lines', 'aria-hidden': 'true' });
    for (var i = 0; i < Math.max(3, Number(part.getAttribute('data-marks')) * 2); i++) lines.appendChild(el('span'));
    if (Number(part.getAttribute('data-marks')) > 5) part.classList.add('ip-part-long');
    part.appendChild(lines);
  });

  function print(mode) {
    root.classList.remove('ip-print-lines', 'ta-print-scheme');
    if (mode) root.classList.add(mode);
    window.print();
  }
  window.addEventListener('afterprint', function () { root.classList.remove('ip-print-lines', 'ta-print-scheme'); });
  Array.prototype.forEach.call(document.querySelectorAll('[data-print]'), function (b) {
    b.addEventListener('click', function () { print(b.getAttribute('data-print')); });
  });

  function bytes(b64) { return Uint8Array.from(atob(b64), function (c) { return c.charCodeAt(0); }); }
  function open(password) {
    var tidy = password.toLowerCase().replace(/[\s-]/g, '');
    return fetch('mark-scheme.locked.json').then(function (r) {
      if (!r.ok) throw new Error('load');
      return r.json();
    }).then(function (locked) {
      return crypto.subtle.importKey('raw', new TextEncoder().encode(tidy), 'PBKDF2', false, ['deriveKey']).then(function (base) {
        return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes(locked.salt), iterations: locked.iterations }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      }).then(function (key) {
        return crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(locked.iv) }, key, bytes(locked.data));
      });
    }).then(function (plain) { return JSON.parse(new TextDecoder().decode(plain)); });
  }

  function show(data) {
    scheme.textContent = '';
    scheme.appendChild(el('h2', { text: 'Mark scheme (' + data.total + ' marks)' }));
    scheme.appendChild(el('p', { cls: 'ip-noprint' }, [el('button', { type: 'button', cls: 'ip-primary', text: 'Print the mark scheme' })]));
    scheme.querySelector('button').addEventListener('click', function () { print('ta-print-scheme'); });
    data.parts.forEach(function (p) {
      var block = el('section', { cls: 'ip-scheme-part' }, [
        el('h3', { text: 'Q' + p.id + ' · ' + p.marks + (p.marks === 1 ? ' mark' : ' marks') + (p.any ? ' · ' + p.any : '') })
      ]);
      block.appendChild(el('ul', {}, p.points.map(function (pt) {
        if (typeof pt === 'string') return rich('li', pt);
        var li = rich('li', pt.short);
        // "Reject" in white on black, as on the practice pages.
        var small = el('small');
        pt.small.split(/\b(Reject): ?/).forEach(function (piece, i) {
          if (i % 2) small.appendChild(el('b', { cls: 'ip-reject', text: piece })); else if (piece) small.appendChild(rich('span', piece));
        });
        li.appendChild(small);
        return li;
      })));
      if (p.levels) {
        block.appendChild(el('p', {}, [el('strong', { text: 'Choose a level' })]));
        block.appendChild(el('ul', {}, p.levels.map(function (l) { return rich('li', l); })));
      }
      if (p.note) block.appendChild(rich('p', p.note));
      block.appendChild(el('p', { cls: 'ta-model' }, [el('strong', { text: 'Model answer ' + p.id + ': ' }), rich('span', p.model)]));
      scheme.appendChild(block);
    });
    scheme.hidden = false;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var input = document.getElementById('ta-password');
    status.textContent = 'Checking…';
    open(input.value).then(function (data) {
      show(data);
      input.value = '';
      status.textContent = 'The mark scheme is open below. It closes when you leave this page.';
    }).catch(function (error) {
      status.textContent = error.message === 'load' || error.name === 'TypeError'
        ? 'The mark scheme could not be loaded. Check your connection and try again.'
        : 'That password did not open the mark scheme.';
    });
  });
})();
