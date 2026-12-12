/* Take home messages for A-level Learn pages: two to four short messages, shown first.
   The last message is exam-ready wording. Data lives in take-home-data-*.js. */
(function () {
  "use strict";
  var data = window.ALevelTakeHomeData = window.ALevelTakeHomeData || {};
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  window.ALevelTakeHome = {
    box: function (topic, id) {
      var items = data[topic + "-" + id];
      if (!items || !items.length) return "";
      return '<section class="al-take-home" aria-labelledby="al-take-home-h"><h2 id="al-take-home-h">Take home messages</h2><ul>' +
        items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></section>";
    }
  };
})();
