/* F170: which lesson teaches each older question (24 December 2026).
   These questions had only a section number, so Reteach opened the main lesson of the section and the lesson that teaches the point had few Revise
   questions of its own. A question that already names a lesson is left alone. Section and topic sets do not change, and no Challenge question moves.
   Load after all F170 question files. The same list for F171: f171-lesson-links.js. */
(function () {
"use strict";
var bank = window.KeystoneHumanChallenges;
if (!bank || !Array.isArray(bank.questions)) return;
var byId = {};
bank.questions.forEach(function (q) { byId[q.id] = q; });
var taughtBy = {
 "1.1.1.endosymbiosis": ["rx-cell-endosym"],
 "1.1.4.surface": ["xp-f170-membrane-chains-job"],
 "1.1.5.meiosis": ["xp-f170-meiosis-evidence", "xp-f170-meiosis-one-not-two", "rx-div-meiosis-count", "rx-div-variation", "var-f170-mitosis-meiosis-sort"],
 "2.1.3.defects": ["phys-vsd", "phys-vsd-v2", "phys-vsd-v3"],
 "2.1.3.sections": ["var2-f170-lung-disease-match", "var2-f170-emphysema-explain"],
 "2.2.3.tools": ["var3-f170-pulse-number", "var3-f170-colonoscopy-sort"],
 "3.1.1.sources": ["endo-hormone-match", "endo-hormone-match-v2", "endo-hormone-match-v3", "var2-f170-hormone-match-a", "var2-f170-hormone-match-b"],
 "3.1.2.temperature": ["var2-f170-temperature-extreme-sort", "var2-f170-heat-feedback-order"],
 "3.1.2.effects": ["rx-db-urine", "rx-db-hypo", "var2-f170-glucose-extreme-sort"],
 "3.1.2.water": ["error-f170-adh", "xp-f170-adh-chain", "var2-f170-adh-best"],
 "3.2.1.trace": ["var3-f170-action-potential-order"],
 "3.3.2.pregnancy": ["rx-hm-preg-period", "rx-hm-preg-feedback", "rx-hm-birth"],
 "3.3.3.pregnancy": ["rx-ag-down", "rx-ag-eggs"],
 "4.1.1.capsule": ["rx-bc-structure"]
};
Object.keys(taughtBy).forEach(function (lesson) {
 taughtBy[lesson].forEach(function (id) { if (byId[id] && !byId[id].catchup) byId[id].catchup = lesson; });
});
bank.f170LessonLinks = taughtBy;
})();
