const STORAGE_KEY = "ap-compass-mvp-v1";

const WEEKDAYS = [
  { value: 0, label: "Sun" },
  { value: 1, label: "Mon" },
  { value: 2, label: "Tue" },
  { value: 3, label: "Wed" },
  { value: 4, label: "Thu" },
  { value: 5, label: "Fri" },
  { value: 6, label: "Sat" },
];

const COURSES = {
  precalculus_bc: {
    name: "AP Precalculus BC",
    shortName: "Precalculus BC",
    tone: "Function modeling, trigonometry, vectors, and exam review.",
    units: [
      makeUnit("pre-unit-1", "Unit 1: Function Foundations", 7, [
        "Function notation and transformations",
        "Domain, range, and inverse relationships",
        "Composition and rate of change",
      ]),
      makeUnit("pre-unit-2", "Unit 2: Polynomial and Rational Models", 8, [
        "Polynomial behavior and zeros",
        "Rational expressions and asymptotes",
        "Model selection and interpretation",
      ]),
      makeUnit("pre-unit-3", "Unit 3: Exponential and Logarithmic Models", 7, [
        "Exponential growth and decay",
        "Logarithmic form and properties",
        "Model fitting and comparison",
      ]),
      makeUnit("pre-unit-4", "Unit 4: Trigonometric and Circular Functions", 8, [
        "Radians, circles, and periodic behavior",
        "Sine, cosine, and tangent models",
        "Graphs, transformations, and applications",
      ]),
      makeUnit("pre-unit-5", "Unit 5: Analytic Trigonometry", 6, [
        "Identities and equations",
        "Inverse trigonometric relationships",
        "Triangle and vector connections",
      ]),
      makeUnit("pre-unit-6", "Unit 6: Polar, Parametric, and Vectors", 7, [
        "Parametric relationships",
        "Polar graphs and conversion",
        "Vector operations and modeling",
      ]),
      makeUnit("pre-unit-7", "Unit 7: Sequences, Series, and Review", 7, [
        "Sequences and recursive definitions",
        "Series notation and sums",
        "Cumulative AP practice",
      ]),
    ],
  },
  calculus_bc: {
    name: "AP Calculus BC",
    shortName: "Calculus BC",
    tone: "Limits, derivatives, integrals, series, and AP-style review.",
    units: [
      makeUnit("calc-unit-1", "Unit 1: Limits and Continuity", 7, [
        "Limit notation and graphical behavior",
        "Algebraic limit strategies",
        "Continuity and the intermediate value theorem",
      ]),
      makeUnit("calc-unit-2", "Unit 2: Differentiation Foundations", 8, [
        "Derivative definitions",
        "Derivative rules",
        "Implicit and inverse differentiation",
      ]),
      makeUnit("calc-unit-3", "Unit 3: Applications of Derivatives", 8, [
        "Motion and related rates",
        "Optimization and linearization",
        "Curve analysis and justification",
      ]),
      makeUnit("calc-unit-4", "Unit 4: Integration Foundations", 8, [
        "Accumulation and antiderivatives",
        "Definite integrals",
        "The fundamental theorem of calculus",
      ]),
      makeUnit("calc-unit-5", "Unit 5: Applications of Integration", 7, [
        "Area, volume, and average value",
        "Motion with integrals",
        "Contextual accumulation",
      ]),
      makeUnit("calc-unit-6", "Unit 6: Differential Equations", 6, [
        "Slope fields",
        "Separation of variables",
        "Growth and decay models",
      ]),
      makeUnit("calc-unit-7", "Unit 7: BC Integration Techniques", 8, [
        "Integration by parts",
        "Partial fractions",
        "Improper integrals",
      ]),
      makeUnit("calc-unit-8", "Unit 8: Parametric, Polar, and Vector Calculus", 8, [
        "Parametric derivatives and motion",
        "Polar area and slope",
        "Vector-valued functions",
      ]),
      makeUnit("calc-unit-9", "Unit 9: Infinite Series", 9, [
        "Convergence tests",
        "Power series",
        "Taylor and Maclaurin series",
      ]),
      makeUnit("calc-unit-10", "Unit 10: AP Review", 6, [
        "Mixed multiple choice set",
        "Free response rotation",
        "Final weak-area review",
      ]),
    ],
  },
};

