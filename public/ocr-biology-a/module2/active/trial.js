(() => {
  'use strict';
  const {family, catchup, takeHome} = window.OcrCellCopy;
  const lesson = document.getElementById('lesson');
  const notes = document.getElementById('catchup');
  const take = document.getElementById('take-home');
  for (const text of takeHome) { const item=document.createElement('li'); item.textContent=text; take.append(item); }
  const concept = 'active';
  const slug = 'active';
  window.ALevelVocabulary.mount(document.querySelector('main'), {topic:'a2', concept, visible:true, sectional:true});
  for (let i = 0; i < catchup.key.length; i += 2) {
    const section = document.createElement('section');
    for (const text of catchup.key.slice(i,i+2)) {
      const paragraph = document.createElement('p');
      paragraph.innerHTML = text;
      section.append(paragraph);
    }
    const group = i / 2;
    const visual = document.createElement('div');
    visual.innerHTML = (window.ALevelLessonPhotos?.render('a2',concept,group) || '') +
      (window.ALevelCompactCells?.render('a2',concept,group) || window.ALevelCatchupFigures?.render('a2',concept,group) || '') +
      ['ALevelCellOrganisation','ALevelPlantFungus','ALevelSmoothLysosome','ALevelMagnificationExample','ALevelMicroscopeComparison','ALevelCellReuseFigures','ALevelMembraneFluidity','ALevelExchangeDiseaseFigures'].map(name => window[name]?.render('a2',concept,group) || '').join('');
    section.append(visual);
    notes.append(section);
  }
  const purpose=document.createElement('p');
  purpose.textContent=catchup.gate;
  notes.prepend(purpose);
  const misconception=document.createElement('p');
  misconception.textContent='Check your thinking: '+catchup.misconception;
  notes.append(misconception);
  let route = 'learn';
  let unmount = () => {};
  const challenge = window.OcrCellChallenge;
  let challengePilot;
  if (challenge) {
    const previousTask = {};
    for (const [id, task] of Object.entries(challenge.tasks)) {
      if (task.next) previousTask[task.next] = id;
    }
    challengePilot = window.NarajosLearningPilot.create({
      practicalId: 'ocr-active-challenge', pageHeadingId: 'lesson-heading',
      topicHref: location.pathname, showTopicLink: false,
      storagePrefix: `narajos.ocr-a.biology.module2.${slug}.challenge.v1.`,
      tasks: challenge.tasks, previousTask, singleReteach: true,
      routeInfo: {challenge: {title:'Challenge', description:'Apply this lesson to unfamiliar contexts and data.', first:challenge.first}},
      invalidNumberMessage: () => 'Enter a number, without units.',
      targetedTeaching: () => challenge.teaching,
      reteachTarget: () => challenge.first,
    });
  }
  function mount(nextRoute) {
    if (nextRoute === 'revise') {
      location.assign('/ocr-biology-a/cells/revise/?lesson=active#lesson-a2-active');
      return;
    }
    route = nextRoute;
    unmount();
    unmount = () => {};
    lesson.replaceChildren();
    window.ALevelExamSkillsConfig.storageKey = `narajos.ocr-a.biology.module2.${slug}.${route}.v1`;
    document.querySelector('[data-exam-traps]')?.addEventListener('click',()=>window.ALevelExamTrapPanel.open());
  document.querySelectorAll('[data-route]').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.route===route)));
    if (route === 'challenge' && challengePilot) {
      const params = new URLSearchParams(location.hash.split('?')[1] || '');
      unmount = challengePilot.mount(lesson, {route:'challenge', task:params.get('task')});
      // The three course route controls above already show the active route.
      lesson.querySelector('.osm-routes')?.remove();
    } else {
      window.OcrLessonChecks.page(lesson, notes);
    }
  }
  document.querySelectorAll('[data-route]').forEach(button=>button.addEventListener('click',()=>{const next=button.dataset.route;if(next==='challenge'&&challengePilot){const hash=`#ocr-active-challenge?route=challenge&task=${challenge.first}`;if(location.hash===hash)mount('challenge');else location.hash=hash;}else{if(next==='learn')history.replaceState(null,'',location.pathname);mount(next);}}));
  window.addEventListener('hashchange', () => {
    if (challengePilot && location.hash.startsWith('#ocr-active-challenge?')) mount('challenge');
  });
  mount(location.hash.startsWith('#ocr-active-challenge?') && challengePilot ? 'challenge' : 'learn');
})();
