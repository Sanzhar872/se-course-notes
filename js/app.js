import { COURSE_META, LESSONS } from '../data/lessons.js';
import { FLASHCARDS, GLOSSARY_ITEMS } from '../data/study.js';
import { EXAM_META, EXAM_VARIANTS } from '../data/exams.js';
import { renderLab } from './labs.js';

const STORAGE_KEYS = {
  completed: 'se_course_completed_v1',
  knownCards: 'se_course_known_cards_v1',
  examAnswers: 'se_course_exam_answers_v1',
  theme: 'se_course_theme_v1',
};

const state = {
  view: 'overview', // overview | lesson | flashcards | exam | glossary
  lessonId: '01',
  completed: loadSet(STORAGE_KEYS.completed),
  knownCards: loadSet(STORAGE_KEYS.knownCards),
  examAnswers: loadObj(STORAGE_KEYS.examAnswers), // { v0: { 'v0-q01': 0 }, ... }
  sidebarOpen: false,
  searchOpen: false,
  searchQuery: '',
  searchActiveIndex: 0,
  // Flashcards state
  fcFilter: 'all',
  fcDeck: [...FLASHCARDS],
  fcIndex: 0,
  fcFlipped: false,
  // Exam state
  examVariantId: 'v1',
  examSection: 'mcq', // mcq | writing
  examLayout: 'list', // list | single
  examFilter: 'all', // all | unanswered | wrong
  examSingleIdx: 0,
  // Glossary state
  glossaryCategory: 'all',
  glossaryQuery: '',
};

