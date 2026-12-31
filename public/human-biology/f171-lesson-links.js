/* F171: which lesson teaches each older question (24 December 2026).
   Many F171 questions had only a section number, so Reteach opened a general page, and the lesson that teaches the point had few or no Revise questions.
   Each list joins questions to that lesson (catchup). A question that already names a lesson is left alone. Section and topic sets do not change.
   Two Challenge questions (p-f171-pkd-physiology-challenge and var-f171-copd-impact) stay with 1.2.1, which would otherwise have no Challenge.
   Load after all F171 question files. */
(function () {
"use strict";
var bank = window.KeystoneHumanChallenges;
if (!bank || !Array.isArray(bank.questions)) return;
var byId = {};
bank.questions.forEach(function (q) { byId[q.id] = q; });
function family(id, count) { var ids = [id]; for (var i = 2; i <= (count || 3); i++) ids.push(id + "-v" + i); return ids; }
function ladder(id) { return ["foundation", "diagnostic", "challenge"].map(function (step) { return id + "-" + step; }); }
var taughtBy = {
 "1.2.1.airways": family("health-copd").concat(ladder("p-health-copd"), ["var-f171-asthma-order"]),
 "1.2.1.pkd": family("f171-pkd-physiology").concat(["p-f171-pkd-physiology-foundation", "p-f171-pkd-physiology-diagnostic"]),
 "1.2.1.hiatus": ["f171-photo-hiatus-diagram"],
 "1.2.2.causes": ["var-f171-cause-type-sort"],
 "1.3.1.bacteria": family("f171-tb-transmission").concat(ladder("p-f171-tb-transmission"), ["f171-photo-tick-lyme", "var-f171-lyme-evidence-sort"]),
 "1.3.1.hospital": ["xp-f171-wound-infection", "xp-f171-specific-precautions"],
 "1.3.1.fungi": ["var-f171-fungal-prevention", "var-f171-pathogen-group-sort"],
 "1.3.1.protozoa": family("f171-malaria-anaemia").concat(ladder("p-f171-malaria-anaemia")),
 "1.3.1.worms": ["f171-photo-hydatid-hygiene", "f171-photo-fluke-risk", "var-f171-parasite-group-sort", "var-f171-hydatid-order", "var-f171-fasciolosis-evidence", "var-f171-hydatid-scan"],
 "2.1.plates": family("health-antibiotic-control").concat(ladder("p-health-antibiotic-control"), ["health-antibiotic-zones", "best-f171-antibiotics"]),
 "2.1.casts": family("f171-cast-selection").concat(ladder("p-f171-cast-selection"), ["health-casts", "case-cast-choice"]),
 "2.2.autoimmune": ["xp-f171-immunosuppressant"],
 "2.2.nocure": ["xp-f171-genetic-not-cured", "var3-f171-dialysis-management"],
 "2.3.promotion": ["var3-f171-allergy-intolerance-sort"],
 "4.1.goodpractice": family("health-bp-repeat").concat(ladder("p-health-bp-repeat"), ["health-peakflow", "error-f171-peakflow", "visual-f171-cuff-supported"]),
 "4.1.ranges": ["xp-f171-compare-range"],
 "4.1.calculations": ["f171-method-baseline-change", "f171-method-choose-baseline", "f171-method-rearrange"],
 "4.2.2.choosing": ["var3-f171-electronic-monitor-sort", "case-home-monitoring"],
 "5.2.trials": ["f171-trial-conclusion-interval"]
};
Object.keys(taughtBy).forEach(function (lesson) {
 taughtBy[lesson].forEach(function (id) { if (byId[id] && !byId[id].catchup) byId[id].catchup = lesson; });
});
bank.f171LessonLinks = taughtBy;
})();
