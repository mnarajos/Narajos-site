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
        finish(flow) {
          lesson.flow = flow;
          delete lesson.activate;
          lesson.skipModelTeachingDiagram = true;
        }
      };
    }
  };
})();
