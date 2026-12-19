/* Shows clearly delimited written division ("A ÷ B") as a stacked fraction.
   Ambiguous prose operands stay inline rather than changing their grouping.
   Runs on the finished page text, so it covers static text and text a script writes later
   (hints, feedback, lesson steps, Revise questions). The ÷ stays in the page text for
   screen readers, copying and searching; only the look changes. */
(function (root) {
  "use strict";
  var STOP = new Set(("and or so then but because if when to is are was were gives give means mean would will can could " +
    "which that from for with using use divide divided dividing equals equal as than not get gets find calculate " +
    "calculating work answer rearrange rearranged so, then,").split(" "));
  var ARTICLES = new Set(["the", "a", "an"]);
  var OPS = new Set(["=", "+", "−", "-", "≈", "<", ">", "≤", "≥", "→", "÷", "×", "·", "*"]);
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
      if (s === "×" || s === "*") { /* include "× operand" in the numerator */
        var p = prevW(t, j); if (p < floor || p < 0 || stopper(t[p].s)) return null;
        j = p; words++; if (words > LEFT_MAX) return null; start = j; continue;
      }
      // These can belong to the operand itself ("work done", "energy or work").
      // Do not turn only the last word into a numerator when the phrase is ambiguous.
      if (bare(s) === "work" || bare(s) === "or") return null;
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
    var from = j, trail = "";
    for (;;) {
      var s = t[j].s;
      if (!first && (stopper(s) || s === "×" || s === "*" || /^[(]/.test(s) && false)) break;
      if (first && (stopper(s) || s === "×" || s === "*")) return null;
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
  function convert(text) {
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
    var a = convert(text), base = a || [text], out = [], did = !!a;
    base.forEach(function (p) {
      if (typeof p !== "string") { out.push(p); return; }
      var q = convertSlash(p);
      if (q) { did = true; out = out.concat(q); } else out.push(p);
    });
    return did ? out : null;
  }
  var api = { convert: convert, convertSlash: convertSlash, allParts: allParts };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }
  if (typeof document === "undefined") return;

  var SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|OPTION|CODE|PRE|SVG|TITLE|NOSCRIPT)$/;
  function skipNode(n) {
    for (var p = n.parentNode; p && p.nodeType === 1; p = p.parentNode) {
      if (SKIP.test(p.nodeName.toUpperCase()) || p.classList && (p.classList.contains("frac") || p.hasAttribute("data-no-frac")) ||
          p.isContentEditable) return true;
    }
    return false;
  }
  function render(tn) {
    if (!tn.parentNode) return;
    var parts = allParts(tn.nodeValue);
    if (!parts) return;
    var f = document.createDocumentFragment();
    parts.forEach(function (p) {
      if (typeof p === "string") { f.appendChild(document.createTextNode(p)); return; }
      var w = document.createElement("span"); w.className = "frac";
      var a = document.createElement("span"); a.className = "frac-n"; a.textContent = p.n;
      var s = document.createElement("span"); s.className = "frac-sr"; s.textContent = p.slash ? "/" : " ÷ ";
      var b = document.createElement("span"); b.className = "frac-d"; b.textContent = p.d;
      w.appendChild(a); w.appendChild(s); w.appendChild(b); f.appendChild(w);
    });
    var pd = root.getComputedStyle(tn.parentNode).display;
    if (/flex|grid/.test(pd)) { /* keep one flex/grid item, so the layout and the text order do not change */
      var run = document.createElement("span"); run.className = "frac-run"; run.appendChild(f); f = run;
    }
    tn.parentNode.replaceChild(f, tn);
  }
  function scan(node) {
    if (!node) return;
    if (node.nodeType === 3) { if (/[÷\/]/.test(node.nodeValue) && !skipNode(node)) render(node); return; }
    if (node.nodeType !== 1 && node.nodeType !== 11) return;
    var w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, null), list = [], n;
    while ((n = w.nextNode())) if (/[÷\/]/.test(n.nodeValue)) list.push(n);
    list.forEach(function (x) { if (x.parentNode && !skipNode(x)) render(x); });
  }

  function addStyle() {
    var st = document.createElement("style");
    st.textContent = ".frac{display:inline-block;width:min-content;vertical-align:middle;text-align:center;margin:0 .15em;line-height:1.25;white-space:normal}" +
      ".frac-n,.frac-d{display:inline-block;min-width:100%;box-sizing:border-box;padding:0 .25em;white-space:nowrap;vertical-align:top}" +
      ".frac-n{border-bottom:1.5px solid currentColor}" +
      ".frac.frac-wrap{display:inline-flex;flex-direction:column;width:auto;max-width:100%}.frac-wrap .frac-n,.frac-wrap .frac-d{white-space:normal;overflow-wrap:anywhere;min-width:0}" +
      ".frac-sr{display:inline-block;width:0;height:0;overflow:hidden;vertical-align:top;white-space:pre}";
    document.head.appendChild(st);
  }
  /* A fraction wider than its line (very narrow screen, or enlarged text) wraps inside itself instead of widening the page. */
  function fit() {
    document.querySelectorAll(".frac").forEach(function (f) {
      f.classList.remove("frac-wrap");
      var box = f.parentElement;
      while (box && box !== document.body && root.getComputedStyle(box).display.indexOf("inline") === 0) box = box.parentElement;
      if (!box) return;
      var r = f.getBoundingClientRect(), c = box.getBoundingClientRect();
      if (r.width > 0 && r.right > c.right + 1) f.classList.add("frac-wrap");
    });
  }
  var fitSoon = 0;
  function scheduleFit() { if (fitSoon) return; fitSoon = 1; (root.requestAnimationFrame || setTimeout)(function () { fitSoon = 0; fit(); }); }
  var queue = [], pending = false;
  function flush() { pending = false; var q = queue; queue = []; q.forEach(scan); scheduleFit(); }
  function start() {
    addStyle();
    scan(document.body); scheduleFit(); root.addEventListener("resize", scheduleFit);
    if (root.ResizeObserver) new root.ResizeObserver(scheduleFit).observe(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === "characterData") queue.push(m.target);
        else m.addedNodes.forEach(function (n) { queue.push(n); });
      });
      if (queue.length) flush();
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})(typeof window !== "undefined" ? window : globalThis);
