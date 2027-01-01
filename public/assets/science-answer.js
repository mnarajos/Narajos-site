// The answer box supplies the unit for a bare number. If a pupil also types
// a unit, keep its dimensions and its prefix when comparing the quantities.
(function (root) {
  "use strict";
  const units = new Map();
  function unitKey(text) {
    return text.normalize("NFKC").replace(/[−–]/g,"-").replace(/μ/g,"µ")
      .replace(/\bper\b/gi,"/").replace(/[·⋅^\s]/g,"").trim();
  }
  function register(dimension, definitions) {
    for (const [factor, names] of definitions) {
      for (const name of names.split("|")) units.set(unitKey(name), {dimension, factor});
    }
  }
  register("length", [[1,"m|metres|meters|metre|meter"],[0.01,"cm|centimetres|centimeters"],[0.001,"mm|millimetres|millimeters"],[1e-6,"µm|um|micrometres|micrometers"],[1e-9,"nm|nanometres|nanometers"],[1000,"km|kilometres|kilometers"]]);
  register("area", [[1,"m²"],[1e-4,"cm²"],[1e-6,"mm²"]]);
  register("volume", [[1,"L|l|litre|litres|liter|liters|dm³"],[0.001,"mL|ml|cm³"],[1e-6,"µL|µl|mm³"],[1000,"m³"]]);
  register("mass", [[1,"g|gram|grams"],[1000,"kg|kilograms"],[0.001,"mg|milligrams"]]);
  register("time", [[1,"s|sec|second|seconds"],[0.001,"ms|milliseconds"],[60,"min|minute|minutes"],[3600,"h|hr|hour|hours"],[86400,"d|day|days"]]);
  register("energy", [[1,"J|joule|joules"],[1000,"kJ|kilojoules"],[1e6,"MJ|megajoules"],[0.001,"mJ|millijoules"]]);
  register("power", [[1,"W|watt|watts"],[1000,"kW|kilowatts"],[1e6,"MW|megawatts"],[0.001,"mW|milliwatts"]]);
  register("frequency", [[1,"Hz|hertz"],[1000,"kHz"],[1e6,"MHz"],[1e14,"× 10¹⁴ Hz"]]);
  register("speed", [[1,"m/s|m s⁻¹"],[0.001,"mm/s|mm s⁻¹"]]);
  register("acceleration", [[1,"m/s²|m s⁻²"]]);
  register("mass concentration", [[1,"g/dm³|g dm⁻³|g/L|g L⁻¹|mg/mL|mg mL⁻¹"],[1000,"g/cm³|g cm⁻³|g/mL"],[0.001,"mg/L|mg/dm³|mg dm⁻³"]]);
  register("amount concentration", [[1,"mol/dm³|mol dm⁻³|mol/L|mol L⁻¹"],[0.001,"mmol/dm³|mmol dm⁻³|mmol/L|mmol L⁻¹"]]);
  register("volume rate", [[1,"L/min|L min⁻¹|dm³/min|dm³ min⁻¹"],[0.001,"mL/min|cm³/min|cm³ min⁻¹"],[0.06,"cm³/s|cm³ s⁻¹|mL/s"],[1e-6,"mm³/min|mm³ min⁻¹"]]);
  register("reciprocal time", [[1,"s⁻¹|/s|1/s|per second"],[1/60,"min⁻¹|/min"],[1/3600,"h⁻¹|/h"]]);
  register("heart rate", [[1,"beats per minute|beats/min|beats min⁻¹|bpm"]]);
  register("pressure", [[1,"Pa|pascals"],[1000,"kPa|kilopascals"]]);
  register("temperature", [[1,"°C|degrees Celsius|degrees C"]]);
  register("percentage", [[1,"%|per cent|percent"]]);
  register("magnification", [[1,"×|x|times|times (×)|× (times)"]]);

  const unsigned = "(?:[0-9]+(?:[.,][0-9]*)?|[.,][0-9]+)";
  const scalar = new RegExp("^([+-]?"+unsigned+")(?:(?:[eE]|\\s*[×x*]\\s*10\\s*\\^?)\\s*([+-]?\\d+))?");
  function parse(raw, expectedUnit = "", question = "") {
    const invalid = {value:NaN, message:"Enter one number" + (expectedUnit ? " in "+expectedUnit : "") + "."};
    const expected = unitKey(expectedUnit);
    const magnification = (units.get(expected)?.dimension === "magnification" && /magnification/i.test(question)) || (!expected && /(?:what is|calculate|find|determine|work out|give) (?:the )?magnification/i.test(question));
    const dimensionlessRatio = units.get(expected)?.dimension === "magnification" && !magnification;
    let text = String(raw).trim().replace(/[−–]/g,"-")
      .replace(/([×x*]\s*10)\s*([⁻⁺⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_,base,exp)=>base+"^"+exp.normalize("NFKC").replace(/−/g,"-"));
    if (/uncertainty/i.test(question)) text = text.replace(/^(?:±|\+\/-)\s*/,"");
    if (magnification || dimensionlessRatio) text = text.replace(/^[×x]\s*/,"");
    // UK grouping. An isolated comma followed by one or two digits is decimal.
    text = text.replace(/^([+-]?[1-9]\d{0,2}(?:,\d{3})+)(?![\d,])/, m=>m.replaceAll(",",""))
      .replace(/^([+-]?\d{1,3}(?:[ \u2009\u202f]\d{3})+)(?!\d)/, m=>m.replace(/\s/g,""));
    const match = scalar.exec(text);
    if (!match) return invalid;
    let value = Number(match[1].replace(",",".")) * 10 ** Number(match[2] || 0);
    let tail = text.slice(match[0].length).trim();
    const fraction = /^([/:])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))(?![\d.])/.exec(tail);
    if (fraction) {
      if (fraction[1] === ":" && expected && expected !== ":1" || !Number(fraction[2])) return invalid;
      value /= Number(fraction[2]);
      tail = tail.slice(fraction[0].length).trim();
    }
    if ((magnification || dimensionlessRatio) && /^[×x]$/.test(tail)) tail = "";
    if (tail) {
      const actual = unitKey(tail);
      if (!actual || actual !== expected) {
        const from = units.get(actual), to = units.get(expected);
        if (expected === "percentagepoints" && from?.dimension === "percentage")
          return {value:NaN,incompatibleUnit:true,message:"Enter a number in percentage points, without a % sign."};
        if (!from || !to || from.dimension !== to.dimension)
          return {value:NaN,incompatibleUnit:true,message:magnification ? "Magnification has no units. Type the number." : dimensionlessRatio ? "This ratio has no units. Type the number." : expectedUnit ? "Check the unit. This answer is measured in "+expectedUnit+"." : "Enter a value without a unit for this quantity."};
        if (from.factor !== to.factor)
          return {value:NaN,incompatibleUnit:true,message:"The unit given is "+expectedUnit+". Convert your answer to that unit and type the number."};
      }
    }
    return Number.isFinite(value) ? {value} : invalid;
  }

  function quantityInfo(unit = "", question = "") {
    const key = unitKey(unit), dimension = units.get(key)?.dimension;
    if ((dimension === "magnification" && /magnification/i.test(question)) || (!key && /(?:what is|calculate|find|determine|work out|give) (?:the )?magnification/i.test(question)))
      return {prefix:"", unit:"", notation:"times (×)", hint:"Magnification has no units. Type the number."};
    if (dimension === "magnification") return {prefix:"", unit:"", hint:"This ratio has no units. Type the number."};
    if (!key && /(?:calculate|find|what is|determine|give).{0,35}\bRf\b/i.test(question)) return {prefix:"",unit:"",hint:"Rf has no units. Type the number."};
    if (!key && /(?:calculate|find|what is|determine|give).{0,35}\bmitotic index\b/i.test(question)) return {prefix:"",unit:"",hint:"Mitotic index has no units. Type the number."};
    if (/^(?:ratio|frequency|proportion|index|r[fF]|:1)$/.test(key))
      return {prefix:"", unit:"", hint:(key === "Rf" ? "Rf" : key.charAt(0).toUpperCase() + key.slice(1)) + " has no units. Type the number."};
    const count = /^(?:cells|bacteria|chromosomes|plants|molecules|flies|copies|codons|bivalents|generations|amino acids|combinations|pups|snails|bases)$/.test(key);
    return {prefix:"", unit:unit || "", hint:unit && !count ? "Type the number. The unit is given." : "Type the number."};
  }

  // Explicit rounding instructions take priority over a broad default tolerance.
  function matches(value, key, tolerance, question = "", unit = "") {
    if (!Number.isFinite(value)) return false;
    const precision = question.match(/(?:to|rounded to)\s+(\d+)\s+(decimal places?|significant figures?)/i);
    if (precision) {
      const digits=Number(precision[1]);
      const rounded=Number(precision[2].startsWith("decimal") ? key.toFixed(digits) : key.toPrecision(digits));
      return Math.abs(value-rounded) <= 8*Number.EPSILON*Math.max(Math.abs(rounded),Number.MIN_VALUE);
    }
    if (Number.isInteger(key) && /^(?:cells|bacteria|chromosomes|plants|molecules|flies|copies|codons|bivalents|generations|amino acids|combinations|pups|snails|bases)$/.test(unit)) return value === key;
    return Math.abs(value-key) <= (tolerance ?? Math.max(1e-9,Math.abs(key)*0.005)) + 4*Number.EPSILON*Math.abs(key);
  }
  function shellsMatch(raw, answer) {
    const shells = text => text.trim().split(/\s*[,.;]\s*|\s+/);
    const given=shells(raw), key=shells(answer);
    return given.length===key.length && given.every((n,i)=>/^\d+$/.test(n) && Number(n)===Number(key[i]));
  }
  // Keep each original alongside its revision while the lesson is open in this browser tab.
  function bindWrittenDraft(prompt, input) {
    const key = "narajos-lesson-writing-v1:" + location.pathname + location.hash;
    function stored() {
      try { return JSON.parse(sessionStorage.getItem(key)) || {}; } catch { return {}; }
    }
    const draft = stored()[prompt] || {};
    function save() {
      try { sessionStorage.setItem(key, JSON.stringify({...stored(), [prompt]:draft})); } catch {}
    }
    input.value = draft.original || "";
    input.readOnly = Boolean(draft.compared);
    input.oninput = () => { draft.original = input.value; save(); };
    return function compare(panel) {
      draft.original = input.value;
      draft.compared = true;
      const label = document.createElement("label"), revision = document.createElement("textarea");
      label.textContent = "Improve your answer (optional)";
      label.htmlFor = revision.id = "short-revision";
      revision.rows = 4;
      revision.value = draft.revision ?? draft.original;
      revision.oninput = () => { draft.revision = revision.value; save(); };
      panel.append(label, revision);
      const points = [...panel.querySelectorAll('input[name="mk"]')];
      for (const point of points) {
        point.checked = (draft.points || []).includes(point.value);
        point.onchange = () => { draft.points = points.filter(p => p.checked).map(p => p.value); save(); };
      }
      save();
    };
  }

  function finishWrittenDrafts() {
    try { sessionStorage.removeItem("narajos-lesson-writing-v1:" + location.pathname + location.hash); } catch {}
  }

  function recordLessonAnswer(lesson, item, outcome) {
    const first = lesson.first.get(item);
    if (first === undefined) lesson.first.set(item, outcome);
    if (outcome === "self-reviewed") (lesson.selfReviews ||= new Set()).add(item);
    if (outcome === "corrected") (lesson.corrections ||= new Set()).add(item);
  }

  function lessonEvidence(lesson) {
    let checked = 0, independent = 0, supported = 0, revealed = 0;
    for (const [item, outcome] of lesson.first) {
      if (item.t !== "short" && outcome !== "self-reviewed") checked++;
      if (outcome === "independent") independent++;
      if (outcome === "supported") supported++;
      if (outcome === "revealed") revealed++;
    }
    return {checked, independent, supported, revealed, reviewed:lesson.selfReviews?.size || 0,
      corrected:lesson.corrections?.size || 0, percent:checked ? Math.round(100*independent/checked) : 0};
  }

  function evidenceNote(result) {
    const parts = [];
    if (result.revealed) parts.push("Answers revealed: " + result.revealed);
    if (result.reviewed) parts.push("Written responses self-reviewed: " + result.reviewed);
    return parts.join(" · ");
  }

  root.NarajosAssessment = {parse,quantityInfo,matches,shellsMatch,bindWrittenDraft,finishWrittenDrafts,recordLessonAnswer,lessonEvidence,evidenceNote};
})(globalThis);
