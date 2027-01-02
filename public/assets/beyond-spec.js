/* <beyond-spec resource="name">: a closed disclosure for material beyond the course
 * specification. Rule: docs/learning-and-ui-standards.md, "Beyond Spec".
 * Everything a learner needs stays outside it. Each entry starts with one line saying what the
 * material is for in that course (intro), then gives the exam answer, then the fuller account.
 * AQA A-level Biology intro (owner, 1 January 2027): beyond-specification knowledge is how an essay
 * reaches 24 or 25 marks. This wording is for that course only, not for OCR A.
 * title: short, everyday words, two lines at most on a phone.
 */
(function () {
  "use strict";
  const intros = {
    "aqa-alevel-biology": "Excellent bonus material for top marks in the essay."
  };
  const entries = {
    "sodium-channel-inactivation": {
      course: "aqa-alevel-biology",
      title: "Why sodium channels can’t open",
      exam: "During the refractory period the sodium ion channels cannot open, so another action potential cannot be produced.",
      body: [
        "<p><strong>Beyond Spec:</strong> a voltage-gated sodium ion channel has three states, not two.</p>",
        "<img src=\"/assets/beyond-spec/sodium-channel-states.png\" width=\"720\" height=\"470\" loading=\"lazy\" alt=\"Three drawings of a voltage-gated sodium ion channel in a membrane. 1, closed: the gate lies across the channel; it can open. 2, open: the gate is lifted and a sodium ion is passing through. 3, inactivated: the gate is lifted, but part of the protein blocks the channel from the inside; it cannot open.\">",
        "<ol><li><strong>Closed.</strong> It can open when the membrane reaches threshold.</li>",
        "<li><strong>Open.</strong> Sodium ions diffuse in.</li>",
        "<li><strong>Inactivated.</strong> Part of the protein blocks the channel from the inside. It cannot open, however large the stimulus.</li></ol>",
        "<p>The channel only returns to closed once the membrane has repolarised.</p>",
        "<p>The sodium-potassium pump does not end the refractory period. It maintains the concentration gradients over a longer time.</p>"
      ].join("")
    }
  };
  const sign = "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M16 3.5 30 28H2Z\" fill=\"#2e1d00\" stroke=\"#2e1d00\" stroke-width=\"2\" stroke-linejoin=\"round\"/><rect x=\"14.4\" y=\"11.5\" width=\"3.2\" height=\"9\" rx=\"1.2\" fill=\"#f6c445\"/><circle cx=\"16\" cy=\"24\" r=\"1.9\" fill=\"#f6c445\"/></svg>";
  customElements.define("beyond-spec", class extends HTMLElement {
    connectedCallback() {
      if (this.firstElementChild) return;
      const info = entries[this.getAttribute("resource")];
      // The opening line is agreed for AQA A-level only, so nothing is shown on another course's pages.
      if (!info || !intros[info.course] || !location.pathname.startsWith("/alevel/")) return;
      this.innerHTML = "<details><summary><span class=\"beyond-spec-label\">" + sign +
        "<span>Beyond<br>Spec</span></span><span class=\"beyond-spec-title\">" + info.title +
        "</span><span class=\"beyond-spec-arrow\" aria-hidden=\"true\">▾</span></summary>" +
        "<div class=\"beyond-spec-body\"><p><strong>" + intros[info.course] + "</strong></p>" +
        "<p><strong>Exam answer:</strong> " + info.exam + "</p>" + info.body + "</div></details>";
    }
  });
  window.BeyondSpec = { has: name => Object.prototype.hasOwnProperty.call(entries, name) };
})();