function loadSet(key) {
  try {
    const raw = localStorage.getItem(key);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function saveSet(key, set) {
  try {
    localStorage.setItem(key, JSON.stringify([...set]));
  } catch {
    // ignore storage quota issues
  }
}

function loadObj(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveObj(key, obj) {
  try {
    localStorage.setItem(key, JSON.stringify(obj));
  } catch {
    // ignore
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getLesson(id) {
  return LESSONS.find((l) => l.id === id) || LESSONS[0];
}

function getExamVariant(id) {
  return EXAM_VARIANTS.find((v) => v.id === id) || EXAM_VARIANTS[0];
}

function getVariantAnswers(variantId) {
  if (!state.examAnswers[variantId] || typeof state.examAnswers[variantId] !== 'object') {
    state.examAnswers[variantId] = {};
  }
  return state.examAnswers[variantId];
}

function computeVariantStats(variant) {
  const answers = getVariantAnswers(variant.id);
  let answered = 0;
  let correct = 0;
  let wrong = 0;
  for (const q of variant.mcq) {
    if (answers[q.id] !== undefined) {
      answered++;
      if (answers[q.id] === q.correct) correct++;
      else wrong++;
    }
  }
  const points = (correct * EXAM_META.pointsPerMcq).toFixed(1);
  return { answered, correct, wrong, total: variant.mcq.length, points };
}

// Theme management
function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.theme);
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved || (prefersDark ? 'dark' : 'light');
  applyTheme(theme);
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  } catch {
    // ignore
  }
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.setAttribute('aria-label', theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему');
    btn.innerHTML =
      theme === 'dark'
        ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`
        : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
  }
}

function toggleTheme() {
  const cur = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  applyTheme(cur === 'dark' ? 'light' : 'dark');
}

// Routing via URL hash
function parseHash() {
  const hash = (window.location.hash || '').replace(/^#\/?/, '');
  if (!hash || hash === 'overview') {
    state.view = 'overview';
    return;
  }
  if (hash.startsWith('lesson/')) {
    const id = hash.slice('lesson/'.length);
    if (LESSONS.some((l) => l.id === id)) {
      state.view = 'lesson';
      state.lessonId = id;
      return;
    }
  }
  if (hash === 'exam') {
    state.view = 'exam';
    return;
  }
  if (hash.startsWith('exam/')) {
    const vid = hash.slice('exam/'.length);
    if (EXAM_VARIANTS.some((v) => v.id === vid)) {
      state.view = 'exam';
      state.examVariantId = vid;
      return;
    }
  }
  if (['flashcards', 'glossary'].includes(hash)) {
    state.view = hash;
    return;
  }
  state.view = 'overview';
}

function navigate(view, param = null, scrollTop = true) {
  state.view = view;
  let targetHash = `#${view}`;
  if (view === 'lesson') {
    if (param) state.lessonId = param;
    targetHash = `#lesson/${state.lessonId}`;
  } else if (view === 'exam') {
    if (param && EXAM_VARIANTS.some((v) => v.id === param)) {
      state.examVariantId = param;
    }
    targetHash = `#exam/${state.examVariantId}`;
  }
  if (window.location.hash !== targetHash) {
    history.pushState(null, '', targetHash);
  }
  closeSidebar();
  renderAll();
  if (scrollTop) window.scrollTo({ top: 0, behavior: 'instant' });
}

// Sidebar drawer
function openSidebar() {
  state.sidebarOpen = true;
  document.getElementById('sidebar').classList.add('is-open');
  document.getElementById('sidebar-backdrop').classList.add('is-open');
  document.body.classList.add('no-scroll');
}

function closeSidebar() {
  state.sidebarOpen = false;
  document.getElementById('sidebar').classList.remove('is-open');
  document.getElementById('sidebar-backdrop').classList.remove('is-open');
  if (!state.searchOpen) document.body.classList.remove('no-scroll');
}

// Sidebar rendering
function renderSidebar() {
  const nav = document.getElementById('sidebar-nav');
  const progLabel = document.getElementById('progress-label');
  const progFill = document.getElementById('progress-fill');

  const doneCount = state.completed.size;
  const total = LESSONS.length;
  const pct = Math.round((doneCount / total) * 100);
  progLabel.textContent = `${doneCount} / ${total}`;
  progFill.style.width = `${pct}%`;

  let html = `
    <div class="nav-group">
      <button type="button" class="nav-link${state.view === 'overview' ? ' is-active' : ''}" data-nav-view="overview">
        <span class="nav-code">—</span>
        <span class="nav-text">Содержание курса</span>
      </button>
      <button type="button" class="nav-link${state.view === 'exam' ? ' is-active' : ''}" data-nav-view="exam">
        <span class="nav-code">EX</span>
        <span class="nav-text">Варианты экзамена (0–3)</span>
      </button>
    </div>
  `;

  for (const part of COURSE_META.parts) {
    html += `<div class="nav-group">
      <div class="nav-group-title">Часть ${part.roman} · ${escapeHtml(part.title)}</div>`;
    for (const lid of part.lessons) {
      const lesson = getLesson(lid);
      const isActive = state.view === 'lesson' && state.lessonId === lid;
      const isDone = state.completed.has(lid);
      html += `
        <button type="button" class="nav-link${isActive ? ' is-active' : ''}${isDone ? ' is-done' : ''}" data-nav-lesson="${lid}">
          <span class="nav-code">${lesson.code}</span>
          <span class="nav-text">${escapeHtml(lesson.shortTitle)}</span>
          <span class="nav-check" aria-hidden="true">${isDone ? '✓' : ''}</span>
        </button>
      `;
    }
    html += `</div>`;
  }

  nav.innerHTML = html;
  nav.querySelectorAll('[data-nav-view]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.dataset.navView));
  });
  nav.querySelectorAll('[data-nav-lesson]').forEach((btn) => {
    btn.addEventListener('click', () => navigate('lesson', btn.dataset.navLesson));
  });
}

// Top mode switcher
function renderTopTabs() {
  document.querySelectorAll('[data-mode]').forEach((btn) => {
    const mode = btn.dataset.mode;
    const active =
      (mode === 'reader' && (state.view === 'overview' || state.view === 'lesson')) ||
      mode === state.view;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-current', active ? 'page' : 'false');
  });
}

// Main view router
function renderMain() {
  const main = document.getElementById('main-content');
  if (state.view === 'overview') renderOverview(main);
  else if (state.view === 'lesson') renderLesson(main);
  else if (state.view === 'flashcards') renderFlashcards(main);
  else if (state.view === 'exam') renderExam(main);
  else if (state.view === 'glossary') renderGlossary(main);
}

// 1. Overview Page
function renderOverview(main) {
  const doneCount = state.completed.size;
  const total = LESSONS.length;
  const nextUnread = LESSONS.find((l) => !state.completed.has(l.id)) || LESSONS[0];

  let partsHtml = '';
  for (const part of COURSE_META.parts) {
    const partLessons = part.lessons.map(getLesson);
    const partDone = partLessons.filter((l) => state.completed.has(l.id)).length;

    partsHtml += `
      <section class="overview-part">
        <div class="part-header">
          <div>
            <span class="eyebrow">Часть ${part.roman} · ${escapeHtml(part.subtitle)}</span>
            <h2>${escapeHtml(part.title)}</h2>
          </div>
          <span class="mono-muted">${partDone} / ${partLessons.length}</span>
        </div>
        <div class="lesson-index">
          ${partLessons
            .map((l) => {
              const done = state.completed.has(l.id);
              return `
                <button type="button" class="lesson-row${done ? ' is-done' : ''}" data-open-lesson="${l.id}">
                  <span class="lesson-row-code">${l.code}</span>
                  <div class="lesson-row-body">
                    <div class="lesson-row-title">${escapeHtml(l.title)}</div>
                    <div class="lesson-row-sub">${escapeHtml(l.shortTitle)}</div>
                  </div>
                  <div class="lesson-row-meta">
                    <span class="mono-muted">${l.sections.length} разд.</span>
                    <span class="row-status" aria-label="${done ? 'Изучено' : 'Не изучено'}">${done ? '✓' : '→'}</span>
                  </div>
                </button>
              `;
            })
            .join('')}
        </div>
      </section>
    `;
  }

  main.innerHTML = `
    <article class="page-wrap">
      <header class="doc-header">
        <span class="eyebrow">${escapeHtml(COURSE_META.subtitle)}</span>
        <h1 class="doc-title">${escapeHtml(COURSE_META.title)}</h1>
        <p class="doc-lead">${escapeHtml(COURSE_META.description)}</p>
        <div class="overview-actions">
          <button type="button" class="btn-primary" id="continue-btn">
            ${doneCount > 0 && doneCount < total ? `Продолжить · Lesson ${nextUnread.code}` : `Открыть Lesson ${nextUnread.code}`}
          </button>
          <button type="button" class="btn-secondary" data-jump-mode="exam">Экзамен (4 варианта)</button>
          <button type="button" class="btn-secondary" data-jump-mode="flashcards">Карточки (${FLASHCARDS.length})</button>
          <button type="button" class="btn-secondary" data-jump-mode="glossary">Глоссарий</button>
        </div>
      </header>

      <div class="stat-strip">
        <div class="stat-cell">
          <span class="stat-k">Изучено уроков</span>
          <strong class="stat-v mono-inline">${doneCount} / ${total}</strong>
        </div>
        <div class="stat-cell">
          <span class="stat-k">Варианты экзамена</span>
          <strong class="stat-v mono-inline">${EXAM_VARIANTS.length} × ${EXAM_META.mcqCount}</strong>
        </div>
        <div class="stat-cell">
          <span class="stat-k">Знакомых карточек</span>
          <strong class="stat-v mono-inline">${state.knownCards.size} / ${FLASHCARDS.length}</strong>
        </div>
        <div class="stat-cell">
          <span class="stat-k">Поиск по курсу</span>
          <strong class="stat-v mono-inline">Ctrl + K</strong>
        </div>
      </div>

      ${partsHtml}
    </article>
  `;

  main.querySelector('#continue-btn').addEventListener('click', () => navigate('lesson', nextUnread.id));
  main.querySelectorAll('[data-jump-mode]').forEach((b) =>
    b.addEventListener('click', () => navigate(b.dataset.jumpMode))
  );
  main.querySelectorAll('[data-open-lesson]').forEach((b) =>
    b.addEventListener('click', () => navigate('lesson', b.dataset.openLesson))
  );
}

// 2. Lesson Reader Page
function renderLesson(main) {
  const lesson = getLesson(state.lessonId);
  const idx = LESSONS.findIndex((l) => l.id === lesson.id);
  const prev = idx > 0 ? LESSONS[idx - 1] : null;
  const next = idx < LESSONS.length - 1 ? LESSONS[idx + 1] : null;
  const part = COURSE_META.parts.find((p) => p.id === lesson.part);
  const isDone = state.completed.has(lesson.id);

  const sectionsHtml = lesson.sections
    .map(
      (sec, sIdx) => `
      <details class="sec-accordion" open data-section-index="${sIdx}">
        <summary class="sec-summary">
          <div class="sec-summary-text">
            <h2 class="sec-title">${escapeHtml(sec.title)}</h2>
            ${sec.subtitle ? `<span class="sec-sub">${escapeHtml(sec.subtitle)}</span>` : ''}
          </div>
          <span class="sec-chevron" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </span>
        </summary>
        <div class="sec-content">
          ${sec.note ? `<div class="inline-note">${escapeHtml(sec.note)}</div>` : ''}
          <ul class="concept-list">
            ${sec.items
              .map(
                (item) => `
              <li class="concept-item${item.examNote ? ' is-exam' : ''}">
                <div class="concept-head">
                  <strong class="concept-term">${escapeHtml(item.term)}</strong>
                  ${item.examNote ? `<span class="exam-badge">Экзамен</span>` : ''}
                </div>
                <p class="concept-text">${escapeHtml(item.text)}</p>
                ${
                  item.subitems
                    ? `<ul class="sub-list">${item.subitems
                        .map((sub) => `<li>${escapeHtml(sub)}</li>`)
                        .join('')}</ul>`
                    : ''
                }
              </li>
            `
              )
              .join('')}
          </ul>
        </div>
      </details>
    `
    )
    .join('');

  const lessonCards = FLASHCARDS.filter((c) => c.lessonId === lesson.id);

  main.innerHTML = `
    <article class="page-wrap">
      <div class="breadcrumbs">
        <button type="button" class="crumb-link" id="back-overview">Все уроки</button>
        <span class="crumb-sep">/</span>
        <span>Часть ${part.roman}</span>
        <span class="crumb-sep">/</span>
        <span class="mono-inline">Lesson ${lesson.code}</span>
      </div>

      <header class="lesson-header">
        <div class="lesson-title-row">
          <h1 class="doc-title">${escapeHtml(lesson.title)}</h1>
          <button type="button" class="done-toggle${isDone ? ' is-done' : ''}" id="toggle-done">
            <span class="done-box" aria-hidden="true">${isDone ? '✓' : ''}</span>
            <span>${isDone ? 'Изучено' : 'Отметить изученным'}</span>
          </button>
        </div>
        <div class="tag-row">
          ${lesson.tags.map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join('')}
        </div>
      </header>

      <section class="callout-grid">
        <div class="callout-card">
          <span class="eyebrow">О чём это</span>
          <p>${escapeHtml(lesson.summary)}</p>
        </div>
        <div class="callout-card is-example">
          <span class="eyebrow">Пример из жизни</span>
          <p>${escapeHtml(lesson.example)}</p>
        </div>
      </section>

      <section class="lab-card" id="lesson-lab" aria-label="Интерактивная практика"></section>

      <div class="sections-toolbar">
        <span class="eyebrow">Конспект · ${lesson.sections.length} ${plural(lesson.sections.length, 'раздел', 'раздела', 'разделов')}</span>
        <div class="inline-nav">
          <button type="button" class="btn-ghost btn-xs" id="expand-all">Развернуть все</button>
          <button type="button" class="btn-ghost btn-xs" id="collapse-all">Свернуть все</button>
        </div>
      </div>

      <div class="sections-stack">${sectionsHtml}</div>

      <div class="lesson-practice-bar">
        <span class="mono-muted">Закрепить материал:</span>
        <div class="inline-nav">
          ${
            lessonCards.length
              ? `<button type="button" class="btn-secondary btn-sm" id="lesson-cards-btn">Карточки урока (${lessonCards.length})</button>`
              : ''
          }
          <button type="button" class="btn-secondary btn-sm" id="lesson-exam-btn">Перейти к экзамену →</button>
        </div>
      </div>

      <nav class="pager" aria-label="Навигация по урокам">
        ${
          prev
            ? `<button type="button" class="pager-btn is-prev" data-go="${prev.id}">
                <span class="pager-dir">← Предыдущий</span>
                <strong class="pager-title">${prev.code} · ${escapeHtml(prev.shortTitle)}</strong>
              </button>`
            : '<div></div>'
        }
        ${
          next
            ? `<button type="button" class="pager-btn is-next" data-go="${next.id}">
                <span class="pager-dir">Следующий →</span>
                <strong class="pager-title">${next.code} · ${escapeHtml(next.shortTitle)}</strong>
              </button>`
            : `<button type="button" class="pager-btn is-next" id="go-final-exam">
                <span class="pager-dir">Финал →</span>
                <strong class="pager-title">Пройти варианты экзамена</strong>
              </button>`
        }
      </nav>
    </article>
  `;

  const labContainer = main.querySelector('#lesson-lab');
  renderLab(lesson.labId, labContainer);

  main.querySelector('#back-overview').addEventListener('click', () => navigate('overview'));
  main.querySelector('#toggle-done').addEventListener('click', () => {
    if (state.completed.has(lesson.id)) state.completed.delete(lesson.id);
    else state.completed.add(lesson.id);
    saveSet(STORAGE_KEYS.completed, state.completed);
    renderSidebar();
    renderLesson(main);
  });

  main.querySelector('#expand-all').addEventListener('click', () => {
    main.querySelectorAll('.sec-accordion').forEach((d) => (d.open = true));
  });
  main.querySelector('#collapse-all').addEventListener('click', () => {
    main.querySelectorAll('.sec-accordion').forEach((d) => (d.open = false));
  });

  const lcBtn = main.querySelector('#lesson-cards-btn');
  if (lcBtn) {
    lcBtn.addEventListener('click', () => {
      state.fcFilter = `lesson:${lesson.id}`;
      rebuildFlashcardDeck();
      navigate('flashcards');
    });
  }
  main.querySelector('#lesson-exam-btn').addEventListener('click', () => navigate('exam'));

  main.querySelectorAll('[data-go]').forEach((b) =>
    b.addEventListener('click', () => navigate('lesson', b.dataset.go))
  );
  const fe = main.querySelector('#go-final-exam');
  if (fe) {
    fe.addEventListener('click', () => navigate('exam'));
  }
}

// 3. Flashcards Page
function rebuildFlashcardDeck() {
  let list = [...FLASHCARDS];
  if (state.fcFilter === 'part-1') list = list.filter((c) => c.part === 'part-1');
  else if (state.fcFilter === 'part-2') list = list.filter((c) => c.part === 'part-2');
  else if (state.fcFilter === 'review') list = list.filter((c) => !state.knownCards.has(c.id));
  else if (state.fcFilter.startsWith('lesson:')) {
    const lid = state.fcFilter.slice(7);
    list = list.filter((c) => c.lessonId === lid);
  }
  state.fcDeck = list;
  state.fcIndex = 0;
  state.fcFlipped = false;
}

function renderFlashcards(main) {
  if (!state.fcDeck.length && state.fcFilter === 'all') {
    rebuildFlashcardDeck();
  }
  const deck = state.fcDeck;
  const cur = deck[state.fcIndex];
  const isLessonScoped = state.fcFilter.startsWith('lesson:');
  const scopedCode = isLessonScoped ? getLesson(state.fcFilter.slice(7)).code : null;

  const filters = [
    { id: 'all', label: `Все (${FLASHCARDS.length})` },
    { id: 'part-1', label: 'Часть I' },
    { id: 'part-2', label: 'Часть II' },
    { id: 'review', label: `Повторить (${FLASHCARDS.length - state.knownCards.size})` },
  ];
  if (isLessonScoped) {
    filters.push({ id: state.fcFilter, label: `Lesson ${scopedCode}` });
  }

  main.innerHTML = `
    <article class="page-wrap">
      <header class="doc-header">
        <span class="eyebrow">Режим запоминания · Активное повторение</span>
        <h1 class="doc-title">Карточки по курсу</h1>
        <p class="doc-lead">Ключевые определения, формулы и частые экзаменационные различия. Пробел — перевернуть, стрелки ← / → — переключить.</p>
      </header>

      <div class="toolbar-row">
        <div class="seg-control">
          ${filters
            .map(
              (f) => `<button type="button" class="seg-btn${state.fcFilter === f.id ? ' is-active' : ''}" data-fc-filter="${f.id}">${f.label}</button>`
            )
            .join('')}
        </div>
        <button type="button" class="btn-ghost btn-xs" id="fc-shuffle">Перемешать</button>
      </div>

      ${
        cur
          ? `
        <div class="fc-stage">
          <div class="lab-row-between">
            <span class="mono-muted">Карточка ${state.fcIndex + 1} / ${deck.length}</span>
            <button type="button" class="crumb-link mono-inline" data-open-lesson="${cur.lessonId}">Lesson ${getLesson(cur.lessonId).code} →</button>
          </div>

          <button type="button" class="flashcard${state.fcFlipped ? ' is-flipped' : ''}" id="fc-card" aria-pressed="${state.fcFlipped}">
            <div class="fc-face fc-front">
              <div class="fc-meta">
                <span class="tag-chip">${escapeHtml(cur.tag)}</span>
                <span class="mono-muted">${state.knownCards.has(cur.id) ? 'Знаю ✓' : 'Вопрос'}</span>
              </div>
              <div class="fc-content">${escapeHtml(cur.front)}</div>
              <span class="fc-hint">Нажмите, чтобы показать ответ</span>
            </div>
            <div class="fc-face fc-back">
              <div class="fc-meta">
                <span class="tag-chip">${escapeHtml(cur.tag)}</span>
                <span class="mono-muted">Ответ</span>
              </div>
              <div class="fc-content is-answer">${escapeHtml(cur.back)}</div>
              <span class="fc-hint">Нажмите, чтобы вернуться к вопросу</span>
            </div>
          </button>

          <div class="fc-controls">
            <button type="button" class="btn-secondary" id="fc-prev" ${state.fcIndex === 0 ? 'disabled' : ''}>← Назад</button>
            <div class="inline-nav">
              <button type="button" class="btn-ghost${!state.knownCards.has(cur.id) ? ' is-active-ghost' : ''}" id="fc-again">Повторить</button>
              <button type="button" class="btn-primary" id="fc-know">${state.knownCards.has(cur.id) ? 'Знаю ✓' : 'Отметить «Знаю»'}</button>
            </div>
            <button type="button" class="btn-secondary" id="fc-next" ${state.fcIndex === deck.length - 1 ? 'disabled' : ''}>Дальше →</button>
          </div>
        </div>
      `
          : `
        <div class="empty-box">
          <p>Все карточки в этой выборке отмечены как изученные.</p>
          <button type="button" class="btn-secondary" id="fc-reset-known">Сбросить прогресс карточек</button>
        </div>
      `
      }
    </article>
  `;

  main.querySelectorAll('[data-fc-filter]').forEach((b) =>
    b.addEventListener('click', () => {
      state.fcFilter = b.dataset.fcFilter;
      rebuildFlashcardDeck();
      renderFlashcards(main);
    })
  );

  main.querySelector('#fc-shuffle').addEventListener('click', () => {
    for (let i = state.fcDeck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [state.fcDeck[i], state.fcDeck[j]] = [state.fcDeck[j], state.fcDeck[i]];
    }
    state.fcIndex = 0;
    state.fcFlipped = false;
    renderFlashcards(main);
  });

  if (cur) {
    main.querySelector('[data-open-lesson]').addEventListener('click', () => navigate('lesson', cur.lessonId));
    main.querySelector('#fc-card').addEventListener('click', () => {
      state.fcFlipped = !state.fcFlipped;
      renderFlashcards(main);
    });
    main.querySelector('#fc-prev').addEventListener('click', () => {
      if (state.fcIndex > 0) {
        state.fcIndex--;
        state.fcFlipped = false;
        renderFlashcards(main);
      }
    });
    main.querySelector('#fc-next').addEventListener('click', () => {
      if (state.fcIndex < state.fcDeck.length - 1) {
        state.fcIndex++;
        state.fcFlipped = false;
        renderFlashcards(main);
      }
    });
    main.querySelector('#fc-know').addEventListener('click', () => {
      state.knownCards.add(cur.id);
      saveSet(STORAGE_KEYS.knownCards, state.knownCards);
      if (state.fcFilter === 'review') {
        rebuildFlashcardDeck();
      } else if (state.fcIndex < state.fcDeck.length - 1) {
        state.fcIndex++;
        state.fcFlipped = false;
      }
      renderFlashcards(main);
    });
    main.querySelector('#fc-again').addEventListener('click', () => {
      state.knownCards.delete(cur.id);
      saveSet(STORAGE_KEYS.knownCards, state.knownCards);
      if (state.fcIndex < state.fcDeck.length - 1) {
        state.fcIndex++;
        state.fcFlipped = false;
      }
      renderFlashcards(main);
    });
  } else {
    const resetBtn = main.querySelector('#fc-reset-known');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.knownCards.clear();
        saveSet(STORAGE_KEYS.knownCards, state.knownCards);
        rebuildFlashcardDeck();
        renderFlashcards(main);
      });
    }
  }
}

