import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

export function checkALevelStatistics() {
  const html = readFileSync(new URL("../public/alevel/index.html", import.meta.url), "utf8");
  assert.doesNotMatch(html, /accept the null hypothesis|null hypothesis is accepted|overlap means the difference is not significant/i);
  const statsLesson = html.slice(html.indexOf('{id:"stats",title:"Statistical tests'), html.indexOf('{id:"bstats",title:'));
  const written = [...statsLesson.matchAll(/\{"t":"short","tier":"H","noAnswerHints":true,"nomnem":true,"q":"([^"\n]+)","marks":(\[[^\n]+?\])(?:,"criticalValues":\[[^\n]+?\])?\}/g)];
  assert.equal(written.length, 7);
  for (const [, prompt, criteria] of written) {
    assert(prompt.length > 40);
    assert(JSON.parse(criteria).length >= 1);
  }
  for (const [index, categories, statistic, rejected] of [[3, 4, 9.1, true], [4, 3, 5.1, false]]) {
    const task = JSON.parse(written[index][0]);
    const df = categories - 1;
    const critical = task.criticalValues.find(row => row[0] === df)[1];
    assert.equal(statistic > critical, rejected);
    if (index === 3) {
      const onePercent = task.criticalValues.find(row => row[0] === df)[2];
      assert(statistic < onePercent);
      assert(task.marks.join(" ").includes("0.01 < P < 0.05"));
    }
    assert(task.q.includes(String(statistic)));
    assert(task.marks.join(" ").includes(String(critical)));
    assert.match(task.marks.join(" "), rejected ? /is rejected/ : /not rejected/);
  }
  assert(html.includes('q.t==="short"&&!q.noAnswerHints'));
  const generators = html.slice(html.indexOf("GEN.pval=function"), html.indexOf("GEN.chi=function"));
  assert(generators.includes("GEN.sdbar=function"));
  let seed = 18;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
  const GEN = {};
  runInNewContext(generators, {
    GEN, Math: { random },
    pick: values => values[Math.floor(random() * values.length)],
    ri: (min, max) => min + Math.floor(random() * (max - min + 1)),
    r6: x => Number(x.toFixed(6)),
    numQ: (q, a, unit, why) => ({ t: "num", q, a, unit, why }),
  });
  // The two middle classes of a dihybrid cross each account for 3/16.
  // Check the phenotype actually named in the generated question.
  const ratioSource = html.slice(html.indexOf("GEN.gratio0=function"), html.indexOf("/* Genetic ratios and probabilities"));
  for (const [index, trait, count] of [
    [0, "both dominant characteristics", 9],
    [1, "the dominant A characteristic and the recessive B characteristic", 3],
    [2, "both recessive characteristics", 1]
  ]) {
    runInNewContext(ratioSource, {GEN, ri: () => 10, pick: rows => rows[index], numQ: (q,a) => ({q,a})});
    const question = GEN.gratio0(true);
    assert(question.q.endsWith("show " + trait + "?"));
    assert.equal(question.a, 160 * count / 16);
  }
  const seen = new Set();
  let sawBoundary = false;
  for (let i = 0; i < 500; i++) {
    const test = GEN.pval(i % 2 === 0);
    const chi = test.q.match(/gives ([\d.]+)\. Its upper critical value .* is ([\d.]+)\./);
    const significant = chi ? +chi[1] > +chi[2] : +test.q.match(/P = ([\d.]+)\./)[1] <= 0.05;
    if (!chi && test.q.includes("P = 0.05.")) { sawBoundary = true; assert.match(test.why, /equal to/); }
    assert.match(test.opts[test.a], significant ? /^Reject/ : /^There is insufficient evidence/);
    if (!significant) assert.match(test.why, /does not establish that the null hypothesis is true/);
    assert.equal(test.fb.length, test.opts.length);
    seen.add((chi ? "chi" : "p") + significant);
    const bars = GEN.sdbar(i % 2 === 0);
    const sets = Array.from(bars.q.matchAll(/(\d+)[^\d±]* ± (\d+)/g), match => [+match[1], +match[2]]);
    assert(sets.length);
    if (bars.t === "num") {
      assert.equal(bars.a, sets[0][0] + (/upper end/.test(bars.q) ? 1 : -1) * sets[0][1]);
      assert(!bars.slip.includes(bars.a));
      seen.add("endpoint");
    } else {
      assert.equal(bars.fb.length, bars.opts.length);
      assert.equal(new Set(bars.opts).size, bars.opts.length);
      const overlap = sets[0][0] + sets[0][1] >= sets[1][0] - sets[1][1];
      if (/Compare the two ranges/.test(bars.q)) {
        assert.equal(bars.opts[bars.a], overlap ? "The ranges overlap" : "The ranges do not overlap");
        seen.add("overlap" + overlap);
      } else {
        assert.match(bars.opts[bars.a], /spread of observations/);
        assert.match(bars.why, /more information than the displayed SD ranges/);
        seen.add("inference");
      }
    }
  }
  assert.equal(seen.size, 8);
  assert(sawBoundary, "P equal to the significance threshold is exercised");
  // Exercise every authored Hardy–Weinberg value and both question types at each level.
  const hwVariants = new Set();
  for (let i = 0; i < 500; i++) {
    const question = GEN.hw(i % 2 === 0);
    assert.match(question.q, /two-allele locus.*Hardy–Weinberg equilibrium/i);
    const allele = question.q.match(/allele \(([pq])\) is ([\d.]+)\. Calculate/);
    const phenotype = question.q.match(/(\d+)% showing the recessive phenotype are the aa homozygotes/);
    assert(allele || phenotype, "Identify the numerical datum and what was counted");
    const q = allele ? (allele[1] === "q" ? Number(allele[2]) : 1 - Number(allele[2])) : Math.sqrt(Number(phenotype[1]) / 100);
    const p = 1 - q;
    let expected;
    if (question.q.includes("percentage of the population")) expected = 100 * 2 * p * q;
    else if (question.q.includes("frequency of heterozygotes")) expected = 2 * p * q;
    else if (question.q.includes("frequency of homozygous recessive individuals")) expected = q * q;
    else {
      assert.match(question.q, /Calculate the frequency of the dominant allele/);
      expected = p;
    }
    assert.equal(question.a, Number(expected.toFixed(6)));
    hwVariants.add(question.q);
  }
  assert.equal(hwVariants.size, 24);
  for (const line of html.split("\n").filter(line => /"aqa":"(?:sd|p)"/.test(line) && /^\s+\{"t"/.test(line))) {
    const q = JSON.parse(line.trim().replace(/,$/, ""));
    if (q.opts) assert(q.opts[q.a], q.q);
    if (q.t === "sort") assert(q.items.every(([, answer]) => q.cats[answer]), q.q);
    if (q.t === "two") assert(q.opts2[q.a2], q.q);
    if (q.fb) assert.equal(q.opts.length, q.fb.length, q.q);
  }
  console.log("A-level statistics: generated inference questions, all 24 Hardy–Weinberg variants and fixed keys verified.");
}
