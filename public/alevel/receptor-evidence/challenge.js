(function () {
  'use strict';
  const pressureData = '<p>In a simulated trace from one Pacinian corpuscle, a brief pressure stimulus A raises the membrane potential by 7 mV from rest. A stronger stimulus B raises it by 16 mV. The threshold for an action potential is 12 mV above rest.</p>';
  const pulseData = '<p>In this simplified model of a short-lived rise in arterial pressure, blood pH stays constant. The medulla can still receive impulses from pressure receptors and send autonomic impulses to the sinoatrial node (SAN).</p>';
  const lessons = {
    pacinian: {
      title: 'Pressure and receptor evidence',
      tasks: {
        'challenge-threshold': {
          route: 'challenge', kind: 'written', title: 'Predict the action potential', intro: pressureData,
          prompt: 'Which stimulus reaches threshold? Use both readings and distinguish a generator potential from an action potential.',
          hints: ['Compare each rise in membrane potential with 12 mV. An action potential is triggered only when threshold is reached.'],
          criteria: 'Use 7, 16 and 12 mV. Explain that both stimuli can produce a graded generator potential, but only B reaches threshold.',
          model: 'A produces a generator potential of 7 mV, below the 12 mV threshold. B produces 16 mV, which reaches and exceeds threshold, so it can trigger an action potential. The generator potential varies in size. An action potential is all or nothing.',
          next: 'challenge-mechanism'
        },
        'challenge-mechanism': {
          route: 'challenge', kind: 'written', title: 'Explain the difference', intro: pressureData,
          prompt: 'Explain why B could produce a larger generator potential. A student claims its action potentials must also be larger. Evaluate the claim.',
          hints: ['Link deformation to channels, ion movement and depolarisation. Which signal is graded?'],
          criteria: 'Explain why a stronger stimulus can increase sodium entry and depolarisation. Distinguish action potential amplitude from frequency.',
          model: 'Greater deformation can open more stretch-mediated ion channels. More sodium ions enter down their electrochemical gradient, giving a larger generator potential. Individual action potentials in the same neurone have approximately the same amplitude. Stronger stimulation can instead increase the frequency of action potentials.',
          next: null
        }
      },
      teaching: '<p>Pressure deforms the lamellae and stretches the sensory ending. Stretch-mediated channels open, sodium enters, and the membrane depolarises. The generator potential is graded. Once threshold is reached, the action potential is all or nothing.</p>'
    },
    hrcontrol: {
      title: 'Heart-rate control evidence',
      tasks: {
        'challenge-pathway': {
          route: 'challenge', kind: 'written', title: 'Trace the pressure response', intro: pulseData,
          prompt: 'Explain how the rise in arterial pressure could be followed by a fall in heart rate.',
          hints: ['Trace the pathway from pressure receptors to the medulla and then to the SAN.'],
          criteria: 'Link increased arterial stretch and receptor impulses to the medulla, increased parasympathetic influence and a slower SAN rate.',
          model: 'The higher pressure stretches the arterial wall more, increasing pressure receptor impulses to the medulla. Greater parasympathetic influence at the SAN reduces the frequency at which it initiates impulses, slowing heart rate. Reduced sympathetic influence can also contribute.',
          next: 'challenge-evidence'
        },
        'challenge-evidence': {
          route: 'challenge', kind: 'written', title: 'Evaluate the pulse reading', intro: '<p>A brief rise in arterial pressure is followed by a fall in pulse rate from 80 to 68 beats min⁻¹. A student claims the pulse reading alone proves increased parasympathetic signalling.</p>',
          prompt: 'Calculate the percentage fall in pulse rate. Explain why the result is consistent with the claim and what it cannot establish.',
          hints: ['Divide the difference by the starting pulse rate. Distinguish a recorded response from a measurement of the pathway.'],
          criteria: 'Calculate a 15% fall. Give a plausible alternative and identify unmeasured evidence.',
          model: 'The pulse falls by 12 beats min⁻¹, so the percentage fall is 12 ÷ 80 × 100 = 15%. Increased parasympathetic signalling could slow the SAN, but the pulse does not directly measure nerve activity. Reduced sympathetic signalling could also contribute. A separate record of the relevant autonomic impulses and the timing of the pressure change would strengthen the interpretation.',
          next: null
        }
      },
      teaching: '<p>Pressure receptors detect stretch in arterial walls. The medulla can adjust sympathetic and parasympathetic input to the SAN. The SAN initiates the heartbeat. Autonomic input modulates its rate.</p>'
    }
  };
  const pilots = Object.fromEntries(Object.entries(lessons).map(([concept, lesson]) => {
    const [first, second] = Object.keys(lesson.tasks);
    return [concept, window.NarajosLearningPilot.create({
      practicalId: 'challenge-a6-' + concept, pageHeadingId: 'receptor-evidence-heading', topicHref: '#topic-a6',
      storagePrefix: 'narajos.alevel.receptor-evidence.' + concept + '.v1.', tasks: lesson.tasks,
      previousTask: {[second]: first},
      routeInfo: {challenge: {title: 'Challenge', description: lesson.title, first}},
      singleReteach: true, targetedTeaching: () => lesson.teaching, reteachTarget: id => id
    })];
  }));
  window.ALevelReceptorEvidence = {
    mount(host, concept, task) {
      const tasks = lessons[concept].tasks;
      const unmount = pilots[concept].mount(host, {route: 'challenge', task: Object.hasOwn(tasks, task) ? task : Object.keys(tasks)[0]});
      const nav = host.querySelector('.osm-routes');
      for (const [label, route] of [['Revise', 'lesson'], ['Learn', 'catchup']]) {
        const link = document.createElement('a');
        link.textContent = label;
        link.href = '#' + route + '-a6-' + concept;
        nav.prepend(link);
      }
      return unmount;
    }
  };
})();