// 4. Exam Variants Page (Variant 0 + Variants 1, 2, 3)
function renderExamQuestionCard(q, picked) {
  const hasAnswered = picked !== undefined;
  const isRight = hasAnswered && picked === q.correct;
  const lessonCode = getLesson(q.lessonId).code;
  const correctLetter = String.fromCharCode(65 + q.correct);

  return `
    <div class="exam-q-card${hasAnswered ? (isRight ? ' is-answered-ok' : ' is-answered-err') : ''}" data-q-card="${q.id}">
      <div class="exam-q-head">
        <span class="mono-inline exam-q-num">${String(q.num).padStart(2, '0')} / ${EXAM_META.mcqCount}</span>
        <div class="exam-q-meta">
          ${q.slide ? `<span class="mono-muted">${escapeHtml(q.slide)}</span>` : ''}
          <button type="button" class="crumb-link mono-inline" data-open-lesson="${q.lessonId}">Lesson ${lessonCode} →</button>
        </div>
      </div>

      <h3 class="exam-q-title">${escapeHtml(q.question)}</h3>

      <div class="quiz-options">
        ${q.options
          .map((opt, idx) => {
            let cls = 'quiz-opt';
            let mark = '';
            if (hasAnswered) {
              if (idx === q.correct) {
                cls += ' is-correct';
                mark = '<span class="opt-status mono-inline">✓</span>';
              } else if (idx === picked) {
                cls += ' is-wrong';
                mark = '<span class="opt-status mono-inline">×</span>';
              }
            }
            return `
              <button type="button" class="${cls}" data-exam-opt="${q.id}" data-opt-idx="${idx}" ${hasAnswered ? 'disabled' : ''}>
                <span class="opt-letter mono-inline">${String.fromCharCode(65 + idx)}</span>
                <span class="opt-text">${escapeHtml(opt)}</span>
                ${mark}
              </button>
            `;
          })
          .join('')}
      </div>

      ${
        hasAnswered
          ? `<div class="lab-feedback ${isRight ? 'is-ok' : 'is-err'}">
              <strong>${isRight ? 'Верно.' : `Неверно · Правильный ответ: ${correctLetter}.`}</strong> ${escapeHtml(q.explanation)}
            </div>`
          : ''
      }
    </div>
  `;
}

