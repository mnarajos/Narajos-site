(function () {
  "use strict";
  var host = document.getElementById("pedigree");
  if (host && window.ALevelPedigreeFigures) {
    host.innerHTML = window.ALevelPedigreeFigures.render("a7", "pedigree", 0);
  }
})();
