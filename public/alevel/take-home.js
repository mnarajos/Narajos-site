/* Take home messages for A-level Learn pages: two to four short messages, shown first.
   The last message is exam-ready wording. Data lives in take-home-data-*.js. */
(function () {
  "use strict";
  var data = window.ALevelTakeHomeData = window.ALevelTakeHomeData || {};
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  var warn = '<svg class="al-exam-note-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M12 3 2.5 20h19z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 9.5v5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="17.4" r="1.15" fill="currentColor"/></svg>';
  function examNote(topic, id) {
    var notes = (window.ALevelExamNotes || {})[topic + "-" + id];
    if (!notes || !notes.length) return "";
    return '<aside class="al-exam-note" aria-labelledby="al-exam-note-h"><h2 id="al-exam-note-h">' + warn + "<span>Examiner’s report</span></h2><ul>" +
      notes.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></aside>";
  }
  window.ALevelTakeHome = {
    box: function (topic, id) {
      var items = data[topic + "-" + id];
      var home = items && items.length
        ? '<section class="al-take-home" aria-labelledby="al-take-home-h"><h2 id="al-take-home-h">Take home messages</h2><ul>' +
          items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></section>"
        : "";
      return home + examNote(topic, id);
    }
  };
})();