function makeUnit(id, title, estimatedHours, topicTitles) {
  return {
    id,
    title,
    description: "Curriculum detail placeholder.",
    estimatedHours,
    topics: topicTitles.map((title, index) => ({
      id: `${id}-topic-${index + 1}`,
      title,
      description: "Study material pending.",
      estimatedHours: estimateTopicHours(estimatedHours, topicTitles.length, index),
    })),
  };
}

function estimateTopicHours(total, count, index) {
  const base = total / count;
  const adjustment = index === count - 1 ? 0.5 : 0;
  return Number((base + adjustment).toFixed(1));
}

const todayIso = toIsoDate(new Date());

const state = loadState();

const elements = {
  topbarStats: document.querySelector("#topbar-stats"),
  coursePicker: document.querySelector("#course-picker"),
  planForm: document.querySelector("#plan-form"),
  weekdayGrid: document.querySelector("#weekday-grid"),
  formMessage: document.querySelector("#form-message"),
  overview: document.querySelector("#overview"),
  tabs: document.querySelectorAll(".tab"),
  view: document.querySelector("#view"),
};

init();

function init() {
  renderWeekdayGrid();
  render();
  bindEvents();
}

function loadState() {
  const fallback = {
    selectedCourse: "calculus_bc",
    activeTab: "roadmap",
    selectedVideoTopic: null,
    courseState: {},
  };

  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return hydrateState(fallback);
  }

  try {
    const parsed = JSON.parse(raw);
    return hydrateState({ ...fallback, ...parsed });
  } catch (error) {
    console.error("Unable to load AP Compass state.", error);
    return hydrateState(fallback);
  }
}

function hydrateState(baseState) {
  const hydrated = { ...baseState, courseState: { ...baseState.courseState } };
  Object.keys(COURSES).forEach((courseId) => {
    hydrated.courseState[courseId] = {
      completedTopics: {},
      videoWatched: {},
      mastery: {},
      calendar: [],
      planSettings: defaultPlanSettings(),
      ...(hydrated.courseState[courseId] || {}),
    };
  });
  return hydrated;
}

function defaultPlanSettings() {
  return {
    startDate: todayIso,
    examDate: defaultExamDate(),
    hoursPerWeek: 6,
    studyDays: [1, 3, 5],
  };
}

function defaultExamDate() {
  const now = new Date();
  const examYear = now.getMonth() >= 4 ? now.getFullYear() + 1 : now.getFullYear();
  return `${examYear}-05-01`;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function bindEvents() {
  elements.coursePicker.addEventListener("click", (event) => {
    const button = event.target.closest("[data-course]");
    if (!button) return;
    state.selectedCourse = button.dataset.course;
    state.selectedVideoTopic = allTopics(getCourse())[0]?.id || null;
    saveState();
    render();
  });

  elements.tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.activeTab = tab.dataset.tab;
      saveState();
      render();
    });
  });

  elements.planForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const courseState = getCourseState();
    const formData = new FormData(elements.planForm);
    const studyDays = [...elements.weekdayGrid.querySelectorAll("input:checked")].map((input) =>
      Number(input.value)
    );
    const settings = {
      startDate: String(formData.get("startDate")),
      examDate: String(formData.get("examDate")),
      hoursPerWeek: Number(formData.get("hoursPerWeek")),
      studyDays,
    };
    const plan = generateCalendar(settings);
    if (!plan.ok) {
      elements.formMessage.textContent = plan.message;
      return;
    }
    courseState.planSettings = settings;
    courseState.calendar = plan.tasks;
    elements.formMessage.textContent = "Plan generated.";
    state.activeTab = "planner";
    saveState();
    render();
  });

  elements.view.addEventListener("click", handleViewClick);
  elements.view.addEventListener("change", handleViewChange);
  elements.view.addEventListener("input", handleViewInput);
}

