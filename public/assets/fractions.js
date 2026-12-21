/* Turns the marker ⟦numerator|denominator⟧ in worked solutions into the shared stacked fraction
   (see .frac in site.css and "Marking points and model answers" in docs/learning-and-ui-standards.md).
   The marker is plain text, so it can sit inside any answer string; this script converts it wherever
   it reaches the page, including text added later. Nodes are built with textContent, never innerHTML. */
(function () {
  'use strict';
  /* Plain-text division that was not written as a marker (hints, feedback, prose): "÷" or a division "/" between two
     things becomes the same stacked fraction. A bare instruction such as "then ÷ 8" or "divide by 1000" stays text.
     Add data-no-frac to an element to keep plain text. */
  var STOP = new Set(("and or so then but because if when to is are was were gives give means mean would will can could " +
    "which that from for with using use divide divided dividing equals equal as than not get gets find calculate " +
    "calculating work answer rearrange rearranged so, then,").split(" "));
  var ARTICLES = new Set(["the", "a", "an"]);
  var OPS = new Set(["=", "+", "−", "-", "≈", "<", ">", "≤", "≥", "→", "÷", "×", "·"]);
  function unitish(w) { var b = w.replace(/[.,;:!?)]+$/, ""); return UNITS.has(b.replace(/[²³⁻¹]/g, "")) || /[²³]/.test(b) || /^[A-Za-zµ]{1,4}\/[A-Za-zµ]{1,4}$/.test(b) || b === "%"; }
  var LEFT_MAX = 6, RIGHT_MAX = 5;

  function lex(text) {
    var m = text.match(/[^ \t\r\n÷]+|÷|[ \t\r\n]+/g) || [];
    return m.map(function (s) {
      return { s: s, k: s === "÷" ? "div" : /^[ \t\r\n]/.test(s) ? "ws" : "w" };
    });
  }
  function bare(s) { return s.replace(/^[("“‘']+|[)"”’'.,;:!?]+$/g, "").toLowerCase(); }
  function stopper(s) { return STOP.has(bare(s)) || OPS.has(s) && s !== "×"; }
  function depth(s) { var d = 0, i; for (i = 0; i < s.length; i++) { if (s[i] === "(") d++; else if (s[i] === ")") d--; } return d; }

  /* previous / next word token index, skipping whitespace */
  function prevW(t, i) { for (i--; i >= 0; i--) if (t[i].k !== "ws") return i; return -1; }
  function nextW(t, i) { for (i++; i < t.length; i++) if (t[i].k !== "ws") return i; return -1; }

  function left(t, d, floor) {
    var j = prevW(t, d), start, words = 0, bal, parts = [], i, tail = "";
    if (j < floor || j < 0 || t[j].k !== "w") return null;
    var e = j;
    for (;;) {
      var s = t[j].s;
      if (parts.length === 0 && /^[.,;:!?]/.test(s)) return null;
      if (s === "×") { /* include "× operand" in the numerator */
        var p = prevW(t, j); if (p < floor || p < 0 || stopper(t[p].s)) return null;
        j = p; words++; if (words > LEFT_MAX) return null; start = j; continue;
      }
      if (stopper(s)) break;
      if (/[,;:.!?]$/.test(s) && j !== e) break;           /* previous clause ended */
      if (/[=]$/.test(s)) break;
      bal = depth(s);
      if (bal < 0) {                                       /* ")" : walk back to its "(" */
        var need = -bal, k = j;
        while (need > 0) {
          var q = prevW(t, k); if (q < floor || q < 0) return null;
          k = q; need += depth(t[k].s) * -1; if (need < 0) return null;
          if (need === 0) break;
        }
        j = k; start = j;
      } else if (bal > 0) {                                /* unmatched "(" : drop it and stop */
        start = j; tail = "("; break;
      } else start = j;
      words++; if (words > LEFT_MAX) return null;
      var pj = prevW(t, j);
      if (pj < floor || pj < 0) { j = pj; break; }
      j = pj;
      if (/[(]$/.test(t[j].s) && depth(t[j].s) > 0) { /* e.g. "(" token alone */ break; }
    }
    if (start === undefined) return null;
    /* leading articles stay outside */
    while (start < e && ARTICLES.has(bare(t[start].s)) ) start = nextW(t, start);
    return { from: start, to: e };
  }

  function right(t, d) {
    var j = nextW(t, d), end, words = 0, first = true, lead = "";
    if (j < 0 || t[j].k !== "w") return null;
    var s0 = t[j].s;
    if (ARTICLES.has(bare(s0))) { var n0 = nextW(t, j); if (n0 < 0) return null; j = n0; }
    var from = j, trail = "", numericStart = /^[(]?[\d.,−-]/.test(t[j].s);
    for (;;) {
      var s = t[j].s;
      if (!first && numericStart && !unitish(s)) break; /* "6 ÷ 10 of the total": only a unit may follow a number */
      if (!first && (stopper(s) || s === "×" || /^[(]/.test(s) && false)) break;
      if (first && (stopper(s) || s === "×")) return null;
      if (!first && /^\(/.test(s)) break;
      if (first && depth(s) > 0) {                         /* "(" group : read to its ")" */
        var need = depth(s), k = j;
        while (need > 0) { var q = nextW(t, k); if (q < 0) return null; k = q; need += depth(t[k].s); }
        j = k;
      }
      end = j; words++; if (words > RIGHT_MAX) return null;
      var m = t[j].s.match(/[.,;:!?]+$/);
      if (m) { trail = m[0]; break; }
      if (depth(t[j].s) < 0) { trail = ")"; break; }       /* closing bracket of an outer group */
      first = false;
      var nj = nextW(t, j); if (nj < 0) break;
      j = nj;
    }
    if (end === undefined) return null;
    return { from: from, to: end, lead: lead };
  }

  function joinTok(t, a, b) { var o = "", i; for (i = a; i <= b; i++) o += t[i].s; return o; }

  /* returns null (no change) or an array of strings and {n,d} */
  function convertDivSign(text) {
    if (text.indexOf("÷") < 0) return null;
    var t = lex(text), out = [], pos = 0, did = false, i;
    for (i = 0; i < t.length; i++) {
      if (t[i].k !== "div") continue;
      var L = left(t, i, pos ? pos : 0), R = right(t, i);
      if (!L || !R || L.from < pos) continue;
      var rTrail = "", rs = t[R.to].s;
      var n = joinTok(t, L.from, L.to), d = joinTok(t, R.from, R.to);
      /* peel trailing punctuation / unmatched ")" off the denominator */
      var m = d.match(/[.,;:!?]+$/); if (m) { rTrail = m[0]; d = d.slice(0, -rTrail.length); }
      while (depth(d) < 0 && /\)$/.test(d)) { rTrail = ")" + rTrail; d = d.slice(0, -1); }
      var lead = "";
      if (depth(n) > 0) { var lm = n.match(/^\(+/); if (lm) { lead = lm[0]; n = n.slice(lead.length); } }
      if (!n || !d) continue;
      out.push(joinTok(t, pos, L.from - 1) + lead);
      out.push({ n: n, d: d });
      pos = R.to + 1;
      if (rTrail) { out.push(rTrail); }
      did = true; i = R.to;
    }
    if (!did) return null;
    out.push(joinTok(t, pos, t.length - 1));
    return out.filter(function (x) { return x !== ""; });
  }


  /* "/" used as division: 1/4, 7/16, m/V, E/t, 1/time. Units (m/s, g/dm³, N/kg) and alternatives (a/an) are left alone. */
  var UNITS = new Set("m s kg g mol dm cm mm µm nm l L min h N J W V A kJ mmol µmol mg ml mL dL Pa Hz C K ms µs kW kPa MJ ha yr t".split(" "));
  var NOT_MATHS = new Set(["a/an", "A/An", "and/or", "w/o", "b/c"]);
  var SLASH = /(?<![\w/.²³⁻])(\d+(?:[ ,]\d{3})*|[A-Za-zρΔ]{1,2})\/(\d+(?:[ ,]\d{3})*|[A-Za-z]{1,2}|time)(?![\w/²³⁻(]|\.\d)/g;
  var MATHS = /[=×+−÷]|P\(|probab|ratio|fraction|chance/i;
  function convertSlash(text) {
    if (text.indexOf("/") < 0) return null;
    var ok = MATHS.test(text), out = [], pos = 0, did = false, m;
    SLASH.lastIndex = 0;
    while ((m = SLASH.exec(text))) {
      var n = m[1], d = m[2];
      if (NOT_MATHS.has(n + "/" + d)) continue;
      if (UNITS.has(n) && UNITS.has(d) && !(n.length === 1 && d.length === 1 && /(=|ratio|use) $/i.test(text.slice(Math.max(0, m.index - 6), m.index)))) continue;
      if (/^\d/.test(n) !== /^\d/.test(d) && d !== "time" && !/^[A-Za-z]/.test(n + d)) continue;
      if (!ok && d !== "time") continue;
      if (/^[A-Za-z]{2}$/.test(n) && /^[A-Za-z]{2}$/.test(d) && !/^d[A-Za-z]$/.test(n)) continue;
      if (m.index > pos) out.push(text.slice(pos, m.index));
      out.push({ n: n, d: d, slash: true });
      pos = m.index + m[0].length; did = true;
    }
    if (!did) return null;
    if (pos < text.length) out.push(text.slice(pos));
    return out;
  }
  function allParts(text) {
    var a = convertDivSign(text), base = a || [text], out = [], did = !!a;
    base.forEach(function (p) {
      if (typeof p !== "string") { out.push(p); return; }
      var q = convertSlash(p);
      if (q) { did = true; out = out.concat(q); } else out.push(p);
    });
    return did ? out : null;
  }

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
  var NOAUTO = /^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|OPTION|CODE|PRE|SVG|TITLE|NOSCRIPT)$/;
  function autoSkip(n) {
    for (var p = n.parentNode; p && p.nodeType === 1; p = p.parentNode) {
      if (NOAUTO.test(p.nodeName.toUpperCase()) || (p.classList && p.classList.contains('frac')) || p.hasAttribute('data-no-frac') || p.isContentEditable) return true;
    }
    return false;
  }
  function autoOne(tn) {
    if (!tn.parentNode || !/[÷\/]/.test(tn.nodeValue) || autoSkip(tn)) return;
    var parts = allParts(tn.nodeValue);
    if (!parts) return;
    var f = document.createDocumentFragment();
    parts.forEach(function (p) {
      if (typeof p === 'string') f.appendChild(document.createTextNode(p));
      else f.appendChild(fraction(p.n, p.d));
    });
    if (/flex|grid/.test(getComputedStyle(tn.parentNode).display)) { /* stay one flex/grid item */
      var run = document.createElement('span'); run.appendChild(f); f = run;
    }
    tn.parentNode.replaceChild(f, tn);
  }
  function scan(root) {
    if (!root || root.nodeType === 8) return;
    if (root.nodeType === 3) {
      if (root.nodeValue.indexOf('⟦') > -1 && root.parentNode && !SKIP.test(root.parentNode.nodeName)) convert(root);
      else autoOne(root);
      return;
    }
    if (root.nodeType !== 1 || SKIP.test(root.nodeName)) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), hits = [], n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue.indexOf('⟦') > -1 && !SKIP.test(n.parentNode.nodeName)) hits.push(n);
    }
    hits.forEach(convert);
    var plainHits = [];
    walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    while ((n = walker.nextNode())) if (/[÷\/]/.test(n.nodeValue)) plainHits.push(n);
    plainHits.forEach(autoOne);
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
  if (typeof module !== 'undefined' && module.exports) module.exports = { convert: convertDivSign, allParts: allParts }; /* for scripts/check-fractions.mjs */
  if (typeof document === 'undefined') return;
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