function renderExam(main) {
  const variant = getExamVariant(state.examVariantId);
  const answers = getVariantAnswers(variant.id);
  const stats = computeVariantStats(variant);

  const variantCardsHtml = EXAM_VARIANTS.map((v) => {
    const st = computeVariantStats(v);
    const active = v.id === variant.id;
    return `
      <button type="button" class="variant-card${active ? ' is-active' : ''}" data-select-variant="${v.id}">
        <div class="variant-card-top">
          <strong class="mono-inline">${escapeHtml(v.code)}</strong>
          <span class="variant-badge">${escapeHtml(v.badge)}</span>
        </div>
        <div class="variant-card-stats mono-muted">
          ${st.answered > 0 ? `${st.answered}/${st.total} · ${st.points} б.` : `${st.total} тестов · 16 письм.`}
        </div>
      </button>
    `;
  }).join('');

  let contentHtml = '';

  if (state.examSection === 'writing') {
    contentHtml = `
      <div class="exam-writing-intro">
        <span class="eyebrow">Writing Part · 16 questions × 1 point = 16 points</span>
        <p class="doc-lead">Письменная часть в точном формате экзамена КБТУ. Сначала сформулируй ответ самостоятельно, затем открой эталонный ответ для самопроверки.</p>
      </div>
      <div class="writing-list">
        ${variant.writing
          .map(
            (w) => `
          <div class="writing-card">
            <div class="exam-q-head">
              <span class="mono-inline exam-q-num">Q${String(w.num).padStart(2, '0')}</span>
              <div class="exam-q-meta">
                ${w.slide ? `<span class="mono-muted">${escapeHtml(w.slide)}</span>` : ''}
                <button type="button" class="crumb-link mono-inline" data-open-lesson="${w.lessonId}">Lesson ${getLesson(w.lessonId).code} →</button>
              </div>
            </div>
            <h3 class="exam-q-title">${escapeHtml(w.question)}</h3>
            <details class="writing-answer">
              <summary>Показать эталонный ответ</summary>
              <p>${escapeHtml(w.modelAnswer)}</p>
            </details>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  } else {
    const filteredQuestions = variant.mcq.filter((q) => {
      const picked = answers[q.id];
      if (state.examFilter === 'unanswered') return picked === undefined;
      if (state.examFilter === 'wrong') return picked !== undefined && picked !== q.correct;
      return true;
    });

    const filterRowHtml = `
      <div class="exam-controls-bar">
        <div class="seg-control">
          <button type="button" class="seg-btn${state.examLayout === 'list' ? ' is-active' : ''}" data-exam-layout="list">Списком (60)</button>
          <button type="button" class="seg-btn${state.examLayout === 'single' ? ' is-active' : ''}" data-exam-layout="single">По одному</button>
        </div>
        ${
          state.examLayout === 'list'
            ? `<div class="seg-control">
                <button type="button" class="seg-btn${state.examFilter === 'all' ? ' is-active' : ''}" data-exam-filter="all">Все (${stats.total})</button>
                <button type="button" class="seg-btn${state.examFilter === 'unanswered' ? ' is-active' : ''}" data-exam-filter="unanswered">Без ответа (${stats.total - stats.answered})</button>
                <button type="button" class="seg-btn${state.examFilter === 'wrong' ? ' is-active' : ''}" data-exam-filter="wrong">Ошибки (${stats.wrong})</button>
              </div>`
            : ''
        }
      </div>
    `;

    if (state.examLayout === 'single') {
      if (state.examSingleIdx >= variant.mcq.length) state.examSingleIdx = 0;
      const q = variant.mcq[state.examSingleIdx];
      const picked = answers[q.id];
      const navMap = variant.mcq
        .map((item, i) => {
          const p = answers[item.id];
          let cls = 'q-dot';
          if (i === state.examSingleIdx) cls += ' is-current';
          if (p !== undefined) cls += p === item.correct ? ' is-ok' : ' is-err';
          return `<button type="button" class="${cls}" data-jump-q="${i}" aria-label="Вопрос ${item.num}">${item.num}</button>`;
        })
        .join('');

      contentHtml = `
        ${filterRowHtml}
        <div class="exam-single-wrap">
          ${renderExamQuestionCard(q, picked)}
          <div class="fc-controls">
            <button type="button" class="btn-secondary" id="ex-prev" ${state.examSingleIdx === 0 ? 'disabled' : ''}>← Предыдущий</button>
            <span class="mono-muted">${state.examSingleIdx + 1} / ${variant.mcq.length}</span>
            <button type="button" class="btn-primary" id="ex-next" ${state.examSingleIdx === variant.mcq.length - 1 ? 'disabled' : ''}>Следующий →</button>
          </div>
          <div class="q-map" aria-label="Навигация по вопросам">${navMap}</div>
        </div>
      `;
    } else {
      contentHtml = `
        ${filterRowHtml}
        <div class="exam-list" id="exam-list">
          ${
            filteredQuestions.length
              ? filteredQuestions.map((q) => renderExamQuestionCard(q, answers[q.id])).join('')
              : `<div class="empty-box"><p>В этой выборке вопросов нет.</p></div>`
          }
        </div>
      `;
    }
  }

  main.innerHTML = `
    <article class="page-wrap">
      <header class="doc-header">
        <span class="eyebrow">${escapeHtml(EXAM_META.university)}</span>
        <h1 class="doc-title">Варианты экзамена</h1>
        <p class="doc-lead">Официальный нулевой вариант и 3 новых варианта, составленных по полным слайдам всех лекций (#01–#15). При клике на вариант ответа сразу показывается правильный ответ и пояснение.</p>
      </header>

      <div class="variant-grid" role="tablist" aria-label="Выбор варианта экзамена">
        ${variantCardsHtml}
      </div>

      <div class="exam-score-strip" id="exam-score-strip">
        <div class="exam-score-main">
          <div class="exam-score-title">
            <strong>${escapeHtml(variant.title)}</strong>
            <span class="mono-muted">${escapeHtml(variant.subtitle)}</span>
          </div>
          <div class="exam-score-numbers">
            <div class="score-pill">
              <span class="score-k">Отвечено</span>
              <strong class="mono-inline" id="ex-stat-answered">${stats.answered} / ${stats.total}</strong>
            </div>
            <div class="score-pill">
              <span class="score-k">Верно</span>
              <strong class="mono-inline is-ok-text" id="ex-stat-correct">${stats.correct}</strong>
            </div>
            <div class="score-pill">
              <span class="score-k">Баллы (×0.4)</span>
              <strong class="mono-inline" id="ex-stat-points">${stats.points} / ${EXAM_META.mcqTotalPoints}.0</strong>
            </div>
          </div>
        </div>
        <div class="bar-track">
          <div class="bar-fill is-accent" id="ex-stat-bar" style="width: ${Math.round((stats.answered / stats.total) * 100)}%"></div>
        </div>
        <div class="exam-score-footer">
          <div class="seg-control">
            <button type="button" class="seg-btn${state.examSection === 'mcq' ? ' is-active' : ''}" data-exam-section="mcq">Тест (60 × 0.4 = 24 б.)</button>
            <button type="button" class="seg-btn${state.examSection === 'writing' ? ' is-active' : ''}" data-exam-section="writing">Письменная (16 × 1 = 16 б.)</button>
          </div>
          <button type="button" class="btn-ghost btn-xs" id="exam-reset" ${stats.answered === 0 ? 'disabled' : ''}>Сбросить вариант</button>
        </div>
      </div>

      ${contentHtml}
    </article>
  `;

  // Bind variant switcher
  main.querySelectorAll('[data-select-variant]').forEach((b) =>
    b.addEventListener('click', () => {
      state.examVariantId = b.dataset.selectVariant;
      state.examSingleIdx = 0;
      state.examFilter = 'all';
      navigate('exam', state.examVariantId, false);
    })
  );

  // Bind section switcher (MCQ / Writing)
  main.querySelectorAll('[data-exam-section]').forEach((b) =>
    b.addEventListener('click', () => {
      state.examSection = b.dataset.examSection;
      renderExam(main);
    })
  );

  // Bind layout switcher (List / Single)
  main.querySelectorAll('[data-exam-layout]').forEach((b) =>
    b.addEventListener('click', () => {
      state.examLayout = b.dataset.examLayout;
      renderExam(main);
    })
  );

  // Bind filter switcher
  main.querySelectorAll('[data-exam-filter]').forEach((b) =>
    b.addEventListener('click', () => {
      state.examFilter = b.dataset.examFilter;
      renderExam(main);
    })
  );

  // Bind reset variant
  const resetBtn = main.querySelector('#exam-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.examAnswers[variant.id] = {};
      saveObj(STORAGE_KEYS.examAnswers, state.examAnswers);
      state.examSingleIdx = 0;
      state.examFilter = 'all';
      renderExam(main);
    });
  }

  // Bind single-question nav
  const prevBtn = main.querySelector('#ex-prev');
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (state.examSingleIdx > 0) {
        state.examSingleIdx--;
        renderExam(main);
      }
    });
  }
  const nextBtn = main.querySelector('#ex-next');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (state.examSingleIdx < variant.mcq.length - 1) {
        state.examSingleIdx++;
        renderExam(main);
      }
    });
  }
  main.querySelectorAll('[data-jump-q]').forEach((b) =>
    b.addEventListener('click', () => {
      state.examSingleIdx = Number(b.dataset.jumpQ);
      renderExam(main);
    })
  );

  // Bind lesson links
  main.querySelectorAll('[data-open-lesson]').forEach((b) =>
    b.addEventListener('click', () => navigate('lesson', b.dataset.openLesson))
  );

  // Bind instant answer click (in-place update in list mode so scroll never jumps!)
  bindExamOptionHandlers(main, variant);
}

