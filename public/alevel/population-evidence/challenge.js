/* AQA Topic 7: one Challenge for variation and selection, one for speciation (17 December 2026).
   Course order: … gene pools → Hardy–Weinberg → variation and selection → speciation. The
   selection set may use Hardy–Weinberg; only the speciation set uses gene flow, isolation and drift. */
(function () {
  'use strict';
  const marks = items => `<p>Mark points:</p><ul>${items.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const table = (caption, headers, rows) => `<div class="osm-table-wrap" tabindex="0" role="region" aria-label="${caption}"><table><caption>${caption}</caption><thead><tr>${headers.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const mothIntro = '<p>The peppered moth rests on tree trunks by day and is eaten by birds. A single gene controls its colour: the allele for the dark form is dominant to the allele for the pale form. In the 1800s, soot from factories darkened tree trunks near Manchester.</p>';
  const mothTable = table('Percentage of moths near Manchester that were dark (approximate)', ['Year', 'Dark moths / %'], [['1848', '2'], ['1895', '95']]);
  const kettlewellTable = table('Moths released and recaptured in a polluted wood near Birmingham, 1953', ['Moths', 'Released', 'Recaptured'], [['Dark', '154', '82'], ['Pale', '64', '16']]);
  const flyTable = table('Simulated results for two groups of flies living in the same area', ['Measurement', 'Apple group', 'Hawthorn group'], [['Peak breeding', 'late August', 'mid September'], ['Matings within own group / %', '94', '93'], ['Lab hybrids fertile?', 'yes', 'yes']]);

  const teaching = {
    varsel: '<p>Individuals vary in phenotype because of genetic and environmental factors. <b>Mutation</b> creates new alleles; meiosis and random fertilisation produce new combinations. Predation, disease and competition cause <b>differential survival and reproduction</b>: individuals with advantageous phenotypes are more likely to reproduce and pass on their alleles, so <b>allele frequencies change</b>.</p><p><b>Directional selection</b> favours one extreme; <b>stabilising selection</b> favours the intermediate; disruptive selection favours both extremes.</p>',
    speciation: '<p>A <b>species</b> is a group of organisms that can interbreed to produce fertile offspring. Reduced <b>gene flow</b> lets populations diverge: mutation, natural selection and <b>genetic drift</b> change allele frequencies differently. When the populations can no longer interbreed to produce fertile offspring, they are separate species.</p><p><b>Allopatric</b>: separated geographically. <b>Sympatric</b>: in the same area but separated another way, such as breeding at different times. Genetic drift (chance change in allele frequency) is important in small populations.</p>'
  };

  const sets = {
    varsel: {
      'vs-birth': {
        route: 'challenge', title: 'Name the selection',
        intro: '<p>Human babies born at very low or very high birth mass are less likely to survive than babies of intermediate mass.</p>',
        prompt: 'Which type of selection acts on human birth mass?', kind: 'choice',
        choices: [['stab', 'Stabilising selection'], ['dir', 'Directional selection'], ['disr', 'Disruptive selection'], ['none', 'No selection, because birth mass is affected by the environment']],
        answer: 'stab', hints: ['Which phenotype is favoured: one extreme, both extremes or the middle?'],
        correct: 'The intermediate phenotype is favoured, so this is stabilising selection.', retry: 'Look at which birth masses survive best.',
        model: 'Stabilising selection.', next: 'vs-twins'
      },
      'vs-twins': {
        route: 'challenge', title: 'Sources of variation',
        intro: '<p>Identical twins have the same alleles. Twins raised apart often differ slightly in height and body mass.</p>',
        prompt: 'What causes these differences?', kind: 'choice',
        choices: [['env', 'Environmental factors, such as diet'], ['mut', 'Mutations in every cell'], ['meiosis', 'Crossing over in meiosis'], ['selection', 'Natural selection acting on each twin']],
        answer: 'env', hints: ['The twins have the same alleles.'],
        correct: 'With identical alleles, differences in phenotype come from environmental factors.', retry: 'Crossing over makes gametes differ; the twins came from one fertilised egg.',
        model: 'Environmental factors.', next: 'vs-origin'
      },
      'vs-origin': {
        route: 'challenge', title: 'Where did the allele come from?',
        intro: mothIntro + mothTable,
        prompt: 'In 1848 a few moths were already dark. How did the allele for the dark form first arise?', kind: 'choice',
        choices: [['mut', 'By a mutation'], ['soot', 'The soot caused the allele to form'], ['cross', 'By crossing over between the two alleles'], ['need', 'Moths changed colour because they needed camouflage']],
        answer: 'mut', hints: ['Which process creates new alleles?'],
        correct: 'New alleles arise by mutation. Selection does not create alleles; it changes their frequency.', retry: 'Selection and the environment do not create new alleles.',
        model: 'By a mutation.', next: 'vs-hw'
      },
      'vs-hw': {
        route: 'challenge', title: 'Use Hardy–Weinberg',
        intro: `${mothIntro}${mothTable}<p>Assume the population in 1895 was in Hardy–Weinberg equilibrium for this gene.</p>`,
        prompt: 'Calculate the frequency of the dark allele in 1895. Give your answer to two decimal places.', kind: 'number', answer: 0.78, tolerance: 0.005,
        hints: ['Pale moths are homozygous recessive: q² = 0.05. Find q, then p = 1 − q.'],
        correct: 'q² = 0.05, so q = 0.22 and p = 1 − 0.22 = 0.78.', retry: 'Start from the pale moths: they are homozygous recessive, so q² is their frequency.',
        model: '0.78 (q² = 0.05, q = 0.224, p = 0.776).', next: 'vs-explain'
      },
      'vs-explain': {
        route: 'challenge', title: 'Explain the change',
        intro: mothIntro + mothTable,
        prompt: 'Explain how the percentage of dark moths increased between 1848 and 1895. (4 marks)', kind: 'written',
        hints: ['Variation → which moths are eaten → who reproduces → what happens to the allele frequency.'],
        criteria: marks(['There was variation in colour; the dark allele arose by mutation.', 'On soot-darkened trunks, dark moths were better camouflaged, so fewer were eaten by birds.', 'Dark moths were more likely to survive and reproduce, passing on the dark allele.', 'So the frequency of the dark allele increased over generations (directional selection).']),
        model: 'The dark allele arose by mutation, so moths varied in colour. On soot-darkened trunks, dark moths were better camouflaged, so birds ate fewer of them. Dark moths were more likely to survive and reproduce, passing on the dark allele, so its frequency increased over many generations: directional selection.', next: 'vs-recapture'
      },
      'vs-recapture': {
        route: 'challenge', title: 'A release experiment',
        intro: `<p>In 1953, Bernard Kettlewell released marked dark and pale moths in a polluted wood, then caught moths again on later nights.</p>${kettlewellTable}`,
        prompt: 'Calculate the percentage of released dark moths that were recaptured. Give your answer to the nearest whole number.', unitLabel: '%', kind: 'number', answer: 53, tolerance: 0.5,
        hints: ['⟦82|154⟧ × 100.'],
        correct: '⟦82|154⟧ × 100% = 53%. For pale moths, ⟦16|64⟧ × 100% = 25%.', retry: 'Divide the number recaptured by the number released, then multiply by 100.',
        model: '53% (pale: 25%).', next: 'vs-clean'
      },
      'vs-clean': {
        route: 'challenge', title: 'Cleaner air',
        intro: '<p>After clean air laws were passed in the 1950s, soot levels fell and tree trunks became paler. The percentage of dark moths near Manchester fell over the following decades.</p>',
        prompt: 'Which type of selection explains this fall?', kind: 'choice',
        choices: [['dir', 'Directional selection, now favouring the pale form'], ['stab', 'Stabilising selection, favouring the intermediate'], ['disr', 'Disruptive selection, favouring both forms'], ['mut', 'Mutation of dark alleles back to pale']],
        answer: 'dir', hints: ['Which phenotype is now favoured?'],
        correct: 'The pale extreme is now favoured, so directional selection shifts the frequency back towards pale.', retry: 'One colour is favoured over the other.',
        model: 'Directional selection favouring the pale form.', next: 'vs-evaluate'
      },
      'vs-evaluate': {
        route: 'challenge', title: 'Evaluate the conclusion',
        intro: `${kettlewellTable}<p>A student concludes: “Birds eating pale moths caused the increase in dark moths.”</p>`,
        prompt: 'Use the data to evaluate this conclusion. (4 marks)', kind: 'written',
        hints: ['What does recapture show? Does it show why moths were missing? Were conditions natural?'],
        criteria: marks(['For: 53% of dark moths were recaptured compared with 25% of pale moths, so more dark moths survived.', 'Against: recapture does not show why moths were not recaptured / they may have moved away or died for other reasons; predation by birds was not measured here.', 'Against: one wood and one year; released moths may not behave like wild moths (e.g. where they rest).', 'Against: survival alone does not show that dark moths reproduced more / that the allele frequency changed.']) + '<p>Any four, including at least one point for and one against.</p>',
        model: 'More dark moths were recaptured (53%) than pale moths (25%), which fits dark moths surviving better in a polluted wood. But recapture does not show why moths were missing: they may have flown away or died for other reasons, and predation was not measured here. The data come from one wood in one year, released moths may not rest where wild moths do, and survival alone does not show differences in reproduction.', next: null
      }
    },
    speciation: {
      'sp-mule': {
        route: 'challenge', title: 'Same species?',
        intro: '<p>A horse and a donkey can mate. Their offspring, a mule, is healthy but infertile.</p>',
        prompt: 'Are horses and donkeys the same species?', kind: 'choice',
        choices: [['no', 'No, because their offspring are not fertile'], ['yes', 'Yes, because they can mate and produce offspring'], ['yesmule', 'Yes, because the mule is healthy'], ['notsure', 'It depends on whether they live in the same area']],
        answer: 'no', hints: ['A species can interbreed to produce what kind of offspring?'],
        correct: 'Members of one species interbreed to produce fertile offspring. Mules are infertile, so horses and donkeys are separate species.', retry: 'Producing offspring is not enough: are the offspring fertile?',
        model: 'No, because their offspring are infertile.', next: 'sp-squirrels'
      },
      'sp-squirrels': {
        route: 'challenge', title: 'Two sides of a canyon',
        intro: '<p>Kaibab squirrels live only on the north side of the Grand Canyon. Abert’s squirrels live on the south side. The squirrels cannot cross the canyon.</p>',
        prompt: 'Which type of speciation could these populations be undergoing?', kind: 'choice',
        choices: [['allo', 'Allopatric, because they are separated geographically'], ['sym', 'Sympatric, because they live in the same region'], ['allotime', 'Allopatric, because they breed at different times'], ['none', 'Neither, because they are the same colour']],
        answer: 'allo', hints: ['What separates the two populations?'],
        correct: 'A physical barrier separates them, so this is allopatric speciation.', retry: 'Sympatric populations live in the same area.',
        model: 'Allopatric: they are separated geographically.', next: 'sp-explain'
      },
      'sp-explain': {
        route: 'challenge', title: 'How a new species forms',
        intro: '<p>The canyon has separated the two squirrel populations for a long time. The forests on each side differ.</p>',
        prompt: 'Explain how the two populations could become separate species. (4 marks)', kind: 'written',
        hints: ['Barrier → gene flow → what changes allele frequencies → what can no longer happen.'],
        criteria: marks(['Geographical isolation means no gene flow / no interbreeding between the populations.', 'Different mutations arise in each population.', 'Different selection pressures (different forests) / genetic drift change allele frequencies differently.', 'Eventually they cannot interbreed to produce fertile offspring.']),
        model: 'The canyon stops gene flow between the populations. Different mutations arise in each, and different selection pressures in the two forests, together with genetic drift, change allele frequencies differently. Over many generations they may become unable to interbreed to produce fertile offspring, forming separate species.', next: 'sp-flies'
      },
      'sp-flies': {
        route: 'challenge', title: 'Flies in one area',
        intro: `<p>Some flies lay eggs in apples and others in hawthorn fruits, in the same area of North America. Each group mates on the fruit it was raised on, and the fruits ripen at different times.</p>${flyTable}`,
        prompt: 'Which type of speciation could be happening?', kind: 'choice',
        choices: [['sym', 'Sympatric, because they live in the same area but breed at different times and places'], ['allo', 'Allopatric, because apples and hawthorns are different plants'], ['none', 'None, because the hybrids are fertile'], ['drift', 'Genetic drift, because the groups are small']],
        answer: 'sym', hints: ['Are the groups separated geographically?'],
        correct: 'They live in the same area but are separated by breeding time and place: possible sympatric speciation.', retry: 'Allopatric speciation needs geographical separation.',
        model: 'Sympatric: same area, different breeding times.', next: 'sp-drift'
      },
      'sp-drift': {
        route: 'challenge', title: 'Chance in a small population',
        intro: '<p>Twenty birds are blown to an island. In this founding population, 4 of the 40 copies of a gene are allele B. By chance, in the next generation 10 of 40 copies are allele B.</p>',
        prompt: 'What is the frequency of allele B in the next generation?', kind: 'number', answer: 0.25, tolerance: 0.001,
        hints: ['⟦10|40⟧.'],
        correct: 'The frequency has risen. Before: ⟦4|40⟧ = 0.10. Now: ⟦10|40⟧ = 0.25.', retry: 'Divide the copies of B by all copies of the gene.',
        model: '0.25.', next: 'sp-small'
      },
      'sp-small': {
        route: 'challenge', title: 'Why size matters',
        intro: '<p>The frequency of allele B changed from 0.10 to 0.25 in one generation, with no selection for or against it.</p>',
        prompt: 'Why is genetic drift more important in small populations?', kind: 'choice',
        choices: [['chance', 'Chance events affect a larger proportion of the alleles in a small population'], ['mutation', 'Small populations have higher mutation rates'], ['selection', 'Selection does not occur in small populations'], ['flow', 'Small populations always have more gene flow']],
        answer: 'chance', hints: ['If a few individuals fail to breed by chance, how much does that change in a population of 20 compared with 20 000?'],
        correct: 'With few individuals, the chance survival or breeding of just a few changes allele frequencies a lot.', retry: 'Drift is about chance, not mutation or selection.',
        model: 'Chance events affect a larger proportion of alleles in a small population.', next: 'sp-evaluate'
      },
      'sp-evaluate': {
        route: 'challenge', title: 'Evaluate the claim',
        intro: `${flyTable}<p>A student claims: “The apple group and the hawthorn group are now separate species.”</p>`,
        prompt: 'Evaluate this claim. (3 marks)', kind: 'written',
        hints: ['Use the definition of a species. What do the mating and hybrid results show?'],
        criteria: marks(['For: most matings (94% and 93%) are within each group, and peak breeding times differ, so gene flow is reduced.', 'Against: hybrids are fertile, so they can still interbreed to produce fertile offspring / they are not yet separate species.', 'So reproductive isolation is incomplete; the groups may be diverging (speciation in progress).', 'Limitation: simulated data / lab hybrids may differ from the wild.']) + '<p>Any three, including at least one point for and one against.</p>',
        model: 'Most matings are within each group and peak breeding times differ, so gene flow is reduced. But hybrids are fertile, so the groups can still interbreed to produce fertile offspring and are not yet separate species. Reproductive isolation is incomplete, so speciation may be in progress. The data are simulated, and lab hybrids may not behave like wild ones.', next: null
      }
    }
  };

  const pilots = {};
  for (const concept of ['varsel', 'speciation']) {
    const tasks = sets[concept], ids = Object.keys(tasks), previous = {};
    ids.forEach((id, i) => { if (i) previous[id] = ids[i - 1]; });
    pilots[concept] = window.NarajosLearningPilot.create({
      practicalId: `challenge-a7-${concept}`, pageHeadingId: 'population-evidence-heading', topicHref: '#topic-a7',
      storagePrefix: 'narajos.alevel.population-evidence.v2.', tasks, previousTask: previous,
      routeInfo: {challenge: {title: 'Challenge', description: 'Apply this lesson to unfamiliar contexts and data.', first: ids[0]}},
      singleReteach: true, targetedTeaching: () => teaching[concept], reteachTarget: () => ids[0]
    });
  }
  window.ALevelPopulationEvidence = {
    sets,
    mount(host, options = {}) {
      const concept = Object.hasOwn(pilots, options.concept) ? options.concept : 'varsel';
      const tasks = sets[concept];
      const task = Object.hasOwn(tasks, options.task) ? options.task : Object.keys(tasks)[0];
      const unmount = pilots[concept].mount(host, {...options, route: 'challenge', task});
      const nav = host.querySelector('.osm-routes');
      if (nav) {
        const learn = document.createElement('a'); learn.href = `#catchup-a7-${concept}?from-population=${encodeURIComponent(task)}`; learn.textContent = 'Learn';
        const revise = document.createElement('a'); revise.href = `#lesson-a7-${concept}`; revise.textContent = 'Revise';
        nav.prepend(revise); nav.prepend(learn);
      }
      return unmount;
    }
  };
})();
