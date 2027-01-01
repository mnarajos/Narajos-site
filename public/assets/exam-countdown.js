(() => {
  "use strict";

  // AQA 7402, May/June 2027 final timetable (v1.2).
  // https://www.aqa.org.uk/files/f8837da9-1846-4e7f-89a3-fb265c42f2e5/0ada6c345d4c272c8a4a42e48a5986983bfb0d56.pdf
  const alevel = [
    ["p1", "Paper 1", "2027-06-07"],
    ["p2", "Paper 2", "2027-06-14"],
    ["p3", "Paper 3", "2027-06-18"],
  ];
  // OCR Biology A H420, June 2027 final timetable. The dates match AQA's, but each board's list is kept apart.
  // https://www.ocr.org.uk/Images/758622-june-2027-final-exam-timetable-as-a-level-core-maths-and-fsmq.pdf
  const ocrBiologyA = [
    ["p1", "Paper 1", "2027-06-07"],
    ["p2", "Paper 2", "2027-06-14"],
    ["p3", "Paper 3", "2027-06-18"],
  ];
  // AQA Combined Science: Trilogy 8464, May/June 2027 (v1.3). Both tiers share dates.
  // https://www.aqa.org.uk/files/449f89fe-eb10-43c4-9f7f-d94906b16007/7e84a1d0831354cf3946b90ad0ce80bc06741ef0.pdf
  const gcse = [
    ["b1", "Biology Paper 1", "2027-05-11"],
    ["c1", "Chemistry Paper 1", "2027-05-17"],
    ["p1", "Physics Paper 1", "2027-05-25"],
    ["b2", "Biology Paper 2", "2027-06-10"],
    ["c2", "Chemistry Paper 2", "2027-06-15"],
    ["p2", "Physics Paper 2", "2027-06-18"],
  ];
  // OCR Cambridge Advanced National Human Biology, H049/H149, final timetables.
  // https://www.ocr.org.uk/Images/758153-january-2027-final-exam-timetable-cambridge-advanced-nationals.pdf
  // https://www.ocr.org.uk/Images/758620-june-2027-final-exam-timetable-cambridge-advanced-nationals.pdf
  const humanSeries = [
    [["f170", "F170", "2027-01-08"], ["f171", "F171", "2027-01-13"]],
    [["f170", "F170", "2027-05-17"], ["f171", "F171", "2027-05-27"]],
  ];

  const gcseSubjects = { b: "Bio", c: "Chem", p: "Phys" };

  const ukDay = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit",
  });
  const examDate = new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC", weekday: "long", year: "numeric", month: "long", day: "numeric",
  });
  const mounted = new Set();
  let refreshTimer;
  let nextId = 0;
  let activeDate;
  let closeTimer;

  function refresh() {
    const [day, month, year] = ukDay.format(new Date()).split("/");
    const today = [year, month, day].join("-");
    for (const countdown of mounted) countdown.update(today);
  }

  function closeDate() {
    clearTimeout(closeTimer);
    if (!activeDate) return;
    const { date, button, trigger } = activeDate;
    date.hidden = true;
    trigger.append(date);
    activeDate.pinned = false;
    button.setAttribute("aria-expanded", "false");
    activeDate = undefined;
  }

  function showDate(item) {
    clearTimeout(closeTimer);
    if (activeDate === item) return;
    closeDate();
    activeDate = item;
    const { date, button, group } = item;
    date.hidden = false;
    button.setAttribute("aria-expanded", "true");
    group.querySelector(".exam-countdown-date-slot").append(date);
  }

  function paperMarkup([paper, name, iso], today, { course, paper: singlePaper, subject }) {
    const remaining = (Date.parse(iso) - Date.parse(today)) / 86400000;
    const weeks = Math.floor(remaining / 7);
    const days = remaining % 7;
    const weeksLabel = weeks === 1 ? "week" : "weeks";
    const daysLabel = days === 1 ? "day" : "days";
    const id = "exam-countdown-date-" + ++nextId;
    const unit = (value, label) => '<span class="exam-countdown-unit" aria-hidden="true"><b>'
      + value + '</b><small>' + label + '</small></span>';
    const science = course === "gcse" ? ' data-science="' + paper[0] + '"' : "";
    const label = course !== "gcse" ? name : subject ? "Paper " + paper[1]
      : gcseSubjects[paper[0]] + " P" + paper[1];
    const paperNumber = science ? ' data-paper-number="' + paper[1] + '"' : "";
    return '<div class="exam-countdown-item"' + science + paperNumber + '>'
      + (singlePaper ? "" : '<span class="exam-countdown-name">' + label + '</span>')
      + '<span class="exam-countdown-trigger"><button type="button" class="exam-countdown-clock"'
      + ' aria-expanded="false" aria-controls="' + id + '" aria-describedby="' + id + '" aria-label="' + name + ', '
      + weeks + ' ' + weeksLabel + ' and ' + days + ' ' + daysLabel + ' remaining. Show exam date">'
      + unit(weeks, weeksLabel) + unit(days, daysLabel)
      + '<span class="exam-countdown-caption" aria-hidden="true">remaining</span></button>'
      + '<span hidden class="exam-countdown-date" id="' + id + '"' + science + '>'
      + '<strong>' + (singlePaper ? "Exam date" : name) + ' · </strong><time datetime="' + iso + '">'
      + examDate.format(new Date(iso)) + '</time></span></span></div>';
  }

  const shortDate = new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC", weekday: "short", day: "numeric", month: "short",
  });

  // Course front pages: every paper in one panel, with its date in view and the nearest marked.
  function panelMarkup([paper, name, iso], today, { course, tripleExams }, isNext) {
    const remaining = (Date.parse(iso) - Date.parse(today)) / 86400000;
    const weeks = Math.floor(remaining / 7);
    const days = remaining % 7;
    const science = course === "gcse" ? ' data-science="' + paper[0] + '"' : "";
    // Triple students sit a separate GCSE in each subject. AQA's dates are the same as Combined Science's.
    const label = course !== "gcse" ? name : tripleExams !== undefined ? name.replace("Paper ", "")
      : gcseSubjects[paper[0]] + " P" + paper[1];
    const left = remaining === 0 ? "today" : weeks + " " + (weeks === 1 ? "week" : "weeks")
      + " and " + days + " " + (days === 1 ? "day" : "days") + " left";
    return '<li class="exam-panel-item' + (isNext ? " is-next" : "") + '"' + science + '>'
      + '<span class="exam-panel-name"><span aria-hidden="true">' + label + '</span>'
      + '<span class="exam-panel-sr">' + name + (isNext ? ", your next exam" : "") + '</span></span>'
      + '<time class="exam-panel-date" datetime="' + iso + '">' + shortDate.format(new Date(iso)).replace(",", "") + '</time>'
      + '<span class="exam-panel-left"><span aria-hidden="true">'
      + (remaining === 0 ? "Today" : weeks + " wk " + days + " d") + '</span>'
      + '<span class="exam-panel-sr">' + left + '</span></span>'
      + (isNext ? '<span class="exam-panel-next" aria-hidden="true">next</span>' : "") + '</li>';
  }

  class ExamCountdown extends HTMLElement {
    connectedCallback() {
      mounted.add(this);
      refresh();
      refreshTimer ??= setInterval(refresh, 15000);
    }

    disconnectedCallback() {
      if (activeDate?.group === this) closeDate();
      mounted.delete(this);
      if (!mounted.size) {
        clearInterval(refreshTimer);
        refreshTimer = undefined;
      }
    }

    update(today) {
      if (this.today === today) return;
      this.today = today;
      if (activeDate?.group === this) closeDate();

      const { course, paper, subject } = this.dataset;
      const exams = course === "alevel" ? alevel : course === "ocr-biology-a" ? ocrBiologyA : course === "gcse" ? gcse
        : humanSeries.find(series => series.some(([, , date]) => date >= today)) ?? [];
      const next = exams.filter(([id, , date]) => date >= today
        && (!paper || paper === id) && (!subject || id.startsWith(subject)));

      if (this.dataset.layout === "panel") {
        const soonest = next.reduce((first, exam) => !first || exam[2] < first[2] ? exam : first, undefined);
        this.style.setProperty("--exam-panel-columns", Math.min(3, Math.max(next.length, 1)));
        this.innerHTML = '<h2 class="exam-panel-heading">Your exams' + (this.dataset.tripleExams !== undefined ? " · three GCSEs" : "") + '</h2><ul class="exam-panel-list">'
          + next.map(exam => panelMarkup(exam, today, this.dataset, exam === soonest)).join("") + '</ul>';
        this.hidden = next.length === 0;
        return;
      }

      this.innerHTML = '<div class="exam-countdown-items">'
        + next.map(exam => paperMarkup(exam, today, this.dataset)).join("")
        + '</div><div class="exam-countdown-date-slot"></div>';
      this.hidden = next.length === 0;
      for (const trigger of this.querySelectorAll(".exam-countdown-trigger")) {
        const button = trigger.querySelector("button");
        const date = trigger.querySelector(".exam-countdown-date");
        const item = { group: this, trigger, button, date, pinned: false };
        trigger.addEventListener("pointerenter", event => {
          if (event.pointerType === "mouse") showDate(item);
        });
        trigger.addEventListener("pointerleave", () => {
          if (activeDate === item && !item.pinned && !button.matches(":focus-visible")) {
            closeTimer = setTimeout(closeDate, 200);
          }
        });
        date.addEventListener("pointerenter", () => clearTimeout(closeTimer));
        date.addEventListener("pointerleave", () => {
          if (activeDate === item && !item.pinned && !button.matches(":focus-visible")) closeDate();
        });
        button.addEventListener("focus", () => {
          if (button.matches(":focus-visible")) showDate(item);
        });
        button.addEventListener("blur", () => {
          if (activeDate === item) closeDate();
        });
        button.addEventListener("click", () => {
          if (activeDate === item && item.pinned) closeDate();
          else {
            item.pinned = true;
            showDate(item);
          }
        });
      }
    }
  }

  document.addEventListener("click", event => {
    if (activeDate && !event.target.closest(".exam-countdown-trigger, .exam-countdown-date")) closeDate();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeDate();
  });
  window.addEventListener("pageshow", refresh);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refresh();
  });
  customElements.define("exam-countdown", ExamCountdown);
})();