function handleViewClick(event) {
  const actionTarget = event.target.closest("[data-action]");
  if (!actionTarget) return;

  const action = actionTarget.dataset.action;
  if (action === "add-task") {
    addManualTask();
  }
  if (action === "delete-task") {
    deleteTask(actionTarget.dataset.taskId);
  }
  if (action === "queue-review") {
    queueReviewTask(actionTarget.dataset.topicId);
  }
  if (action === "select-topic-video") {
    state.activeTab = "videos";
    state.selectedVideoTopic = actionTarget.dataset.topicId;
    saveState();
    render();
  }
}

function handleViewChange(event) {
  const target = event.target;
  if (target.matches("[data-topic-complete]")) {
    setTopicComplete(target.dataset.topicComplete, target.checked);
  }
  if (target.matches("[data-video-complete]")) {
    setVideoWatched(target.dataset.videoComplete, target.checked);
  }
  if (target.matches("[data-task-done]")) {
    setTaskDone(target.dataset.taskDone, target.checked);
  }
  if (target.matches("[data-task-field]")) {
    updateTaskField(target);
  }
  if (target.matches("[data-mastery]")) {
    const courseState = getCourseState();
    courseState.mastery[target.dataset.mastery] = Number(target.value);
    saveState();
    render();
  }
  if (target.matches("[data-video-select]")) {
    state.selectedVideoTopic = target.value;
    saveState();
    render();
  }
}

function handleViewInput(event) {
  const target = event.target;
  if (target.matches("[data-mastery]")) {
    const courseState = getCourseState();
    courseState.mastery[target.dataset.mastery] = Number(target.value);
    saveState();
    renderOverviewOnly();
  }
}

function render() {
  renderCoursePicker();
  renderPlanForm();
  renderOverviewOnly();
  renderTabs();
  renderView();
  refreshIcons();
}

function renderCoursePicker() {
  elements.coursePicker.innerHTML = Object.entries(COURSES)
    .map(([courseId, course]) => {
      const topicCount = allTopics(course).length;
      const active = courseId === state.selectedCourse ? "is-active" : "";
      return `
        <button class="course-card ${active}" type="button" data-course="${courseId}">
          <strong>${course.name}</strong>
          <span>${course.units.length} units - ${topicCount} topic outlines</span>
        </button>
      `;
    })
    .join("");
}

function renderWeekdayGrid() {
  elements.weekdayGrid.innerHTML = WEEKDAYS.map(
    (day) => `
      <label>
        <input type="checkbox" name="studyDays" value="${day.value}" />
        ${day.label}
      </label>
    `
  ).join("");
}

function renderPlanForm() {
  const settings = getCourseState().planSettings;
  elements.planForm.elements.startDate.value = settings.startDate;
  elements.planForm.elements.examDate.value = settings.examDate;
  elements.planForm.elements.hoursPerWeek.value = settings.hoursPerWeek;
  elements.weekdayGrid.querySelectorAll("input").forEach((input) => {
    input.checked = settings.studyDays.includes(Number(input.value));
  });
}

function renderOverviewOnly() {
  const course = getCourse();
  const progress = getProgress(course);
  elements.topbarStats.innerHTML = `
    ${statMarkup(`${progress.overallPercent}%`, "overall")}
    ${statMarkup(`${progress.completedTopics}/${progress.totalTopics}`, "topics")}
    ${statMarkup(`${progress.watchedVideos}/${progress.totalTopics}`, "videos")}
  `;
  elements.overview.innerHTML = `
    <div class="overview-grid">
      <div>
        <p class="eyebrow">Active roadmap</p>
        <h2>${course.name}</h2>
        <p>${course.tone}</p>
      </div>
      ${meterMarkup("Topics", progress.topicPercent)}
      ${meterMarkup("Videos", progress.videoPercent)}
      ${meterMarkup("Mastery", progress.masteryPercent)}
    </div>
  `;
}

function statMarkup(value, label) {
  return `
    <div class="stat">
      <strong>${value}</strong>
      <span>${label}</span>
    </div>
  `;
}

function meterMarkup(label, value) {
  return `
    <div class="meter">
      <span class="pill">${label}: ${value}%</span>
      <span class="meter__bar" aria-label="${label} progress">
        <span class="meter__fill" style="--value: ${value}%"></span>
      </span>
    </div>
  `;
}

