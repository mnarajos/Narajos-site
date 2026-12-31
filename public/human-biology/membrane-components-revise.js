/* A focused Revise route; the existing catch-up record is deliberately untouched. */
(function () {
  'use strict';
  const key = 'narajos-human-membrane-components-revise-v1';
  const area = document.getElementById('activity');
  const storage = document.getElementById('storage-status');
  let state = {};
  let available = true;
  try {
    const raw = localStorage.getItem(key);
    state = raw ? JSON.parse(raw) : {};
    if (!state || typeof state !== 'object' || Array.isArray(state)) throw new Error('Invalid record');
  } catch (_) { available = false; state = {}; }
  function save() {
    try { if (!available) throw new Error('Storage unavailable'); localStorage.setItem(key, JSON.stringify(state)); }
    catch (_) { available = false; storage.textContent = 'Your work cannot be saved in this browser. Keep this page open while you work.'; }
  }
  if (!available) storage.textContent = 'Your work cannot be saved in this browser. Keep this page open while you work.';
  const questions = [
    {
      title: '1. Follow a signal', type: 'choice',
      prompt: 'A signal binds to a site on the outside of an intact cell and an internal response follows. A different protein carries glucose across the membrane. A change prevents the signal binding, but glucose uptake continues. Which conclusion fits?',
      options: ['The signal passes through the lipid core to cause a response.', 'The signal-binding site may have changed while the glucose carrier still works.', 'Most transport proteins have stopped working.', 'The signal is broken down inside the cell before it can act.'], answer: 1,
      feedback: ['An external signal can bind to an accessible receptor and trigger a response inside without entering the cell.', 'The observations are consistent with a changed receptor binding site and a working, separate carrier. They do not establish that every other membrane function is normal.', 'Glucose uptake continues, so the evidence does not support failure of transport proteins.', 'The change prevents the signal binding at the surface, so breakdown inside the cell is not the issue.'],
      hint: 'Consider the binding site: does binding at the surface require transport across the membrane?',
      words: [['binding site', 'A region of a molecule where another molecule can attach.']],
      help: 'The second answer fits. A receptor can receive a signal at an accessible outside site and trigger a response; a separate carrier can still move glucose.',
      reteach: 'A receptor has a binding site complementary to its signal and accessible from the side where the signal is found. Some extrinsic (peripheral) proteins on the outer surface act as receptor sites. A surface-associated receptor can work with a separate spanning partner to relay a signal; other receptors span the membrane themselves. A signal can lead to an internal response without crossing the bilayer.',
      image: '/human-biology/f170-receptor-signalling.svg', alt: 'An external signal binds a membrane-spanning receptor and a response occurs inside the cell.'
    },
    {
      title: '2. Interpret cholesterol measurements', type: 'written',
      prompt: 'Two models of the blood-facing membrane of an endothelial cell differ in cholesterol content and are tested at 37 °C. The tracer is a small polar molecule. Use both readings to explain one benefit and one possible cost of the higher cholesterol content.',
      table: true,
      hint: 'Describe each change first. What could tracer leakage and lateral lipid mobility each tell you?',
      words: [['tracer', 'A detectable substance used to follow movement.'], ['lateral lipid mobility', 'The ability of lipids to move sideways within the plane of the membrane.']],
      help: 'The higher-cholesterol model leaks less tracer, supporting a stronger barrier to this tracer. Its lower lateral mobility indicates greater restriction of lipid movement, which could limit flexibility or rearrangement.',
      reteach: 'Cholesterol lies among phospholipid tails, with its small polar end near the heads. At body temperature it can restrain nearby tail movement and reduce leakage of small polar molecules. At low temperatures it also limits tight packing. The effects depend on conditions.',
      image: '/human-biology/f170-cholesterol-membrane.svg', alt: 'Cholesterol among phospholipid tails, with illustrations of membrane movement and leakage at different temperatures.',
      points: ['Leakage falls from 8 to 3 units per minute, supporting a better barrier to this tracer.', 'Lateral lipid mobility falls from 10 to 6, indicating more restricted movement and a possible cost to flexibility or rearrangement.', 'The measurements describe a membrane model, not narrowing of a person’s arteries.'],
      model: 'The higher-cholesterol model leaks less tracer, which could help maintain a barrier. Its lipids also move laterally more slowly, consistent with greater ordering that could limit membrane flexibility. These findings concern cholesterol in the cell membrane.'
    },
    {
      title: '3. Infer membrane sidedness', type: 'choice',
      prompt: 'A large probe cannot cross an intact membrane. It binds a carbohydrate chain on intact cells. After cells are opened, a second probe binds a protein on the inner surface. Which arrangement fits?',
      options: ['Both sites face the extracellular fluid.', 'The chain is exposed outside and the second site faces the cytoplasm; the readings alone cannot show whether the second protein spans the bilayer.', 'The outer chain is buried among the tails.', 'The second site is on the outside because the probe reached it.'], answer: 1,
      feedback: ['The second site became accessible only after the cell boundary was opened. Use that observation to distinguish the two faces.', 'Probe access supports an external carbohydrate chain and a cytoplasmic-facing protein site. It does not show whether the whole protein spans the membrane.', 'A site buried among the tails would not be accessible to the external probe on intact cells.', 'The second site became accessible only after the cell boundary was opened, so it is not on the outer face.'],
      hint: 'Which site can the probe reach before the membrane is opened?',
      words: [['probe', 'A detectable molecule used to investigate or identify a particular site.']],
      help: 'The second answer fits: the chain is accessible outside, and the other site is exposed on the inner face. Access to a site alone does not establish whether the protein spans the membrane.',
      reteach: 'Glycoprotein carbohydrate chains face the extracellular side. Peripheral proteins attach at a membrane surface; some intrinsic proteins span the bilayer. An accessible site identifies a face but does not necessarily reveal the whole protein’s shape.',
      image: '/human-biology/f170-membrane-labelled.svg', alt: 'A membrane cross-section shows a carbohydrate chain outside and a peripheral protein at the cytoplasmic surface.'
    },
    {
      title: '4. Apply the idea to vesicles', type: 'choice',
      prompt: 'A vesicle inside a cell fuses with its surface membrane and releases a protein outside. Which description best explains where the protein travels?',
      options: ['The protein diffuses directly through the hydrophobic (water-repelling) lipid tails.', 'The vesicle lumen opens to the outside as the membranes fuse; the protein need not cross the lipid core.', 'The cell membrane encloses the external protein in a vesicle moving inward.', 'The protein is released by diffusing through a channel protein in the membrane.'], answer: 1,
      feedback: ['Fusion provides a route for the contents without their diffusing through the hydrophobic (water-repelling) core.', 'Fusion opens the vesicle lumen to the outside. The protein is released without passing through the lipid core: this is exocytosis.', 'That describes endocytosis. Here the vesicle fuses with the surface and releases its contents outside.', 'Vesicle fusion needs no channel: the contents are released as the vesicle lumen opens to the outside.'],
      hint: 'Follow the vesicle and its cargo separately. What happens to the lumen?',
      words: [['vesicle', 'A small membrane-bound sac.'], ['lumen', 'The interior space of a sac or tube.']],
      help: 'The second answer fits. In exocytosis the vesicle membrane fuses with the surface, opening the lumen to the outside without the protein crossing the lipid core.',
      reteach: 'During endocytosis, the surface membrane encloses material in an inward-moving vesicle. During exocytosis, an internal vesicle fuses with the surface and releases its contents outside. Cargo need not cross the hydrophobic (water-repelling) core.',
      image: '/human-biology/f170-vesicle-traffic.svg', alt: 'Endocytosis encloses outside material in a vesicle; exocytosis fuses a vesicle with the surface and releases material outside.'
    },
    {
      title: "5. Read the cross-section",
      type: "written",
      prompt: "Identify the structure bracketed at E. Explain why its heads face the watery regions on both sides.",
      points: ["E spans the phospholipid bilayer.", "The hydrophilic heads interact with water. The hydrophobic tails face inwards."],
      model: "E is the phospholipid bilayer. The heads face the extracellular fluid or cytoplasm because they interact with water. The tails face each other in the interior.",
      hint: "Does the bracket span one row or two?",
      words: [],
      help: "E is the phospholipid bilayer. The heads face the extracellular fluid or cytoplasm because they interact with water. The tails face each other in the interior.",
      reteach: "Trace one phospholipid in the labelled diagram, from head to tails. Now trace one from the opposite face. Their tails meet inside the membrane, and their heads contact water on either side.",
      image: "/human-biology/f170-membrane-labelled.svg",
      alt: "Teaching diagram of membrane components labelled in a cross-section.",
      transferFigure: true
    },
    {
      title: "6. Locate the small molecule",
      type: "written",
      prompt: "Identify A and describe its position relative to the phospholipids.",
      points: ["A represents cholesterol.", "Its ring region lies among the tails, with its small polar end near the heads."],
      model: "A is cholesterol. The ring region fits between phospholipid tails and the small polar end lies near the heads.",
      hint: "Compare the small molecule with the surrounding lipids.",
      words: [],
      help: "A is cholesterol. The ring region fits between phospholipid tails and the small polar end lies near the heads.",
      reteach: "Find a phospholipid head and follow its tails inwards. Cholesterol fits between neighbouring tails. Only its small polar end sits near the heads.",
      image: "/human-biology/f170-membrane-labelled.svg",
      alt: "Teaching diagram of membrane components labelled in a cross-section.",
      transferFigure: true
    },
    {
      title: "7. Compare two proteins",
      type: "written",
      prompt: "Identify each type of membrane protein, B and C, by its position in the membrane. Describe one visible feature supporting each answer.",
      points: ["B is intrinsic (integral) and spans the bilayer in this example.", "C is extrinsic (peripheral) and attached at the cytoplasmic surface."],
      model: "B passes through the hydrophobic core. C sits on the inner surface in contact with B. These positions distinguish an intrinsic protein from an extrinsic one.",
      hint: "Trace each protein relative to the two rows of heads.",
      words: [],
      help: "B passes through the hydrophobic core. C sits on the inner surface in contact with B. These positions distinguish an intrinsic protein from an extrinsic one.",
      reteach: "Look for the boundary between the heads and the tails. An intrinsic protein extends into the core; some reach the opposite surface. An extrinsic protein remains at a surface and can attach to another protein.",
      image: "/human-biology/f170-membrane-labelled.svg",
      alt: "Teaching diagram of membrane components labelled in a cross-section.",
      transferFigure: true
    },
    {
      title: "8. Identify the branched structure",
      type: "written",
      prompt: "Identify the membrane component at D and describe the evidence for your identification.",
      points: ["D is a glycoprotein.", "A branched carbohydrate chain is attached to the protein and projects outside the cell."],
      model: "D is a glycoprotein. The chain on its extracellular side is attached to a protein in the membrane. A carbohydrate chain on a lipid would indicate a glycolipid.",
      hint: "Follow the branched chain to the molecule that anchors it.",
      words: [],
      help: "D is a glycoprotein. The chain on its extracellular side is attached to a protein in the membrane. A carbohydrate chain on a lipid would indicate a glycolipid.",
      reteach: "Trace a sugar chain from its free end back to its attachment. A protein with an attached sugar chain is a glycoprotein. A lipid with an attached sugar chain is a glycolipid.",
      image: "/human-biology/f170-membrane-labelled.svg",
      alt: "Teaching diagram of membrane components labelled in a cross-section.",
      transferFigure: true
    },
    {
      title: "9. Explain selective passage",
      type: "written",
      prompt: "Oxygen crosses a phospholipid bilayer readily. Sodium ions cross much more slowly when no channels are present. Explain this difference.",
      points: ["Oxygen is small and non-polar, so it can pass through the lipid interior.", "A charged sodium ion does not readily enter the hydrophobic interior. A suitable channel can provide a route."],
      model: "Oxygen can dissolve in the hydrophobic core and diffuse through it. Sodium ions are charged and normally need a suitable transport protein to cross readily.",
      hint: "How do the two particles interact with the interior of the bilayer?",
      words: [],
      help: "Oxygen can dissolve in the hydrophobic core and diffuse through it. Sodium ions are charged and normally need a suitable transport protein to cross readily.",
      reteach: "Oxygen can dissolve in the hydrophobic core and diffuse through it. Sodium ions are charged and normally need a suitable transport protein to cross readily.",
      image: "/human-biology/f170-membrane-labelled.svg",
      alt: "Teaching diagram of membrane components labelled in a cross-section."
    },
    {
      title: "10. Interpret a recognition test",
      type: "written",
      prompt: "A probe binds to a particular sugar sequence on a cell surface. After the exposed carbohydrate chains are removed, binding falls. Explain what the result supports and one limit of that conclusion.",
      points: ["The exposed carbohydrates contributed to the recognition site.", "This result alone cannot distinguish a chain attached to a protein from one attached to a lipid."],
      model: "The reduced binding supports a role for the exposed sugar sequence in recognition. Both glycoproteins and glycolipids can bear carbohydrate chains, so the test alone does not identify the anchor.",
      hint: "Which membrane components can expose a carbohydrate chain?",
      words: [],
      help: "The reduced binding supports a role for the exposed sugar sequence in recognition. Both glycoproteins and glycolipids can bear carbohydrate chains, so the test alone does not identify the anchor.",
      reteach: "The reduced binding supports a role for the exposed sugar sequence in recognition. Both glycoproteins and glycolipids can bear carbohydrate chains, so the test alone does not identify the anchor.",
      image: "/human-biology/f170-membrane-labelled.svg",
      alt: "Teaching diagram of membrane components labelled in a cross-section."
    }
  ];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function hintMarkup(q) {
    let cue = esc(q.hint);
    q.words.forEach((word, n) => {
      cue = cue.replace(esc(word[0]), '<button type="button" data-word="' + n + '" aria-expanded="false" aria-controls="word-' + n + '">' + esc(word[0]) + '</button>');
    });
    return '<div data-hint-text tabindex="-1" class="word-help"><p><strong>Hint:</strong> ' + cue + '</p>' + q.words.map((word, n) => '<p id="word-' + n + '" hidden><strong>' + esc(word[0]) + ':</strong> ' + esc(word[1]) + '</p>').join('') + '</div>';
  }
  function index() { const match = /^#q([1-9]\d*)$/.exec(location.hash);
    const number = match ? Number(match[1]) : 0;
    return number >= 1 && number <= questions.length ? number - 1 : 0; }
  function record(i) { return state['q' + (i + 1)] ||= {}; }
  let timer;
  function render(focus) {
    clearTimeout(timer);
    const i = index(), q = questions[i], r = record(i);
    const hasHelp = r.hintAt && Date.now() - r.hintAt >= 10000;
    const diagram = q.transferFigure ? '<img src="/human-biology/f170-membrane-transfer.svg" width="380" height="228" alt="A points to a small group of rings among tails. B passes through both rows of heads. C sits on B on the inner surface. D points to an embedded shape with a branched chain outside. E brackets both rows.">' : '';
    const choices = q.type === 'choice' ? q.options.map((option, n) => '<label class="option"><input type="radio" name="answer" value="' + n + '"' + (r.answer === n ? ' checked' : '') + '> ' + esc(option) + '</label>').join('') : '<textarea name="answer" rows="6" maxlength="3000" aria-label="Your explanation">' + esc(r.answer || '') + '</textarea>';
    const table = q.table ? '<div class="membrane-table-scroll" role="region" tabindex="0" aria-label="Scrollable membrane measurements table"><table><caption>Fictional membrane measurements at 37 °C</caption><thead><tr><th scope="col">Membrane</th><th scope="col">Tracer leakage (units/min)</th><th scope="col">Lateral lipid mobility (relative units)</th></tr></thead><tbody><tr><th scope="row">Lower cholesterol</th><td>8</td><td>10</td></tr><tr><th scope="row">Higher cholesterol</th><td>3</td><td>6</td></tr></tbody></table></div>' : '';
    let feedback = '';
    if (r.checked !== undefined && q.type === 'choice') {
      const correct = r.checked === q.answer;
      feedback = '<div class="feedback" data-result tabindex="-1">' + (correct ? window.KeystoneFeedback.markup('correct', {key:'membrane-components-' + i}) + ' ' : '<strong>Try again.</strong> ') + esc(q.feedback[r.checked]) + '</div>';
    } else if (r.reviewed && q.type === 'written') {
      feedback = '<div class="feedback" data-result tabindex="-1"><h3>Review your answer</h3><p>Compare your explanation with these points. This is self-review; your writing has not been automatically marked.</p><ul>' + q.points.map(p => '<li>' + esc(p) + '</li>').join('') + '</ul><p><strong>Example:</strong> ' + esc(q.model) + '</p></div>';
    }
    const canContinue = (q.type === 'choice' && r.checked === q.answer) || r.reviewed || r.helpOpen;
    // A reviewed written response is not an automatically marked result. A
    // correct checked choice takes precedence over earlier Help or mistakes.
    const checkedCorrect = q.type === 'choice' && r.checked === q.answer;
    const offerReteach = !checkedCorrect && (r.needsReteach || r.helpOpen ||
      (q.type === 'choice' && Number.isInteger(r.checked) && r.checked !== q.answer));
    const teachingLabel = offerReteach ? 'Reteach' : 'Learn: revisit this idea';
    const next = canContinue ? (i < questions.length - 1 ? '<a class="button primary" href="#q' + (i + 2) + '">Continue</a>' : '<p>You have reached the end of this Revise activity.</p><a class="button primary" href="/human-biology/#challenge/f170/f170-vesicle-directions?from=catchup/f170/1.1.4.surface">Continue to vesicle directions challenge</a>') : '';
    area.innerHTML = '<h2 id="question-title" tabindex="-1">' + esc(q.title) + '</h2>' + (i ? '<p><a href="#q' + i + '">← Back</a></p>' : '') + '<form novalidate><fieldset><legend>' + esc(q.prompt) + '</legend>' + table + diagram + choices + '</fieldset><div class="actions"><button class="button ' + (canContinue ? 'secondary' : 'primary') + '" type="submit">' + (q.type === 'choice' ? 'Check' : 'Review answer') + '</button><button class="button secondary" type="button" data-action="hint">Hint</button>' + (!checkedCorrect && hasHelp && !r.helpOpen ? '<button class="button quiet" type="button" data-action="help">Show answer</button>' : '') + '</div>' + (r.hintAt ? hintMarkup(q) : '') + (!checkedCorrect && r.helpOpen ? '<div class="feedback" data-help-text tabindex="-1"><strong>Help:</strong> ' + esc(q.help) + '</div>' : '') + (!checkedCorrect ? '<details data-reteach><summary>' + teachingLabel + '</summary><p>' + esc(q.reteach) + '</p><img src="' + q.image + '" alt="' + esc(q.alt) + '" width="280"><p><button type="button" class="button quiet" data-action="return">Return to question</button></p></details>' : '') + feedback + '<div class="actions" data-next>' + next + '</div></form>';
    if (!checkedCorrect && r.hintAt && !hasHelp && !r.helpOpen) timer = setTimeout(() => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'button quiet'; button.dataset.action = 'help';
      button.textContent = 'Show answer';
      area.querySelector('.actions').append(button);
      button.addEventListener('click', openHelp);
      if (available) storage.textContent = 'Help is now available; it reveals and explains the answer.';
    }, Math.max(0, 10000 - (Date.now() - r.hintAt)));
    const form = area.querySelector('form');
    const input = form.querySelector('[name="answer"]');
    form.addEventListener('input', event => {
      if (event.target.name !== 'answer') return;
      const wasCorrect = q.type === 'choice' && r.checked === q.answer;
      r.answer = q.type === 'choice' ? Number(event.target.value) : event.target.value;
      if (q.type === 'choice') {
        delete r.checked;
        area.querySelector('[data-result]')?.remove();
        if (!r.helpOpen) {
          area.querySelector('[data-next]').innerHTML = '';
          const submit = area.querySelector('button[type=submit]');
          submit.classList.replace('secondary', 'primary');
        }
      }
      save();
      if (wasCorrect) {
        render(false);
        area.querySelector('[name="answer"][value="' + r.answer + '"]').focus();
      }
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (q.type === 'choice' ? !Number.isInteger(r.answer) : !String(r.answer || '').trim()) {
        storage.textContent = 'Enter an answer before checking or reviewing.'; input.focus(); return;
      }
      if (available) storage.textContent = '';
      if (q.type === 'choice') {
        r.checked = r.answer;
        r.needsReteach = r.answer !== q.answer;
      } else r.reviewed = true;
      save(); render(false);
      area.querySelector('[data-result]')?.focus();
    });
    form.querySelectorAll('[data-word]').forEach(button => button.addEventListener('click', () => {
      const definition = form.querySelector('#word-' + button.dataset.word);
      const open = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!open));
      definition.hidden = open;
    }));
    form.querySelector('[data-action="hint"]').addEventListener('click', () => {
      if (!r.hintAt) r.hintAt = Date.now(); save(); render(false);
      area.querySelector('[data-hint-text]').focus();
    });
    function openHelp() {
      r.helpOpen = true; r.needsReteach = true; save(); render(false); area.querySelector('[data-help-text]').focus();
    }
    form.querySelector('[data-action="help"]')?.addEventListener('click', openHelp);
    const teaching = form.querySelector('[data-reteach]');
    teaching?.querySelector('summary').addEventListener('click', () => {
      // Record activation synchronously: a subsequent render can remove the
      // details element before its queued toggle event is delivered.
      if (!teaching.open && !r.teachingOpened) { r.teachingOpened = true; save(); }
    });
    form.querySelector('[data-action="return"]')?.addEventListener('click', () => {
      form.querySelector('[data-reteach]').open = false; input.focus();
    });
    if (focus) area.querySelector('#question-title').focus();
  }
  window.addEventListener('hashchange', () => render(true));
  render(false);
})();
