// The main investigation uses the same standards, fitted curve and run store as the method activities.
function mountGlucoseInvestigation({state, runs, save, measure, readOff, calSVG, resumePractice, teach}) {
  const el = id => document.getElementById(id);
  const predictions = {rise:'rise', fall:'fall', same:'stay about the same'};
  const qualitative = method => method === 'qual';
  let helpTimer;

  function currentRun() {
    return runs.find(run => run.id === state.runId && run.investigation);
  }
  function sample(run) {
    return run.unk.find(item => item.n === 'Sam');
  }
  function estimate(run) {
    return readOff(run, sample(run).A, 'curve', 'A');
  }
  function fillHistory() {
    const entries = runs.filter(run => run.investigation);
    el('history-row').hidden = !entries.length;
    const placeholder = new Option('Choose a saved run', '');
    el('history').replaceChildren(placeholder, ...entries.map(run =>
      new Option('Run '+run.id+' · '+(qualitative(run.s.ben) ? 'Qualitative' : 'Quantitative'), run.id)));
    el('history').value = state.runId ?? '';
  }
  function showSetup() {
    clearTimeout(helpTimer);
    el('setup').hidden = false;
    el('measurement').hidden = true;
    el('method').value = state.method;
    el('prediction').value = state.prediction || '';
    el('conditions').textContent = qualitative(state.method)
      ? 'Shake to suspend any red-brown precipitate. Read at 600 nm. Use the heated zero-glucose standard as the blank.'
      : 'Read the clear blue liquid above the white precipitate at 680 nm. Use distilled water as the blank.';
    for (const link of document.querySelectorAll('[data-closeup]')) {
      const url = new URL(link.href);
      url.searchParams.set('method', state.method);
      link.href = url;
    }
    fillHistory();
  }
  function drawGraph(run) {
    el('calibration').innerHTML = calSVG(run, {
      line:'curve', Y:'A', unk:[sample(run)], guides:run.investigation.status === 'explained',
      aria:'Calibration of absorbance against glucose concentration. Sam’s absorbance is marked. The same measurements are in Raw readings.'
    });
  }
  function trend(run) {
    const first = run.std[0], last = run.std.at(-1);
    const prediction = predictions[run.investigation.prediction];
    return (prediction ? 'You predicted absorbance would '+prediction+'. ' : '')+
      'From '+first.c+' to '+last.c+' mmol dm⁻³, absorbance '+(qualitative(run.s.ben) ? 'rose' : 'fell')+
      ' from '+first.A.toFixed(2)+' to '+last.A.toFixed(2)+'. '+
      (qualitative(run.s.ben)
        ? 'More suspended copper(I) oxide scattered light, so less light reached the detector.'
        : 'Glucose reduced copper(II). Less blue copper(II) remained in the clear liquid to absorb red light.');
  }
  function renderReview(run, animate = false) {
    clearTimeout(helpTimer);
    const entry = run.investigation, expected = estimate(run);
    const finished = ['correct','explained'].includes(entry.status);
    el('estimate').readOnly = finished;
    el('estimate-check').hidden = finished || expected == null;
    const open = !finished && expected != null;
    el('support-row').hidden = !open;
    el('estimate-support').hidden = !open || !entry.hintAt || !!entry.hintClosed;
    el('support-hint').setAttribute('aria-expanded', String(!el('estimate-support').hidden));
    if (!open) setReteach(false);
    el('support-help').hidden = true;
    if (!finished && entry.hintAt && expected != null) {
      const delay = Math.max(0, entry.hintAt + 10000 - Date.now());
      if (delay) helpTimer = setTimeout(() => { el('support-help').hidden = false; }, delay);
      else el('support-help').hidden = false;
    }
    el('retry').hidden = !finished;
    el('repeat').classList.toggle('primary', finished || expected == null);
    const feedback = el('estimate-feedback');
    feedback.replaceChildren();
    if (expected == null) {
      feedback.textContent = 'These readings do not support an estimate within the fitted range. Repeat the investigation or explore dilution of an out-of-range sample.';
    } else if (finished) {
      if (entry.status === 'correct') {
        feedback.innerHTML = window.KeystoneFeedback.markup('correct', {key:run.id, animate});
      }
      const text = document.createElement('p');
      text.textContent = 'An absorbance of '+sample(run).A.toFixed(2)+' meets this curve at about '+
        expected.toFixed(1)+' mmol dm⁻³. These artificial samples contain glucose as their only reducing sugar. Benedict’s also reacts with other reducing sugars in a real sample.';
      feedback.append(text);
    } else if (entry.status === 'incorrect') {
      feedback.textContent = 'Check where the sample’s absorbance meets the fitted curve. Read the concentration on the horizontal axis.';
    }
  }
  // Reteach is there from the start, and opens under the student's own answer.
  function setReteach(open, focus) {
    const box = el('estimate-reteach'), button = el('support-reteach');
    box.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    if (focus) (open ? box : button).focus({preventScroll:open});
  }
  function showRun(run) {
    setReteach(false);
    state.runId = run.id;
    state.method = run.s.ben;
    // Update the method-specific links even when restoring directly to results.
    showSetup();
    el('setup').hidden = true;
    el('measurement').hidden = false;
    el('run-method').textContent = 'Run '+run.id+' · '+(qualitative(run.s.ben) ? 'Qualitative' : 'Quantitative')+
      ' Benedict’s · Simulated absorbance at '+run.s.filt+' nm';
    el('interpretation').textContent = trend(run);
    el('standards').replaceChildren(...run.std.map(point => {
      const row = document.createElement('tr');
      const label = document.createElement('th');
      label.scope = 'row';
      label.textContent = point.c;
      const value = document.createElement('td');
      value.textContent = point.A.toFixed(2);
      row.append(label, value);
      return row;
    }));
    const reading = 'Sam’s sample has an absorbance of '+sample(run).A.toFixed(2)+'.';
    el('sample-reading').textContent = reading;
    el('unknown-prompt').textContent = reading+' Estimate its glucose concentration.';
    el('estimate').value = run.investigation.draft;
    el('format-error').textContent = '';
    drawGraph(run);
    renderReview(run);
  }

  const rack = document.querySelector('.standard-rack');
  for (const concentration of [0,2,4,6,8,10]) {
    const tube = document.createElement('span');
    tube.textContent = concentration;
    rack.append(tube);
  }
  el('resume-practice').hidden = !resumePractice;

  el('method').onchange = () => {
    state.method = el('method').value;
    state.prediction = '';
    showSetup();
    save();
  };
  el('prediction').onchange = () => { state.prediction = el('prediction').value; save(); };
  el('run').onclick = () => {
    const run = measure(state.method);
    run.investigation = {prediction:state.prediction, draft:''};
    showRun(run);
    save();
    el('measurement-title').focus();
  };
  el('history').onchange = () => {
    const run = runs.find(item => item.id === Number(el('history').value) && item.investigation);
    if (run) { showRun(run); save(); el('measurement-title').focus(); }
    else fillHistory();
  };
  el('estimate').oninput = () => {
    const entry = currentRun().investigation;
    entry.draft = el('estimate').value;
    delete entry.status;
    el('estimate-feedback').replaceChildren();
    el('format-error').textContent = '';
    save();
  };
  el('estimate-form').onsubmit = event => {
    event.preventDefault();
    const run = currentRun(), entry = run.investigation;
    const expected = estimate(run);
    if (expected == null || ['correct','explained'].includes(entry.status)) return;
    const raw = el('estimate').value.trim().replace(',', '.');
    if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw) || !Number.isFinite(Number(raw))) {
      el('format-error').textContent = 'Enter a concentration as a number in mmol dm⁻³.';
      el('estimate').focus();
      return;
    }
    entry.draft = el('estimate').value;
    entry.status = Math.abs(Number(raw)-expected) <= 0.3 ? 'correct' : 'incorrect';
    if (entry.status === 'incorrect') entry.retried = true;
    save();
    renderReview(run, entry.status === 'correct');
    if (entry.status === 'correct') el('repeat').focus({preventScroll:true});
  };
  el('support-hint').onclick = () => {
    const run = currentRun();
    const entry = run.investigation;
    if (entry.hintAt) entry.hintClosed = !entry.hintClosed;
    else entry.hintAt = Date.now();
    save();
    renderReview(run);
    el('estimate-support').tabIndex = -1;
    if (!entry.hintClosed) el('estimate-support').focus();
  };
  el('estimate-reteach').innerHTML = '<h4 id="estimate-reteach-title">'+teach[0]+'</h4><ol>'+
    teach[1].map(step => '<li>'+step+'</li>').join('')+'</ol><p>'+teach[2]+
    '</p><button type="button" class="btn" id="estimate-reteach-back">Back to the question</button>';
  el('support-reteach').onclick = () => setReteach(el('estimate-reteach').hidden, true);
  el('estimate-reteach-back').onclick = () => setReteach(false, true);
  el('support-help').onclick = () => {
    const run = currentRun();
    run.investigation.usedHelp = true;
    run.investigation.status = 'explained';
    save();
    drawGraph(run);
    renderReview(run);
    el('repeat').focus({preventScroll:true});
  };
  el('retry').onclick = () => {
    const run = currentRun();
    run.investigation.retried = true;
    delete run.investigation.status;
    save();
    drawGraph(run);
    renderReview(run);
    el('estimate').focus();
  };
  el('repeat').onclick = () => {
    state.prediction = '';
    state.runId = null;
    showSetup();
    save();
    el('method').focus();
  };
  const run = currentRun();
  if (run) showRun(run);
  else showSetup();
}
