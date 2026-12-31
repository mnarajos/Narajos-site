/* Take home messages for A-level Learn pages: two to four short messages, shown at the end of the lesson.
   The last message is exam-ready wording. Data lives in take-home-data-*.js. */
(function () {
  "use strict";
  var data = window.ALevelTakeHomeData = window.ALevelTakeHomeData || {};
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  var warn = '<svg class="al-exam-note-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M12 3 2.5 20h19z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 9.5v5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="17.4" r="1.15" fill="currentColor"/></svg>';
  function noteHtml(text, title) {
    title = esc(title || "Exam guidance");
    return '<aside class="al-exam-note" data-exam-note="1" aria-label="' + title + '"><h2>' + warn + "<span>" + title + "</span></h2><p>" + esc(text) + "</p></aside>";
  }
  // Put each note straight after the Learn paragraph it is about. Learn pages are drawn in several ways
  // (and step lessons redraw), so this runs again whenever the page changes; it never adds a note twice.
  var placing = false;
  function place() {
    var m = /^#catchup-([a-z0-9]+)-([a-z0-9]+)/.exec(location.hash || "");
    var main = document.querySelector("main");
    if (!m || !main || placing) return;
    var notes = (window.ALevelExamNotes || {})[m[1] + "-" + m[2]];
    if (!notes) return;
    placing = true;
    try {
      var blocks = [].slice.call(main.querySelectorAll("p, li, h3")).filter(function (e) {
        return !e.closest(".al-take-home, .al-exam-note, nav");
      });
      notes.forEach(function (n, i) {
        var key = m[1] + "-" + m[2] + "-" + i;
        if (main.querySelector('[data-exam-note-key="' + key + '"]')) return;
        var re = new RegExp(n[1], "i");
        var host = blocks.filter(function (e) { return re.test(e.textContent); })[0];
        if (!host) return;
        var anchor = host.closest("li") && host.tagName !== "LI" ? host.closest("li") : host;
        // Notes for the same paragraph keep their order: each goes after the one before it.
        while (anchor.nextElementSibling && anchor.nextElementSibling.hasAttribute("data-exam-note-key")) anchor = anchor.nextElementSibling;
        anchor.insertAdjacentHTML("afterend", noteHtml(n[0], n[2]));
        anchor.nextElementSibling.setAttribute("data-exam-note-key", key);
      });
    } finally { placing = false; }
  }
  var timer = 0;
  function schedule() { clearTimeout(timer); timer = setTimeout(place, 60); }
  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(function () { if (!placing) schedule(); }).observe(document.documentElement, { childList: true, subtree: true });
  }
  window.addEventListener("hashchange", schedule);
  window.ALevelTakeHome = {
    // A yellow box with its own heading, for example under a question’s explanation.
    note: noteHtml,
    box: function (topic, id) {
      var items = data[topic + "-" + id];
      var home = items && items.length
        ? '<section class="al-take-home" aria-labelledby="al-take-home-h"><h2 id="al-take-home-h">Take home messages</h2><ul>' +
          items.map(function (t) { return "<li>" + esc(t).replace(/\n/g, "<br>") + "</li>"; }).join("") + "</ul></section>"
        : "";
      return home;
    }
  };
})();
