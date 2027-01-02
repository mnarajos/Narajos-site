/* Course-owned Web Storage keys. Site-wide preferences and shared tools are separate. */
(() => {
  const courses = {
    alevel: {
      keys: ["narajos-keystone-review-v1-aqa-alevel-biology-7402"],
      prefixes: [
        "keystone-aqa-alevel-", "keystone.alevel.", "narajos-alevel-", "narajos.alevel.",
        "narajos.chromatography-rp7.", "narajos.energy-challenge.", "narajos.energy-practice.",
        "narajos.energy.last.", "narajos.fingerprint-evidence.", "narajos.gene-expression.",
        "narajos.membrane-rp4.", "narajos.mitosis-rp2.", "narajos.osmosis-rp3.",
        "narajos.osmosis-theory.", "narajos.plant-transport.", "narajos.probe-screening.",
        "narajos.rp5-heart-evidence.", "narajos.rp6-evidence.",
      ],
    },
    gcse: {
      keys: ["keystone-aqa-trilogy-v1", "gcse-hub-lesson", "narajos-keystone-review-v1-gcse-trilogy-8464"],
      prefixes: ["keystone-gcse-", "keystone.gcse.", "narajos-gcse-", "narajos.gcse."],
    },
    human: {
      keys: [],
      prefixes: ["narajos-human-", "narajos-hb-", "narajos-keystone-review-v1-ocr-human-biology-"],
    },
    ocr: {
      keys: [],
      prefixes: ["narajos-ocr-", "narajos.ocr-a.", "narajos-keystone-review-v1-ocr-biology-a"],
    },
    ks3: {
      keys: [],
      prefixes: ["narajos-ks3-", "narajos.ks3.", "narajos-keystone-review-v1-ks3"],
    },
  };

  function clear(course) {
    const { keys, prefixes } = courses[course];
    try {
      for (const kind of ["localStorage", "sessionStorage"]) {
        const storage = window[kind];
        const courseKeys = Object.keys(storage).filter(key =>
          keys.includes(key) || prefixes.some(prefix => key.startsWith(prefix)));
        for (const key of courseKeys) storage.removeItem(key);
      }
      return true;
    } catch (_) {
      window.alert("Some saved course data could not be cleared. Check that your browser allows this site to use storage, then try again.");
      return false;
    }
  }

  window.NarajosCourseData = { clear };

  document.addEventListener("click", event => {
    const button = event.target.closest("button[data-clear-course]");
    if (!button) return;
    if (!window.confirm("Clear saved progress, unfinished work and settings for this course from this browser? This cannot be undone.")) return;
    if (!clear(button.dataset.clearCourse)) return;
    button.dispatchEvent(new Event("narajos:course-cleared"));
    window.location.reload();
  });
})();
