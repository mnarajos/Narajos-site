(function (root) {
  "use strict";

  const praise = [
    "Correct!", "Well done!", "Nicely done!", "That’s right!",
    "Spot on!", "Nailed it!", "Lovely stuff!", "That’s the one!"
  ];
  const labels = {
    corrected: "You corrected your mistake!",
    complete: "Activity complete"
  };
  const tick = '<path class="learning-feedback__tick" d="m8.5 13.5 2.8 3 5.6-6" pathLength="1"/>';
  const star = '<path class="learning-feedback__star" d="M13 7.5c.7 3.8 2.2 5.3 6 6-3.8.7-5.3 2.2-6 6-.7-3.8-2.2-5.3-6-6 3.8-.7 5.3-2.2 6-6Z"/>';
  const disc = '<circle class="learning-feedback__disc" cx="13" cy="13.5" r="8.7"/>';
  const accents = '<path class="learning-feedback__accent" d="M24.5 2.5a5 5 0 0 0 4 4 5 5 0 0 0-4 4 5 5 0 0 0-4-4 5 5 0 0 0 4-4Z"/>' +
    '<path class="learning-feedback__accent learning-feedback__accent--small" d="M26.5 14.5a3 3 0 0 0 2.5 2.5 3 3 0 0 0-2.5 2.5A3 3 0 0 0 24 17a3 3 0 0 0 2.5-2.5Z"/>';
  const glints = '<path class="learning-feedback__glints" d="M5 5 3.4 3.6M4.4 17l-2 .8M20.2 20.6l2 1.6"/>';

  // Praise wording by course; see docs/course-skin-standard.md. KS3 and GCSE
  // are informal, so keep these lists short and easy to swap as slang dates.
  // The first line is used wherever a question has no number of its own, so it
  // stays plain.
  const coursePraise = {
    "course-ks3": ["Correct!", "Nailed it!", "W answer!", "Smashed it!", "+67 aura!", "Spot on!", "You got it!"],
    "course-gcse": ["Correct!", "You cooked!", "Locked in!", "Spot on!", "Light work.", "That’s the one!", "Well done!"],
    "course-alevel": ["Correct!", "Nicely done!", "That’s right!", "Spot on!", "Academic weapon.", "Well done!"],
    "course-human-biology": ["That’s right."]
  };
  function praiseList() {
    const classes = root.document?.body?.classList;
    for (const course of Object.keys(coursePraise)) if (classes?.contains(course)) return coursePraise[course];
    return praise;
  }
  function praiseFor(key) {
    const praise = praiseList();
    let index = Number.isSafeInteger(key) ? key : 0;
    if (typeof key === "string") {
      for (const character of key) index = (31 * index + character.codePointAt(0)) >>> 0;
    }
    return praise[Math.abs(index % praise.length)];
  }

  // An occasional ironic sign-off under a finished lesson, activity or set in
  // Key Stage 3 and GCSE (owner decision, 1 January 2027). Never on a wrong
  // answer or a low score. It is drawn by CSS, so the heading's text is unchanged.
  const signOffs = {
    "course-ks3": ["Big up yourself!", "Aura farmed."],
    "course-gcse": ["Say less, you’ve got this.", "Big up yourself!", "Aura farmed."]
  };
  const finished = ["Activity complete", "Lesson complete", "Set complete"];
  function signOff(text) {
    const classes = root.document?.body?.classList;
    const course = Object.keys(signOffs).find((name) => classes?.contains(name));
    if (!course || !finished.includes(text) || Math.random() >= 1 / 3) return "";
    const lines = signOffs[course];
    return ` data-sign-off="${lines[Math.floor(Math.random() * lines.length)]}"`;
  }

  // End-of-lesson celebration: a decorative band above the heading. The course
  // skin decides what moves (confetti, a helix or a pulse line); see
  // learning-feedback.css. It plays once and is still under reduced motion.
  const wave = (first, second) => "M0 24Q20 " + first + " 40 24" + Array.from({ length: 7 }, (_, i) => "T" + (80 + 40 * i) + " 24").join("") +
    "M0 24Q20 " + second + " 40 24" + Array.from({ length: 7 }, (_, i) => "T" + (80 + 40 * i) + " 24").join("");
  const celebration = '<span class="learning-celebration" aria-hidden="true">' + "<i></i>".repeat(12) +
    '<svg viewBox="0 0 320 48" preserveAspectRatio="none" focusable="false">' +
    '<path class="learning-celebration__helix" d="' + wave(2, 46) + '" pathLength="1"/>' +
    '<path class="learning-celebration__pulse" d="M0 30H112l8-13 10 25 10-32 9 20h171" pathLength="1"/></svg></span>';

  function markup(kind, { key, animate = false, label } = {}) {
    if (kind !== "correct" && !Object.hasOwn(labels, kind)) return "";
    const words = String(label ?? (kind === "correct" ? praiseFor(key) : labels[kind]));
    const extra = kind === "complete" ? signOff(words) : "";
    const text = words
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const mark = `<g class="learning-feedback__mark">${disc}${kind === "complete" ? star : tick}</g>`;
    const icon = mark + accents + (kind === "correct" ? "" : glints);
    const band = kind === "complete" && animate ? celebration : "";
    return `<span class="learning-feedback" data-learning-feedback="${kind}"${extra}${animate ? " data-feedback-animate" : ""}>${band}<svg class="learning-feedback__icon" viewBox="0 0 32 26" aria-hidden="true" focusable="false">${icon}</svg>${text}</span>`;
  }

  root.KeystoneFeedback = { markup };
})(window);
