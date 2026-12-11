/*
 * 30 Hari Belajar HTML
 * Pembuat Aplikasi: Arsa Winata — Guru SDN Pagon
 */

(function () {
  "use strict";

  const STORAGE_KEY = "html30hari_state_v1";
  const WEEKS = window.CURRICULUM_WEEKS || [];
  const LESSONS = window.LESSONS || [];
  const PRESETS = window.PLAYGROUND_PRESETS || {};

  const DEFAULT_STATE = {
    currentLessonId: 1,
    completedIds: [],
    quizAnswered: {},
    drafts: {},
    theme: "light",
    studentName: ""
  };

  let state = loadState();
  let liveTimer = null;
  let activeWeekIdx = 0;

  const el = {
    sidebar: document.getElementById("sidebar"),
    sidebarBackdrop: document.getElementById("sidebar-backdrop"),
    btnToggleSidebar: document.getElementById("btn-toggle-sidebar"),
    btnCloseSidebar: document.getElementById("btn-close-sidebar"),
    curriculumList: document.getElementById("curriculum-list"),
    btnWeekPrev: document.getElementById("btn-week-prev"),
    btnWeekNext: document.getElementById("btn-week-next"),
    weekSlideTitle: document.getElementById("week-slide-title"),
    weekDots: document.getElementById("week-dots"),
    daySliderStrip: document.getElementById("day-slider-strip"),
    btnSlideLeft: document.getElementById("btn-slide-left"),
    btnSlideRight: document.getElementById("btn-slide-right"),
    progressPct: document.getElementById("sidebar-progress-pct"),
    progressFill: document.getElementById("sidebar-progress-fill"),
    progressBar: document.getElementById("sidebar-progress-bar"),
    progressCount: document.getElementById("sidebar-progress-count"),

    navPills: document.querySelectorAll(".nav-pill"),
    views: document.querySelectorAll(".view-section"),

    lessonStageBadge: document.getElementById("lesson-stage-badge"),
    lessonStatusBadge: document.getElementById("lesson-status-badge"),
    lessonTitle: document.getElementById("lesson-title"),
    lessonSubtitle: document.getElementById("lesson-subtitle"),
    lessonTheory: document.getElementById("lesson-theory"),
    lessonAnatomy: document.getElementById("lesson-anatomy"),
    lessonTipBox: document.getElementById("lesson-tip-box"),

    lessonTabs: document.querySelectorAll(".lesson-tab"),
    tabPanels: document.querySelectorAll(".tab-panel"),

    challengeTitle: document.getElementById("challenge-title"),
    challengeDesc: document.getElementById("challenge-desc"),
    challengeChecklist: document.getElementById("challenge-checklist"),
    challengeHintBox: document.getElementById("challenge-hint-box"),
    challengeFeedback: document.getElementById("challenge-feedback"),
    btnVerifyChallenge: document.getElementById("btn-verify-challenge"),
    btnToggleHint: document.getElementById("btn-toggle-hint"),
    btnApplySolution: document.getElementById("btn-apply-solution"),

    quizContainer: document.getElementById("quiz-container"),
    btnPrevLesson: document.getElementById("btn-prev-lesson"),
    btnNextLesson: document.getElementById("btn-next-lesson"),
    btnMarkComplete: document.getElementById("btn-mark-complete"),

    codeEditor: document.getElementById("code-editor"),
    btnResetCode: document.getElementById("btn-reset-code"),
    btnRunCode: document.getElementById("btn-run-code"),
    outputTabs: document.querySelectorAll(".output-tab"),
    outputPanels: document.querySelectorAll(".output-panel"),
    previewFrame: document.getElementById("preview-frame"),
    domTreeOutput: document.getElementById("dom-tree-output"),

    // Playground
    presetSelect: document.getElementById("preset-select"),
    btnPgRun: document.getElementById("btn-pg-run"),
    pgHtml: document.getElementById("pg-html"),
    pgIframe: document.getElementById("pg-iframe"),

    // Certificate
    statCompleted: document.getElementById("stat-completed"),
    statPct: document.getElementById("stat-pct"),
    studentNameInput: document.getElementById("student-name-input"),
    certStudentName: document.getElementById("cert-student-name"),
    certProgressText: document.getElementById("cert-progress-text"),
    certGradeText: document.getElementById("cert-grade-text"),
    certUnlockNote: document.getElementById("cert-unlock-note"),
    btnPrintCert: document.getElementById("btn-print-cert"),

    // Theme & Creator Modal
    btnTheme: document.getElementById("btn-theme"),
    iconSun: document.getElementById("icon-sun"),
    iconMoon: document.getElementById("icon-moon"),
    btnCreator: document.getElementById("btn-creator"),
    creatorModal: document.getElementById("creator-modal"),
    modalBackdrop: document.getElementById("modal-backdrop"),
    btnCloseModal: document.getElementById("btn-close-modal"),
    btnModalOk: document.getElementById("btn-modal-ok"),
    btnResetProgress: document.getElementById("btn-reset-progress"),
    toast: document.getElementById("toast")
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_STATE,
        ...parsed,
        completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
        quizAnswered: parsed.quizAnswered && typeof parsed.quizAnswered === "object" ? parsed.quizAnswered : {},
        drafts: parsed.drafts && typeof parsed.drafts === "object" ? parsed.drafts : {}
      };
    } catch {
      return { ...DEFAULT_STATE };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Abaikan bila penyimpanan penuh/dibatasi
    }
  }

  function getGradeLabel(completedCount) {
    if (completedCount >= 30) return "Mahir HTML (Lulus 30 Hari)";
    if (completedCount >= 21) return "Menengah Lanjut";
    if (completedCount >= 14) return "Menengah";
    if (completedCount >= 7) return "Dasar";
    return "Pemula";
  }

  function getCurrentLesson() {
    return LESSONS.find(l => l.id === state.currentLessonId) || LESSONS[0];
  }

  function getLessonHtml(lesson) {
    return state.drafts[lesson.id] !== undefined ? state.drafts[lesson.id] : (lesson.starterCode || "");
  }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.toast.classList.add("hidden"), 2600);
  }

  // ==================== TEMA ====================
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    el.iconSun.classList.toggle("hidden", theme !== "dark");
    el.iconMoon.classList.toggle("hidden", theme === "dark");
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme(state.theme);
    saveState();
  }

  // ==================== NAVIGASI ====================
  function switchView(viewName) {
    el.navPills.forEach(btn => btn.classList.toggle("active", btn.dataset.view === viewName));
    el.views.forEach(sec => sec.classList.toggle("active", sec.id === `view-${viewName}`));
    if (viewName === "roadmap") renderCertificateSummary();
    closeMobileSidebar();
  }

  function openMobileSidebar() {
    el.sidebar.classList.add("open");
    el.sidebarBackdrop.classList.remove("hidden");
    el.btnToggleSidebar.setAttribute("aria-expanded", "true");
  }

  function closeMobileSidebar() {
    el.sidebar.classList.remove("open");
    el.sidebarBackdrop.classList.add("hidden");
    el.btnToggleSidebar.setAttribute("aria-expanded", "false");
  }

  // ==================== SIDEBAR & PROGRES ====================
  function updateProgressUI() {
    const total = LESSONS.length;
    const completed = state.completedIds.length;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

    el.progressPct.textContent = `${pct}%`;
    el.progressFill.style.width = `${pct}%`;
    el.progressBar.setAttribute("aria-valuenow", String(pct));
    el.progressCount.textContent = `${completed} dari ${total} hari selesai`;
  }

  // ==================== SLIDE DRAWER & CAROUSEL ====================
  function setWeekSlide(weekIndex) {
    if (WEEKS.length === 0) return;
    activeWeekIdx = Math.max(0, Math.min(WEEKS.length - 1, weekIndex));
    el.curriculumList.style.transform = `translateX(-${activeWeekIdx * 100}%)`;
    const activeWeek = WEEKS[activeWeekIdx];
    el.weekSlideTitle.textContent = activeWeek ? activeWeek.name : `Pekan ${activeWeekIdx + 1}`;
    el.btnWeekPrev.disabled = activeWeekIdx <= 0;
    el.btnWeekNext.disabled = activeWeekIdx >= WEEKS.length - 1;

    Array.from(el.weekDots.children).forEach((dot, idx) => {
      dot.classList.toggle("active", idx === activeWeekIdx);
      dot.setAttribute("aria-selected", idx === activeWeekIdx ? "true" : "false");
    });
  }

  function renderDaySliderStrip() {
    el.daySliderStrip.innerHTML = "";
    LESSONS.forEach(lesson => {
      const isDone = state.completedIds.includes(lesson.id);
      const isActive = lesson.id === state.currentLessonId;

      const chip = document.createElement("button");
      chip.className = "day-chip";
      if (isActive) chip.classList.add("active");
      if (isDone) chip.classList.add("completed");
      chip.textContent = isDone ? `✓ Hari ${lesson.id}` : `Hari ${lesson.id}`;
      chip.title = lesson.title;

      chip.addEventListener("click", () => {
        selectLesson(lesson.id);
      });

      el.daySliderStrip.appendChild(chip);
      if (isActive) {
        requestAnimationFrame(() => {
          chip.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        });
      }
    });
  }

  function renderSidebar() {
    el.curriculumList.innerHTML = "";
    el.weekDots.innerHTML = "";

    WEEKS.forEach((week, idx) => {
      const dot = document.createElement("button");
      dot.className = "week-dot";
      dot.textContent = `P${idx + 1}`;
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", week.name);
      dot.addEventListener("click", () => setWeekSlide(idx));
      el.weekDots.appendChild(dot);

      const slide = document.createElement("div");
      slide.className = "week-slide";

      const weekLessons = LESSONS.filter(l => l.weekId === week.id);
      weekLessons.forEach(lesson => {
        const isDone = state.completedIds.includes(lesson.id);
        const isActive = lesson.id === state.currentLessonId;

        const btn = document.createElement("button");
        btn.className = "lesson-nav-btn";
        if (isActive) btn.classList.add("active");
        if (isDone) btn.classList.add("completed");

        const badge = document.createElement("span");
        badge.className = "lesson-day-badge";
        badge.textContent = isDone ? `✓ ${lesson.id}` : `H${lesson.id}`;

        const title = document.createElement("span");
        title.className = "lesson-nav-title";
        title.textContent = lesson.title;

        btn.appendChild(badge);
        btn.appendChild(title);

        btn.addEventListener("click", () => {
          selectLesson(lesson.id);
          switchView("learn");
        });

        slide.appendChild(btn);
      });

      el.curriculumList.appendChild(slide);
    });

    const curLesson = getCurrentLesson();
    const curWeekIdx = WEEKS.findIndex(w => w.id === curLesson.weekId);
    setWeekSlide(curWeekIdx >= 0 ? curWeekIdx : activeWeekIdx);
    renderDaySliderStrip();
  }

  // ==================== MATERI & EDITOR ====================
  function selectLesson(lessonId) {
    state.currentLessonId = lessonId;
    saveState();
    renderSidebar();
    renderLesson();
  }

  function switchLessonTab(tabName) {
    el.lessonTabs.forEach(t => {
      const active = t.dataset.tab === tabName;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    });
    el.tabPanels.forEach(p => p.classList.toggle("active", p.id === `tab-${tabName}`));
  }

  function switchOutputTab(outName) {
    el.outputTabs.forEach(t => t.classList.toggle("active", t.dataset.out === outName));
    el.outputPanels.forEach(p => p.classList.toggle("active", p.id === `panel-${outName}`));
  }

  function renderLesson() {
    const lesson = getCurrentLesson();
    const week = WEEKS.find(w => w.id === lesson.weekId);
    const isDone = state.completedIds.includes(lesson.id);

    el.lessonStageBadge.textContent = `Hari ${lesson.id} • ${week ? week.name.split(":")[0] : ""}`;
    el.lessonStatusBadge.textContent = isDone ? "✓ Selesai" : "Belum Selesai";
    el.lessonStatusBadge.classList.toggle("done", isDone);

    el.lessonTitle.textContent = lesson.title;
    el.lessonSubtitle.textContent = lesson.subtitle;
    el.lessonTheory.innerHTML = lesson.theory;

    el.lessonAnatomy.innerHTML = "<h4>Contoh &amp; Penjelasan Tag</h4>";
    (lesson.anatomy || []).forEach(item => {
      const row = document.createElement("div");
      row.className = "anatomy-row";
      const codeEl = document.createElement("code");
      codeEl.className = "anatomy-code";
      codeEl.textContent = item.code;
      const descEl = document.createElement("div");
      descEl.className = "anatomy-desc";
      descEl.textContent = item.desc;
      row.appendChild(codeEl);
      row.appendChild(descEl);
      el.lessonAnatomy.appendChild(row);
    });

    el.lessonTipBox.textContent = lesson.tip;

    // Penugasan
    el.challengeTitle.textContent = lesson.challenge.title;
    el.challengeDesc.textContent = lesson.challenge.description;
    el.challengeChecklist.innerHTML = "";
    lesson.challenge.checklist.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      el.challengeChecklist.appendChild(li);
    });
    el.challengeHintBox.textContent = lesson.challenge.hint;
    el.challengeHintBox.classList.add("hidden");
    el.challengeFeedback.classList.add("hidden");
    el.challengeFeedback.textContent = "";

    renderQuiz(lesson);
    switchLessonTab("materi");
    switchOutputTab("preview");

    el.codeEditor.value = getLessonHtml(lesson);
    renderPreviewAndTree(el.codeEditor.value);

    const idx = LESSONS.findIndex(l => l.id === lesson.id);
    el.btnPrevLesson.disabled = idx <= 0;
    el.btnNextLesson.disabled = idx >= LESSONS.length - 1;
    el.btnMarkComplete.textContent = isDone ? "✓ Sudah Selesai" : "Tandai Selesai";
  }

  function renderQuiz(lesson) {
    el.quizContainer.innerHTML = "";
    lesson.quiz.forEach((qItem, qIdx) => {
      const key = `${lesson.id}_${qIdx}`;
      const savedAns = state.quizAnswered[key];

      const card = document.createElement("div");
      card.className = "quiz-item";

      const qTitle = document.createElement("div");
      qTitle.className = "quiz-q";
      qTitle.textContent = `${qIdx + 1}. ${qItem.q}`;
      card.appendChild(qTitle);

      const optsWrap = document.createElement("div");
      optsWrap.className = "quiz-options";

      const explain = document.createElement("div");
      explain.className = "quiz-explain";
      if (savedAns !== undefined) explain.textContent = qItem.explain;
      else explain.classList.add("hidden");

      qItem.options.forEach((optText, oIdx) => {
        const optBtn = document.createElement("button");
        optBtn.className = "quiz-opt";
        optBtn.textContent = optText;

        if (savedAns !== undefined) {
          if (oIdx === qItem.answer) optBtn.classList.add("correct");
          else if (oIdx === savedAns) optBtn.classList.add("wrong");
        }

        optBtn.addEventListener("click", () => {
          state.quizAnswered[key] = oIdx;
          saveState();
          renderQuiz(lesson);
          if (oIdx === qItem.answer) showToast("Jawaban tepat!");
        });

        optsWrap.appendChild(optBtn);
      });

      card.appendChild(optsWrap);
      card.appendChild(explain);
      el.quizContainer.appendChild(card);
    });
  }

  // ==================== RENDER PRATINJAU & POHON TAG ====================
  function buildPreviewHtml(rawHtml) {
    const baseStyle = `<style>
      body { font-family: "Segoe UI", system-ui, sans-serif; line-height: 1.55; padding: 14px 16px; color: #1b2435; background: #ffffff; }
      img { max-width: 100%; }
      table { border-collapse: collapse; margin: 8px 0; }
      th, td { padding: 6px 10px; }
      fieldset { border: 1px solid #94a3b8; border-radius: 6px; padding: 10px 14px; }
      details { border: 1px solid #cbd5e1; border-radius: 6px; padding: 8px 12px; margin: 6px 0; }
      summary { font-weight: 600; cursor: pointer; }
    </style>`;
    if (/<head[\s>]/i.test(rawHtml)) {
      return rawHtml.replace(/<head([^>]*)>/i, `<head$1>${baseStyle}`);
    }
    return `<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8">${baseStyle}</head><body>${rawHtml}</body></html>`;
  }

  function parseHtml(rawHtml) {
    return new DOMParser().parseFromString(rawHtml || "", "text/html");
  }

  function renderDomTree(doc) {
    el.domTreeOutput.innerHTML = "";
    const ATTRS = ["id", "class", "lang", "href", "alt", "type", "name", "for", "colspan", "rowspan", "required", "aria-label", "role", "list", "datetime"];

    function walk(node, depth) {
      if (!node || node.nodeType !== 1) return;
      const tag = node.tagName.toLowerCase();

      const row = document.createElement("div");
      row.className = "tree-node";
      row.style.paddingLeft = `${depth * 14}px`;

      const tagSpan = document.createElement("span");
      tagSpan.className = "tree-tag";
      tagSpan.textContent = `<${tag}>`;
      row.appendChild(tagSpan);

      const attrList = [];
      ATTRS.forEach(a => {
        if (node.hasAttribute(a)) {
          const v = node.getAttribute(a);
          attrList.push(v === "" ? a : `${a}="${v.slice(0, 20)}${v.length > 20 ? "…" : ""}"`);
        }
      });
      if (attrList.length > 0) {
        const attrSpan = document.createElement("span");
        attrSpan.className = "tree-attr";
        attrSpan.textContent = " " + attrList.join(" ");
        row.appendChild(attrSpan);
      }

      const txt = Array.from(node.childNodes)
        .filter(n => n.nodeType === 3)
        .map(n => n.textContent.trim())
        .join(" ")
        .trim();
      if (txt) {
        const txtSpan = document.createElement("span");
        txtSpan.className = "tree-text";
        txtSpan.textContent = ` — "${txt.slice(0, 30)}${txt.length > 30 ? "…" : ""}"`;
        row.appendChild(txtSpan);
      }

      el.domTreeOutput.appendChild(row);
      Array.from(node.children).forEach(child => walk(child, depth + 1));
    }

    walk(doc.documentElement, 0);
  }

  function renderPreviewAndTree(rawHtml) {
    el.previewFrame.srcdoc = buildPreviewHtml(rawHtml);
    renderDomTree(parseHtml(rawHtml));
  }

  // ==================== PENUGASAN ====================
  function verifyChallenge() {
    const lesson = getCurrentLesson();
    const raw = el.codeEditor.value;
    renderPreviewAndTree(raw);
    const result = lesson.challenge.validate({ raw, doc: parseHtml(raw) });

    el.challengeFeedback.textContent = result.msg;
    el.challengeFeedback.className = `feedback-box ${result.ok ? "success" : "error"}`;
    el.challengeFeedback.classList.remove("hidden");

    if (result.ok) {
      markCompleted(lesson.id, true);
    }
  }

  function markCompleted(lessonId, fromTask = false) {
    if (!state.completedIds.includes(lessonId)) {
      state.completedIds.push(lessonId);
      saveState();
      updateProgressUI();
      renderSidebar();
      el.lessonStatusBadge.textContent = "✓ Selesai";
      el.lessonStatusBadge.classList.add("done");
      el.btnMarkComplete.textContent = "✓ Sudah Selesai";
      showToast(`Hari ${lessonId} selesai!`);
    } else if (!fromTask) {
      showToast(`Hari ${lessonId} sudah ditandai selesai.`);
    }
  }

  // ==================== SERTIFIKAT ====================
  function renderCertificateSummary() {
    const completed = state.completedIds.length;
    const total = LESSONS.length;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    const grade = getGradeLabel(completed);

    el.statCompleted.textContent = `${completed}/${total}`;
    el.statPct.textContent = `${pct}%`;

    el.studentNameInput.value = state.studentName || "";
    el.certStudentName.textContent = state.studentName.trim() || "Peserta Program HTML";
    el.certProgressText.textContent = `${completed} dari ${total} Hari (${pct}%)`;
    el.certGradeText.textContent = grade;
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    el.navPills.forEach(btn => btn.addEventListener("click", () => switchView(btn.dataset.view)));

    el.btnToggleSidebar.addEventListener("click", () => {
      if (el.sidebar.classList.contains("open")) closeMobileSidebar();
      else openMobileSidebar();
    });
    el.btnCloseSidebar.addEventListener("click", closeMobileSidebar);
    el.sidebarBackdrop.addEventListener("click", closeMobileSidebar);
    el.btnWeekPrev.addEventListener("click", () => setWeekSlide(activeWeekIdx - 1));
    el.btnWeekNext.addEventListener("click", () => setWeekSlide(activeWeekIdx + 1));

    el.btnSlideLeft.addEventListener("click", () => {
      el.daySliderStrip.scrollBy({ left: -260, behavior: "smooth" });
    });
    el.btnSlideRight.addEventListener("click", () => {
      el.daySliderStrip.scrollBy({ left: 260, behavior: "smooth" });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && el.sidebar.classList.contains("open")) {
        closeMobileSidebar();
      }
    });

    el.lessonTabs.forEach(t => t.addEventListener("click", () => switchLessonTab(t.dataset.tab)));
    el.outputTabs.forEach(t => t.addEventListener("click", () => switchOutputTab(t.dataset.out)));

    el.codeEditor.addEventListener("input", () => {
      const lesson = getCurrentLesson();
      state.drafts[lesson.id] = el.codeEditor.value;
      saveState();
      clearTimeout(liveTimer);
      liveTimer = setTimeout(() => renderPreviewAndTree(el.codeEditor.value), 220);
    });

    el.codeEditor.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const s = el.codeEditor.selectionStart;
        const end = el.codeEditor.selectionEnd;
        const v = el.codeEditor.value;
        el.codeEditor.value = v.substring(0, s) + "  " + v.substring(end);
        el.codeEditor.selectionStart = el.codeEditor.selectionEnd = s + 2;
        el.codeEditor.dispatchEvent(new Event("input"));
      } else if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        renderPreviewAndTree(el.codeEditor.value);
      }
    });

    el.btnRunCode.addEventListener("click", () => renderPreviewAndTree(el.codeEditor.value));

    el.btnResetCode.addEventListener("click", () => {
      const lesson = getCurrentLesson();
      delete state.drafts[lesson.id];
      saveState();
      el.codeEditor.value = lesson.starterCode || "";
      renderPreviewAndTree(el.codeEditor.value);
      showToast("Kode dikembalikan ke contoh awal.");
    });

    el.btnVerifyChallenge.addEventListener("click", verifyChallenge);
    el.btnToggleHint.addEventListener("click", () => el.challengeHintBox.classList.toggle("hidden"));
    el.btnApplySolution.addEventListener("click", () => {
      const lesson = getCurrentLesson();
      state.drafts[lesson.id] = lesson.challenge.solution;
      saveState();
      el.codeEditor.value = lesson.challenge.solution;
      renderPreviewAndTree(el.codeEditor.value);
      showToast("Contoh solusi diterapkan ke editor.");
    });

    el.btnPrevLesson.addEventListener("click", () => {
      const idx = LESSONS.findIndex(l => l.id === state.currentLessonId);
      if (idx > 0) selectLesson(LESSONS[idx - 1].id);
    });

    el.btnNextLesson.addEventListener("click", () => {
      const idx = LESSONS.findIndex(l => l.id === state.currentLessonId);
      if (idx < LESSONS.length - 1) selectLesson(LESSONS[idx + 1].id);
    });

    el.btnMarkComplete.addEventListener("click", () => markCompleted(state.currentLessonId, false));

    // Latihan Bebas
    function loadPreset(key) {
      const html = PRESETS[key] || PRESETS.portofolio || "";
      el.pgHtml.value = html;
      el.pgIframe.srcdoc = buildPreviewHtml(html);
    }

    el.presetSelect.addEventListener("change", (e) => loadPreset(e.target.value));
    el.btnPgRun.addEventListener("click", () => {
      el.pgIframe.srcdoc = buildPreviewHtml(el.pgHtml.value);
    });
    el.pgHtml.addEventListener("input", () => {
      clearTimeout(loadPreset._t);
      loadPreset._t = setTimeout(() => {
        el.pgIframe.srcdoc = buildPreviewHtml(el.pgHtml.value);
      }, 240);
    });
    loadPreset("portofolio");

    // Sertifikat
    el.studentNameInput.addEventListener("input", (e) => {
      state.studentName = e.target.value;
      el.certStudentName.textContent = state.studentName.trim() || "Peserta Program HTML";
      saveState();
    });
    el.btnPrintCert.addEventListener("click", () => window.print());

    // Tema & Modal Pembuat
    el.btnTheme.addEventListener("click", toggleTheme);

    const openModal = () => el.creatorModal.classList.remove("hidden");
    const closeModal = () => el.creatorModal.classList.add("hidden");
    el.btnCreator.addEventListener("click", openModal);
    el.modalBackdrop.addEventListener("click", closeModal);
    el.btnCloseModal.addEventListener("click", closeModal);
    el.btnModalOk.addEventListener("click", closeModal);

    el.btnResetProgress.addEventListener("click", () => {
      if (confirm("Hapus seluruh progres belajar 30 hari Anda?")) {
        state = { ...DEFAULT_STATE, theme: state.theme };
        saveState();
        updateProgressUI();
        renderSidebar();
        renderLesson();
        closeModal();
        showToast("Progres belajar telah direset.");
      }
    });
  }

  function init() {
    applyTheme(state.theme);
    updateProgressUI();
    renderSidebar();
    renderLesson();
    bindEvents();
  }

  init();
})();
