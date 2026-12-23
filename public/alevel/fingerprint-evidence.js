/* Original simulated fingerprint evidence for AQA Biology 3.8.4.3. */
(function () {
  'use strict';
  const gel = window.ALevelGeneRegulationFigures?.render('a8', 'fingerprint', 1) || '';
  const table = (caption, columns, rows) => `<p class="fingerprint-scroll-hint">Scroll the table sideways to see all columns.</p><div class="fingerprint-table-scroll" role="region" tabindex="0" aria-label="${caption}"><table class="fingerprint-table"><caption>${caption}</caption><thead><tr>${columns.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map((cell, i) => i ? `<td>${cell}</td>` : `<th scope="row">${cell}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const C = window.ALevelLessonChallenges;
  /* Gel picture for three loci: lanes are known parent, offspring, candidate P and candidate Q. Longer fragments sit nearer the wells. */
  const gelLanes = ['Known parent', 'Offspring', 'Candidate P', 'Candidate Q'];
  const gelPanel = (oy, locus, top, lanes, withLabels) => {
    const y = len => oy + 8 + (top - len) * 0.85;
    const lx = k => 58 + 44 * k;
    let out = `<rect x="36" y="${oy}" width="176" height="84" fill="#e7edf3" stroke="#8a97a6" stroke-width="1"/>`;
    for (let v = top - 80; v <= top; v += 20) out += `<path d="M32 ${y(v)}h4" stroke="#000" stroke-width="1"/><text x="29" y="${y(v) + 5}" font-size="14" text-anchor="end" fill="#000">${v}</text>`;
    lanes.forEach((bands, k) => {
      const cx = lx(k);
      out += `<rect x="${cx - 12}" y="${oy - 7}" width="24" height="5" fill="#8a97a6"/>`;
      if (withLabels) out += `<text transform="translate(${cx + 5} ${oy - 12}) rotate(-90)" font-size="14" fill="#000">${gelLanes[k]}</text>`;
      bands.forEach(b => { out += `<rect x="${cx - 12}" y="${y(b) - 2}" width="24" height="4" fill="#2f4a66"/>`; });
    });
    return out + `<text x="220" y="${oy + 47}" font-size="14" fill="#000">Locus ${locus}</text>`;
  };
  const gelFig = C.figure('fingerprint-parents-gel-fig', 'Fragment lengths in base pairs at three loci for the known parent, the offspring, candidate P and candidate Q. Locus A: known parent 110 and 130, offspring 110 and 150, P 150 and 170, Q 120 and 150. Locus B: known parent 210 and 230, offspring 230 and 250, P 250 and 270, Q 220 and 250. Locus C: known parent 310 and 330, offspring 330 and 350, P 340 and 350, Q 350 and 370.', '0 0 300 392',
    gelPanel(108, 'A', 180, [[110, 130], [110, 150], [150, 170], [120, 150]], true)
    + gelPanel(204, 'B', 280, [[210, 230], [230, 250], [250, 270], [220, 250]])
    + gelPanel(300, 'C', 380, [[310, 330], [330, 350], [340, 350], [350, 370]]), '', '20rem');
  const assumptions = '<p>All profiles here are <strong>simulated</strong>. Each locus is an autosomal VNTR location in a diploid organism. Numbers are the lengths of the detected fragments in base pairs (bp), including the same flanking sequence at that locus. Each locus is analysed separately with the same method for all samples, and a suitable size marker is used. Compare lengths <em>within the same locus</em>. Unless a task says otherwise, samples are single-source, the fragments at each locus are resolved and both alleles are detected. One band at a locus can represent two alleles of the same length. In this model, equal lengths at the same locus represent the same allele; real fragments of the same length can have different sequences.</p>';
  const interpretation = '<p>Each offspring normally inherits one allele at each autosomal locus from each biological parent. Compare both alleles within each locus; a length absent from the known parent normally has to be supplied by the other parent. A rare mutation, a poor or mixed sample, or a laboratory error can make an apparent mismatch need investigation.</p><p>A compatible profile supports a possible relationship or source at the tested loci. A few matching lengths cannot establish unique identity, a parentage probability, or how or when DNA was deposited. Consider reference quality, additional loci and independent evidence.</p>';
  const travel = '<p>Negatively charged DNA moves towards the positive electrode. Under the same gel conditions, shorter fragments travel further from the wells. A size marker with known fragments helps estimate length; a band position is not itself a length unless it is compared with a suitable marker.</p>';
  const tasks = {
    'learn-travel': {
      route:'learn', title:'From length to a gel band',
      intro:`<div class="osm-explanation"><div><p>At a VNTR locus, individuals can have different numbers of repeats. With the same flanking sequence, different repeat counts can give fragments of different lengths. PCR can produce copies for analysis.</p>${travel}</div>${gel}</div><p>In a simulated gel, two fragments from the same locus are 180 bp and 260 bp. Both start at wells at the negative end.</p>`,
      prompt:'Which fragment travels further from the wells in this gel?',kind:'choice', choices:[['180','180 bp'],['260','260 bp'],['same','Both travel the same distance']],answer:'180',
      hints:['Compare fragment length: which moves through the gel mesh more easily?'],
      correct:'The 180 bp fragment is shorter, so it travels further towards the positive electrode in the same gel.',
      retry:'Distance travelled is not the same as length. Compare the two fragment lengths again.',
      model:'The 180 bp fragment is shorter and travels further from the wells towards the positive electrode.', next:'learn-worked'
    },
    'learn-worked': {
      route:'learn',title:'Follow inheritance at each locus',
      intro:`${assumptions}${table('Worked family profile: fragment lengths (bp)', ['Locus','Known parent','Offspring','Possible other parent'], [['A','100, 140','100, 180','160, 180'],['B','210, 250','250, 270','210, 270'],['C','310, 330','310, 350','330, 350']])}<p><strong>Worked example:</strong> At A, the known parent can supply 100 bp but has no 180 bp allele. The other biological parent would normally supply 180 bp; the possible parent has it. At B, 250 bp can come from the known parent and 270 bp from the possible parent. This is compatibility at the tested loci, not proof of parentage.</p>`,
      prompt:'At locus C, which offspring allele would the other biological parent normally supply?',kind:'choice',choices:[['350','350 bp'],['310','310 bp only'],['330','330 bp']],answer:'350',
      hints:['Which C length in the offspring is absent from the known parent?'],
      correct:'The known parent has 310 and 330 bp, so the 350 bp offspring allele would normally come from the other parent. The possible parent has 350 bp.',
      retry:'Compare the offspring and known parent at locus C only; one offspring length is absent from the known parent.',
      model:'The other parent would normally supply 350 bp. It is absent from the known parent but present in the possible parent. Rare mutation is an alternative to investigate for a mismatch.',next:'learn-guided'
    },
    'learn-guided': {
      route:'learn',title:'Compare possible parents',
      intro:`${assumptions}<p>Assume no mutation in this comparison. These are the complete detected lengths at three loci.</p>${table('Guided family profile: fragment lengths (bp)', ['Locus','Known parent','Offspring','Candidate K','Candidate L'], [['A','100, 140','140, 160','100, 160','120, 160'],['B','200, 240','240, 260','200, 260','200, 220'],['C','300, 320','320, 340','340, 360','300, 340']])}<p>At A, both candidates have the 160 bp length not found in the known parent. Now compare B and C too.</p>`,
      prompt:'Which statement is supported by the three loci under these assumptions?',kind:'choice',choices:[['k','K is compatible; L lacks a required length at B'],['both','Both K and L have every required length'],['proof','K is proved to be the biological parent']],answer:'k',
      hints:['Identify the offspring length absent from the known parent at B, then check both candidates at B.'],
      correct:'K has 160, 260 and 340 bp at A, B and C respectively. L lacks the required 260 bp at B. Compatibility alone does not prove parentage.',
      retry:'At B the known parent can supply 240 bp; compare the other offspring length with both candidates.',
      model:'K is compatible at A, B and C. L lacks the required 260 bp at B under the no-mutation and complete-profile assumptions. Additional evidence is needed to establish parentage.',next:'learn-independent'
    },
    'learn-independent': {
      route:'learn',title:'Apply the comparison independently',
      intro:`${assumptions}<p>A single-source trace and two reference samples were analysed successfully at these loci.</p>${table('Trace and reference profiles: fragment lengths (bp)', ['Locus','Trace','Reference R','Reference T'], [['A','100, 140','100, 140','100, 160'],['B','210, 230','210, 230','210, 230'],['C','320','320','320']])}`,
      prompt:'Which reference is compatible with the trace at all three loci? Explain the comparison and one limitation of the conclusion.',kind:'written',
      hints:['Compare the lengths at A, B and C separately. What can a few loci tell you about a source?'],
      criteria:'Identify R; compare all three loci and note T differs at A; explain that a few shared lengths do not uniquely identify a source or establish how DNA arrived.',
      model:'R has the same detected lengths as the trace at all three loci; T differs at A (160 rather than 140 bp). R is compatible with the trace at these loci, but another person could share them. More loci, reliable references and other evidence are needed; the profile does not say how the DNA arrived.',next:null
    },
    'challenge-length': {
      route:'challenge',title:'Read an unfamiliar gel',
      intro:'<p>Three simulated fragments from one locus are 150, 230 and 310 bp. They start at the same wells and are run together in a gel. A size marker has already been used to estimate their lengths.</p>',
      prompt:'Which order is expected from closest to the wells to furthest away?',kind:'choice',choices:[['long-first','310, 230, 150 bp'],['short-first','150, 230, 310 bp'],['arbitrary','150, 310, 230 bp']],answer:'long-first',
      hints:['Which fragment is longest? Longer fragments travel a shorter distance through the gel.'],
      correct:'The longest fragment (310 bp) travels least far and the shortest (150 bp) furthest.',
      retry:'Order by travel distance, starting with the fragment that moves least far.',
      model:'310, 230, 150 bp: longer fragments travel a shorter distance under the same conditions.',next:'challenge-parents'
    },
    'challenge-parents': {
      route:'challenge',title:'When two candidates fit',
      intro:`${assumptions}<p>Assume no mutation for this comparison. The picture shows the fragments at three loci, with the lanes in the same order at each locus.</p>${gelFig}`,
      prompt:'What can be concluded about P and Q from these three loci?',kind:'choice',choices:[['both','Both are compatible at these loci'],['p','P is the only possible parent'],['q','Q is the only possible parent']],answer:'both',
      hints:['Find the required length at each locus and check whether each candidate has it.'],
      correct:'Both P and Q have the required 150, 250 and 350 bp lengths at A, B and C. The three loci do not distinguish them.',
      retry:'At each locus, compare the offspring length absent from the known parent with both candidates.',
      model:'Both are compatible: each has 150 bp at A, 250 bp at B and 350 bp at C. Test more loci and consider other evidence; this table gives no parentage probability.',next:'challenge-mismatch'
    },
    'challenge-mismatch': {
      route:'challenge',title:'A length that neither parent has',
      intro:`<p>A plant nursery crossed two plants of a diploid species and grew a seedling. One plant produced the egg cell and the other produced the pollen. At two other VNTR loci, the seedling’s lengths fit both parents. The table shows a third locus.</p>${table('Lengths at one locus (bp)', ['Plant','Lengths'], [['Egg parent','300, 320'],['Pollen parent','320, 360'],['Seedling','320, 340']]).replace(/^<p.*?<\/p>/, '').replace('class="fingerprint-table"', 'class="fingerprint-table fingerprint-table-short"')}`,
      prompt:'Suggest two reasons why the seedling has a 340 bp fragment. (2 marks)',kind:'written',
      hints:['Think about the DNA, the cross and how the samples were handled.'],
      criteria:'<p>Mark points (any two):</p><ul><li>A mutation changed the number of repeats.</li><li>Pollen from a different plant fertilised the egg cell.</li><li>The samples were mixed up or contaminated.</li></ul>',
      model:'Neither proposed parent has a 340 bp fragment at this locus. A mutation may have changed the number of repeats, so the fragment is a different length. Pollen from a different plant may have fertilised the egg cell. The samples may have been mixed up or contaminated. Repeating the test and comparing more loci would help to show which reason is correct.',next:'challenge-mixture'
    },
    'challenge-mixture': {
      route:'challenge',title:'Interpret a model mixture',
      intro:`<p>In this simulated trace, exactly two people contributed DNA and all their alleles at this VNTR locus were detected. The trace shows fragments of 100, 140 and 160 bp. One contributor has fragments of 100 and 140 bp. Two possible second contributors have these lengths:</p>${table('Possible contributors at the same locus (bp)', ['Reference','Detected lengths'], [['X','100, 160'],['Y','100, 180']])}`,
      prompt:'Which possible second contributor fits the stated mixture model?',kind:'choice',choices:[['x','X fits; Y would add a 180 bp band'],['y','Y fits; X would add a 160 bp band'],['certain','X is uniquely identified as the contributor']],answer:'x',
      hints:['Combine each candidate’s bands with those of the known contributor. Shared lengths appear at the same position.'],
      correct:'The union for the known contributor and X is 100, 140 and 160 bp. Y would also produce 180 bp in this complete-detection model. X is compatible, not uniquely identified.',
      retry:'List the combined lengths for each possible pair, including any additional length.',
      model:'X is compatible: 100, 140 and 160 bp are expected together. Y would add 180 bp, which is not observed under the stated assumptions. A different person could share X’s lengths.',next:'challenge-incomplete'
    },
    'challenge-incomplete': {
      route:'challenge',title:'A missing band',
      intro:`<p>A trace is compared with suspect R at two VNTR loci, A and B. The control for locus B failed, so some B fragments may not have been detected.</p>${table('Trace and reference: fragment lengths (bp)', ['Locus','Trace','Reference R'], [['A','100, 140','100, 140'],['B','200 detected; completeness unknown','200, 240']])}`,
      prompt:'A student says: “R is excluded because the trace has no 240 bp band at B.” Evaluate this claim. (3 marks)',kind:'written',
      hints:['Is the trace known to show every allele at B?'],
      criteria:'<p>Mark points:</p><ul><li>The B control failed, so the 240 bp fragment may be present but not detected; R cannot be excluded.</li><li>Locus A matches, but one locus is not enough to show a match.</li><li>Repeat the test at B with working controls / test more loci.</li></ul>',
      model:'R cannot be excluded on the basis of the undetected 240 bp band: the failed control means the allele could have been missed. Whether the B profile is complete is unknown. The A lengths agree, but they do not establish a full match. Investigate the failed control and repeat B or obtain another suitable sample.',next:'challenge-contamination'
    },
    'challenge-contamination': {
      route:'challenge',title:'Evaluate a reported match',
      intro:'<p>In a simulated investigation, a trace and a suspect’s reference sample show the same fragment lengths at four VNTR loci. A negative control prepared without sample or reference DNA also produced a band.</p>',
      prompt:'A lawyer says: “The DNA proves the suspect was at the scene.” Evaluate this statement. (3 marks)',kind:'written',
      hints:['Consider both the failed negative control and what matching lengths can tell you about deposition.'],
      criteria:'<p>Mark points:</p><ul><li>The matching lengths are compatible with a shared source. Other people could share the same lengths.</li><li>The unexpected band suggests possible contamination or another problem with the run. Investigate it and repeat with valid controls.</li><li>Even a valid match does not show when or how DNA was deposited, so it cannot establish that the suspect was present.</li></ul>',
      model:'Matching lengths at four loci are compatible with a shared source, but the negative control suggests possible contamination, so the run needs investigation. Even a valid profile cannot establish when or how DNA was deposited or prove presence. Repeat with valid controls, check the reference and use more loci and independent evidence.',next:null
    }
  };
  const previousTask = {'learn-worked':'learn-travel','learn-guided':'learn-worked','learn-independent':'learn-guided','challenge-parents':'challenge-length','challenge-mismatch':'challenge-parents','challenge-mixture':'challenge-mismatch','challenge-incomplete':'challenge-mixture','challenge-contamination':'challenge-incomplete'};
  const routeInfo = {
    learn:{title:'Learn',description:'Read fragment lengths, then compare profiles and their limits.',first:'learn-travel'},
    challenge:{title:'Challenge',description:'Interpret unfamiliar family, mixture and trace evidence.',first:'challenge-length'}
  };
  const pilot = window.NarajosLearningPilot.create({
    practicalId:'theory-a8-fingerprint', pageHeadingId:'fingerprint-heading',topicHref:'#topic-a8',showTopicLink:false,singleReteach:true,allowPaperResponses:true,
    storagePrefix:'narajos.fingerprint-evidence.pilot.v1.',tasks,previousTask,routeInfo,
    targetedTeaching:(route,id) => id==='learn-travel'||id==='challenge-length' ? travel : assumptions+interpretation,
    reteachTarget:(id) => id==='learn-travel'||id==='challenge-length' ? 'learn-travel' : 'learn-worked'
  });
  window.ALevelFingerprintEvidence = {
    tasks,
    mount(host,options) {
      host.classList.add('fingerprint-pilot');
      const stop=pilot.mount(host,options);
      const nav=host.querySelector('.osm-routes');
      const revise=document.createElement('a');
      revise.href='#lesson-a8-fingerprint'; revise.textContent='Revise';
      nav.insertBefore(revise,nav.querySelector('a:nth-child(2)'));
      return stop;
    }
  };
})();
