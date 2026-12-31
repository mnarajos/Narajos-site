/* Display permutations only: never mutate an authored bank or its answer indices. */
(function (root) {
  "use strict";
  const units = {
    m: ["length", 1], cm: ["length", .01], mm: ["length", .001],
    "µm": ["length", 1e-6], nm: ["length", 1e-9], km: ["length", 1000],
    g: ["mass", 1], kg: ["mass", 1000], mg: ["mass", .001],
    s: ["time", 1], min: ["time", 60], h: ["time", 3600]
  };
  const supers = {"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁻":"-","⁺":"+"};
  function text(value) {
    var source = String(value).trim();
    // Match only the maintained two-part fraction component, never concatenate its operands.
    var fraction = source.match(/^<span\b(?=[^>]*\bclass=["'][^"']*\bfrac\b[^"']*["'])[^>]*>\s*<span\b[^>]*>([^<>]+)<\/span>\s*<span\b[^>]*>([^<>]+)<\/span>\s*<\/span>$/i);
    if (fraction) source = fraction[1] + "/" + fraction[2];
    else if (/\bclass=["'][^"']*\bfrac\b/.test(source)) return source;
    source = source.replace(/^\u27e6([^|\u27e7]+)\|([^\u27e7]+)\u27e7/, "$1/$2");
    return source.replace(/<sup>(.*?)<\/sup>/gi, "^$1")
      .replace(/<[^>]*>/g, "").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, s => "^" + [...s].map(c => supers[c]).join(""))
      .replace(/−/g, "-").replace(/μ/g, "µ").trim();
  }
  function quantity(value) {
    let s = text(value).replace(/,(?=\d{3}(?:\D|$))/g, "");
    s = s.replace(/^([+-]?\d{1,3}(?:[ \u2009\u202f]\d{3})+)(?!\d)/, group => group.replace(/\s/g, ""));
    const power = s.match(/^(\d+(?:\.\d+)?)\^([+-]?\d+)$/);
    if (power) {
      const n = Number(power[1]) ** Number(power[2]);
      return Number.isFinite(n) ? {n,unit:""} : null;
    }
    const words = {zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,first:1,second:2,third:3,fourth:4,fifth:5,final:99,last:99};
    if (Object.hasOwn(words, s.toLowerCase())) return {n:words[s.toLowerCase()],unit:"word"};
    const magnification = s.match(/^[×x]\s*(\d+(?:\.\d+)?)$/);
    if (magnification) return {n:Number(magnification[1]),unit:"magnification"};
    const labelled = s.match(/^(stage|day|week|year)\s+(\d+)$/i);
    if (labelled) return {n:Number(labelled[2]),unit:labelled[1].toLowerCase()};
    // Full-string match: a number in a qualified sentence is not a quantity.
    const m = s.match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))(?:\s*\/\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))|\s*[×x]\s*10\^([+-]?\d+)|[eE]([+-]?\d+))?\s*([%A-Za-zµ°]+(?:\^[+-]?\d+)?)?$/);
    if (!m) return null;
    let n = Number(m[1]);
    if (m[2]) n /= Number(m[2]);
    if (m[3] || m[4]) n *= 10 ** Number(m[3] || m[4]);
    const unit = m[5] || "";
    const conversion = units[unit];
    if (conversion) n *= conversion[1];
    return Number.isFinite(n) ? { n, unit: conversion ? conversion[0] : unit } : null;
  }
  // Catch-all options read last: "Both ...", "Neither ...", "None of them", "All of the above".
  const tail = value => /^(?:both|neither)\b|^(?:all|none) of (?:the above|them|these)[.!]?$/i.test(text(value));
  // Labels keep their order: A, B, C; Enzyme A, Enzyme B; Cell X, Cell Y.
  const label = value => text(value).match(/^((?:the )?[a-z]+ )?([A-Z])[.!]?$/i);
  function natural(options) {
    const phases = ["interphase", "prophase", "metaphase", "anaphase", "telophase", "cytokinesis"];
    const stageKeys = options.map(o => text(o).toLowerCase());
    if (stageKeys.length > 1 && stageKeys.every(k => phases.includes(k)))
      return options.map((_, i) => i).sort((a, b) => phases.indexOf(stageKeys[a]) - phases.indexOf(stageKeys[b]));
    const indices = options.map((_, i) => i).filter(i => !tail(options[i]));
    const values = indices.map(i => quantity(options[i]));
    const labels = indices.map(i => label(options[i]));
    if (labels.length > 1 && labels.every(m => m && m[2] === m[2].toUpperCase() && (m[1] || "") === (labels[0][1] || "")))
      return indices.slice().sort((a, b) => labels[indices.indexOf(a)][2] < labels[indices.indexOf(b)][2] ? -1 : 1).concat(options.map((_, i) => i).filter(i => tail(options[i])));
    if (values.length < 2 || values.some(v => !v) || values.some(v => v.unit !== values[0].unit)) return null;
    return indices.slice().sort((a, b) => values[indices.indexOf(a)].n - values[indices.indexOf(b)].n || a - b).concat(options.map((_, i) => i).filter(i => tail(options[i])));
  }
  function order(options, fallback) {
    const indices = natural(options) || (fallback ? fallback() : options.map((_, i) => i));
    return indices.filter(i => !tail(options[i])).concat(indices.filter(i => tail(options[i])));
  }
  // A question-keyed permutation is repeatable on reload, independent of the answer key.
  function stable(options, key) {
    let seed = 2166136261;
    for (const c of String(key) + "\u0000" + options.map(text).join("\u0000")) seed = Math.imul(seed ^ c.codePointAt(0), 16777619) >>> 0;
    return order(options, () => {
      const indices = options.map((_, i) => i);
      for (let i = indices.length - 1; i > 0; i--) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        const j = Math.floor(seed / 4294967296 * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }
      return indices;
    });
  }
  root.NarajosOptionOrder = { natural, order, stable };
})(globalThis);