function renderTabs() {
  elements.tabs.forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.tab === state.activeTab);
  });
}

function renderView() {
  if (state.activeTab === "roadmap") {
    renderRoadmap();
  }
  if (state.activeTab === "planner") {
    renderPlanner();
  }
  if (state.activeTab === "review") {
    renderReview();
  }
  if (state.activeTab === "videos") {
    renderVideos();
  }
}

function renderRoadmap() {
  const course = getCourse();
  elements.view.innerHTML = `
    <div class="view-title">
      <div>
        <p class="eyebrow">Curriculum outline</p>
        <h2>Unit outline</h2>
        <p>Topic descriptions, practice content, and links are blank placeholders for the content handoff.</p>
      </div>
    </div>
    <div class="unit-grid">
      ${course.units.map(unitMarkup).join("")}
    </div>
  `;
}

function unitMarkup(unit) {
  const progress = getUnitProgress(unit);
  return `
    <article class="unit-card">
      <div class="unit-card__header">
        <div>
          <h3>${unit.title}</h3>
          <p class="topic-desc">${unit.description}</p>
          <div class="unit-meta">
            <span class="pill">${unit.topics.length} topics</span>
            <span class="pill">${unit.estimatedHours} hours</span>
            <span class="pill">${progress.completed}/${progress.total} complete</span>
          </div>
        </div>
        ${meterMarkup("Unit", progress.percent)}
      </div>
      <div class="topic-list">
        ${unit.topics.map((topic) => topicMarkup(topic)).join("")}
      </div>
    </article>
  `;
}

function topicMarkup(topic) {
  const completed = Boolean(getCourseState().completedTopics[topic.id]);
  return `
    <div class="topic-row">
      <input class="topic-check" type="checkbox" aria-label="Complete ${escapeAttribute(topic.title)}" data-topic-complete="${topic.id}" ${completed ? "checked" : ""} />
      <span>
        <span class="topic-title">${topic.title}</span>
        <span class="topic-desc">${topic.description}</span>
      </span>
      <span class="topic-time">${topic.estimatedHours}h</span>
      <button class="mini-button" type="button" data-action="select-topic-video" data-topic-id="${topic.id}">
        <i data-lucide="square-play"></i>
        Video
      </button>
    </div>
  `;
}

function renderPlanner() {
  const calendar = getCourseState().calendar;
  elements.view.innerHTML = `
    <div class="view-title">
      <div>
        <p class="eyebrow">Study calendar</p>
        <h2>Editable sessions</h2>
        <p>Generated tasks stay editable, including date, title, hours, notes, and completion.</p>
      </div>
      <button class="ghost-button" type="button" data-action="add-task">
        <i data-lucide="plus"></i>
        Add task
      </button>
    </div>
    ${manualTaskMarkup()}
    ${
      calendar.length
        ? `<div class="calendar">${calendarMarkup(calendar)}</div>`
        : `<div class="empty-state">No calendar tasks yet. Generate a plan or add a task manually.</div>`
    }
  `;
}

function manualTaskMarkup() {
  const settings = getCourseState().planSettings;
  return `
    <div class="manual-task" aria-label="Manual task defaults">
      <label>
        Date
        <input type="date" id="manual-date" value="${settings.startDate}" />
      </label>
      <label>
        Task
        <input type="text" id="manual-title" value="Independent study session" />
      </label>
      <label>
        Hours
        <input type="number" id="manual-hours" min="0.25" max="12" step="0.25" value="1" />
      </label>
      <button class="primary-button" type="button" data-action="add-task">
        <i data-lucide="plus"></i>
        Add
      </button>
    </div>
  `;
}

function calendarMarkup(calendar) {
  const groups = groupByDate([...calendar].sort((a, b) => a.date.localeCompare(b.date)));
  return Object.entries(groups)
    .map(([date, tasks]) => {
      return `
        <section class="calendar-day">
          <div class="task-date">
            <span>${formatDateLong(date)}</span>
            <span class="pill">${sumHours(tasks)}h</span>
          </div>
          <div class="task-list">
            ${tasks.map(taskMarkup).join("")}
          </div>
        </section>
      `;
    })
    .join("");
}

