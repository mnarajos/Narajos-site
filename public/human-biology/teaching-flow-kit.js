/* Shared helpers for one-page lesson flows (teaching-sequence.js renders them). A flow file calls
   KeystoneHumanFlowKit.begin("f170/2.1.2"), builds its questions with `choice`, and ends with
   `finish(flow)`. Saved answers are keyed by the explicit question ids, so a question that changes
   needs a new id. Question level follows docs/learning-sequence-and-progression-standard.md, section 6. */
(function () {
  "use strict";
  const T = window.KeystoneHumanTeaching;
  window.KeystoneHumanFlowKit = {
    begin(key) {
      const lesson = window.KeystoneHumanLessons?.[key];
      if (!lesson || !T) return null;
      return {
        lesson,
        // choice(id, label, prompt, correctIndex, [[option, feedback], ...], explanation, hints, reteach)
        choice: (id, label, prompt, answer, options, explanation, hints, reteach) =>
          Object.assign(T.choice(prompt, answer, options, explanation, hints), { id, label, reteach }),
        // The figures for teaching step i of a lesson's figure group (explainDiagrams, modelDiagrams, ...).
        fig: (group, i) => [].concat(group?.[i] || []),
        // mc(id, label, prompt, position of the correct option, correct text, [[wrong, feedback] x3], explanation, hints, reteach)
        mc: (id, label, prompt, pos, correct, wrongs, explanation, hints, reteach) => {
          const options = wrongs.map(w => [w[0], w[1]]);
          options.splice(pos, 0, [correct, ""]);
          return Object.assign(T.choice(prompt, pos, options, explanation, hints), { id, label, reteach });
        },
        finish(flow) {
          lesson.flow = flow;
          delete lesson.activate;
          lesson.skipModelTeachingDiagram = true;
        }
      };
    }
  };
})();
