import { COURSE_META, LESSONS } from '../data/lessons.js';
import { FLASHCARDS, QUIZ_QUESTIONS, GLOSSARY_ITEMS } from '../data/study.js';
import { renderLab } from './labs.js';

const STORAGE_KEYS = {
  completed: 'se_course_completed_v1',
  knownCards: 'se_course_known_cards_v1',
  theme: 'se_course_theme_v1',
};

const state = {
  view: 'overview', // overview | lesson | flashcards | quiz | glossary
  lessonId: '01',
  completed: loadSet(STORAGE_KEYS.completed),
  knownCards: loadSet(STORAGE_KEYS.knownCards),
  sidebarOpen: false,
  searchOpen: false,
  searchQuery: '',
  searchActiveIndex: 0,
  // Flashcards state
  fcFilter: 'all',
  fcDeck: [...FLASHCARDS],
  fcIndex: 0,
  fcFlipped: false,
  // Quiz state
  quizFilter: 'all',
  quizItems: [...QUIZ_QUESTIONS],
  quizIndex: 0,
  quizAnswers: {}, // id -> pickedOptionIdx
  quizDone: false,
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
  if (['flashcards', 'quiz', 'glossary'].includes(hash)) {
    state.view = hash;
    return;
  }
  state.view = 'overview';
}

