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
  /* Line graph in AQA style: gridlines, axis labels, direct labels on each line (no key).
     opts: {x: {label, min, max, step, fmt}, y: {..., zeroLine: true draws a black line at y = 0}, series: [{name, points: [[x, y]], colour, dash, labelAt: [x, y], marks}]} */
  function graph(id, title, opts, caption, maxWidth) {
    const W = 360, H = 260, L = 52, R = 14, T = 14, B = 46;
    const px = v => L + (v - opts.x.min) / (opts.x.max - opts.x.min) * (W - L - R);
    const py = v => H - B - (v - opts.y.min) / (opts.y.max - opts.y.min) * (H - T - B);
    const ticks = a => { const out = []; for (let v = a.min; v <= a.max + 1e-9; v += a.step) out.push(+v.toFixed(6)); return out; };
    const fx = opts.x.fmt || (v => String(v).replace('-', '−')), fy = opts.y.fmt || (v => String(v).replace('-', '−'));
    let body = '';
    for (const v of ticks(opts.x)) body += `<path d="M${px(v)} ${T}V${H - B}" stroke="#e3e7e6"/><text x="${px(v)}" y="${H - B + 15}" font-size="11" text-anchor="middle" fill="#000">${fx(v)}</text>`;
    for (const v of ticks(opts.y)) body += `<path d="M${L} ${py(v)}H${W - R}" stroke="#e3e7e6"/><text x="${L - 5}" y="${py(v) + 4}" font-size="11" text-anchor="end" fill="#000">${fy(v)}</text>`;
    body += `<path d="M${L} ${T}V${H - B}H${W - R}" stroke="#000" fill="none" stroke-width="1.2"/>`;
    if (opts.y.zeroLine) body += `<path d="M${L} ${py(0)}H${W - R}" stroke="#000" stroke-width="1.2"/>`;
    body += `<text x="${(L + W - R) / 2}" y="${H - 8}" font-size="12" text-anchor="middle" fill="#000">${opts.x.label}</text>`;
    body += `<text transform="translate(13 ${(T + H - B) / 2}) rotate(-90)" font-size="12" text-anchor="middle" fill="#000">${opts.y.label}</text>`;
    for (const ser of opts.series) {
      body += `<path d="${ser.points.map((p, i) => (i ? 'L' : 'M') + px(p[0]).toFixed(1) + ' ' + py(p[1]).toFixed(1)).join('')}" stroke="${ser.colour || '#c8553d'}" stroke-width="2.4" fill="none"${ser.dash ? ' stroke-dasharray="6 4"' : ''} stroke-linejoin="round"/>`;
      if (ser.marks !== false) body += ser.points.map(p => `<circle cx="${px(p[0]).toFixed(1)}" cy="${py(p[1]).toFixed(1)}" r="2.6" fill="${ser.colour || '#c8553d'}"/>`).join('');
      if (ser.name && ser.labelAt) body += `<text x="${px(ser.labelAt[0])}" y="${py(ser.labelAt[1])}" font-size="12" fill="#000" text-anchor="${ser.anchor || 'start'}">${ser.name}</text>`;
    }
    return figure(id, title, `0 0 ${W} ${H}`, body, caption, maxWidth || '28rem');
  }
  /* Bar chart in AQA style: gridlines, category labels under bars, optional ±1 SD error bars.
     opts: {y: {label, min, max, step, fmt}, x: {label}, bars: [{label, value, err, colour}]} */
  function bars(id, title, opts, caption, maxWidth) {
    const W = 360, H = 260, L = 52, R = 14, T = 14, B = 46;
    const py = v => H - B - (v - opts.y.min) / (opts.y.max - opts.y.min) * (H - T - B);
    const fy = opts.y.fmt || (v => String(v));
    let body = '';
    for (let v = opts.y.min; v <= opts.y.max + 1e-9; v += opts.y.step) { const vv = +v.toFixed(6); body += `<path d="M${L} ${py(vv)}H${W - R}" stroke="#e3e7e6"/><text x="${L - 5}" y="${py(vv) + 4}" font-size="11" text-anchor="end" fill="#000">${fy(vv)}</text>`; }
    const n = opts.bars.length, slot = (W - L - R) / n, bw = Math.min(56, slot * 0.5);
    opts.bars.forEach((b, i) => {
      const cx = L + slot * (i + 0.5);
      body += `<rect x="${cx - bw / 2}" y="${py(b.value)}" width="${bw}" height="${py(opts.y.min) - py(b.value)}" fill="${b.colour || '#9fc3e6'}" stroke="#4d6f8f"/>`;
      if (b.err) body += `<path d="M${cx} ${py(b.value + b.err)}V${py(b.value - b.err)}M${cx - 8} ${py(b.value + b.err)}H${cx + 8}M${cx - 8} ${py(b.value - b.err)}H${cx + 8}" stroke="#000" stroke-width="1.3"/>`;
      body += `<text x="${cx}" y="${H - B + 15}" font-size="11" text-anchor="middle" fill="#000">${b.label}</text>`;
    });
    body += `<path d="M${L} ${T}V${H - B}H${W - R}" stroke="#000" fill="none" stroke-width="1.2"/>`;
    if (opts.x && opts.x.label) body += `<text x="${(L + W - R) / 2}" y="${H - 8}" font-size="12" text-anchor="middle" fill="#000">${opts.x.label}</text>`;
    body += `<text transform="translate(13 ${(T + H - B) / 2}) rotate(-90)" font-size="12" text-anchor="middle" fill="#000">${opts.y.label}</text>`;
    return figure(id, title, `0 0 ${W} ${H}`, body, caption, maxWidth || '26rem');
  }
  /* External photograph or micrograph: alt text, then the source credit only. */
  const photo = (src, width, height, alt, credit, maxWidth) => `<figure class="osm-figure lesson-challenge-figure lesson-challenge-photo" style="margin:1rem 0;width:100%;max-width:${maxWidth || '30rem'}"><img src="${src}" width="${width}" height="${height}" alt="${alt}" loading="lazy" style="display:block;width:100%;height:auto;border-radius:6px"><figcaption style="font-size:.8rem">${credit}</figcaption></figure>`;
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
    add, marks, table, figure, photo, graph, bars,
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