function taskMarkup(task) {
  return `
    <div class="task-editor ${task.done ? "is-done" : ""}">
      <input type="checkbox" aria-label="Task complete" data-task-done="${task.id}" ${task.done ? "checked" : ""} />
      <label>
        Date
        <input type="date" value="${task.date}" data-task-field data-task-id="${task.id}" data-field="date" />
      </label>
      <label>
        Task
        <input type="text" value="${escapeAttribute(task.title)}" data-task-field data-task-id="${task.id}" data-field="title" />
      </label>
      <label>
        Hours
        <input type="number" min="0.25" max="12" step="0.25" value="${task.hours}" data-task-field data-task-id="${task.id}" data-field="hours" />
      </label>
      <label>
        Notes
        <input type="text" value="${escapeAttribute(task.notes || "")}" data-task-field data-task-id="${task.id}" data-field="notes" />
      </label>
      <button class="danger-button icon-button" type="button" aria-label="Delete task" data-action="delete-task" data-task-id="${task.id}">
        <i data-lucide="trash-2"></i>
      </button>
    </div>
  `;
}

function renderReview() {
  const course = getCourse();
  const progress = getProgress(course);
  const topics = allTopics(course);
  elements.view.innerHTML = `
    <div class="view-title">
      <div>
        <p class="eyebrow">Mastery checks</p>
        <h2>Review queue</h2>
        <p>Practice question slots are intentionally empty until the study material is supplied.</p>
      </div>
    </div>
    <div class="review-strip">
      <div class="review-card">
        <span class="eyebrow">Completed topics</span>
        <strong>${progress.completedTopics}</strong>
      </div>
      <div class="review-card">
        <span class="eyebrow">Need mastery</span>
        <strong>${progress.needsMastery}</strong>
      </div>
      <div class="review-card">
        <span class="eyebrow">Practice slots</span>
        <strong>${topics.length * 3}</strong>
      </div>
    </div>
    <div class="mastery-table">
      ${topics.map(reviewRowMarkup).join("")}
    </div>
  `;
}

function reviewRowMarkup(topic) {
  const courseState = getCourseState();
  const mastery = courseState.mastery[topic.id] || 0;
  const complete = Boolean(courseState.completedTopics[topic.id]);
  return `
    <div class="mastery-row">
      <div>
        <span class="topic-title">${topic.title}</span>
        <span class="topic-desc">${complete ? "Complete" : "Open"} - mastery ${mastery}/5</span>
      </div>
      <label>
        Mastery
        <input type="range" min="0" max="5" step="1" value="${mastery}" data-mastery="${topic.id}" />
      </label>
      <div class="practice-bank" aria-label="Practice slots">
        <span class="practice-slot">Set A blank</span>
        <span class="practice-slot">Set B blank</span>
        <span class="practice-slot">Set C blank</span>
      </div>
      <button class="mini-button" type="button" data-action="queue-review" data-topic-id="${topic.id}">
        <i data-lucide="calendar-plus"></i>
        Queue
      </button>
    </div>
  `;
}

function renderVideos() {
  const course = getCourse();
  const topics = allTopics(course);
  const selectedTopic = topics.find((topic) => topic.id === state.selectedVideoTopic) || topics[0];
  state.selectedVideoTopic = selectedTopic?.id || null;
  elements.view.innerHTML = `
    <div class="view-title">
      <div>
        <p class="eyebrow">Video tracking</p>
        <h2>YouTube placeholder</h2>
        <p>Embed slots are blank for version one, with watch tracking already wired.</p>
      </div>
    </div>
    <div class="video-grid">
      <section class="video-controls">
        <label>
          Topic
          <select data-video-select>
            ${topics
              .map(
                (topic) =>
                  `<option value="${topic.id}" ${topic.id === selectedTopic?.id ? "selected" : ""}>${topic.title}</option>`
              )
              .join("")}
          </select>
        </label>
        <label class="video-topic">
          <input type="checkbox" data-video-complete="${selectedTopic?.id}" ${
            getCourseState().videoWatched[selectedTopic?.id] ? "checked" : ""
          } />
          <span>
            <span class="topic-title">${selectedTopic?.title || "Topic"}</span>
            <span class="topic-desc">Video watched</span>
          </span>
        </label>
        <div class="video-list">
          ${topics.map(videoTopicMarkup).join("")}
        </div>
      </section>
      <section class="video-placeholder" aria-label="Blank YouTube embed slot">
        YouTube embed placeholder
      </section>
    </div>
  `;
}

