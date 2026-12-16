/* Topic 1: reading unfamiliar carbohydrate structures (polysaccharides lesson)
   and explaining enzyme specificity (how enzymes work lesson).
   Each lesson has its own Learn and Challenge. A task may use only that lesson,
   earlier Topic 1 lessons and GCSE prior knowledge: the polysaccharide tasks do
   not use active sites, and the enzyme tasks do not use rates or inhibitors. */
(function () {
  'use strict';

  /* ---------- Schematic carbohydrate diagrams ----------
     Each monosaccharide is a shape with a letter: hexagon G (glucose),
     hexagon Ga (galactose), pentagon F (fructose). Lines between shapes are
     glycosidic bonds. Labels and label lines are black; colour is drawing.
     Branching is always drawn, never left to be inferred from bond names. */
  const UNIT = {
    G: {name: 'glucose', sides: 6, fill: '#d6e6f5', stroke: '#2f6797'},
    Ga: {name: 'galactose', sides: 6, fill: '#d9eed5', stroke: '#3c7a37'},
    F: {name: 'fructose', sides: 5, fill: '#f8e0c9', stroke: '#a85c22'}
  };
  const R = 15;
  function poly(type, x, y) {
    const u = UNIT[type], pts = [];
    for (let i = 0; i < u.sides; i++) {
      const a = -Math.PI / 2 + i * 2 * Math.PI / u.sides;
      pts.push((x + R * Math.cos(a)).toFixed(1) + ',' + (y + R * Math.sin(a)).toFixed(1));
    }
    return `<polygon points="${pts.join(' ')}" fill="${u.fill}" stroke="${u.stroke}" stroke-width="2"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="${type === 'Ga' ? 11 : 13}" font-weight="700" fill="#1d1d1d">${type}</text>`;
  }
  function molecule(nodes, edges) {
    const bonds = edges.map(([a, b]) => `<line x1="${nodes[a][1]}" y1="${nodes[a][2]}" x2="${nodes[b][1]}" y2="${nodes[b][2]}" stroke="#6b6b6b" stroke-width="2.5"/>`).join('');
    return bonds + nodes.map(([t, x, y]) => poly(t, x, y)).join('');
  }
  function title(text, x, y) { return `<text x="${x}" y="${y}" font-size="13" font-weight="700" fill="#000">${text}</text>`; }
  function label(text, tx, ty, x2, y2, anchor = 'start') {
    const sx = anchor === 'start' ? tx - 3 : anchor === 'end' ? tx + 3 : tx;
    const sy = anchor === 'middle' ? (y2 > ty ? ty + 4 : ty - 14) : ty - 4;
    return `<line x1="${sx}" y1="${sy}" x2="${x2}" y2="${y2}" stroke="#000" stroke-width="1"/><text x="${tx}" y="${ty}" text-anchor="${anchor}" font-size="13" fill="#000">${text}</text>`;
  }
  // Key: shapes then the bond, wrapping onto a new line when the width runs out.
  function key(types, y, width) {
    const items = types.map(t => ({w: 2 * R + 6 + UNIT[t].name.length * 6.8 + 20, draw: x => poly(t, x + R, 0) + `<text x="${x + 2 * R + 6}" y="4.5" font-size="13" fill="#000">${UNIT[t].name}</text>`}));
    items.push({w: 140, draw: x => `<line x1="${x}" y1="0" x2="${x + 30}" y2="0" stroke="#6b6b6b" stroke-width="2.5"/><text x="${x + 38}" y="4.5" font-size="13" fill="#000">glycosidic bond</text>`});
    let x = 12, line = 0, out = '';
    for (const item of items) {
      if (x + item.w > width && x > 12) { x = 12; line++; }
      out += `<g transform="translate(0 ${y + line * 36})">${item.draw(x)}</g>`;
      x += item.w;
    }
    return {svg: out, bottom: y + line * 36 + R + 6};
  }
  function figure(caption, width, keyTypes, keyY, body, description) {
    const k = key(keyTypes, keyY, width);
    return `<figure class="polymer-diagram"><svg viewBox="0 0 ${width} ${Math.ceil(k.bottom + 4)}" role="img" aria-label="${description}" font-family="'Source Sans 3', Arial, sans-serif">${body}${k.svg}</svg><figcaption>${caption}</figcaption></figure>`;
  }
  const row = (types, x0, y, gap = 44) => types.map((t, i) => [t, x0 + i * gap, y]);
  const chainEdges = n => Array.from({length: n - 1}, (_, i) => [i, i + 1]);

  // Learn (polysaccharides): raffinose and stachyose.
  const figRaffinose = figure('Raffinose and stachyose are carbohydrates found in beans. Each shape is one monosaccharide; each line is a glycosidic bond.', 360, ['G', 'Ga', 'F'], 140,
    title('Raffinose', 12, 49) + molecule(row(['Ga', 'G', 'F'], 120, 45), chainEdges(3)) + label('glycosidic bond', 186, 14, 186, 45, 'middle') +
    title('Stachyose', 12, 104) + molecule(row(['Ga', 'Ga', 'G', 'F'], 120, 100), chainEdges(4)),
    'Raffinose: galactose, glucose and fructose joined in a row by two glycosidic bonds. Stachyose: galactose, galactose, glucose and fructose joined in a row by three glycosidic bonds.');

  // Learn (polysaccharides): unbranched and branched glucose polymers.
  const yNodes = row(['G', 'G', 'G', 'G', 'G'], 150, 110, 38).concat(row(['G', 'G', 'G'], 226, 158, 38));
  const figBranch = figure('Two polysaccharides made of glucose. Each shape is one glucose unit. Molecule Y is branched.', 420, ['G'], 205,
    title('Molecule X', 12, 38) + molecule(row(['G', 'G', 'G', 'G', 'G', 'G', 'G'], 150, 34, 38), chainEdges(7)) +
    title('Molecule Y', 12, 114) + molecule(yNodes, [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5], [5, 6], [6, 7]]) +
    label('branch point', 255, 80, 226, 95) + label('chain end', 345, 114, 317, 110),
    'Molecule X: seven glucose units in one unbranched chain, with two chain ends. Molecule Y: a chain of five glucose units with a branch of three glucose units joined to the middle unit, so it has three chain ends.');

  // Challenge (polysaccharides): inulin and agavins.
  const agNodes = [['F', 70, 130], ['F', 114, 130], ['F', 158, 130], ['F', 202, 130], ['F', 246, 130], ['F', 290, 130],
    ['F', 158, 172], ['F', 202, 172], ['F', 246, 172], ['F', 290, 172], ['F', 246, 88], ['F', 290, 88]];
  const figInulin = figure('Part of an inulin molecule and part of an agavin molecule. Inulin is one unbranched chain. Agavin is branched: at a branch point, one fructose unit is joined to three others. The dots show that the inulin chain continues.', 430, ['G', 'F'], 215,
    title('Inulin', 12, 18) + molecule([['G', 70, 40]].concat(row(['F', 'F', 'F', 'F', 'F', 'F'], 114, 40)), chainEdges(7)) + '<text x="352" y="45" font-size="16" fill="#000">…</text>' +
    title('Agavin', 12, 74) + molecule(agNodes, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [2, 6], [6, 7], [7, 8], [8, 9], [3, 10], [10, 11]]) +
    label('branch point', 150, 100, 189, 122, 'end'),
    'Inulin: one glucose unit followed by a long unbranched chain of fructose units. Agavin: fructose units that form a main chain with two branches, so it has several chain ends.');

  // Learn (enzymes): sucrose and lactose.
  const figSucLac = figure('Sucrose and lactose. Each shape is one monosaccharide; each line is a glycosidic bond.', 330, ['G', 'Ga', 'F'], 125,
    title('Sucrose', 12, 38) + molecule(row(['G', 'F'], 120, 34), [[0, 1]]) +
    title('Lactose', 12, 88) + molecule(row(['Ga', 'G'], 120, 84), [[0, 1]]),
    'Sucrose: glucose joined to fructose by one glycosidic bond. Lactose: galactose joined to glucose by one glycosidic bond.');

  // Challenge (enzymes): sucrose and the end of an inulin chain.
  const figInvertase = figure('Sucrose and part of an inulin molecule. In both, a fructose unit at the end of the molecule is joined to the next unit by a glycosidic bond.', 420, ['G', 'F'], 190,
    title('Sucrose', 12, 44) + molecule(row(['G', 'F'], 120, 40), [[0, 1]]) + label('fructose unit at the end', 205, 30, 178, 36) +
    title('Inulin', 12, 114) + molecule([['G', 120, 110]].concat(row(['F', 'F', 'F', 'F'], 164, 110)), chainEdges(5)) + label('fructose unit at the end', 290, 156, 296, 122, 'end'),
    'Sucrose: glucose joined to fructose. Inulin: glucose joined to a chain of fructose units; the last fructose unit is at the end of the chain.');

  /* ---------- Tables ---------- */
  const fructanTable = `<div class="polymer-table-scroll" role="region" tabindex="0" aria-label="Simulated fructose released"><table class="polymer-table"><caption>Simulated results: fructose released in 10 minutes / µmol</caption><thead><tr><th scope="col">Polymer</th><th scope="col">With enzyme</th><th scope="col">No enzyme</th></tr></thead><tbody><tr><th scope="row">Inulin</th><td>13</td><td>1</td></tr><tr><th scope="row">Agavin</th><td>31</td><td>1</td></tr></tbody></table></div>`;
  const specificityTable = `<div class="polymer-table-scroll" role="region" tabindex="0" aria-label="Simulated Benedict's test results"><table class="polymer-table"><caption>Simulated results: reducing sugar detected by Benedict’s test after 30 minutes? (Yes = brick-red; No = stayed blue)</caption><thead><tr><th scope="col">Enzyme</th><th scope="col">Starch</th><th scope="col">Cellulose</th><th scope="col">Sucrose</th></tr></thead><tbody>${[['A', 'Yes', 'No', 'No'], ['B', 'No', 'Yes', 'No'], ['C', 'No', 'No', 'Yes'], ['None', 'No', 'No', 'No']].map(([e, ...r]) => `<tr><th scope="row">${e}</th>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const specificitySetup = `<p>A student put three enzymes, A, B and C, with three carbohydrates: starch, cellulose and sucrose. Each tube was kept at the same pH and temperature for 30 minutes and then tested with Benedict’s reagent. A brick-red result shows that a reducing sugar is present. Starch, cellulose and sucrose do not give a brick-red result on their own.</p>${specificityTable}`;
  const marks = items => `<p>Mark points:</p><ul>${items.map(x => `<li>${x}</li>`).join('')}</ul>`;

  /* ---------- Polysaccharides lesson: unfamiliar polymers ---------- */
  const polysacTeaching = `<p>An unfamiliar carbohydrate is still built the way you have learned. Read the diagram or the information first: name each monosaccharide, then count the glycosidic bonds.</p><ul><li>Monosaccharides join by <b>condensation</b> reactions: each glycosidic bond formed releases one molecule of water.</li><li><b>Hydrolysis</b> uses one molecule of water to break each glycosidic bond. A chain of <i>n</i> units has <i>n</i> − 1 bonds.</li><li>A polysaccharide may be <b>branched</b> or <b>unbranched</b>. More branches give more chain ends, where enzymes can hydrolyse the molecule, so monosaccharides are released more rapidly (as in glycogen).</li><li>Storing many monosaccharides as one large polysaccharide molecule means far fewer molecules in the cell, so it has much less effect on water potential.</li></ul>`;
  const polysacTasks = {
    'poly-learn-read': {
      route: 'learn', title: 'Read an unfamiliar carbohydrate',
      intro: `<p>Exam questions often show a carbohydrate you have not met. The diagram tells you what you need.</p>${figRaffinose}<p><strong>Worked example:</strong> raffinose has three units: galactose, glucose and fructose. Three units in a row are joined by two glycosidic bonds. Hydrolysing raffinose completely into monosaccharides breaks both bonds, so it uses <strong>2</strong> molecules of water.</p>`,
      prompt: 'Try another: how many molecules of water are needed to hydrolyse one molecule of stachyose completely into monosaccharides?', kind: 'number', answer: 3, tolerance: 0,
      hints: ['Count the lines between the shapes, not the shapes.'],
      correct: 'Stachyose has four units joined by three glycosidic bonds; hydrolysis uses one molecule of water for each bond.', retry: 'Count the glycosidic bonds. Each one uses one molecule of water when it is hydrolysed.',
      model: '3. Stachyose has four units joined by three glycosidic bonds, and hydrolysis of each bond uses one molecule of water.', next: 'poly-learn-branch'
    },
    'poly-learn-branch': {
      route: 'learn', title: 'Branched or unbranched?',
      intro: `<p>You cannot tell whether a polysaccharide is branched from the name of its monomer. Use the diagram or the information in the question.</p>${figBranch}<p>Molecule Y has a branch point, where one glucose unit is joined to three others. Each branch adds a chain end. Glycogen is more highly branched than starch, so it has more ends where enzymes can hydrolyse it, releasing glucose rapidly.</p>`,
      prompt: 'An enzyme removes glucose units from chain ends. Which molecule could release glucose more rapidly?', kind: 'choice',
      choices: [['y', 'Molecule Y, because it has more chain ends'], ['x', 'Molecule X, because its unbranched chain is longer'], ['same', 'Neither, because both are made only of glucose'], ['ybonds', 'Molecule Y, because branching means it has more glucose units']],
      answer: 'y', hints: ['Count the chain ends in each molecule.'],
      correct: 'Molecule Y has three chain ends and X has two, so more glucose units can be removed from Y at the same time.', retry: 'Count the chain ends in each diagram. Where does the enzyme act?',
      model: 'Molecule Y, because it is branched, so it has more chain ends where glucose can be removed.', next: 'poly-learn-compare'
    },
    'poly-learn-compare': {
      route: 'learn', title: 'Compare with a molecule you know',
      intro: `<p>A common question asks for differences between an unfamiliar molecule and one from the specification. Give a matched pair each time: say what each molecule has.</p>${figRaffinose}`,
      prompt: 'Which answer gives one correct difference between the structure of raffinose and the structure of starch?', kind: 'choice',
      choices: [['pair', 'Raffinose contains galactose, glucose and fructose; starch contains only α-glucose'], ['vague', 'Raffinose contains different monomers'], ['bond', 'Raffinose has peptide bonds; starch has glycosidic bonds'], ['size', 'Raffinose is a polysaccharide; starch is a disaccharide']],
      answer: 'pair', hints: ['A difference needs both molecules named, and it must be correct for both.'],
      correct: 'This names what each molecule contains. Another difference: raffinose has three units and two glycosidic bonds, while starch has many units and many glycosidic bonds.', retry: 'Check that the statement is correct for both molecules and says what each one has.',
      model: 'Raffinose contains galactose, glucose and fructose; starch contains only α-glucose.', next: null
    },
    'poly-challenge-monomer': {
      route: 'challenge', title: 'Read the diagram',
      intro: `<p>Chicory roots store carbohydrate as <b>inulin</b>, an unbranched polysaccharide. Agave plants store a similar carbohydrate, an <b>agavin</b>, which is branched.</p>${figInulin}`,
      prompt: 'Which monosaccharide makes up most of an inulin molecule?', kind: 'choice',
      choices: [['fructose', 'Fructose'], ['glucose', 'Glucose'], ['galactose', 'Galactose'], ['sucrose', 'Sucrose']],
      answer: 'fructose', hints: ['Use the key: which shape is repeated along the chain?'],
      correct: 'The repeated pentagon is fructose. Inulin has one glucose unit at one end.', retry: 'Use the key to name the shape that is repeated along the chain.',
      model: 'Fructose.', next: 'poly-challenge-reaction'
    },
    'poly-challenge-reaction': {
      route: 'challenge', title: 'How the chain is made',
      intro: `${figInulin}<p>Chicory cells make inulin from fructose and glucose.</p>`,
      prompt: 'Which describes the reaction that joins two fructose units in inulin?', kind: 'choice',
      choices: [['cond', 'A condensation reaction that forms a glycosidic bond and releases water'], ['hyd', 'A hydrolysis reaction that forms a glycosidic bond and uses water'], ['condpep', 'A condensation reaction that forms a peptide bond and releases water'], ['conduse', 'A condensation reaction that forms a glycosidic bond and uses water']],
      answer: 'cond', hints: ['Is the cell joining molecules or splitting them? Which bond joins monosaccharides?'],
      correct: 'Joining monosaccharides is a condensation reaction: a glycosidic bond forms and a molecule of water is released.', retry: 'Joining molecules is condensation, which releases water. Monosaccharides are joined by glycosidic bonds.',
      model: 'A condensation reaction that forms a glycosidic bond and releases water.', next: 'poly-challenge-water'
    },
    'poly-challenge-water': {
      route: 'challenge', title: 'Count the bonds',
      intro: `${figInulin}<p>One inulin molecule contains 30 monosaccharide units: 1 glucose and 29 fructose, in one unbranched chain.</p>`,
      prompt: 'How many molecules of water are needed to hydrolyse this inulin molecule completely into monosaccharides?', kind: 'number', answer: 29, tolerance: 0,
      hints: ['How many glycosidic bonds join 30 units in one unbranched chain?'],
      correct: '30 units in one chain are joined by 29 glycosidic bonds, and hydrolysing each bond uses one molecule of water.', retry: 'Count bonds, not units: a chain of n units has n − 1 glycosidic bonds.',
      model: '29. Thirty units in one unbranched chain are joined by 29 glycosidic bonds; hydrolysis of each bond uses one molecule of water.', next: 'poly-challenge-compare'
    },
    'poly-challenge-compare': {
      route: 'challenge', title: 'Compare inulin with starch',
      intro: `${figInulin}`,
      prompt: 'Give two differences between the structure of inulin and the structure of starch. (2 marks)', kind: 'written',
      hints: ['Compare the monomers, then compare the shape of the chain. Say what each molecule has.'],
      criteria: marks(['Inulin is (mostly) made of fructose; starch is made of α-glucose.', 'Inulin is unbranched; starch is (coiled and) branched.', 'Inulin has a glucose unit at one end only / inulin contains two different monosaccharides; starch contains one.']) + '<p>Any two. Each point needs both molecules. Ignore “different monomers” or “different bonds” unless the difference is stated.</p>',
      model: 'Inulin is made mostly of fructose, but starch is made of α-glucose. Inulin is unbranched, but starch is branched.', next: 'poly-challenge-store'
    },
    'poly-challenge-store': {
      route: 'challenge', title: 'Why store a polymer?',
      intro: `${figInulin}<p>Chicory roots store fructose as inulin, not as free fructose.</p>`,
      prompt: 'Suggest one advantage to the chicory root of storing inulin rather than the same mass of fructose. Explain your answer. (2 marks)', kind: 'written',
      hints: ['Compare the number of molecules in each case. What would many small, soluble molecules do to the water potential of the root cells?'],
      criteria: marks(['Inulin is a large molecule / polymer, so there are far fewer molecules (than in the same mass of fructose).', 'So inulin has less effect on the water potential of the cells / does not lower water potential as much, so less water enters by osmosis.']) + '<p>Accept: inulin can be hydrolysed to fructose when it is needed, for 1 mark. Do not accept “inulin is insoluble”: that information is not given.</p>',
      model: 'Inulin is a polymer, so the same mass is stored in far fewer molecules than as fructose. So it has much less effect on the water potential of the root cells and less water enters them by osmosis.', next: 'poly-challenge-branch'
    },
    'poly-challenge-branch': {
      route: 'challenge', title: 'Branched or unbranched?',
      intro: `${figInulin}<p>Inulin is unbranched and agavin is branched. An enzyme removes fructose units one at a time from the ends of chains. Equal masses of inulin and agavin are used.</p>`,
      prompt: 'Which would release fructose more rapidly, and why?', kind: 'choice',
      choices: [['agavin', 'Agavin, because its branches give more chain ends where fructose can be removed'], ['inulin', 'Inulin, because its long unbranched chains have more ends'], ['mass', 'Agavin, because branched molecules contain more fructose in the same mass'], ['same', 'Neither, because both are made of fructose']],
      answer: 'agavin', hints: ['The enzyme acts only at chain ends. Which molecule has more ends: the branched one or the unbranched one?'],
      correct: 'Agavin is branched, so it has more chain ends where the enzyme can remove fructose at the same time, as glycogen does with glucose.', retry: 'The enzyme acts only at chain ends. Which molecule has more ends?',
      model: 'Agavin, because it is branched, so it has more chain ends where fructose can be removed.', next: 'poly-challenge-rate'
    },
    'poly-challenge-rate': {
      route: 'challenge', title: 'Calculate a rate',
      intro: `<p>The enzyme was added to equal masses of inulin and agavin, at the same pH and temperature. A tube without the enzyme was set up for each carbohydrate. The table shows the fructose present after 10 minutes. These are simulated results.</p>${fructanTable}`,
      prompt: 'Subtract the no-enzyme result, then calculate the mean rate of fructose release from agavin.', unitLabel: 'µmol min⁻¹', kind: 'number', answer: 3, tolerance: 0.05,
      hints: ['Agavin: (31 − 1) ÷ 10.'],
      correct: '(31 − 1) ÷ 10 = 3.0 µmol min⁻¹. For inulin, (13 − 1) ÷ 10 = 1.2 µmol min⁻¹.', retry: 'Take away the no-enzyme value first, then divide by the time in minutes.',
      model: '3.0 µmol min⁻¹: (31 − 1) ÷ 10. For inulin, (13 − 1) ÷ 10 = 1.2 µmol min⁻¹.', next: 'poly-challenge-evaluate'
    },
    'poly-challenge-evaluate': {
      route: 'challenge', title: 'Evaluate the conclusion',
      intro: `${fructanTable}<p>A student concludes: “Agavin releases fructose faster than inulin only because agavin is branched.”</p>`,
      prompt: 'Evaluate this conclusion. (3 marks)', kind: 'written',
      hints: ['What do the results support? Then: what else could differ between the two molecules, and how reliable are the results?'],
      criteria: marks(['Supports: the rate is higher for agavin (3.0 µmol min⁻¹) than inulin (1.2 µmol min⁻¹) / 2.5 times higher.', 'Supports: branching gives more chain ends where fructose can be removed.', 'Against: other differences could affect the rate, such as chain length / number of molecules / number of ends in the samples.', 'Against: one result for each / no repeats, so we cannot tell whether the difference is reliable.', 'Against: the results are simulated.']) + '<p>Any three, including at least one point for and one against.</p>',
      model: 'The rate is higher for agavin (3.0 µmol min⁻¹) than for inulin (1.2 µmol min⁻¹), and branching gives more chain ends where fructose can be removed, so the data fit the conclusion. But “only” is not shown: the two samples may differ in chain length or number of molecules, so the number of ends may differ for other reasons. There is one result for each, so the difference needs repeats.', next: null
    }
  };
  const polysacPrevious = {'poly-learn-branch': 'poly-learn-read', 'poly-learn-compare': 'poly-learn-branch', 'poly-challenge-reaction': 'poly-challenge-monomer', 'poly-challenge-water': 'poly-challenge-reaction', 'poly-challenge-compare': 'poly-challenge-water', 'poly-challenge-store': 'poly-challenge-compare', 'poly-challenge-branch': 'poly-challenge-store', 'poly-challenge-rate': 'poly-challenge-branch', 'poly-challenge-evaluate': 'poly-challenge-rate'};
  const polysacMatches = {
    'poly-learn-read': {challenge: 'poly-challenge-water'}, 'poly-learn-branch': {challenge: 'poly-challenge-branch'}, 'poly-learn-compare': {challenge: 'poly-challenge-compare'},
    'poly-challenge-monomer': {learn: 'poly-learn-read'}, 'poly-challenge-reaction': {learn: 'poly-learn-read'}, 'poly-challenge-water': {learn: 'poly-learn-read'}, 'poly-challenge-compare': {learn: 'poly-learn-compare'},
    'poly-challenge-store': {learn: 'poly-learn-compare'}, 'poly-challenge-branch': {learn: 'poly-learn-branch'}, 'poly-challenge-rate': {learn: 'poly-learn-branch'}, 'poly-challenge-evaluate': {learn: 'poly-learn-branch'}
  };
  const polysacReteach = id => ({'poly-challenge-compare': 'poly-learn-compare', 'poly-challenge-store': 'poly-learn-compare', 'poly-challenge-branch': 'poly-learn-branch', 'poly-challenge-rate': 'poly-learn-branch', 'poly-challenge-evaluate': 'poly-learn-branch', 'poly-learn-branch': 'poly-learn-branch', 'poly-learn-compare': 'poly-learn-compare'})[id] || 'poly-learn-read';

  /* ---------- How enzymes work lesson: enzyme specificity ---------- */
  const enzymesTeaching = `<p>An enzyme’s <b>tertiary structure</b> determines the shape of its <b>active site</b>. Only a substrate that is <b>complementary</b> to the active site can bind and form an <b>enzyme–substrate complex</b>. A different substrate, even one made of the same monomers, may not be complementary, so no enzyme–substrate complexes form and it is not hydrolysed.</p><p>In the exam, name the active site, link its shape to tertiary structure, and say whether enzyme–substrate complexes form. “The enzyme is not complementary” is too vague, and “E-S” on its own is not accepted.</p><p>Induced fit: the active site changes shape slightly as the substrate binds, putting strain on bonds in the substrate and lowering the activation energy. Some enzymes act on more than one related substrate, where part of each substrate is similar.</p>`;
  const enzymeTasks = {
    'enz-learn-wording': {
      route: 'learn', title: 'Explain specificity in exam wording',
      intro: `${figSucLac}<p>Sucrase hydrolyses sucrose but not lactose.</p><p><strong>Worked answer:</strong> The tertiary structure of sucrase gives its active site a specific shape. Sucrose is complementary to the active site, so enzyme–substrate complexes form and sucrose is hydrolysed. Lactose is not complementary to the active site, so no enzyme–substrate complexes form.</p>`,
      prompt: 'Maltase hydrolyses maltose but not sucrose. Which explanation would score the marks?', kind: 'choice',
      choices: [['full', 'The active site of maltase has a specific shape due to its tertiary structure; sucrose is not complementary to it, so no enzyme–substrate complexes form'], ['vague', 'Maltase is not complementary to sucrose, so it cannot break it down'], ['same', 'Sucrose is the same shape as maltose, so it blocks the enzyme'], ['used', 'Maltase is used up hydrolysing maltose, so none is left for sucrose']],
      answer: 'full', hints: ['Which answer names the active site and links its shape to tertiary structure?'],
      correct: 'It names the active site, links its shape to tertiary structure and says that no enzyme–substrate complexes form.', retry: 'Look for the answer that names the active site, its tertiary structure and enzyme–substrate complexes.',
      model: 'The active site of maltase has a specific shape due to its tertiary structure; sucrose is not complementary to it, so no enzyme–substrate complexes form.', next: 'enz-learn-related'
    },
    'enz-learn-related': {
      route: 'learn', title: 'Same monomer, different shape',
      intro: `<p>Specificity is not always one enzyme for one substrate. Some enzymes act on more than one related substrate, because part of each substrate is similar enough to bind to the active site.</p><p>Amylase hydrolyses starch, which is made of α-glucose. Cellulose is also made of glucose, but of β-glucose, and in cellulose alternate β-glucose units are inverted.</p>`,
      prompt: 'Why does amylase not hydrolyse cellulose, even though both are made of glucose?', kind: 'choice',
      choices: [['shape', 'Cellulose has a different arrangement of glucose units, so it is not complementary to the active site of amylase'], ['noglucose', 'Cellulose does not contain any glucose'], ['nobonds', 'Cellulose has no glycosidic bonds to hydrolyse'], ['denature', 'Cellulose changes the tertiary structure of amylase']],
      answer: 'shape', hints: ['Same monomer, but is it the same isomer and the same arrangement?'],
      correct: 'β-glucose units, with alternate units inverted, give cellulose a different shape, so it is not complementary to the active site of amylase and no enzyme–substrate complexes form.', retry: 'Both contain glucose and glycosidic bonds. What differs is the isomer and how the units are arranged.',
      model: 'Cellulose has a different arrangement of glucose units, so it is not complementary to the active site of amylase.', next: 'enz-learn-write'
    },
    'enz-learn-write': {
      route: 'learn', title: 'Write it yourself',
      intro: `${figSucLac}<p>Lactase hydrolyses lactose but not sucrose.</p>`,
      prompt: 'Explain why lactase hydrolyses lactose but not sucrose. (3 marks)', kind: 'written',
      hints: ['Start with tertiary structure and the active site. Then deal with each substrate in turn.'],
      criteria: marks(['The tertiary structure of lactase gives the active site a specific shape.', 'Lactose is complementary to the active site, so enzyme–substrate complexes form.', 'Sucrose is not complementary to the active site / does not bind, so no enzyme–substrate complexes form.']) + '<p>“E-S” on its own does not get the mark. Ignore “lock and key”.</p>',
      model: 'The tertiary structure of lactase gives its active site a specific shape. Lactose is complementary to the active site, so enzyme–substrate complexes form and lactose is hydrolysed. Sucrose is not complementary to the active site, so no enzyme–substrate complexes form.', next: null
    },
    'enz-challenge-read': {
      route: 'challenge', title: 'Read the results',
      intro: specificitySetup,
      prompt: 'Which enzyme could be amylase?', kind: 'choice',
      choices: [['a', 'Enzyme A'], ['b', 'Enzyme B'], ['c', 'Enzyme C'], ['none', 'None of them']],
      answer: 'a', hints: ['Amylase hydrolyses starch. Which enzyme gave a brick-red result with starch?'],
      correct: 'Only enzyme A produced a reducing sugar from starch.', retry: 'Amylase hydrolyses starch. Look down the starch column.',
      model: 'Enzyme A: it is the only enzyme that produced a reducing sugar from starch.', next: 'enz-challenge-control'
    },
    'enz-challenge-control': {
      route: 'challenge', title: 'Why the controls matter',
      intro: specificitySetup,
      prompt: 'The sucrose tube without enzyme stayed blue. What does this result show?', kind: 'choice',
      choices: [['control', 'Sucrose is a non-reducing sugar, so the brick-red result with enzyme C came from hydrolysis'], ['none', 'Sucrose cannot be hydrolysed by any enzyme'], ['reducing', 'Sucrose is a reducing sugar'], ['denatured', 'The Benedict’s reagent did not work']],
      answer: 'control', hints: ['Is sucrose a reducing sugar? What do glucose and fructose give with Benedict’s reagent?'],
      correct: 'Sucrose is non-reducing, so a brick-red result means it was hydrolysed into glucose and fructose, which are reducing sugars.', retry: 'Sucrose is a non-reducing sugar. Its monomers are reducing sugars.',
      model: 'Sucrose is a non-reducing sugar, so the brick-red result with enzyme C shows it was hydrolysed into reducing sugars.', next: 'enz-challenge-score'
    },
    'enz-challenge-score': {
      route: 'challenge', title: 'Which answer scores more?',
      intro: `${specificityTable}<p>Two students explained why enzyme A did not hydrolyse cellulose.</p><p><strong>Answer 1:</strong> “Enzyme A is not complementary to cellulose.”</p><p><strong>Answer 2:</strong> “The active site of A has a specific tertiary structure. Cellulose is not complementary to the active site, so no enzyme–substrate complexes form.”</p>`,
      prompt: 'Which is the best judgement?', kind: 'choice',
      choices: [['two', 'Answer 2 scores more, because it names the active site, links it to tertiary structure and says no enzyme–substrate complexes form'], ['same', 'They score the same, because both say “not complementary”'], ['one', 'Answer 1 scores more, because it is more concise'], ['twolong', 'Answer 2 scores more, because it is longer']],
      answer: 'two', hints: ['Which answer says where on the enzyme cellulose would need to bind?'],
      correct: 'Answer 1 does not name the active site, which AQA examiners reported as a common reason for losing marks.', retry: 'Check each answer for the active site, tertiary structure and enzyme–substrate complexes.',
      model: 'Answer 2 scores more: it names the active site, links its shape to tertiary structure and says no enzyme–substrate complexes form.', next: 'enz-challenge-explain'
    },
    'enz-challenge-explain': {
      route: 'challenge', title: 'Explain the specificity',
      intro: `${specificityTable}<p>Starch is made of α-glucose. Cellulose is made of β-glucose, with alternate units inverted.</p>`,
      prompt: 'Use the results to explain why enzyme B hydrolyses cellulose but not starch. (3 marks)', kind: 'written',
      hints: ['Start with tertiary structure and the active site. Then deal with cellulose and starch in turn.'],
      criteria: marks(['The tertiary structure of B gives its active site a specific shape.', 'Cellulose is complementary to the active site, so enzyme–substrate complexes form (and glucose is released, giving brick-red).', 'Starch / α-glucose chains are not complementary to the active site, so no enzyme–substrate complexes form (Benedict’s stays blue).']) + '<p>Ignore “same shape”. “E-S” on its own does not get the mark.</p>',
      model: 'The tertiary structure of enzyme B gives its active site a specific shape. Cellulose is complementary to the active site, so enzyme–substrate complexes form and it is hydrolysed to glucose, giving a brick-red result. Starch has a different arrangement of α-glucose units, so it is not complementary to the active site and no enzyme–substrate complexes form; the tube stays blue.', next: 'enz-challenge-fit'
    },
    'enz-challenge-fit': {
      route: 'challenge', title: 'How the enzyme speeds the reaction',
      intro: '<p>Enzyme B is a cellulase. It speeds up the hydrolysis of glycosidic bonds in cellulose.</p>',
      prompt: 'Which statement uses the induced-fit model to explain how B lowers the activation energy?', kind: 'choice',
      choices: [['induced', 'The active site changes shape slightly as cellulose binds, putting strain on the glycosidic bonds'], ['lock', 'Cellulose changes shape to fit a rigid active site'], ['heat', 'The enzyme supplies heat energy to break the glycosidic bonds'], ['water', 'The enzyme removes water from the glycosidic bonds']],
      answer: 'induced', hints: ['In induced fit, which part changes shape, and what happens to bonds in the substrate?'],
      correct: 'As the substrate binds, the active site changes shape slightly; this puts strain on bonds in the substrate and lowers the activation energy.', retry: 'In induced fit, the active site changes shape slightly as the substrate binds.',
      model: 'The active site changes shape slightly as cellulose binds, putting strain on the glycosidic bonds, so less activation energy is needed.', next: 'enz-challenge-related'
    },
    'enz-challenge-related': {
      route: 'challenge', title: 'One enzyme, two substrates',
      intro: `<p>Invertase, from yeast, hydrolyses the glycosidic bond that joins a fructose unit at the end of a molecule to the next unit. It hydrolyses sucrose rapidly and inulin, a fructose polymer from chicory, slowly.</p>${figInvertase}`,
      prompt: 'Suggest why invertase can hydrolyse inulin, but more slowly than sucrose.', kind: 'choice',
      choices: [['part', 'The end of inulin is similar to part of sucrose, so it can bind to the active site, but it is less complementary, so fewer enzyme–substrate complexes form'], ['any', 'The active site can change to become complementary to any carbohydrate'], ['first', 'Inulin must first be hydrolysed to sucrose'], ['two', 'Invertase has a different active site for each substrate']],
      answer: 'part', hints: ['Compare the labelled ends of the two molecules. What does the rest of the inulin chain add?'],
      correct: 'Both have a fructose unit at the end, joined by a glycosidic bond, so both can bind; the rest of inulin makes it a poorer fit, so fewer enzyme–substrate complexes form.', retry: 'Look at the labelled fructose units. Both molecules share this region, but inulin is not identical to sucrose.',
      model: 'The end of inulin is similar to part of sucrose, so it can bind to the active site, but it is less complementary, so fewer enzyme–substrate complexes form.', next: 'enz-challenge-gut'
    },
    'enz-challenge-gut': {
      route: 'challenge', title: 'Apply it to digestion',
      intro: `<p>Humans do not make an enzyme that hydrolyses the glycosidic bonds between fructose units in inulin. Some bacteria in the human large intestine do make such an enzyme.</p>${figInvertase}`,
      prompt: 'Suggest how eating inulin could increase the number of these bacteria in the large intestine. (3 marks)', kind: 'written',
      hints: ['Follow the inulin: what happens in the small intestine, and what can the bacteria do with it?'],
      criteria: marks(['No human enzyme has an active site complementary to inulin, so inulin is not hydrolysed / not absorbed in the small intestine and reaches the large intestine.', 'The bacterial enzyme is complementary / forms enzyme–substrate complexes, so the bacteria hydrolyse inulin to fructose (and glucose).', 'The bacteria use the fructose in respiration, releasing energy for growth and cell division.']) + '<p>Do not restate the question (“inulin increases the bacteria”) without saying how.</p>',
      model: 'No human digestive enzyme has an active site complementary to inulin, so it is not hydrolysed or absorbed in the small intestine and reaches the large intestine. The bacteria’s enzyme forms enzyme–substrate complexes with inulin and hydrolyses it to fructose. The bacteria use the fructose in respiration, releasing energy for growth and cell division, so their number increases.', next: 'enz-challenge-evaluate'
    },
    'enz-challenge-evaluate': {
      route: 'challenge', title: 'Evaluate the claim',
      intro: `${specificitySetup}<p>The student concludes: “Enzyme A cannot hydrolyse cellulose at all.”</p>`,
      prompt: 'Evaluate this conclusion. (3 marks)', kind: 'written',
      hints: ['What does a negative Benedict’s result mean? How do you know enzyme A was working?'],
      criteria: marks(['Supports: enzyme A was working, because it hydrolysed starch / gave brick-red with starch.', 'Supports: the cellulose tube with A stayed blue, like the no-enzyme control.', 'Against: a blue result means no reducing sugar was detected, not that none was made / a very small amount may not be detected.', 'Against: only 30 minutes / one set of conditions / no repeats; a longer time or more sensitive test might show some hydrolysis.', 'Against: the results are simulated.']) + '<p>Any three, including at least one point for and one against.</p>',
      model: 'Enzyme A was working, because it hydrolysed starch, and the cellulose tube with A stayed blue like the no-enzyme control, so the results support little or no hydrolysis of cellulose. But a blue result only means no reducing sugar was detected after 30 minutes under these conditions; a very small amount, or hydrolysis over a longer time, may not be detected. There are no repeats, so “not at all” is not shown.', next: null
    }
  };
  const enzymePrevious = {'enz-learn-related': 'enz-learn-wording', 'enz-learn-write': 'enz-learn-related', 'enz-challenge-control': 'enz-challenge-read', 'enz-challenge-score': 'enz-challenge-control', 'enz-challenge-explain': 'enz-challenge-score', 'enz-challenge-fit': 'enz-challenge-explain', 'enz-challenge-related': 'enz-challenge-fit', 'enz-challenge-gut': 'enz-challenge-related', 'enz-challenge-evaluate': 'enz-challenge-gut'};
  const enzymeMatches = {
    'enz-learn-wording': {challenge: 'enz-challenge-score'}, 'enz-learn-related': {challenge: 'enz-challenge-related'}, 'enz-learn-write': {challenge: 'enz-challenge-explain'},
    'enz-challenge-read': {learn: 'enz-learn-wording'}, 'enz-challenge-control': {learn: 'enz-learn-wording'}, 'enz-challenge-score': {learn: 'enz-learn-wording'}, 'enz-challenge-explain': {learn: 'enz-learn-write'},
    'enz-challenge-fit': {learn: 'enz-learn-wording'}, 'enz-challenge-related': {learn: 'enz-learn-related'}, 'enz-challenge-gut': {learn: 'enz-learn-write'}, 'enz-challenge-evaluate': {learn: 'enz-learn-wording'}
  };
  const enzymeReteach = id => ({'enz-challenge-related': 'enz-learn-related', 'enz-learn-related': 'enz-learn-related', 'enz-challenge-explain': 'enz-learn-write', 'enz-challenge-gut': 'enz-learn-write', 'enz-learn-write': 'enz-learn-write'})[id] || 'enz-learn-wording';

  const lessons = {
    polysac: {tasks: polysacTasks, previousTask: polysacPrevious, modeMatches: polysacMatches, teaching: polysacTeaching, reteach: polysacReteach,
      learn: {description: 'Read unfamiliar carbohydrate structures.', first: 'poly-learn-read'},
      challenge: {description: 'Apply carbohydrate structure to unfamiliar polymers.', first: 'poly-challenge-monomer'}},
    enzymes: {tasks: enzymeTasks, previousTask: enzymePrevious, modeMatches: enzymeMatches, teaching: enzymesTeaching, reteach: enzymeReteach,
      learn: {description: 'Explain enzyme specificity in exam wording.', first: 'enz-learn-wording'},
      challenge: {description: 'Apply enzyme specificity to unfamiliar substrates and evidence.', first: 'enz-challenge-read'}}
  };
  const pilots = {};
  for (const [concept, lesson] of Object.entries(lessons)) {
    pilots[concept] = window.NarajosLearningPilot.create({
      practicalId: `polymer-${concept}`, pageHeadingId: 'polymer-heading', topicHref: '#topic-a1', showTopicLink: false,
      storagePrefix: `narajos.alevel.polymer-evidence.v2.${concept}.`, memory: Object.create(null),
      tasks: lesson.tasks, previousTask: lesson.previousTask, modeMatches: lesson.modeMatches, singleReteach: true,
      routeInfo: {learn: {title: 'Learn', ...lesson.learn}, challenge: {title: 'Challenge', ...lesson.challenge}},
      targetedTeaching: () => lesson.teaching, reteachTarget: id => lesson.reteach(id)
    });
  }
  window.ALevelPolymerEvidence = {
    lessons,
    heading: concept => concept === 'enzymes' ? 'Enzyme specificity' : 'Unfamiliar polymers',
    mount(host, options = {}) {
      const concept = Object.hasOwn(pilots, options.concept) ? options.concept : 'polysac';
      const route = options.route === 'challenge' ? 'challenge' : 'learn';
      const tasks = lessons[concept].tasks;
      const id = tasks[options.task]?.route === route ? options.task : lessons[concept][route].first;
      host.classList.add('polymer-pilot');
      const unmount = pilots[concept].mount(host, {...options, route, task: id});
      const revise = document.createElement('a'); revise.href = `#lesson-a1-${concept}`; revise.textContent = 'Revise';
      host.querySelector('.osm-routes a').after(revise);
      return unmount;
    }
  };
})();