function bindExamOptionHandlers(root, variant) {
  root.querySelectorAll('[data-exam-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qId = btn.dataset.examOpt;
      const optIdx = Number(btn.dataset.optIdx);
      const ans = getVariantAnswers(variant.id);
      if (ans[qId] !== undefined) return;

      ans[qId] = optIdx;
      saveObj(STORAGE_KEYS.examAnswers, state.examAnswers);

      if (state.examLayout === 'single') {
        renderExam(document.getElementById('main-content'));
        return;
      }

      // Smooth in-place card replacement in list mode (zero scroll jump)
      const q = variant.mcq.find((item) => item.id === qId);
      const cardEl = root.querySelector(`[data-q-card="${qId}"]`);
      if (q && cardEl) {
        const wrapper = document.createElement('div');
        wrapper.innerHTML = renderExamQuestionCard(q, optIdx).trim();
        const newCard = wrapper.firstElementChild;
        cardEl.replaceWith(newCard);
        newCard.querySelectorAll('[data-open-lesson]').forEach((b) =>
          b.addEventListener('click', () => navigate('lesson', b.dataset.openLesson))
        );
      }

      // Live-update score strip & variant card badge without re-rendering full list
      const st = computeVariantStats(variant);
      const elAns = document.getElementById('ex-stat-answered');
      const elCor = document.getElementById('ex-stat-correct');
      const elPts = document.getElementById('ex-stat-points');
      const elBar = document.getElementById('ex-stat-bar');
      const elReset = document.getElementById('exam-reset');
      if (elAns) elAns.textContent = `${st.answered} / ${st.total}`;
      if (elCor) elCor.textContent = `${st.correct}`;
      if (elPts) elPts.textContent = `${st.points} / ${EXAM_META.mcqTotalPoints}.0`;
      if (elBar) elBar.style.width = `${Math.round((st.answered / st.total) * 100)}%`;
      if (elReset) elReset.disabled = st.answered === 0;

      const vCardStats = root.querySelector(`[data-select-variant="${variant.id}"] .variant-card-stats`);
      if (vCardStats) vCardStats.textContent = `${st.answered}/${st.total} · ${st.points} б.`;

      const fUn = root.querySelector('[data-exam-filter="unanswered"]');
      const fWr = root.querySelector('[data-exam-filter="wrong"]');
      if (fUn) fUn.textContent = `Без ответа (${st.total - st.answered})`;
      if (fWr) fWr.textContent = `Ошибки (${st.wrong})`;
    });
  });
}

