/* Shared host for lesson-scoped Challenges that are written as data (December 2026).
   Each set uses only its own lesson, earlier lessons and GCSE knowledge, opens with an easy
   choice question, mixes choice, number and written tasks, and ends with an evaluation.
   Topic files call ALevelLessonChallenges.add(topic, lessonId, set). */
(function () {
  'use strict';
  const sets = Object.create(null), pilots = Object.create(null);
  const key = (t, id) => t + '-' + id;
  const marks = (items, note) => `<p>Mark points:</p><ul>${items.map(x => `<li>${x}</li>`).join('')}</ul>${note ? `<p>${note}</p>` : ''}`;
  const table = (label, caption, head, rows) => `<div class="osm-table-wrap" tabindex="0" role="region" aria-label="${label}"><table><caption>${caption}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  /* A diagram on a white panel with dark labels (diagram standard), described for screen readers. */
  const figure = (id, title, viewBox, body, caption, maxWidth) => `<figure class="osm-figure lesson-challenge-figure" style="margin:1rem 0;width:100%;max-width:${maxWidth || '30rem'}"><div style="background:#fff;border:1px solid #cbd7d3;border-radius:6px;padding:.5rem"><svg viewBox="${viewBox}" role="img" aria-labelledby="${id}-t" style="display:block;width:100%;height:auto" font-family="inherit"><title id="${id}-t">${title}</title>${body}</svg></div>${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
  function add(t, id, set) {
    const ids = set.tasks.map(task => task.id), tasks = {}, previousTask = {};
    set.tasks.forEach((task, i) => {
      const {id: taskId, ...rest} = task;
      tasks[taskId] = {route: 'challenge', ...rest, next: ids[i + 1] || null};
      if (i) previousTask[taskId] = ids[i - 1];
    });
    sets[key(t, id)] = {...set, ids, tasks, previousTask};
  }
  function pilotFor(t, id) {
    const k = key(t, id);
    if (!pilots[k]) {
      const set = sets[k];
      pilots[k] = window.NarajosLearningPilot.create({
        practicalId: 'challenge-' + k, pageHeadingId: 'lesson-challenge-heading', topicHref: '#topic-' + t, showTopicLink: false,
        storagePrefix: 'narajos.alevel.lesson-challenge.v1.', tasks: set.tasks, previousTask: set.previousTask, singleReteach: true,
        routeInfo: {challenge: {title: 'Challenge', description: 'Apply this lesson to unfamiliar contexts and data.', first: set.ids[0]}},
        invalidNumberMessage: taskId => set.tasks[taskId] && set.tasks[taskId].unitLabel === '%' ? 'Enter a number, without a % sign.' : 'Enter a number, without units.',
        targetedTeaching: () => set.teaching, reteachTarget: () => set.ids[0]
      });
    }
    return pilots[k];
  }
  window.ALevelLessonChallenges = {
    add, marks, table, figure,
    has: (t, id) => Boolean(sets[key(t, id)]),
    list: () => Object.keys(sets).map(k => [k.slice(0, 2), k.slice(3)]),
    set: (t, id) => sets[key(t, id)],
    mount(host, options) {
      const {t, id} = options, set = sets[key(t, id)];
      const task = set.tasks[options.task] ? options.task : set.ids[0];
      host.classList.add('lesson-challenge');
      const unmount = pilotFor(t, id).mount(host, {...options, route: 'challenge', task});
      const nav = host.querySelector('.osm-routes');
      if (nav) nav.innerHTML = `<a href="${options.learnHref || '#catchup-' + key(t, id)}">Learn</a><a href="#lesson-${key(t, id)}">Revise</a><a href="#challenge-${key(t, id)}?task=${task}" aria-current="page">Challenge</a>`;
      return unmount;
    }
  };
})();
