/* Turns the marker ⟦numerator|denominator⟧ in worked solutions into the shared stacked fraction
   (see .frac in site.css and "Marking points and model answers" in docs/learning-and-ui-standards.md).
   The marker is plain text, so it can sit inside any answer string; this script converts it wherever
   it reaches the page, including text added later. Nodes are built with textContent, never innerHTML. */
(function () {
  'use strict';
  var MARK = /⟦([^|⟧]+)\|([^⟧]+)⟧/;
  var MARK_ALL = /⟦([^|⟧]+)\|([^⟧]+)⟧/g;
  var ATTRS = ['aria-label', 'title', 'alt', 'placeholder'];
  function plain(t) { return t.replace(MARK_ALL, function (m, n, d) { return n + ' ÷ ' + d; }); }
  var SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION|NOSCRIPT)$/;
  function spoken(s) {
    return s.replace(/−/g, ' minus ').replace(/×/g, ' times ').replace(/\+/g, ' plus ').replace(/\s+/g, ' ').trim();
  }
  function fraction(n, d) {
    var f = document.createElement('span');
    f.className = 'frac';
    f.setAttribute('role', 'math');
    f.setAttribute('aria-label', spoken(n) + ' over ' + spoken(d));
    [n, d].forEach(function (t, i) {
      /* A space between the two parts keeps copied text readable ("1 60", not "160"); the flex box ignores it. */
      if (i) f.appendChild(document.createTextNode(' '));
      var s = document.createElement('span');
      s.setAttribute('aria-hidden', 'true');
      s.textContent = t.trim();
      f.appendChild(s);
    });
    return f;
  }
  function convert(node) {
    /* Inside an SVG, or anywhere HTML elements are not allowed, show the plain division sign instead. */
    if (node.parentNode.closest && node.parentNode.closest('svg')) { node.nodeValue = plain(node.nodeValue); return; }
    var text = node.nodeValue, m, frag = document.createDocumentFragment();
    while ((m = MARK.exec(text))) {
      if (m.index) frag.appendChild(document.createTextNode(text.slice(0, m.index)));
      frag.appendChild(fraction(m[1], m[2]));
      text = text.slice(m.index + m[0].length);
    }
    if (text) frag.appendChild(document.createTextNode(text));
    node.parentNode.replaceChild(frag, node);
  }
  function scan(root) {
    if (!root || root.nodeType === 8) return;
    if (root.nodeType === 3) {
      if (root.nodeValue.indexOf('⟦') > -1 && root.parentNode && !SKIP.test(root.parentNode.nodeName)) convert(root);
      return;
    }
    if (root.nodeType !== 1 || SKIP.test(root.nodeName)) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), hits = [], n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue.indexOf('⟦') > -1 && !SKIP.test(n.parentNode.nodeName)) hits.push(n);
    }
    hits.forEach(convert);
    /* Names and tooltips cannot hold a stacked fraction, so they get the plain division sign. */
    var named = root.querySelectorAll('[aria-label*="⟦"],[title*="⟦"],[alt*="⟦"],[placeholder*="⟦"]');
    for (var i = 0; i < named.length; i++) ATTRS.forEach(function (a) {
      var v = named[i].getAttribute(a);
      if (v && v.indexOf('⟦') > -1) named[i].setAttribute(a, plain(v));
    });
  }
  /* Same rules as .frac in assets/site.css (scripts/check-alevel-fractions.mjs keeps them identical).
     Pages that do not load site.css, such as the two course apps, get them from here. */
  var CSS = [
    '.frac{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .2em;line-height:1.2;text-align:center;max-width:100%;font-variant-numeric:tabular-nums}',
    '.frac>span{display:block;padding:0 .25em}',
    '.frac>span:first-child{border-bottom:.09em solid currentColor;padding-bottom:.05em}',
    '.frac>span:last-child{padding-top:.05em}'
  ].join('\n');
  function ensureStyle() {
    var probe = document.createElement('span');
    probe.className = 'frac';
    probe.style.visibility = 'hidden';
    document.body.appendChild(probe);
    var styled = getComputedStyle(probe).display === 'inline-flex';
    probe.remove();
    if (!styled) {
      var st = document.createElement('style');
      st.textContent = CSS;
      document.head.appendChild(st);
    }
  }
  function start() {
    ensureStyle();
    scan(document.body);
    new MutationObserver(function (records) {
      records.forEach(function (r) {
        if (r.type === 'characterData') scan(r.target);
        r.addedNodes.forEach(scan);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
