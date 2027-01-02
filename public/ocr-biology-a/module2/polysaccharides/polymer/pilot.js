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
    return `<polygon points="${pts.join(' ')}" fill="${u.fill}" stroke="${u.stroke}" stroke-width="2"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="14" font-weight="700" fill="#1d1d1d">${type}</text>`;
  }
  function molecule(nodes, edges) {
    const bonds = edges.map(([a, b]) => `<line x1="${nodes[a][1]}" y1="${nodes[a][2]}" x2="${nodes[b][1]}" y2="${nodes[b][2]}" stroke="#6b6b6b" stroke-width="2.5"/>`).join('');
    return bonds + nodes.map(([t, x, y]) => poly(t, x, y)).join('');
  }
  function title(text, x, y) { return `<text x="${x}" y="${y}" font-size="14" font-weight="700" fill="#000">${text}</text>`; }
  function label(text, tx, ty, x2, y2, anchor = 'start') {
    const sx = anchor === 'start' ? tx - 3 : anchor === 'end' ? tx + 3 : tx;
    const sy = anchor === 'middle' ? (y2 > ty ? ty + 4 : ty - 14) : ty - 4;
    return `<line x1="${sx}" y1="${sy}" x2="${x2}" y2="${y2}" stroke="#000" stroke-width="1"/><text x="${tx}" y="${ty}" text-anchor="${anchor}" font-size="14" fill="#000">${text}</text>`;
  }
  // Key: shown as normal-size text under the drawing, so it stays readable on phones.
  function key(types) {
    const icon = t => `<svg class="polymer-key-icon" viewBox="0 0 36 36" aria-hidden="true">${poly(t, 18, 18)}</svg>`;
    return `<ul class="polymer-key" aria-label="Key">${types.map(t => `<li>${icon(t)}${UNIT[t].name}</li>`).join('')}<li><svg class="polymer-key-icon" viewBox="0 0 36 36" aria-hidden="true"><line x1="3" y1="18" x2="33" y2="18" stroke="#6b6b6b" stroke-width="2.5"/></svg>glycosidic bond</li></ul>`;
  }
  // The viewBox is trimmed to the drawing so it is as large as possible on a phone.
  function figure(caption, width, keyTypes, height, body, description) {
    return `<figure class="polymer-diagram"><div class="polymer-diagram-panel"><svg viewBox="0 0 ${width} ${height}" style="max-width:${Math.round(width * 1.35)}px" role="img" aria-label="${description}" font-family="'Source Sans 3', Arial, sans-serif">${body}</svg>${key(keyTypes)}</div><figcaption>${caption}</figcaption></figure>`;
  }
  const row = (types, x0, y, gap = 44) => types.map((t, i) => [t, x0 + i * gap, y]);
  const chainEdges = n => Array.from({length: n - 1}, (_, i) => [i, i + 1]);

  // Learn (polysaccharides): raffinose and stachyose.
  const figRaffinose = figure('Raffinose and stachyose are carbohydrates found in beans. Each shape is one monosaccharide; each line is a glycosidic bond.', 290, ['G', 'Ga', 'F'], 122,
    title('Raffinose', 12, 49) + molecule(row(['Ga', 'G', 'F'], 120, 45), chainEdges(3)) + label('glycosidic bond', 186, 14, 186, 45, 'middle') +
    title('Stachyose', 12, 104) + molecule(row(['Ga', 'Ga', 'G', 'F'], 120, 100), chainEdges(4)),
    'Raffinose: galactose, glucose and fructose joined in a row by two glycosidic bonds. Stachyose: galactose, galactose, glucose and fructose joined in a row by three glycosidic bonds.');

  // Learn (polysaccharides): unbranched and branched glucose polymers.
  // Drawn on a 300-unit canvas so the 14-unit labels are 14 px or more on a phone.
  const yNodes = row(['G', 'G', 'G', 'G', 'G'], 112, 146, 40).concat(row(['G', 'G', 'G'], 192, 194, 40));
  const figBranch = figure('Two polysaccharides made of glucose. Each shape is one glucose unit. Molecule Y is branched.', 300, ['G'], 222,
    title('Molecule X', 12, 20) + molecule(row(['G', 'G', 'G', 'G', 'G', 'G', 'G'], 22, 50, 40), chainEdges(7)) +
    title('Molecule Y', 12, 104) + molecule(yNodes, [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5], [5, 6], [6, 7]]) +
    label('branch point', 106, 190, 180, 154, 'end') + label('chain end', 292, 116, 274, 132, 'end'),
    'Molecule X: seven glucose units in one unbranched chain, with two chain ends. Molecule Y: a chain of five glucose units with a branch of three glucose units joined to the middle unit, so it has three chain ends.');

  // Challenge (polysaccharides): inulin and agavins.
  const agNodes = [['F', 24, 174], ['F', 64, 174], ['F', 104, 174], ['F', 144, 174], ['F', 184, 174], ['F', 224, 174],
    ['F', 104, 216], ['F', 144, 216], ['F', 184, 216], ['F', 224, 216], ['F', 184, 132], ['F', 224, 132]];
  const figInulin = figure('Part of an inulin molecule and part of an agavin molecule. The dots show that the inulin chain continues.', 300, ['G', 'F'], 240,
    title('Inulin', 12, 20) + molecule([['G', 24, 50]].concat(row(['F', 'F', 'F', 'F', 'F', 'F'], 64, 50, 40)), chainEdges(7)) + '<text x="284" y="56" font-size="16" fill="#000">…</text>' +
    title('Agavin', 12, 98) + molecule(agNodes, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [2, 6], [6, 7], [7, 8], [8, 9], [3, 10], [10, 11]]) +
    '',
    'Inulin: one glucose unit followed by a long single chain of fructose units. Agavin: fructose units arranged as a main chain with two side chains joined to it part-way along.');

  // Learn (enzymes): sucrose and lactose.
  const figSucLac = figure('Sucrose and lactose. Each shape is one monosaccharide; each line is a glycosidic bond.', 205, ['G', 'Ga', 'F'], 104,
    title('Sucrose', 12, 38) + molecule(row(['G', 'F'], 120, 34), [[0, 1]]) +
    title('Lactose', 12, 88) + molecule(row(['Ga', 'G'], 120, 84), [[0, 1]]),
    'Sucrose: glucose joined to fructose by one glycosidic bond. Lactose: galactose joined to glucose by one glycosidic bond.');

  // Challenge (enzymes): sucrose and the end of an inulin chain.
  const figInvertase = figure('Sucrose and part of an inulin molecule. In both, a fructose unit at the end of the molecule is joined to the next unit by a glycosidic bond.', 300, ['G', 'F'], 200,
    title('Sucrose', 12, 20) + molecule(row(['G', 'F'], 30, 54), [[0, 1]]) + label('fructose unit at the end', 108, 46, 88, 50) +
    title('Inulin', 12, 104) + molecule([['G', 30, 138]].concat(row(['F', 'F', 'F', 'F'], 74, 138)), chainEdges(5)) + label('fructose unit at the end', 206, 194, 206, 153, 'middle'),
    'Sucrose: glucose joined to fructose. Inulin: glucose joined to a chain of fructose units; the last fructose unit is at the end of the chain.');

  /* ---------- Tables ---------- */
  const fructanTable = `<div class="polymer-table-scroll" role="region" tabindex="0" aria-label="Simulated fructose released"><table class="polymer-table"><caption>Simulated results: fructose released in 10 minutes / µmol</caption><thead><tr><th scope="col">Polymer</th><th scope="col">With enzyme</th><th scope="col">No enzyme</th></tr></thead><tbody><tr><th scope="row">Inulin</th><td>13</td><td>1</td></tr><tr><th scope="row">Agavin</th><td>31</td><td>1</td></tr></tbody></table></div>`;
  const specificityTable = `<p>In this simplified example, assume the enzyme preparations contain no detectable reducing sugar and any detected reducing sugar comes from hydrolysis of the carbohydrate being tested.</p><div class="polymer-table-scroll" role="region" tabindex="0" aria-label="Simulated Benedict's test results"><table class="polymer-table"><caption>Simulated results: reducing sugar detected by Benedict’s test after 30 minutes? (Yes = brick-red; No = stayed blue)</caption><thead><tr><th scope="col">Enzyme</th><th scope="col">Starch</th><th scope="col">Cellulose</th><th scope="col">Sucrose</th></tr></thead><tbody>${[['A', 'Yes', 'No', 'No'], ['B', 'No', 'Yes', 'No'], ['C', 'No', 'No', 'Yes'], ['None', 'No', 'No', 'No']].map(([e, ...r]) => `<tr><th scope="row">${e}</th>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const specificitySetup = `<p>A student put three enzymes, A, B and C, with three carbohydrates: starch, cellulose and sucrose. Each tube was kept at the same pH and temperature for 30 minutes and then heated with Benedict’s reagent. A brick-red result shows that a reducing sugar is present. Starch, cellulose and sucrose do not give a brick-red result on their own.</p>${specificityTable}`;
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
      teaching: "<ul><li>A polymer contains repeating smaller units.</li><li>Use the diagram key to identify what each shape represents, then examine the chain.</li></ul>",
      route: 'challenge', title: 'Read the diagram',
      intro: `<p>Chicory roots store carbohydrate as <b>inulin</b>. Agave plants store a similar carbohydrate, an <b>agavin</b>.</p>${figInulin}`,
      prompt: 'Which monosaccharide makes up most of an inulin molecule?', kind: 'choice',
      choices: [['fructose', 'Fructose'], ['glucose', 'Glucose'], ['galactose', 'Galactose'], ['sucrose', 'Sucrose']],
      answer: 'fructose', hints: ['Use the key: which shape is repeated along the chain?'],
      correct: 'The repeated pentagon is fructose. The model shows one glucose unit at one end.', retry: 'Use the key to name the shape that is repeated along the chain.',
      model: 'Fructose.', next: 'poly-challenge-reaction'
    },
    'poly-challenge-reaction': {
      teaching: "<ul><li>Some reactions join smaller molecules; others split larger ones.</li><li>Water can be a reactant or a product. Different biological molecules have different linkages.</li></ul>",
      route: 'challenge', title: 'How the chain is made',
      intro: `${figInulin}<p>Inulin contains glucose and fructose units.</p>`,
      prompt: 'Which describes the reaction that joins two fructose units in inulin?', kind: 'choice',
      choices: [['cond', 'A condensation reaction that forms a glycosidic bond and releases water'], ['hyd', 'A hydrolysis reaction that forms a glycosidic bond and uses water'], ['condpep', 'A condensation reaction that forms a peptide bond and releases water'], ['conduse', 'A condensation reaction that forms a glycosidic bond and uses water']],
      answer: 'cond', hints: ['Is the cell joining molecules or splitting them? Which bond joins monosaccharides?'],
      correct: 'Joining monosaccharides is a condensation reaction: a glycosidic bond forms and a molecule of water is released.', retry: 'Joining molecules is condensation, which releases water. Monosaccharides are joined by glycosidic bonds.',
      model: 'A condensation reaction that forms a glycosidic bond and releases water.', next: 'poly-challenge-water'
    },
    'poly-challenge-water': {
      teaching: "<ul><li>Hydrolysis uses water to break a covalent link.</li><li>For example, three units in one unbranched chain are joined by two links.</li></ul>",
      route: 'challenge', title: 'Count the bonds',
      intro: `${figInulin}<p>One inulin molecule contains 30 monosaccharide units: 1 glucose and 29 fructose.</p>`,
      prompt: 'How many molecules of water are needed to hydrolyse this inulin molecule completely into monosaccharides?', kind: 'number', answer: 29, tolerance: 0,
      hints: ['How many glycosidic bonds join 30 units into one molecule?'],
      correct: '30 units in one molecule are joined by 29 glycosidic bonds, and hydrolysing each bond uses one molecule of water.', retry: 'Count bonds, not units: a chain of n units has n − 1 glycosidic bonds.',
      model: '29. Thirty units in one molecule are joined by 29 glycosidic bonds; hydrolysis of each bond uses one molecule of water.', next: 'poly-challenge-compare'
    },
    'poly-challenge-compare': {
      teaching: "<ul><li>Polysaccharides can differ in both the monosaccharides they contain and the arrangement of their chains.</li><li>Use the diagram key and inspect whether the chains branch.</li></ul>",
      route: 'challenge', title: 'Compare inulin with starch',
      intro: `${figInulin}`,
      prompt: 'Give two differences between the structure of inulin and the structure of starch. (2 marks)', kind: 'written',
      hints: ['Compare the monomers, then compare the shape of the chain. Say what each molecule has.'],
      criteria: marks(['Inulin is (mostly) made of fructose; starch is made of α-glucose.', 'The inulin shown is unbranched; starch contains unbranched amylose and branched amylopectin.', 'Inulin has a glucose unit at one end only / inulin contains two different monosaccharides; starch contains one.']) + '<p>Any two. Each point needs both molecules. Ignore “different monomers” or “different bonds” unless the difference is stated.</p>',
      model: 'Inulin is made mostly of fructose, but starch is made of α-glucose. The inulin shown is unbranched, whereas starch contains both unbranched amylose and branched amylopectin.', next: 'poly-challenge-store'
    },
    'poly-challenge-store': {
      teaching: "<ul><li>Water potential depends on the concentration of dissolved solute particles.</li><li>When comparing equal masses, consider how the size of each molecule affects the number of molecules present.</li></ul>",
      route: 'challenge', title: 'Why store a polymer?',
      intro: `${figInulin}<p>Chicory roots store fructose as inulin, not as free fructose.</p>`,
      prompt: 'Suggest one advantage to the chicory root of storing inulin rather than the same mass of fructose. Explain your answer. (2 marks)', kind: 'written',
      hints: ['Compare the number of molecules in each case. What would many small, soluble molecules do to the water potential of the root cells?'],
      criteria: marks(['Inulin is a large molecule / polymer, so there are far fewer molecules (than in the same mass of fructose).', 'So inulin has less effect on the water potential of the cells / does not lower water potential as much, so less water enters by osmosis.']) + '<p>Accept: inulin can be hydrolysed to fructose when it is needed, for 1 mark. Do not accept “inulin is insoluble”: that information is not given.</p>',
      model: 'Inulin is a polymer, so the same mass is stored in far fewer molecules than as fructose. So it has much less effect on the water potential of the root cells and less water enters them by osmosis.', next: 'poly-challenge-branch'
    },
    'poly-challenge-branch': {
      teaching: "<ul><li>Enzymes act where their substrates can bind to them.</li><li>Use the condition given about where the enzyme acts to compare the accessible sites in the diagrams.</li></ul>",
      route: 'challenge', title: 'Which releases fructose faster?',
      intro: `${figInulin}<p>An enzyme removes fructose units one at a time from the ends of chains. Equal masses of inulin and agavin are used. Assume equal numbers of comparable-length molecules, with their ends equally accessible to the enzyme.</p>`,
      prompt: 'Which would release fructose more rapidly, and why?', kind: 'choice',
      choices: [['agavin', 'Agavin, because it has more chain ends where fructose can be removed'], ['inulin', 'Inulin, because it has more chain ends where fructose can be removed'], ['mass', 'Agavin, because it contains more fructose in the same mass'], ['same', 'Neither, because both are made of fructose']],
      answer: 'agavin', hints: ['The enzyme acts only at chain ends. Look at the shape of each molecule in the diagram: which has more ends?'],
      correct: 'The diagram shows agavin is branched, so it has more chain ends where the enzyme can remove fructose at the same time, as glycogen does with glucose.', retry: 'The enzyme acts only at chain ends. Which molecule has more ends?',
      model: 'Agavin, because it is branched, so it has more chain ends where fructose can be removed.', next: 'poly-challenge-rate'
    },
    'poly-challenge-rate': {
      teaching: "<ul><li>A control can estimate change occurring without the treatment. Rate compares change with time.</li><li>For example, subtracting 2 from 18 gives 16; over four minutes the mean rate is four units per minute.</li></ul>",
      route: 'challenge', title: 'Calculate a rate',
      intro: `<p>The enzyme was added to equal masses of inulin and agavin, at the same pH and temperature. A tube without the enzyme was set up for each carbohydrate. The table shows the fructose present after 10 minutes. These are simulated results.</p>${fructanTable}`,
      prompt: 'Subtract the no-enzyme result, then calculate the mean rate of fructose release from agavin.', unitLabel: 'µmol min⁻¹', kind: 'number', answer: 3, tolerance: 0.05,
      hints: ['Agavin: ⟦31 − 1|10⟧.'],
      correct: '⟦31 − 1|10⟧ = 3.0 µmol min⁻¹. For inulin, ⟦13 − 1|10⟧ = 1.2 µmol min⁻¹.', retry: 'Take away the no-enzyme value first, then divide by the time in minutes.',
      model: '3.0 µmol min⁻¹: ⟦31 − 1|10⟧. For inulin, ⟦13 − 1|10⟧ = 1.2 µmol min⁻¹.', next: 'poly-challenge-evaluate'
    },
    'poly-challenge-evaluate': {
      teaching: "<ul><li>Results can be consistent with a proposed explanation without ruling out alternatives.</li><li>Consider what else differs between samples and whether the measurements show their variation.</li></ul>",
      route: 'challenge', title: 'Evaluate the conclusion',
      intro: `${fructanTable}<p>A student concludes: “Agavin releases fructose faster than inulin only because agavin is branched.”</p>`,
      prompt: 'Evaluate this conclusion. (3 marks)', kind: 'written',
      hints: ['What do the results support? Then: what else could differ between the two molecules, and how strong is the evidence?'],
      criteria: marks(['Supports: the rate is higher for agavin (3.0 µmol min⁻¹) than inulin (1.2 µmol min⁻¹) / 2.5 times higher.', 'Supports: branching gives more chain ends where fructose can be removed.', 'Against: other differences could affect the rate, such as chain length / number of molecules / number of ends in the samples.', 'Against: one result for each / no repeats, so we cannot tell whether the difference is due to chance.', 'Against: the results are simulated.']) + '<p>Any three, including at least one point for and one against.</p>',
      model: 'The rate is higher for agavin (3.0 µmol min⁻¹) than for inulin (1.2 µmol min⁻¹), and branching gives more chain ends where fructose can be removed, so the data fit the conclusion. But “only” is not shown: the two samples may differ in chain length or number of molecules, so the number of ends may differ for other reasons. There is one result for each, with no repeats, so we cannot tell whether the difference is due to chance.', next: null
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
  const enzymesTeaching = `<p>An enzyme’s <b>tertiary structure</b> determines the shape of its <b>active site</b>. Only a substrate that is <b>complementary</b> to the active site can bind and form an <b>enzyme–substrate complex</b>. A different substrate, even one made of the same monomers, may not be complementary, so no enzyme–substrate complexes form and it is not hydrolysed.</p><p>For a clear explanation, name the active site, link its shape to the enzyme’s tertiary structure, and say whether enzyme–substrate complexes form. Writing enzyme–substrate complex in full makes the meaning clear.</p><p>Induced fit: the active site changes shape slightly as the substrate binds. This can strain bonds in the substrate, helping to lower the activation energy. Some enzymes act on more than one related substrate, where part of each substrate is similar.</p>`;
  const enzymeTasks = {
    'enz-learn-wording': {
      route: 'learn', title: 'Explain specificity in exam wording',
      intro: `${figSucLac}<p>Sucrase hydrolyses sucrose but not lactose.</p><p><strong>Worked answer:</strong> The tertiary structure of sucrase gives its active site a specific shape. Sucrose is complementary to the active site, so enzyme–substrate complexes form and sucrose is hydrolysed. Lactose is not complementary to the active site, so no enzyme–substrate complexes form.</p>`,
      prompt: 'Maltase hydrolyses maltose but not sucrose. Which explanation is most complete?', kind: 'choice',
      choices: [['full', 'The tertiary structure of maltase gives its active site a specific shape; sucrose is not complementary to it, so no enzyme–substrate complexes form'], ['vague', 'Maltase is not complementary to sucrose, so it cannot break it down'], ['same', 'Sucrose is the same shape as maltose, so it blocks the enzyme'], ['used', 'Maltase is used up hydrolysing maltose, so none is left for sucrose']],
      answer: 'full', hints: ['Which answer names the active site and links its shape to tertiary structure?'],
      correct: 'It names the active site, links its shape to tertiary structure and says that no enzyme–substrate complexes form.', retry: 'Look for the answer that links the enzyme’s tertiary structure to its active site and mentions enzyme–substrate complexes.',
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
      criteria: marks(['The tertiary structure of lactase gives the active site a specific shape.', 'Lactose is complementary to the active site, so enzyme–substrate complexes form.', 'Sucrose is not complementary to the active site / does not bind, so no enzyme–substrate complexes form.']) + '<p>Write enzyme–substrate complex in full and explain the active site.</p>',
      model: 'The tertiary structure of lactase gives its active site a specific shape. Lactose is complementary to the active site, so enzyme–substrate complexes form and lactose is hydrolysed. Sucrose is not complementary to the active site, so no enzyme–substrate complexes form.', next: null
    },
    'enz-challenge-read': {
      teaching: "<ul><li>A positive Benedict’s test indicates that a reducing sugar was detected under the test conditions.</li><li>Compare the treated result with its control and identify the substrate used.</li></ul>",
      route: 'challenge', title: 'Read the results',
      intro: specificitySetup,
      prompt: 'Which enzyme could be amylase?', kind: 'choice',
      choices: [['a', 'Enzyme A'], ['b', 'Enzyme B'], ['c', 'Enzyme C'], ['none', 'None of them']],
      answer: 'a', hints: ['Amylase hydrolyses starch. Which enzyme gave a brick-red result with starch?'],
      correct: 'Only enzyme A gave a positive reducing-sugar test with starch.', retry: 'Amylase hydrolyses starch. Look down the starch column.',
      model: 'Enzyme A: it is the only enzyme that gave a positive reducing-sugar test with starch.', next: 'enz-challenge-control'
    },
    'enz-challenge-control': {
      teaching: "<ul><li>A control provides a comparison for interpreting a treatment.</li><li>Consider what the untreated sample shows before attributing a change to an enzyme.</li></ul>",
      route: 'challenge', title: 'Why the controls matter',
      intro: specificitySetup,
      prompt: 'The sucrose tube without enzyme stayed blue. What does this result show?', kind: 'choice',
      choices: [['control', 'Sucrose is a non-reducing sugar, so the brick-red result with enzyme C came from hydrolysis'], ['none', 'Sucrose cannot be hydrolysed by any enzyme'], ['reducing', 'Sucrose is a reducing sugar'], ['denatured', 'The Benedict’s reagent did not work']],
      answer: 'control', hints: ['Is sucrose a reducing sugar? What do glucose and fructose give with Benedict’s reagent?'],
      correct: 'Sucrose is non-reducing, so a brick-red result means it was hydrolysed into glucose and fructose, which are reducing sugars.', retry: 'Sucrose is a non-reducing sugar. Its monomers are reducing sugars.',
      model: 'Sucrose is a non-reducing sugar, so the brick-red result with enzyme C shows it was hydrolysed into reducing sugars.', next: 'enz-challenge-score'
    },
    'enz-challenge-score': {
      teaching: "<ul><li>A complete biological explanation links a structural feature to an interaction and an outcome.</li><li>Compare what each proposed explanation includes and what it leaves unstated.</li></ul>",
      route: 'challenge', title: 'Compare the explanations',
      intro: `${specificityTable}<p>For this comparison, assume enzyme A cannot bind cellulose. Two students explain why it does not hydrolyse cellulose.</p><p><strong>Answer 1:</strong> “Enzyme A is not complementary to cellulose.”</p><p><strong>Answer 2:</strong> “The tertiary structure of enzyme A gives its active site a specific shape. Cellulose is not complementary to the active site, so no enzyme–substrate complexes form.”</p>`,
      prompt: 'Which is the best judgement?', kind: 'choice',
      choices: [['two', 'Answer 2 is more complete, because it names the active site, links its shape to the enzyme’s tertiary structure and says no enzyme–substrate complexes form'], ['same', 'Both explanations are equally complete, because both say “not complementary”'], ['one', 'Answer 1 is more complete, because it is more concise'], ['twolong', 'Answer 2 is more complete simply because it is longer']],
      answer: 'two', hints: ['Which answer says where on the enzyme cellulose would need to bind?'],
      correct: 'Answer 1 does not name the active site, so it misses the key part of the explanation.', retry: 'Check each answer for the active site, tertiary structure and enzyme–substrate complexes.',
      model: 'Answer 2 is more complete: it names the active site, links its shape to the enzyme’s tertiary structure and says no enzyme–substrate complexes form.', next: 'enz-challenge-explain'
    },
    'enz-challenge-explain': {
      teaching: "<ul><li>Enzyme–substrate interactions depend on complementary features, and proteins have a specific three-dimensional structure.</li><li>A negative test result reports what was not detected under those conditions; it does not prove a process is impossible.</li></ul>",
      route: 'challenge', title: 'Explain the specificity',
      intro: `${specificityTable}<p>Starch is made of α-glucose. Cellulose is made of β-glucose, with alternate units inverted.</p>`,
      prompt: 'Suggest why enzyme B gave a positive test with cellulose but not starch. (3 marks)', kind: 'written',
      hints: ['Start with tertiary structure and the active site. Then deal with cellulose and starch in turn.'],
      criteria: marks(['The tertiary structure of B gives its active site a specific shape.', 'Cellulose is complementary to the active site, so enzyme–substrate complexes form (and a reducing sugar is released, giving brick-red).', 'Starch may not bind effectively to the active site, so little or no reducing sugar is detected.']) + '<p>Name the active site and write enzyme–substrate complex in full.</p>',
      model: 'The tertiary structure of enzyme B gives its active site a specific shape. Cellulose is complementary to the active site, so enzyme–substrate complexes form and it is hydrolysed to reducing sugars, giving a brick-red result. Starch has a different arrangement of α-glucose units, so it may not bind effectively. A blue result shows that no reducing sugar was detected, not that binding or hydrolysis is impossible.', next: 'enz-challenge-fit'
    },
    'enz-challenge-fit': {
      teaching: "<ul><li>Activation energy is the minimum energy needed for a reaction to occur.</li><li>Compare how each model describes the fit between the enzyme and substrate.</li></ul>",
      route: 'challenge', title: 'How the enzyme speeds the reaction',
      intro: '<p>Enzyme B is a cellulase. It speeds up the hydrolysis of glycosidic bonds in cellulose.</p>',
      prompt: 'Which statement uses the induced-fit model to explain how B lowers the activation energy?', kind: 'choice',
      choices: [['induced', 'The active site changes shape slightly as cellulose binds, which can put strain on glycosidic bonds'], ['lock', 'Cellulose changes shape to fit a rigid active site'], ['heat', 'The enzyme supplies heat energy to break the glycosidic bonds'], ['water', 'The enzyme removes water from the glycosidic bonds']],
      answer: 'induced', hints: ['In induced fit, which part changes shape, and what happens to bonds in the substrate?'],
      correct: 'As the substrate binds, the active site changes shape slightly; this can put strain on bonds in the substrate, helping to lower the activation energy.', retry: 'In induced fit, the active site changes shape slightly as the substrate binds.',
      model: 'The active site changes shape slightly as cellulose binds, which can put strain on glycosidic bonds and help lower the activation energy.', next: 'enz-challenge-related'
    },
    'enz-challenge-related': {
      teaching: "<ul><li>Molecules with related structural features may interact with the same protein.</li><li>A difference in rate alone does not establish which molecular step caused it.</li></ul>",
      route: 'challenge', title: 'One enzyme, two substrates',
      intro: `<p>Invertase, from yeast, hydrolyses the glycosidic bond that joins a fructose unit at the end of a molecule to the next unit. It hydrolyses sucrose rapidly and inulin, a fructose polymer from chicory, slowly.</p>${figInvertase}`,
      prompt: 'Suggest why invertase can hydrolyse inulin, but more slowly than sucrose.', kind: 'choice',
      choices: [['part', 'The end of inulin is similar to part of sucrose, so it may bind to the active site, but differences may reduce binding or the reaction rate'], ['any', 'The active site can change to become complementary to any carbohydrate'], ['first', 'Inulin must first be hydrolysed to sucrose'], ['two', 'Invertase has a different active site for each substrate']],
      answer: 'part', hints: ['Compare the labelled ends of the two molecules. What does the rest of the inulin chain add?'],
      correct: 'Both have a fructose unit at the end, joined by a glycosidic bond. This may allow both to bind; the rest of inulin could affect binding or the reaction rate. The result alone does not establish why the rates differ.', retry: 'Look at the labelled fructose units. Both molecules share this region, but inulin is not identical to sucrose.',
      model: 'The end of inulin is similar to part of sucrose, so it may bind to the active site, but differences may reduce binding or the reaction rate.', next: 'enz-challenge-gut'
    },
    'enz-challenge-gut': {
      teaching: "<ul><li>Different organisms have different sets of enzymes.</li><li>Digested molecules can be used in metabolism; link any available substrate to the organisms that can use it.</li></ul>",
      route: 'challenge', title: 'Apply it to digestion',
      intro: `<p>Humans do not make an enzyme that hydrolyses the glycosidic bonds between fructose units in inulin, and inulin is not absorbed intact in the small intestine. Some bacteria in the large intestine make such an enzyme.</p>${figInvertase}`,
      prompt: 'Suggest how eating inulin could increase the number of these bacteria in the large intestine. (3 marks)', kind: 'written',
      hints: ['Follow the inulin: what happens in the small intestine, and what can the bacteria do with it?'],
      criteria: marks(['Inulin is not hydrolysed by human enzymes or absorbed intact in the small intestine, so it reaches the large intestine.', 'The bacterial enzyme is complementary / forms enzyme–substrate complexes, so the bacteria hydrolyse inulin to fructose (and glucose).', 'The bacteria use fructose in respiration or fermentation, releasing energy for growth and cell division.']) + '<p>Do not restate the question (“inulin increases the bacteria”) without saying how.</p>',
      model: 'Inulin is not hydrolysed by human digestive enzymes or absorbed intact in the small intestine, so it reaches the large intestine. The bacteria’s enzyme forms enzyme–substrate complexes with inulin and hydrolyses it to fructose. The bacteria use fructose in respiration or fermentation, releasing energy for growth and cell division, so their number may increase.', next: 'enz-challenge-evaluate'
    },
    'enz-challenge-evaluate': {
      teaching: "<ul><li>A chemical test reports what was detected under its stated conditions.</li><li>Controls provide a comparison, and repeated measurements help assess variation.</li></ul>",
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
      practicalId: `polymer-${concept}`, pageHeadingId: 'polymer-heading', topicHref: '/ocr-biology-a/module2/polysaccharides/', showTopicLink: false,
      storagePrefix: `narajos.ocr-a.biology.polymer-evidence.v1.${concept}.`, memory: Object.create(null),
      tasks: lesson.tasks, previousTask: lesson.previousTask, modeMatches: lesson.modeMatches, singleReteach: true,
      routeInfo: {learn: {title: 'Learn', ...lesson.learn}, challenge: {title: 'Challenge', ...lesson.challenge}},
      targetedTeaching: () => lesson.teaching, reteachTarget: id => lesson.reteach(id)
    });
  }
  window.OcrPolymerEvidence = {
    lessons,
    heading: concept => concept === 'enzymes' ? 'Enzyme specificity' : 'Unfamiliar polymers',
    mount(host, options = {}) {
      const concept = Object.hasOwn(pilots, options.concept) ? options.concept : 'polysac';
      const route = options.route === 'challenge' ? 'challenge' : 'learn';
      const tasks = lessons[concept].tasks;
      const id = tasks[options.task]?.route === route ? options.task : lessons[concept][route].first;
      host.classList.add('polymer-pilot');
      const unmount = pilots[concept].mount(host, {...options, route, task: id});
      const revise = document.createElement('a'); revise.href = '/ocr-biology-a/cells/revise/?lesson=polysaccharides#lesson-a1-polysac'; revise.textContent = 'Revise';
      host.querySelector('.osm-routes a').after(revise);
      return unmount;
    }
  };
})();
