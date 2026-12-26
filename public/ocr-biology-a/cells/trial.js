(() => {
  'use strict';
  const {family, catchup, takeHome} = window.OcrCellCopy;
  const lesson = document.getElementById('lesson');
  const notes = document.getElementById('catchup');
  const take = document.getElementById('take-home');
  for (const text of takeHome) { const item=document.createElement('li'); item.textContent=text; take.append(item); }
  const concept = {a2micro:'micro', a2euk:'euk', a2prok:'prok'}[family.id];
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
      ['ALevelCellOrganisation','ALevelPlantFungus','ALevelSmoothLysosome','ALevelMagnificationExample','ALevelMicroscopeComparison','ALevelCellReuseFigures'].map(name => window[name]?.render('a2',concept,group) || '').join('');
    section.append(visual);
    notes.append(section);
  }
  const purpose=document.createElement('p');
  purpose.textContent=catchup.gate;
  notes.prepend(purpose);
  const misconception=document.createElement('p');
  misconception.textContent='Check your thinking: '+catchup.misconception;
  notes.append(misconception);
  function mount(route) {
    lesson.replaceChildren();
    window.ALevelExamSkillsConfig.storageKey = `narajos.ocr-a.biology.cells.${route}.v1`;
    document.querySelectorAll('[data-route]').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.route===route)));
    window.ALevelExamSkills.mountCourseLesson(lesson, family, {revise:route==='revise'});
  }
  document.querySelectorAll('[data-route]').forEach(button=>button.addEventListener('click',()=>mount(button.dataset.route)));
  mount('learn');
})();