function videoTopicMarkup(topic) {
  const watched = Boolean(getCourseState().videoWatched[topic.id]);
  return `
    <label class="video-topic">
      <input type="checkbox" data-video-complete="${topic.id}" ${watched ? "checked" : ""} />
      <span>
        <span class="topic-title">${topic.title}</span>
        <span class="topic-desc">${watched ? "Watched" : "Not watched"}</span>
      </span>
    </label>
  `;
}

function generateCalendar(settings) {
  if (!settings.startDate || !settings.examDate) {
    return { ok: false, message: "Add a start date and exam date." };
  }
  if (settings.studyDays.length === 0) {
    return { ok: false, message: "Select at least one study day." };
  }
  if (!Number.isFinite(settings.hoursPerWeek) || settings.hoursPerWeek <= 0) {
    return { ok: false, message: "Hours per week must be greater than zero." };
  }
  if (settings.startDate > settings.examDate) {
    return { ok: false, message: "Start date must be before the exam date." };
  }

  const dates = studyDatesBetween(settings.startDate, settings.examDate, settings.studyDays);
  if (dates.length === 0) {
    return { ok: false, message: "No study dates match those weekdays." };
  }

  const sessionHours = Math.max(0.5, settings.hoursPerWeek / settings.studyDays.length);
  const items = planItems();
  const tasks = [];
  let dateIndex = 0;
  let usedHours = 0;

  items.forEach((item) => {
    if (usedHours > 0 && usedHours + item.hours > sessionHours) {
      dateIndex += 1;
      usedHours = 0;
    }
    const date = dates[Math.min(dateIndex, dates.length - 1)];
    tasks.push({
      id: createId(),
      date,
      title: item.title,
      hours: item.hours,
      notes: item.notes,
      done: false,
      topicId: item.topicId || null,
      unitId: item.unitId || null,
      review: Boolean(item.review),
    });
    usedHours += item.hours;
    if (usedHours >= sessionHours) {
      dateIndex += 1;
      usedHours = 0;
    }
  });

  return { ok: true, tasks };
}

function planItems() {
  const course = getCourse();
  const courseState = getCourseState();
  const topicItems = course.units.flatMap((unit) =>
    unit.topics
      .filter((topic) => !courseState.completedTopics[topic.id])
      .map((topic) => ({
        title: topic.title,
        hours: topic.estimatedHours,
        notes: "Material pending.",
        topicId: topic.id,
        unitId: unit.id,
      }))
  );
  const reviewItems = course.units.map((unit) => ({
    title: `Review: ${unit.title}`,
    hours: 1.25,
    notes: "Practice bank pending.",
    unitId: unit.id,
    review: true,
  }));
  return [
    ...topicItems,
    ...reviewItems,
    {
      title: "Full course practice set placeholder",
      hours: 2,
      notes: "Exam practice material pending.",
      review: true,
    },
  ];
}