// 5. Glossary & Formulas Page
function renderGlossary(main) {
  const categories = ['all', ...new Set(GLOSSARY_ITEMS.map((g) => g.category))];
  const q = state.glossaryQuery.trim().toLowerCase();
  const filtered = GLOSSARY_ITEMS.filter((item) => {
    const matchCat = state.glossaryCategory === 'all' || item.category === state.glossaryCategory;
    const matchText =
      !q ||
      item.term.toLowerCase().includes(q) ||
      item.def.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  main.innerHTML = `
    <article class="page-wrap">
      <header class="doc-header">
        <span class="eyebrow">Справочник · Шпаргалка</span>
        <h1 class="doc-title">Глоссарий и формулы</h1>
        <p class="doc-lead">Быстрый справочник ключевых понятий, аббревиатур и формул курса с переходом к исходной лекции.</p>
      </header>

      <div class="glossary-controls">
        <input type="search" class="text-input" id="glossary-search" placeholder="Фильтр по термину или формуле (например, MTBF, MCP, SAST)..." value="${escapeHtml(state.glossaryQuery)}" />
        <div class="seg-control">
          ${categories
            .map(
              (c) => `<button type="button" class="seg-btn${state.glossaryCategory === c ? ' is-active' : ''}" data-g-cat="${escapeHtml(c)}">${c === 'all' ? 'Все' : escapeHtml(c)}</button>`
            )
            .join('')}
        </div>
      </div>

      <div class="glossary-list">
        ${
          filtered.length
            ? filtered
                .map(
                  (item) => `
            <div class="glossary-row">
              <div class="glossary-term-col">
                <strong class="glossary-term">${escapeHtml(item.term)}</strong>
                <div class="glossary-meta">
                  <span class="tag-chip">${escapeHtml(item.category)}</span>
                  <button type="button" class="crumb-link mono-inline" data-open-lesson="${item.lessonId}">Lesson ${getLesson(item.lessonId).code}</button>
                </div>
              </div>
              <p class="glossary-def">${escapeHtml(item.def)}</p>
            </div>
          `
                )
                .join('')
            : `<div class="empty-box"><p>Ничего не найдено по запросу «${escapeHtml(state.glossaryQuery)}».</p></div>`
        }
      </div>
    </article>
  `;

  const input = main.querySelector('#glossary-search');
  input.addEventListener('input', (e) => {
    state.glossaryQuery = e.target.value;
    const pos = e.target.selectionStart;
    renderGlossary(main);
    const nextInput = main.querySelector('#glossary-search');
    nextInput.focus();
    nextInput.setSelectionRange(pos, pos);
  });

  main.querySelectorAll('[data-g-cat]').forEach((b) =>
    b.addEventListener('click', () => {
      state.glossaryCategory = b.dataset.gCat;
      renderGlossary(main);
    })
  );
  main.querySelectorAll('[data-open-lesson]').forEach((b) =>
    b.addEventListener('click', () => navigate('lesson', b.dataset.openLesson))
  );
}

// Global Search Modal (Cmd/Ctrl + K)
function buildSearchIndex() {
  const records = [];
  for (const l of LESSONS) {
    records.push({
      type: 'Урок',
      lessonId: l.id,
      code: l.code,
      title: l.title,
      snippet: l.summary,
      searchBlob: `${l.code} ${l.title} ${l.shortTitle} ${l.summary} ${l.example} ${l.tags.join(' ')}`.toLowerCase(),
    });
    l.sections.forEach((sec, sIdx) => {
      sec.items.forEach((it) => {
        const subText = it.subitems ? ' ' + it.subitems.join(' ') : '';
        records.push({
          type: `Lesson ${l.code}`,
          lessonId: l.id,
          sectionIdx: sIdx,
          code: l.code,
          title: it.term,
          snippet: it.text,
          searchBlob: `${it.term} ${it.text}${subText} ${sec.title}`.toLowerCase(),
        });
      });
    });
  }
  return records;
}

const SEARCH_INDEX = buildSearchIndex();

function openSearch() {
  state.searchOpen = true;
  state.searchQuery = '';
  state.searchActiveIndex = 0;
  const modal = document.getElementById('search-modal');
  modal.classList.add('is-open');
  document.body.classList.add('no-scroll');
  const input = document.getElementById('search-input');
  input.value = '';
  renderSearchResults();
  setTimeout(() => input.focus(), 10);
}

function closeSearch() {
  state.searchOpen = false;
  document.getElementById('search-modal').classList.remove('is-open');
  if (!state.sidebarOpen) document.body.classList.remove('no-scroll');
}

function getSearchMatches() {
  const q = state.searchQuery.trim().toLowerCase();
  if (!q) {
    return LESSONS.slice(0, 8).map((l) => ({
      type: 'Урок',
      lessonId: l.id,
      code: l.code,
      title: `${l.code} · ${l.title}`,
      snippet: l.shortTitle,
    }));
  }
  return SEARCH_INDEX.filter((r) => r.searchBlob.includes(q)).slice(0, 14);
}

function selectSearchResult(rec) {
  closeSearch();
  navigate('lesson', rec.lessonId, false);
  if (typeof rec.sectionIdx === 'number') {
    const sec = document.querySelector(`[data-section-index="${rec.sectionIdx}"]`);
    if (sec) {
      sec.open = true;
      sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderSearchResults() {
  const list = document.getElementById('search-results');
  const matches = getSearchMatches();
  if (state.searchActiveIndex >= matches.length) state.searchActiveIndex = 0;

  if (!matches.length) {
    list.innerHTML = `<div class="search-empty">Ничего не найдено по запросу «${escapeHtml(state.searchQuery)}»</div>`;
    return;
  }

  list.innerHTML = matches
    .map(
      (m, i) => `
    <button type="button" class="search-item${i === state.searchActiveIndex ? ' is-selected' : ''}" data-s-idx="${i}">
      <div class="search-item-head">
        <strong>${escapeHtml(m.title)}</strong>
        <span class="tag-chip">${escapeHtml(m.type)}</span>
      </div>
      <p class="search-item-snippet">${escapeHtml(m.snippet)}</p>
    </button>
  `
    )
    .join('');

  list.querySelectorAll('[data-s-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const rec = matches[Number(btn.dataset.sIdx)];
      if (rec) selectSearchResult(rec);
    });
  });
}

function plural(n, one, two, five) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return two;
  return five;
}

function renderAll() {
  renderTopTabs();
  renderSidebar();
  renderMain();
}

function bindEvents() {
  document.getElementById('menu-toggle').addEventListener('click', () => {
    if (state.sidebarOpen) closeSidebar();
    else openSidebar();
  });
  document.getElementById('sidebar-close').addEventListener('click', closeSidebar);
  document.getElementById('sidebar-backdrop').addEventListener('click', closeSidebar);
  document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
  document.getElementById('search-trigger').addEventListener('click', openSearch);
  document.getElementById('brand-home').addEventListener('click', () => navigate('overview'));

  document.querySelectorAll('[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = btn.dataset.mode;
      if (m === 'reader') navigate('overview');
      else navigate(m);
    });
  });

  // Search modal events
  const searchModal = document.getElementById('search-modal');
  const searchInput = document.getElementById('search-input');
  searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal) closeSearch();
  });
  document.getElementById('search-close').addEventListener('click', closeSearch);
  searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    state.searchActiveIndex = 0;
    renderSearchResults();
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (state.searchOpen) closeSearch();
      else openSearch();
      return;
    }

    if (state.searchOpen) {
      const matches = getSearchMatches();
      if (e.key === 'Escape') closeSearch();
      else if (e.key === 'ArrowDown') {
        e.preventDefault();
        state.searchActiveIndex = (state.searchActiveIndex + 1) % Math.max(matches.length, 1);
        renderSearchResults();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        state.searchActiveIndex =
          (state.searchActiveIndex - 1 + Math.max(matches.length, 1)) % Math.max(matches.length, 1);
        renderSearchResults();
      } else if (e.key === 'Enter' && matches[state.searchActiveIndex]) {
        e.preventDefault();
        selectSearchResult(matches[state.searchActiveIndex]);
      }
      return;
    }

    if (e.key === 'Escape' && state.sidebarOpen) {
      closeSidebar();
      return;
    }

    // Flashcards keyboard shortcuts
    if (state.view === 'flashcards' && document.activeElement?.tagName !== 'INPUT') {
      if (e.code === 'Space') {
        e.preventDefault();
        state.fcFlipped = !state.fcFlipped;
        renderMain();
      } else if (e.key === 'ArrowRight' && state.fcIndex < state.fcDeck.length - 1) {
        state.fcIndex++;
        state.fcFlipped = false;
        renderMain();
      } else if (e.key === 'ArrowLeft' && state.fcIndex > 0) {
        state.fcIndex--;
        state.fcFlipped = false;
        renderMain();
      }
    }
  });

  window.addEventListener('popstate', () => {
    parseHash();
    renderAll();
  });
}

// Init
initTheme();
parseHash();
bindEvents();
renderAll();
