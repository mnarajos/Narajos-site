/* Names the course on <body> for pages that learn their year group after
   loading (Science by year). Years 7 and 8 use the KS3 skin; Years 9 to 11
   use the GCSE skin. See docs/course-skin-standard.md. */
(function () {
  function apply() {
    var year = Number(document.documentElement.dataset.catchupYear);
    if (!year || !document.body) return;
    document.body.classList.toggle("course-ks3", year <= 8);
    document.body.classList.toggle("course-gcse", year >= 9);
  }
  document.addEventListener("narajos:catchup-year", apply);
  document.addEventListener("DOMContentLoaded", apply);
  apply();
})();