function studyDatesBetween(startIso, endIso, studyDays) {
  const dates = [];
  const cursor = fromIsoDate(startIso);
  const end = fromIsoDate(endIso);
  while (cursor <= end) {
    if (studyDays.includes(cursor.getDay())) {
      dates.push(toIsoDate(cursor));
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
}

function addManualTask() {
  const dateInput = document.querySelector("#manual-date");
  const titleInput = document.querySelector("#manual-title");
  const hoursInput = document.querySelector("#manual-hours");
  const courseState = getCourseState();
  const title = titleInput?.value.trim() || "Independent study session";
  const hours = Number(hoursInput?.value || 1);
  courseState.calendar.push({
    id: createId(),
    date: dateInput?.value || courseState.planSettings.startDate,
    title,
    hours: Number.isFinite(hours) && hours > 0 ? hours : 1,
    notes: "",
    done: false,
    topicId: null,
    unitId: null,
    review: false,
  });
  saveState();
  render();
}

function deleteTask(taskId) {
  const courseState = getCourseState();
  courseState.calendar = courseState.calendar.filter((task) => task.id !== taskId);
  saveState();
  render();
}

function updateTaskField(target) {
  const task = getCourseState().calendar.find((item) => item.id === target.dataset.taskId);
  if (!task) return;
  const field = target.dataset.field;
  if (field === "hours") {
    const hours = Number(target.value);
    task.hours = Number.isFinite(hours) && hours > 0 ? hours : 0.25;
  } else {
    task[field] = target.value;
  }
  saveState();
  render();
}

function setTaskDone(taskId, done) {
  const task = getCourseState().calendar.find((item) => item.id === taskId);
  if (!task) return;
  task.done = done;
  if (task.topicId && done) {
    getCourseState().completedTopics[task.topicId] = true;
  }
  saveState();
  render();
}

function setTopicComplete(topicId, complete) {
  const courseState = getCourseState();
  courseState.completedTopics[topicId] = complete;
  saveState();
  render();
}

function setVideoWatched(topicId, watched) {
  if (!topicId) return;
  getCourseState().videoWatched[topicId] = watched;
  saveState();
  render();
}

function queueReviewTask(topicId) {
  const topic = allTopics(getCourse()).find((item) => item.id === topicId);
  if (!topic) return;
  const courseState = getCourseState();
  courseState.calendar.push({
    id: createId(),
    date: courseState.planSettings.startDate,
    title: `Review: ${topic.title}`,
    hours: 1,
    notes: "Practice bank pending.",
    done: false,
    topicId,
    unitId: findUnitForTopic(topicId)?.id || null,
    review: true,
  });
  state.activeTab = "planner";
  saveState();
  render();
}

function getCourse() {
  return COURSES[state.selectedCourse];
}

function getCourseState() {
  return state.courseState[state.selectedCourse];
}

function allTopics(course) {
  return course.units.flatMap((unit) => unit.topics);
}

function findUnitForTopic(topicId) {
  return getCourse().units.find((unit) => unit.topics.some((topic) => topic.id === topicId));
}

function getProgress(course) {
  const courseState = getCourseState();
  const topics = allTopics(course);
  const completedTopics = topics.filter((topic) => courseState.completedTopics[topic.id]).length;
  const watchedVideos = topics.filter((topic) => courseState.videoWatched[topic.id]).length;
  const masteryTotal = topics.reduce((total, topic) => total + (courseState.mastery[topic.id] || 0), 0);
  const maxMastery = topics.length * 5;
  const needsMastery = topics.filter((topic) => (courseState.mastery[topic.id] || 0) < 4).length;
  return {
    totalTopics: topics.length,
    completedTopics,
    watchedVideos,
    needsMastery,
    topicPercent: percent(completedTopics, topics.length),
    videoPercent: percent(watchedVideos, topics.length),
    masteryPercent: percent(masteryTotal, maxMastery),
    overallPercent: percent(completedTopics + watchedVideos + masteryTotal / 5, topics.length * 3),
  };
}

function getUnitProgress(unit) {
  const courseState = getCourseState();
  const completed = unit.topics.filter((topic) => courseState.completedTopics[topic.id]).length;
  return {
    completed,
    total: unit.topics.length,
    percent: percent(completed, unit.topics.length),
  };
}

function percent(value, total) {
  if (!total) return 0;
  return Math.round((value / total) * 100);
}

function groupByDate(tasks) {
  return tasks.reduce((groups, task) => {
    groups[task.date] = groups[task.date] || [];
    groups[task.date].push(task);
    return groups;
  }, {});
}

function sumHours(tasks) {
  return Number(tasks.reduce((total, task) => total + Number(task.hours || 0), 0).toFixed(2));
}

function createId() {
  if (crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function toIsoDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function fromIsoDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatDateLong(value) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(fromIsoDate(value));
}

function escapeAttribute(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}
