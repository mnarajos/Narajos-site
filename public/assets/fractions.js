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
  var OPS = new Set(["=", "∝", "+", "−", "-", "≈", "<", ">", "≤", "≥", "→", "÷", "×", "·"]);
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
      if (/^[.,;:!?]/.test(s)) { if (j === e) return null; break; } /* a stop left over from the text before this node */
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
    if (ARTICLES.has(bare(s0)) && !/^A\b/.test(s0)) { /* a capital A is the symbol for area */ var n0 = nextW(t, j); if (n0 < 0) return null; j = n0; }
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
  var UNITS = new Set("m s kg g mol dm cm mm µm nm l L min h N J W V A kJ mmol µmol mg ml mL dL Pa Hz C K ms µs kW kPa MJ ha yr t Ω".split(" "));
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
  /* A division written in a drawing becomes a stacked fraction made of SVG text and a line. Widths come from a canvas, so a
     drawing that is not on screen yet is also converted. Returns false when the text cannot be converted. */
  var pen;
  function drawn(node) {
    var text = node.parentNode, svg = text.closest('svg');
    if (!svg || text.nodeName.toLowerCase() !== 'text' || text.childNodes.length !== 1 || !text.parentNode || !text.isConnected) return false;
    var value = node.nodeValue, parts = [], at = 0, m;
    if (MARK.test(value)) {
      MARK_ALL.lastIndex = 0;
      while ((m = MARK_ALL.exec(value))) { if (m.index > at) parts.push(value.slice(at, m.index)); parts.push({ n: m[1], d: m[2] }); at = m.index + m[0].length; }
      if (at < value.length) parts.push(value.slice(at));
    } else parts = allParts(value);
    if (!parts || !parts.some(function (p) { return typeof p !== 'string'; })) return false;
    var look = getComputedStyle(text), size = parseFloat(look.fontSize) || 16, small = size; /* full size, so it stays readable on a narrow phone */
    var x = parseFloat(text.getAttribute('x')) || 0, y = parseFloat(text.getAttribute('y')) || 0;
    pen = pen || document.createElement('canvas').getContext('2d');
    function wide(s, px) { pen.font = look.fontWeight + ' ' + px + 'px ' + look.fontFamily; return pen.measureText(s).width; }
    parts = parts.map(function (p) {
      if (typeof p === 'string') { p = p.trim(); return { s: p, w: p ? wide(p, size) : 0 }; }
      p.n = p.n.trim().replace(/^\(([^()]*)\)$/, '$1'); p.d = p.d.trim().replace(/^\(([^()]*)\)$/, '$1');
      return { n: p.n, d: p.d, w: Math.max(wide(p.n, small), wide(p.d, small)) + size * .35 };
    }).filter(function (p) { return p.w; });
    var gap = size * .28, total = parts.reduce(function (sum, p) { return sum + p.w; }, gap * (parts.length - 1));
    var left = look.textAnchor === 'middle' ? x - total / 2 : look.textAnchor === 'end' ? x - total : x;
    var group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.setAttribute('class', ((text.getAttribute('class') || '') + ' frac-drawn').trim());
    function put(s, px, cx, cy, anchor) {
      var t = text.cloneNode(false);
      t.removeAttribute('id'); t.setAttribute('x', cx.toFixed(1)); t.setAttribute('y', cy.toFixed(1));
      t.style.textAnchor = anchor; if (px !== size) t.style.fontSize = px.toFixed(1) + 'px';
      t.textContent = s; group.appendChild(t);
    }
    parts.forEach(function (p) {
      if (p.s) put(p.s, size, left, y, 'start');
      else {
        put(p.n, small, left + p.w / 2, y - size * .54, 'middle');
        var bar = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        bar.setAttribute('d', 'M' + left.toFixed(1) + ' ' + (y - size * .3).toFixed(1) + 'h' + p.w.toFixed(1));
        bar.setAttribute('class', 'frac-bar'); bar.style.stroke = look.fill; bar.style.strokeWidth = '1.5'; bar.style.fill = 'none';
        group.appendChild(bar);
        put(p.d, small, left + p.w / 2, y + size * .64, 'middle');
      }
      left += p.w + gap;
    });
    text.parentNode.replaceChild(group, text);
    return true;
  }
  function convert(node) {
    /* A marker split across elements, such as one with a power in it, cannot be converted. Leave it alone: replacing the
       node with itself would wake the observer for ever and freeze the page. */
    if (!MARK.test(node.nodeValue)) return;
    /* Inside an SVG, or anywhere HTML elements are not allowed, show the plain division sign instead. */
    if (node.parentNode.closest && node.parentNode.closest('svg')) { if (!drawn(node)) node.nodeValue = plain(node.nodeValue); return; }
    var text = node.nodeValue, m, frag = document.createDocumentFragment();
    while ((m = MARK.exec(text))) {
      if (m.index) frag.appendChild(document.createTextNode(text.slice(0, m.index)));
      frag.appendChild(fraction(m[1], m[2]));
      text = text.slice(m.index + m[0].length);
    }
    if (text) frag.appendChild(document.createTextNode(text));
    frag = equations(frag, lined(node)); pullPrev(frag, node); pullNext(frag, node);
    node.parentNode.replaceChild(frag, node);
  }
  /* A glossary term or other inline element just before "=" belongs to the equation, so it moves into the block. */
  function pullPrev(frag, node) {
    var box = null, i, kid;
    for (i = 0; i < frag.childNodes.length; i++) {
      kid = frag.childNodes[i];
      if (kid.nodeType === 1 && kid.classList.contains("frac-eq")) { box = kid; break; }
      if (!(kid.nodeType === 3 && !kid.nodeValue.trim())) return;
    }
    var prev = node.previousSibling;
    if (!box || !prev || prev.nodeType !== 1 || prev.classList.contains("frac") || prev.classList.contains("frac-eq") || (prev.textContent || "").length > 30) return;
    var nb = box.firstChild;
    if (!nb || nb.nodeType !== 1 || !/^\s*=/.test(nb.textContent)) return;
    while (frag.firstChild !== box) frag.removeChild(frag.firstChild);
    box.insertBefore(document.createTextNode(" "), box.firstChild); box.insertBefore(prev, box.firstChild);
  }
  /* A number with its unit can already sit in its own element, such as one that keeps "0.5 dm³" together. After "=" it
     belongs to the equation, so it moves into the block. */
  function pullNext(frag, node) {
    var box = frag.lastChild, next = node.nextSibling;
    while (box && box.nodeType === 3 && !box.nodeValue.trim()) box = box.previousSibling;
    if (!box || box.nodeType !== 1 || !box.classList.contains("frac-eq") || !/=\s*$/.test(box.textContent)) return;
    if (!next || next.nodeType !== 1 || !/^[−-]?\d[\d.\s]*\S{0,8}$/.test(next.textContent.trim())) return;
    while (box.nextSibling) frag.removeChild(box.nextSibling);
    box.appendChild(document.createTextNode(" ")); box.appendChild(next);
    var after = node.nextSibling; /* the block ends the line, so drop the line break that followed the value */
    /* The full stop can be left in the next piece of text, where it would start a line on its own. */
    if (after && after.nodeType === 3 && /^[.,;:!?](\s|$)/.test(after.nodeValue)) after.nodeValue = after.nodeValue.replace(/^[.,;:!?]\s*/, "");
    if (after && after.nodeType === 3 && /^[ \t]*\n/.test(after.nodeValue) && /^(pre|break-spaces)/.test(getComputedStyle(node.parentNode).whiteSpace)) after.nodeValue = after.nodeValue.replace(/^[ \t]*\n/, "");
  }
  /* Reaction equations sit on their own line and wrap only before "+" or the arrow. */
  var RXN_STOP = new Set(("and or so then but because if when to is are was were gives give means mean would will can could which that " +
    "from for with using use as than not get gets find the a an written shown equation equations reaction reactions symbol word " +
    "makes make becomes become forms form produces produce by in of it its this these into also example e.g. i.e.").split(" "));
  var RXN_SKIP = /^(A|BUTTON|SUMMARY|LABEL|H1|H2|H3|H4|H5|H6|TH|OPTION|TITLE|LEGEND|CAPTION|TEXTAREA|INPUT|SELECT|SCRIPT|STYLE|CODE|PRE|SVG|TEXT|TSPAN|NOSCRIPT)$/;
  function rxnSkip(n) {
    for (var p = n.parentNode; p && p.nodeType === 1; p = p.parentNode) {
      if (RXN_SKIP.test(p.nodeName.toUpperCase()) || p.hasAttribute("data-no-frac") || p.isContentEditable ||
          (p.classList && (p.classList.contains("rxn-eq") || p.classList.contains("rxn-nb") || p.classList.contains("frac")))) return true;
    }
    return false;
  }
  function rxnOne(tn) {
    var text = tn.nodeValue;
    if (!tn.parentNode || !/[→⇌]/.test(text) || rxnSkip(tn)) return;
    var re = /\S+/g, toks = [], m;
    while ((m = re.exec(text))) toks.push({s: m[0], i: m.index, e: m.index + m[0].length});
    var ai = -1, k;
    for (k = 0; k < toks.length; k++) if (/^[→⇌]$/.test(toks[k].s)) { ai = k; break; }
    if (ai < 1 || ai >= toks.length - 1) return;
    function stop(t) { return RXN_STOP.has(bare(t.s)); }
    var L = ai, R = ai;
    while (L > 0 && ai - L < 8) {
      var pt = toks[L - 1];
      if (stop(pt) || /[.,;:!?]$/.test(pt.s) && !/^[(\[]|\)$/.test(pt.s)) break;
      L--;
    }
    while (R < toks.length - 1 && R - ai < 8) {
      var nt = toks[R + 1];
      if (stop(nt)) break;
      R++;
      if (/[.,;:!?]$/.test(nt.s)) break;
    }
    if (R === ai || L === ai) return;
    var start = toks[L].i, end = toks[R].e, core = text.slice(start, end), tail = core.match(/[.,;:!?]+$/), punct = "";
    if (tail) { punct = tail[0]; core = core.slice(0, -punct.length); }
    if (!/[+]|[₀-₉⁰-⁹]|[A-Z][a-z]?\d|\d[A-Z]/.test(core)) return; /* colour changes and memory cues ("Blue → green") are not reactions */
    var pieces = core.split(/\s+([+→⇌])\s+/), frag = document.createDocumentFragment(), box;
    function nb(str) { var sp = document.createElement("span"); sp.className = "rxn-nb"; sp.appendChild(document.createTextNode(str)); return sp; }
    function build(into) { /* same characters as the source; each term (with the sign before it) cannot break inside */
      into.appendChild(nb(pieces[0]));
      for (var q = 1; q < pieces.length; q += 2) { into.appendChild(document.createTextNode(" ")); into.appendChild(nb(pieces[q] + " " + pieces[q + 1])); }
    }
    if (start) frag.appendChild(document.createTextNode(text.slice(0, start)));
    box = document.createElement("span"); box.className = "rxn-eq"; build(box); frag.appendChild(box);
    var rest = text.slice(end); if (rest) frag.appendChild(document.createTextNode(rest.replace(/^\s+/, "")));
    tn.parentNode.replaceChild(frag, tn);
  }
  /* Put plain equals-sign equations on their own line too. Stop at prose
     connectors and punctuation; interactive controls retain their own layout. */
  function plainEquation(tn) {
    if (!tn.parentNode || !/=/.test(tn.nodeValue) || rxnSkip(tn) || tn.parentNode.closest?.(".frac-eq,.frac-nb")) return;
    var text = tn.nodeValue, toks = [], re = /[^\s=]+|=/g, m;
    while ((m = re.exec(text))) toks.push({s:m[0],i:m.index,e:m.index+m[0].length});
    var eq = toks.findIndex(function(t) { return t.s === '='; });
    if (eq < 1 || eq === toks.length - 1) return;
    var left = eq, right = eq;
    while (left > 0 && eq - left < 6) {
      var a = toks[left-1];
      if (STOP.has(bare(a.s)) || /[.,;:!?]$/.test(a.s)) break;
      left--;
    }
    while (right < toks.length - 1 && right - eq < 12) {
      var b = toks[right+1];
      if (STOP.has(bare(b.s))) break;
      right++;
      // A spaced colon between numbers is part of a ratio, not sentence punctuation.
      if (/[.,;:!?]$/.test(b.s) && !(b.s === ':' && /^\d/.test(toks[right+1]?.s || ''))) break;
    }
    if (left === eq || right === eq) return;
    var start=toks[left].i, end=toks[right].e, core=text.slice(start,end).replace(/[.,;:!?]+$/, '');
    if (!core.trim() || core.indexOf('=') < 0) return;
    /* Only lift out an equation that stands as its own clause. One inside a sentence stays there, or the sentence breaks in two. */
    var lead=text.slice(0,start), tail=text.slice(start+core.length);
    var inlineEl=function(n){return n && n.nodeType===1 && n.nodeName!=='BR' && /^inline/.test(getComputedStyle(n).display) && !/(^| )(frac-eq|rxn-eq)( |$)/.test(n.className);};
    if (!/(^|[.:;!?\n])\s*((then|so|use|and)\s+)?$/i.test(lead) || !/^\s*($|[.:;!?,\n])/.test(tail)) return;
    /* units-together.js may have moved this text into its own wrapper, so look past the wrapper for the neighbours.
       Without this, a sentence that was kept whole is broken up a moment after it appears. */
    var host=tn.parentNode.classList&&tn.parentNode.classList.contains('units-together-host')?tn.parentNode:null;
    var before=tn.previousSibling||(host&&host.previousSibling), after=tn.nextSibling||(host&&host.nextSibling);
    if ((!lead.trim() && inlineEl(before)) || (!tail.trim() && inlineEl(after))) return;
    /* An equation wrapped on its own, as when saved feedback is put back, is also judged against the whole
       sentence. This can only keep an equation in its sentence, never split one out. */
    var said=lead, rest2=tail;
    for (var w = tn.parentNode; w && /(^| )units-together(-host)?( |$)/.test(w.className); w = w.parentNode) {
      var sib;
      for (sib = w.previousSibling; sib && !(sib.nodeType === 1 && /(^| )(frac-eq|rxn-eq)( |$)/.test(sib.className)); sib = sib.previousSibling) said = sib.textContent + said;
      for (sib = w.nextSibling; sib && !(sib.nodeType === 1 && /(^| )(frac-eq|rxn-eq)( |$)/.test(sib.className)); sib = sib.nextSibling) rest2 = rest2 + sib.textContent;
    }
    if (!/(^|[.:;!?\n])\s*((then|so|use|and)\s+)?$/i.test(said) || !/^\s*($|[.:;!?,\n])/.test(rest2)) return;
    var frag=document.createDocumentFragment();
    if (start) frag.appendChild(document.createTextNode(text.slice(0,start)));
    var block=document.createElement('span');block.className='frac-eq';block.textContent=core;frag.appendChild(block);
    var rest=text.slice(end).replace(/^\s+/, '');if(rest)frag.appendChild(document.createTextNode(rest));
    tn.parentNode.replaceChild(frag,tn);
  }
  var NOAUTO = /^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|OPTION|CODE|PRE|SVG|TITLE|NOSCRIPT)$/;
  function autoSkip(n) {
    for (var p = n.parentNode; p && p.nodeType === 1; p = p.parentNode) {
      if (NOAUTO.test(p.nodeName.toUpperCase()) || (p.classList && p.classList.contains('frac')) || p.hasAttribute('data-no-frac') || p.isContentEditable) return true;
    }
    return false;
  }
  function autoOne(tn) {
    if (!tn.parentNode || !/[÷\/]/.test(tn.nodeValue)) return;
    if (tn.nodeValue.indexOf('÷') > -1 && tn.parentNode.closest && tn.parentNode.closest('svg')) { drawn(tn); return; }
    if (autoSkip(tn)) return;
    /* A division sign on its own, such as a tile in a question, is written in words. */
    if (/^\s*÷\s*$/.test(tn.nodeValue)) { tn.nodeValue = tn.nodeValue.replace('÷', 'divided by'); return; }
    var parts = allParts(tn.nodeValue);
    if (!parts) return;
    var f = document.createDocumentFragment();
    parts.forEach(function (p) {
      if (typeof p === 'string') f.appendChild(document.createTextNode(p));
      else f.appendChild(fraction(p.n, p.d));
    });
    f = equations(f, lined(tn)); pullPrev(f, tn); pullNext(f, tn);
    if (/flex|grid/.test(getComputedStyle(tn.parentNode).display)) { /* stay one flex/grid item */
      var run = document.createElement('span'); run.appendChild(f); f = run;
    }
    tn.parentNode.replaceChild(f, tn);
  }

  /* An equation that contains a fraction is kept in one piece: the spaces around "=" cannot break, and an equation longer
     than a few characters sits on its own line instead of running on inside a paragraph. */
  var HOLE = "\uE000", NODE = "\uE001", PH = /[\uE000\uE001]/;
  /* Some text shows its line breaks (white-space: pre-line). There, a new line starts a new clause. */
  function lined(node) { return node.nodeValue.indexOf("\n") > -1 && /^(pre|break-spaces)/.test(getComputedStyle(node.parentNode).whiteSpace); }
  function equations(frag, lines) {
    var kids = Array.prototype.slice.call(frag.childNodes), flat = "", holes = [];
    kids.forEach(function (k) {
      if (k.nodeType === 3) flat += k.nodeValue;
      else { flat += (k.nodeType === 1 && k.classList.contains("frac")) ? HOLE : NODE; holes.push(k); }
    });
    if (flat.indexOf(HOLE) < 0 || flat.indexOf("=") < 0) return frag;
    var cuts = [0], re = lines ? /(?<=[.;:])\s+|,\s+|[ \t]*\n/g : /(?<=[.;:])\s+|,\s+/g, m;
    while ((m = re.exec(flat))) cuts.push(m.index + m[0].length);
    cuts.push(flat.length);
    var out = document.createDocumentFragment(), hi = 0, changed = false;
    function emit(str, into) { /* text with holes -> nodes */
      str.split(/([\uE000\uE001])/).forEach(function (piece) {
        if (!piece) return;
        if (PH.test(piece)) into.appendChild(holes[hi++]); else into.appendChild(document.createTextNode(piece));
      });
    }
    for (var c = 0; c < cuts.length - 1; c++) {
      var seg = flat.slice(cuts[c], cuts[c + 1]);
      if (seg.indexOf("=") < 0 || seg.indexOf(HOLE) < 0) { emit(seg, out); continue; }
      /* find the equation inside the clause: words to the left of "=" up to a linking word, then numbers, symbols,
         fractions and units to the right */
      var toks = seg.split(/(\s+)/), words = [], k;
      for (k = 0; k < toks.length; k++) if (!/^\s+$/.test(toks[k]) && toks[k] !== "") words.push(k);
      var eqAt = -1;
      for (k = 0; k < words.length; k++) if (toks[words[k]].indexOf("=") > -1) { eqAt = k; break; }
      if (eqAt < 0) { emit(seg, out); continue; }
      var L = eqAt, R = eqAt, w;
      while (L > 0 && eqAt - L < 6) {
        w = toks[words[L - 1]];
        if (STOP.has(bare(w)) || /[.,;:]$/.test(w) || ARTICLES.has(bare(w)) && false) break;
        L--;
      }
      while (L < eqAt && ARTICLES.has(bare(toks[words[L]]))) L++;
      while (R < words.length - 1) {
        w = toks[words[R + 1]];
        if (w.indexOf(HOLE) > -1 || /^[=×+−÷·≈()%\d.,−-]/.test(w) || OPS.has(w) || unitish(w)) R++; else break;
        if (/[.,;:!?]$/.test(w) && w.indexOf(HOLE) < 0) break;
      }
      var startTok = words[L], endTok = words[R], i0 = 0, before, core, after;
      before = toks.slice(0, startTok).join(""); core = toks.slice(startTok, endTok + 1).join(""); after = toks.slice(endTok + 1).join("");
      var trail = core.match(/[.,;:!?]+$/); if (trail) { core = core.slice(0, -trail[0].length); after = trail[0] + after; }
      var nh = core.split(HOLE).length - 1;
      if (!nh) { emit(seg, out); continue; }
      var nodeLen = 0, ni = hi + (before.match(/[\uE000\uE001]/g) || []).length; (core.match(/[\uE000\uE001]/g) || []).forEach(function (ch, q) { if (ch === NODE) nodeLen += (holes[ni + q].textContent || "").length - 1; });
      var visible = core.replace(new RegExp(HOLE, "g"), "").length + nodeLen, holeLen = 0, pre = (before.match(/[\uE000\uE001]/g) || []).length, hhs = holes.slice(hi + pre).filter(function (h) { return h.classList && h.classList.contains("frac"); }).slice(0, nh);
      hhs.forEach(function (h) { var a2 = h.querySelectorAll("[aria-hidden]"); holeLen += Math.max(a2[0] ? a2[0].textContent.length : 0, a2[1] ? a2[1].textContent.length : 0); });
      emit(before, out);
      var eqi = core.indexOf("="), lastWord = core.slice(0, eqi).match(/\S+\s*$/), cutAt = lastWord ? lastWord.index : 0, name = core.slice(0, eqi).trim();
      /* A name of several words stays whole: an equation that needs two lines breaks before "=", never inside the name. */
      var whole = cutAt > 0 && name.length <= 26 && !PH.test(name); if (whole) cutAt = eqi;
      function nbSpan(txt) { var nb = document.createElement("span"); nb.className = (holeLen > 14 || visible + holeLen > 34) ? "frac-nb frac-wide" : "frac-nb"; emit(txt, nb); return nb; }
      /* Keep each equation on its own line, including short equations. */
      {
        var box = document.createElement("span"); box.className = "frac-eq";
        if (whole) { var nm = document.createElement("span"); nm.className = "frac-nb"; nm.textContent = name; box.appendChild(nm); box.appendChild(document.createTextNode(" ")); }
        else emit(core.slice(0, cutAt), box);
        box.appendChild(nbSpan(core.slice(cutAt)));
        var pm = after.match(/^[.,;:!?]+/); if (pm) after = after.slice(pm[0].length).replace(/^\s+/, "");
        out.appendChild(box);
      }
      emit(after, out);
      changed = true;
    }
    /* The equation is already on its own line, so the line break after it would leave an empty line. */
    if (lines) Array.prototype.forEach.call(out.querySelectorAll(".frac-eq"), function (b) {
      var x = b.nextSibling; if (x && x.nodeType === 3) x.nodeValue = x.nodeValue.replace(/^[ \t]*\n/, "");
    });
    return out;
  }
  /* What is left after an equation line can be a stray full stop, or a few words that finish the line
     ("times faster.", ": 1", "or 25%."). On a line of their own they read as a broken sentence, so the stop is
     dropped and the short ending joins the equation. A new sentence, or a longer one, is left where it is. */
  function tidyTail(box) {
    var at = box, bold = false; /* bold: the equation sits inside <b> or similar, so nothing is moved into it */
    while (!at.nextSibling && at.parentNode) {
      var up = at.parentNode, fmt = /^(B|STRONG|EM|I)$/.test(up.nodeName);
      if (!fmt && !up.classList.contains("units-together-host")) break;
      bold = bold || fmt; at = up;
    }
    var run = [], text = "", n = at.nextSibling, ends = true;
    while (n) {
      if (n.nodeType === 1 && !(n.classList.contains("units-together") || n.classList.contains("units-together-host"))) { ends = /^(BR|P|DIV|UL|OL|LI|TABLE)$/.test(n.nodeName); break; }
      if (n.nodeType === 3 && n.nodeValue.indexOf("\n") > -1 && /^(pre|break-spaces)/.test(getComputedStyle(n.parentNode).whiteSpace)) { ends = /^[ \t.,;]*\n/.test(n.nodeValue); break; }
      run.push(n); text += n.textContent; n = n.nextSibling;
    }
    if (!run.length) return;
    var first = run[0];
    while (first.nodeType === 1 && first.firstChild) first = first.firstChild;
    var stop = first.nodeType === 3 && first.nodeValue.match(/^\s*(?:[.,;]|:(?!\s*\d))(?=\s|$)\s*/); /* ": 1" is a ratio and stays */
    if (stop) { first.nodeValue = first.nodeValue.slice(stop[0].length); text = text.slice(stop[0].length); }
    var tail = text.trim();
    if (bold || !ends || !tail || tail.length > 24 || tail.split(/\s+/).length > 4 || /[=→⇌]|[.!?]\s/.test(tail) || !/^([a-z(%°Ω]|:\s*\d)/.test(tail) || /^(and|or|so|then|but)\.?$/.test(tail)) return;
    var last = run[run.length - 1];
    while (last.nodeType === 1 && last.lastChild) last = last.lastChild;
    if (last.nodeType === 3) last.nodeValue = last.nodeValue.replace(/[.,;]\s*$/, ""); /* equation lines carry no closing stop */
    box.appendChild(document.createTextNode(" "));
    run.forEach(function (node) { box.appendChild(node); });
  }
  function tidy(root) {
    var el = root.nodeType === 1 ? root : root.parentNode;
    if (!el || !el.querySelectorAll) return;
    if (el.classList.contains("units-together-host")) el = el.parentNode;
    Array.prototype.forEach.call(el.querySelectorAll(".frac-eq"), tidyTail);
  }
  /* AQA writes some quantity symbols with a subscript: E_p, E_k, E_e, and V_p, I_s, n_p for transformers. Lesson text
     holds them as plain letters ("Ep"), so the subscript is added here, after the equation layout is done. "Ee" is also
     a genotype and "Is" is a word, so those two only change where an equation shows that they are symbols. */
  var ENERGY = /(?<![A-Za-z])(E[pk](?![A-Za-z])|Ee(?=\s*=))/g;
  var COIL = /(?<![A-Za-z])((?:[VInN][ps]){1,2})(?![A-Za-z])/g;
  function subscriptOne(tn) {
    var text = tn.nodeValue, parent = tn.parentNode, hits = [], m;
    if (!parent || !/E[pke]|[VInN][ps]/.test(text) || parent.closest('svg,sub,script,style,textarea,select,[contenteditable="true"]')) return;
    ENERGY.lastIndex = 0;
    while ((m = ENERGY.exec(text))) hits.push({ i: m.index, s: m[0] });
    if (/(?<![A-Za-z])(?:[Vn][ps]|VpIp|VsIs)(?![A-Za-z])/.test(text)) {
      COIL.lastIndex = 0;
      while ((m = COIL.exec(text))) {
        if (m[0] === 'Is' && !/[×÷=⟦|]\s*$/.test(text.slice(0, m.index)) && !/^\s*[×÷=|⟧]/.test(text.slice(m.index + 2))) continue;
        hits.push({ i: m.index, s: m[0] });
      }
    }
    if (!hits.length) return;
    hits.sort(function (a, b) { return a.i - b.i; });
    var frag = document.createDocumentFragment(), at = 0;
    hits.forEach(function (h) {
      frag.appendChild(document.createTextNode(text.slice(at, h.i)));
      for (var q = 0; q < h.s.length; q += 2) {
        frag.appendChild(document.createTextNode(h.s[q]));
        var sub = document.createElement('sub');
        sub.textContent = h.s[q + 1];
        frag.appendChild(sub);
      }
      at = h.i + h.s.length;
    });
    frag.appendChild(document.createTextNode(text.slice(at)));
    if (/flex|grid/.test(getComputedStyle(parent).display)) { var run = document.createElement('span'); run.appendChild(frag); frag = run; }
    parent.replaceChild(frag, tn);
  }
  function subscripts(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), hits = [], n;
    while ((n = walker.nextNode())) if (/E[pke]|[VInN][ps]/.test(n.nodeValue)) hits.push(n);
    hits.forEach(subscriptOne);
  }
  function scan(root) {
    if (!root || root.nodeType === 8) return;
    if (root.nodeType === 3) {
      if (root.nodeValue.indexOf('⟦') > -1 && root.parentNode && !SKIP.test(root.parentNode.nodeName)) convert(root);
      else { autoOne(root); rxnOne(root); plainEquation(root); if (root.parentNode) subscriptOne(root); }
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
    var rxnHits = []; walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    while ((n = walker.nextNode())) if (/[→⇌]/.test(n.nodeValue)) rxnHits.push(n);
    rxnHits.forEach(rxnOne);
    var equationHits = []; walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    while ((n = walker.nextNode())) if (/=/.test(n.nodeValue)) equationHits.push(n);
    equationHits.forEach(plainEquation);
    subscripts(root);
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
    '.frac>span:last-child{padding-top:.05em}',
    '.frac-eq{display:block;margin:.45em 0;max-width:100%}',
    '.frac-nb{white-space:nowrap}',
    '.rxn-eq{display:block;margin:.45em 0;max-width:100%}',
    '.rxn-nb{white-space:nowrap}',
    '.frac-eq .frac>span{align-self:stretch;padding-left:.9em;padding-right:.9em}',
    '.frac-nb.frac-wide{white-space:normal}'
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
    scan(document.body); tidy(document.body);
    new MutationObserver(function (records) {
      records.forEach(function (r) {
        if (r.type === 'characterData') scan(r.target);
        r.addedNodes.forEach(scan);
        if (r.target.isConnected) tidy(r.target);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { convert: convertDivSign, allParts: allParts }; /* for scripts/check-fractions.mjs */
  if (typeof document === 'undefined') return;
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