function navigate(view, lessonId = null, scrollTop = true) {
  state.view = view;
  if (lessonId) state.lessonId = lessonId;
  const targetHash = view === 'lesson' ? `#lesson/${state.lessonId}` : `#${view}`;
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
  else if (state.view === 'quiz') renderQuiz(main);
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
          <button type="button" class="btn-secondary" data-jump-mode="flashcards">Карточки (${FLASHCARDS.length})</button>
          <button type="button" class="btn-secondary" data-jump-mode="quiz">Самопроверка (${QUIZ_QUESTIONS.length})</button>
          <button type="button" class="btn-secondary" data-jump-mode="glossary">Глоссарий</button>
        </div>
      </header>

      <div class="stat-strip">
        <div class="stat-cell">
          <span class="stat-k">Изучено уроков</span>
          <strong class="stat-v mono-inline">${doneCount} / ${total}</strong>
        </div>
        <div class="stat-cell">
          <span class="stat-k">Знакомых карточек</span>
          <strong class="stat-v mono-inline">${state.knownCards.size} / ${FLASHCARDS.length}</strong>
        </div>
        <div class="stat-cell">
          <span class="stat-k">Вопросов в тесте</span>
          <strong class="stat-v mono-inline">${QUIZ_QUESTIONS.length}</strong>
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
  const lessonQuiz = QUIZ_QUESTIONS.filter((q) => q.lessonId === lesson.id);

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

      ${
        lessonCards.length || lessonQuiz.length
          ? `<div class="lesson-practice-bar">
              <span class="mono-muted">Закрепить Lesson ${lesson.code}:</span>
              <div class="inline-nav">
                ${
                  lessonCards.length
                    ? `<button type="button" class="btn-secondary btn-sm" id="lesson-cards-btn">Карточки урока (${lessonCards.length})</button>`
                    : ''
                }
                ${
                  lessonQuiz.length
                    ? `<button type="button" class="btn-secondary btn-sm" id="lesson-quiz-btn">Вопросы урока (${lessonQuiz.length})</button>`
                    : ''
                }
              </div>
            </div>`
          : ''
      }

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
            : `<button type="button" class="pager-btn is-next" id="go-final-quiz">
                <span class="pager-dir">Финал →</span>
                <strong class="pager-title">Пройти итоговый тест</strong>
              </button>`
        }
      </nav>
    </article>
  `;

  // Mount per-lesson interactive lab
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
  const lqBtn = main.querySelector('#lesson-quiz-btn');
  if (lqBtn) {
    lqBtn.addEventListener('click', () => {
      state.quizFilter = `lesson:${lesson.id}`;
      resetQuiz();
      navigate('quiz');
    });
  }

  main.querySelectorAll('[data-go]').forEach((b) =>
    b.addEventListener('click', () => navigate('lesson', b.dataset.go))
  );
  const fq = main.querySelector('#go-final-quiz');
  if (fq) {
    fq.addEventListener('click', () => {
      state.quizFilter = 'all';
      resetQuiz();
      navigate('quiz');
    });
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

// 4. Quiz Page
function resetQuiz(onlyWrong = false) {
  let base = [...QUIZ_QUESTIONS];
  if (onlyWrong) {
    base = state.quizItems.filter((q) => state.quizAnswers[q.id] !== q.correct);
  } else if (state.quizFilter === 'part-1') {
    base = base.filter((q) => q.part === 'part-1');
  } else if (state.quizFilter === 'part-2') {
    base = base.filter((q) => q.part === 'part-2');
  } else if (state.quizFilter.startsWith('lesson:')) {
    const lid = state.quizFilter.slice(7);
    base = base.filter((q) => q.lessonId === lid);
  }
  state.quizItems = base;
  state.quizIndex = 0;
  state.quizAnswers = {};
  state.quizDone = false;
}

function renderQuiz(main) {
  const items = state.quizItems;
  const isLessonScoped = state.quizFilter.startsWith('lesson:');
  const scopedCode = isLessonScoped ? getLesson(state.quizFilter.slice(7)).code : null;

  const filters = [
    { id: 'all', label: `Весь курс (${QUIZ_QUESTIONS.length})` },
    { id: 'part-1', label: 'Часть I' },
    { id: 'part-2', label: 'Часть II' },
  ];
  if (isLessonScoped) filters.push({ id: state.quizFilter, label: `Lesson ${scopedCode}` });

  const answeredCount = Object.keys(state.quizAnswers).length;
  const correctCount = items.filter((q) => state.quizAnswers[q.id] === q.correct).length;

  let bodyHtml = '';
  if (state.quizDone) {
    const pct = Math.round((correctCount / Math.max(items.length, 1)) * 100);
    const wrongCount = items.length - correctCount;
    bodyHtml = `
      <div class="quiz-result">
        <span class="eyebrow">Результат самопроверки</span>
        <div class="result-score mono-inline">${correctCount} / ${items.length} <span class="mono-muted">(${pct}%)</span></div>
        <div class="quiz-review-list">
          ${items
            .map((q, i) => {
              const ok = state.quizAnswers[q.id] === q.correct;
              return `
                <div class="review-row ${ok ? 'is-ok' : 'is-err'}">
                  <div class="lab-row-between">
                    <span class="mono-inline">${ok ? '✓' : '×'} Вопрос ${i + 1}</span>
                    <button type="button" class="crumb-link mono-inline" data-open-lesson="${q.lessonId}">Lesson ${getLesson(q.lessonId).code} →</button>
                  </div>
                  <p class="review-q">${escapeHtml(q.question)}</p>
                  <p class="review-exp">${escapeHtml(q.explanation)}</p>
                </div>
              `;
            })
            .join('')}
        </div>
        <div class="overview-actions">
          <button type="button" class="btn-primary" id="quiz-restart">Пройти заново</button>
          ${
            wrongCount > 0
              ? `<button type="button" class="btn-secondary" id="quiz-retry-wrong">Разобрать ошибки (${wrongCount})</button>`
              : ''
          }
        </div>
      </div>
    `;
  } else {
    const q = items[state.quizIndex];
    const picked = state.quizAnswers[q.id];
    const hasAnswered = picked !== undefined;
    bodyHtml = `
      <div class="quiz-card">
        <div class="lab-row-between">
          <span class="mono-muted">Вопрос ${state.quizIndex + 1} / ${items.length} · Верно: ${correctCount}/${answeredCount}</span>
          <button type="button" class="crumb-link mono-inline" data-open-lesson="${q.lessonId}">Lesson ${getLesson(q.lessonId).code} →</button>
        </div>
        <div class="bar-track" style="margin: 12px 0 20px;">
          <div class="bar-fill is-accent" style="width: ${((state.quizIndex + 1) / items.length) * 100}%"></div>
        </div>
        <h2 class="quiz-question">${escapeHtml(q.question)}</h2>
        <div class="quiz-options">
          ${q.options
            .map((opt, idx) => {
              let cls = 'quiz-opt';
              if (hasAnswered) {
                if (idx === q.correct) cls += ' is-correct';
                else if (idx === picked) cls += ' is-wrong';
              }
              return `
                <button type="button" class="${cls}" data-opt="${idx}" ${hasAnswered ? 'disabled' : ''}>
                  <span class="opt-letter mono-inline">${String.fromCharCode(65 + idx)}</span>
                  <span>${escapeHtml(opt)}</span>
                </button>
              `;
            })
            .join('')}
        </div>
        ${
          hasAnswered
            ? `<div class="lab-feedback ${picked === q.correct ? 'is-ok' : 'is-err'}">
                <strong>${picked === q.correct ? 'Верно. ' : 'Ошибка. '}</strong>${escapeHtml(q.explanation)}
              </div>`
            : ''
        }
        <div class="fc-controls">
          <button type="button" class="btn-secondary" id="q-prev" ${state.quizIndex === 0 ? 'disabled' : ''}>← Назад</button>
          ${
            state.quizIndex < items.length - 1
              ? `<button type="button" class="btn-primary" id="q-next" ${!hasAnswered ? 'disabled' : ''}>Следующий вопрос →</button>`
              : `<button type="button" class="btn-primary" id="q-finish" ${!hasAnswered ? 'disabled' : ''}>Показать результат</button>`
          }
        </div>
      </div>
    `;
  }

  main.innerHTML = `
    <article class="page-wrap">
      <header class="doc-header">
        <span class="eyebrow">Самопроверка к экзамену</span>
        <h1 class="doc-title">Тест по материалам лекций</h1>
        <p class="doc-lead">Вопросы составлены строго по ключевым определениям, формулам и экзаменационным акцентам программы Lessons 01–15.</p>
      </header>
      <div class="toolbar-row">
        <div class="seg-control">
          ${filters
            .map(
              (f) => `<button type="button" class="seg-btn${state.quizFilter === f.id ? ' is-active' : ''}" data-q-filter="${f.id}">${f.label}</button>`
            )
            .join('')}
        </div>
      </div>
      ${bodyHtml}
    </article>
  `;

  main.querySelectorAll('[data-q-filter]').forEach((b) =>
    b.addEventListener('click', () => {
      state.quizFilter = b.dataset.qFilter;
      resetQuiz();
      renderQuiz(main);
    })
  );
  main.querySelectorAll('[data-open-lesson]').forEach((b) =>
    b.addEventListener('click', () => navigate('lesson', b.dataset.openLesson))
  );

  if (state.quizDone) {
    main.querySelector('#quiz-restart').addEventListener('click', () => {
      resetQuiz();
      renderQuiz(main);
    });
    const retry = main.querySelector('#quiz-retry-wrong');
    if (retry) {
      retry.addEventListener('click', () => {
        resetQuiz(true);
        renderQuiz(main);
      });
    }
  } else {
    const q = items[state.quizIndex];
    main.querySelectorAll('[data-opt]').forEach((b) =>
      b.addEventListener('click', () => {
        state.quizAnswers[q.id] = Number(b.dataset.opt);
        renderQuiz(main);
      })
    );
    const prevBtn = main.querySelector('#q-prev');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (state.quizIndex > 0) {
          state.quizIndex--;
          renderQuiz(main);
        }
      });
    }
    const nextBtn = main.querySelector('#q-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        state.quizIndex++;
        renderQuiz(main);
      });
    }
    const finBtn = main.querySelector('#q-finish');
    if (finBtn) {
      finBtn.addEventListener('click', () => {
        state.quizDone = true;
        renderQuiz(main);
      });
    }
  }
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
      if (m === 'reader') navigate(state.view === 'lesson' ? 'overview' : 'overview');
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
