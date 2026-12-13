import { TRACKER_META, TRACKER_PARTS } from '../data/tracker.js';
import { EXAM_META, EXAM_VARIANTS } from '../data/exams.js';

const STORAGE_KEYS = {
  notes: 'se_tracker_notes_v1',
  checked: 'se_tracker_checked_v1',
  examAnswers: 'se_course_exam_answers_v1',
  theme: 'se_course_theme_v1',
};

const ALL_LESSONS = TRACKER_PARTS.flatMap((p) =>
  p.lessons.map((l) => ({ ...l, partId: p.id, partRoman: p.roman }))
);

function flattenNodes(nodes, lessonId, out = []) {
  for (const n of nodes || []) {
    out.push({ ...n, lessonId });
    if (n.children) flattenNodes(n.children, lessonId, out);
  }
  return out;
}

function getLessonNodes(lesson) {
  const out = [];
  for (const g of lesson.groups) {
    if (g.nodes) flattenNodes(g.nodes, lesson.id, out);
    if (g.subgroups) {
      for (const sg of g.subgroups) {
        flattenNodes(sg.nodes, lesson.id, out);
      }
    }
  }
  return out;
}

const ALL_NODES = ALL_LESSONS.flatMap((l) => getLessonNodes(l));
const LESSON_NODES_MAP = new Map(ALL_LESSONS.map((l) => [l.id, getLessonNodes(l)]));

const state = {
  view: 'tracker', // tracker | exam
  activeLessonId: null, // null = all lessons scrolled, or highlight
  trackerFilter: 'all', // all | empty | filled | done
  notes: loadObj(STORAGE_KEYS.notes), // nodeId -> string
  checked: loadSet(STORAGE_KEYS.checked), // Set<nodeId>
  examAnswers: loadObj(STORAGE_KEYS.examAnswers),
  sidebarOpen: false,
  searchOpen: false,
  searchQuery: '',
  searchActiveIndex: 0,
  // Exam state
  examVariantId: 'v1',
  examSection: 'mcq', // mcq | writing
  examLayout: 'list', // list | single
  examFilter: 'all', // all | unanswered | wrong
  examSingleIdx: 0,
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
    // ignore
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

function normalizeLessonId(id) {
  if (id === '05a' || id === '05b') return '05';
  return id;
}

function getLessonCode(id) {
  const norm = normalizeLessonId(id);
  const found = ALL_LESSONS.find((l) => l.id === norm);
  return found ? found.code : norm;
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

function computeTrackerStats(nodes = ALL_NODES) {
  let filled = 0;
  let done = 0;
  for (const n of nodes) {
    if ((state.notes[n.id] || '').trim().length > 0) filled++;
    if (state.checked.has(n.id)) done++;
  }
  return { total: nodes.length, filled, done };
}

// Theme
function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.theme);
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));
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
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
}

// Routing
function parseHash() {
  const hash = (window.location.hash || '').replace(/^#\/?/, '');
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
  if (hash.startsWith('tracker/')) {
    const lid = normalizeLessonId(hash.slice('tracker/'.length));
    state.view = 'tracker';
    state.activeLessonId = ALL_LESSONS.some((l) => l.id === lid) ? lid : null;
    return;
  }
  state.view = 'tracker';
  state.activeLessonId = null;
}

function navigate(view, param = null, scrollTop = true) {
  state.view = view;
  let targetHash = `#${view}`;
  if (view === 'exam') {
    if (param && EXAM_VARIANTS.some((v) => v.id === param)) {
      state.examVariantId = param;
    }
    targetHash = `#exam/${state.examVariantId}`;
  } else {
    state.activeLessonId = param ? normalizeLessonId(param) : null;
    targetHash = state.activeLessonId ? `#tracker/${state.activeLessonId}` : '#tracker';
  }
  if (window.location.hash !== targetHash) {
    history.pushState(null, '', targetHash);
  }
  closeSidebar();
  renderAll();
  if (view === 'tracker' && state.activeLessonId) {
    jumpToTrackerLesson(state.activeLessonId);
  } else if (scrollTop) {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

function jumpToTrackerLesson(lessonId) {
  const norm = normalizeLessonId(lessonId);
  const block = document.querySelector(`[data-tracker-lesson="${norm}"]`);
  if (!block) return;
  const partDetails = block.closest('details[data-tracker-part]');
  if (partDetails) partDetails.open = true;
  block.open = true;
  block.scrollIntoView({ behavior: 'smooth', block: 'start' });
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

function updateProgressIndicators() {
  const stats = computeTrackerStats();
  const pct = stats.total ? Math.round((stats.filled / stats.total) * 100) : 0;
  const progLabel = document.getElementById('progress-label');
  const progFill = document.getElementById('progress-fill');
  if (progLabel) progLabel.textContent = `${stats.filled} / ${stats.total}`;
  if (progFill) progFill.style.width = `${pct}%`;

  const elFilled = document.getElementById('trk-stat-filled');
  const elDone = document.getElementById('trk-stat-done');
  if (elFilled) elFilled.textContent = `${stats.filled} / ${stats.total}`;
  if (elDone) elDone.textContent = `${stats.done} / ${stats.total}`;

  // Update per-lesson badges in sidebar & lesson headers
  for (const l of ALL_LESSONS) {
    const ls = computeTrackerStats(LESSON_NODES_MAP.get(l.id));
    const navBadge = document.querySelector(`[data-outline-badge="${l.id}"]`);
    if (navBadge) navBadge.textContent = `${ls.filled}/${ls.total}`;
    const hdrBadge = document.querySelector(`[data-lesson-badge="${l.id}"]`);
    if (hdrBadge) hdrBadge.textContent = `Заполнено ${ls.filled}/${ls.total} · ✓ ${ls.done}`;
  }
}

function renderSidebar() {
  const nav = document.getElementById('sidebar-nav');
  let html = `
    <div class="nav-group">
      <button type="button" class="nav-link${state.view === 'tracker' && !state.activeLessonId ? ' is-active' : ''}" data-nav-view="tracker">
        <span class="nav-code">—</span>
        <span class="nav-text">Весь Study Tracker</span>
      </button>
      <button type="button" class="nav-link${state.view === 'exam' ? ' is-active' : ''}" data-nav-view="exam">
        <span class="nav-code">EX</span>
        <span class="nav-text">Варианты экзамена (0–3)</span>
      </button>
    </div>
  `;

  for (const part of TRACKER_PARTS) {
    html += `<div class="nav-group">
      <div class="nav-group-title">Часть ${part.roman} · ${escapeHtml(part.shortTitle)}</div>`;
    for (const lesson of part.lessons) {
      const ls = computeTrackerStats(LESSON_NODES_MAP.get(lesson.id));
      const isActive = state.view === 'tracker' && state.activeLessonId === lesson.id;
      html += `
        <button type="button" class="nav-link${isActive ? ' is-active' : ''}" data-nav-lesson="${lesson.id}">
          <span class="nav-code">${lesson.code}</span>
          <span class="nav-text">${escapeHtml(lesson.shortTitle)}</span>
          <span class="nav-count mono-inline" data-outline-badge="${lesson.id}">${ls.filled}/${ls.total}</span>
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
    btn.addEventListener('click', () => {
      const lid = btn.dataset.navLesson;
      if (state.view === 'tracker') {
        state.activeLessonId = lid;
        history.replaceState(null, '', `#tracker/${lid}`);
        closeSidebar();
        renderSidebar();
        jumpToTrackerLesson(lid);
      } else {
        navigate('tracker', lid, false);
      }
    });
  });

  updateProgressIndicators();
}

function renderTopTabs() {
  document.querySelectorAll('[data-mode]').forEach((btn) => {
    const active = btn.dataset.mode === state.view;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-current', active ? 'page' : 'false');
  });
}

function renderMain() {
  const main = document.getElementById('main-content');
  if (state.view === 'exam') renderExam(main);
  else renderTracker(main);
}

// ==========================================================================
// 1. Study Tracker View
// ==========================================================================

function nodeMatchesFilter(node) {
  const filter = state.trackerFilter;
  if (filter === 'all') return true;
  const hasNote = (state.notes[node.id] || '').trim().length > 0;
  const isDone = state.checked.has(node.id);
  const selfMatch =
    (filter === 'empty' && !hasNote) ||
    (filter === 'filled' && hasNote) ||
    (filter === 'done' && isDone);
  if (selfMatch) return true;
  return (node.children || []).some((ch) => nodeMatchesFilter(ch));
}

function renderNodeListHtml(nodes, depth = 0) {
  const visible = (nodes || []).filter(nodeMatchesFilter);
  if (!visible.length) return '';
  return `<ul class="tree-list depth-${depth}">
    ${visible
      .map((node) => {
        const val = state.notes[node.id] || '';
        const isDone = state.checked.has(node.id);
        const hasChildren = Array.isArray(node.children) && node.children.length > 0;
        return `
          <li class="tree-node${isDone ? ' is-done' : ''}${val.trim() ? ' is-filled' : ''}" data-node-id="${node.id}">
            <div class="tree-row">
              <label class="node-check-wrap" title="Отметить изученным">
                <input type="checkbox" class="node-check" data-check-node="${node.id}" ${isDone ? 'checked' : ''} />
              </label>
              <div class="node-body">
                <div class="node-label-line">
                  <span class="node-label">${escapeHtml(node.label)}</span>
                  ${node.hint ? `<span class="node-hint">(${escapeHtml(node.hint)})</span>` : ''}
                  <span class="node-dash" aria-hidden="true">—</span>
                </div>
                <textarea
                  rows="1"
                  class="node-input"
                  data-note-node="${node.id}"
                  placeholder="вписать определение..."
                  aria-label="Определение для ${escapeHtml(node.label)}"
                >${escapeHtml(val)}</textarea>
              </div>
            </div>
            ${hasChildren ? renderNodeListHtml(node.children, depth + 1) : ''}
          </li>
        `;
      })
      .join('')}
  </ul>`;
}

function renderGroupHtml(group) {
  let inner = '';
  if (group.nodes) {
    inner += renderNodeListHtml(group.nodes, 0);
  }
  if (group.subgroups) {
    for (const sg of group.subgroups) {
      const listHtml = renderNodeListHtml(sg.nodes, 0);
      if (!listHtml) continue;
      inner += `
        <details class="tree-subgroup" open>
          <summary class="tree-subgroup-summary">
            <span class="tree-caret" aria-hidden="true">▸</span>
            <span>${escapeHtml(sg.title)}</span>
          </summary>
          <div class="tree-subgroup-body">${listHtml}</div>
        </details>
      `;
    }
  }
  if (!inner.trim()) return '';
  return `
    <details class="tree-group" open>
      <summary class="tree-group-summary">
        <span class="tree-caret" aria-hidden="true">▸</span>
        <h3>${escapeHtml(group.title)}</h3>
      </summary>
      <div class="tree-group-body">${inner}</div>
    </details>
  `;
}

function autoResizeTextarea(ta) {
  ta.style.height = 'auto';
  ta.style.height = `${Math.max(26, ta.scrollHeight)}px`;
}

function exportTrackerMarkdown() {
  const lines = [`# ${TRACKER_META.title}`, ''];
  function walkNodes(nodes, indent) {
    for (const n of nodes || []) {
      const mark = state.checked.has(n.id) ? '[x]' : '[ ]';
      const hint = n.hint ? ` (${n.hint})` : '';
      const def = (state.notes[n.id] || '').trim();
      lines.push(`${'  '.repeat(indent)}- ${mark} **${n.label}**${hint} — ${def}`);
      if (n.children) walkNodes(n.children, indent + 1);
    }
  }
  for (const part of TRACKER_PARTS) {
    lines.push(`## ${part.title}`, '');
    for (const lesson of part.lessons) {
      lines.push(`### ${lesson.title}`, '');
      for (const g of lesson.groups) {
        lines.push(`#### ${g.title}`);
        if (g.nodes) walkNodes(g.nodes, 0);
        if (g.subgroups) {
          for (const sg of g.subgroups) {
            lines.push(`##### ${sg.title}`);
            walkNodes(sg.nodes, 0);
          }
        }
        lines.push('');
      }
    }
  }
  downloadFile('se-study-tracker.md', lines.join('\n'), 'text/markdown;charset=utf-8');
}

function exportTrackerJson() {
  const payload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    notes: state.notes,
    checked: [...state.checked],
  };
  downloadFile('se-study-tracker-backup.json', JSON.stringify(payload, null, 2), 'application/json');
}

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function renderTracker(main) {
  const stats = computeTrackerStats();

  const partsHtml = TRACKER_PARTS.map((part) => {
    const lessonsHtml = part.lessons
      .map((lesson) => {
        const groupsHtml = lesson.groups.map(renderGroupHtml).join('');
        if (!groupsHtml.trim()) return '';
        const ls = computeTrackerStats(LESSON_NODES_MAP.get(lesson.id));
        return `
          <details class="tree-lesson" open data-tracker-lesson="${lesson.id}">
            <summary class="tree-lesson-summary">
              <div class="tree-lesson-left">
                <span class="tree-caret" aria-hidden="true">▸</span>
                <span class="lesson-code-pill mono-inline">${lesson.code}</span>
                <h2 class="tree-lesson-title">${escapeHtml(lesson.title)}</h2>
              </div>
              <span class="mono-muted tree-lesson-badge" data-lesson-badge="${lesson.id}">Заполнено ${ls.filled}/${ls.total} · ✓ ${ls.done}</span>
            </summary>
            <div class="tree-lesson-body">${groupsHtml}</div>
          </details>
        `;
      })
      .join('');

    if (!lessonsHtml.trim()) return '';
    return `
      <details class="tree-part" open data-tracker-part="${part.id}">
        <summary class="tree-part-summary">
          <span class="tree-caret" aria-hidden="true">▸</span>
          <span>${escapeHtml(part.title)}</span>
        </summary>
        <div class="tree-part-body">${lessonsHtml}</div>
      </details>
    `;
  }).join('');

  main.innerHTML = `
    <article class="page-wrap tracker-page">
      <header class="doc-header">
        <span class="eyebrow">${escapeHtml(TRACKER_META.subtitle)}</span>
        <h1 class="doc-title">${escapeHtml(TRACKER_META.title)}</h1>
        <p class="doc-lead">${escapeHtml(TRACKER_META.instructions)}</p>
      </header>

      <div class="stat-strip tracker-stats">
        <div class="stat-cell">
          <span class="stat-k">Заполнено определений</span>
          <strong class="stat-v mono-inline" id="trk-stat-filled">${stats.filled} / ${stats.total}</strong>
        </div>
        <div class="stat-cell">
          <span class="stat-k">Изучено узлов (✓)</span>
          <strong class="stat-v mono-inline" id="trk-stat-done">${stats.done} / ${stats.total}</strong>
        </div>
        <div class="stat-cell">
          <span class="stat-k">Варианты экзамена</span>
          <strong class="stat-v mono-inline">${EXAM_VARIANTS.length} × ${EXAM_META.mcqCount}</strong>
        </div>
        <div class="stat-cell">
          <span class="stat-k">Быстрый поиск</span>
          <strong class="stat-v mono-inline">Ctrl + K</strong>
        </div>
      </div>

      <div class="tracker-toolbar">
        <div class="seg-control">
          <button type="button" class="seg-btn${state.trackerFilter === 'all' ? ' is-active' : ''}" data-trk-filter="all">Все</button>
          <button type="button" class="seg-btn${state.trackerFilter === 'empty' ? ' is-active' : ''}" data-trk-filter="empty">Пустые</button>
          <button type="button" class="seg-btn${state.trackerFilter === 'filled' ? ' is-active' : ''}" data-trk-filter="filled">Заполненные</button>
          <button type="button" class="seg-btn${state.trackerFilter === 'done' ? ' is-active' : ''}" data-trk-filter="done">Изученные</button>
        </div>

        <div class="inline-nav">
          <button type="button" class="btn-ghost btn-xs" id="trk-expand-all">Развернуть все</button>
          <button type="button" class="btn-ghost btn-xs" id="trk-collapse-all">Свернуть все</button>
          <button type="button" class="btn-secondary btn-xs" id="trk-export-md">Экспорт .md</button>
          <button type="button" class="btn-secondary btn-xs" id="trk-export-json">Бэкап .json</button>
          <button type="button" class="btn-ghost btn-xs" id="trk-import-btn">Импорт</button>
          <input type="file" id="trk-import-file" accept=".json" hidden />
        </div>
      </div>

      <div class="tracker-tree" id="tracker-tree">
        ${
          partsHtml.trim()
            ? partsHtml
            : `<div class="empty-box"><p>В этом фильтре пока нет узлов.</p></div>`
        }
      </div>
    </article>
  `;

  // Auto-size all textareas and bind live saving
  main.querySelectorAll('[data-note-node]').forEach((ta) => {
    autoResizeTextarea(ta);
    ta.addEventListener('input', () => {
      const id = ta.dataset.noteNode;
      state.notes[id] = ta.value;
      saveObj(STORAGE_KEYS.notes, state.notes);
      autoResizeTextarea(ta);
      const li = ta.closest('.tree-node');
      if (li) li.classList.toggle('is-filled', ta.value.trim().length > 0);
      updateProgressIndicators();
    });
  });

  // Bind node checkboxes
  main.querySelectorAll('[data-check-node]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const id = cb.dataset.checkNode;
      if (cb.checked) state.checked.add(id);
      else state.checked.delete(id);
      saveSet(STORAGE_KEYS.checked, state.checked);
      const li = cb.closest('.tree-node');
      if (li) li.classList.toggle('is-done', cb.checked);
      updateProgressIndicators();
    });
  });

  // Bind filters
  main.querySelectorAll('[data-trk-filter]').forEach((b) =>
    b.addEventListener('click', () => {
      state.trackerFilter = b.dataset.trkFilter;
      renderTracker(main);
    })
  );

  // Expand / collapse all
  main.querySelector('#trk-expand-all').addEventListener('click', () => {
    main.querySelectorAll('.tracker-tree details').forEach((d) => (d.open = true));
    main.querySelectorAll('[data-note-node]').forEach(autoResizeTextarea);
  });
  main.querySelector('#trk-collapse-all').addEventListener('click', () => {
    main.querySelectorAll('.tree-lesson, .tree-group, .tree-subgroup').forEach((d) => (d.open = false));
  });

  // Export & Import
  main.querySelector('#trk-export-md').addEventListener('click', exportTrackerMarkdown);
  main.querySelector('#trk-export-json').addEventListener('click', exportTrackerJson);
  const fileIn = main.querySelector('#trk-import-file');
  main.querySelector('#trk-import-btn').addEventListener('click', () => fileIn.click());
  fileIn.addEventListener('change', () => {
    const file = fileIn.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed.notes && typeof parsed.notes === 'object') {
          state.notes = { ...state.notes, ...parsed.notes };
          saveObj(STORAGE_KEYS.notes, state.notes);
        }
        if (Array.isArray(parsed.checked)) {
          parsed.checked.forEach((id) => state.checked.add(id));
          saveSet(STORAGE_KEYS.checked, state.checked);
        }
        renderAll();
      } catch {
        alert('Не удалось прочитать JSON-файл бэкапа.');
      }
    };
    reader.readAsText(file);
  });
}

// ==========================================================================
// 2. Exam Variants View (Variant 0 + Variants 1, 2, 3)
// ==========================================================================

function renderExamQuestionCard(q, picked) {
  const hasAnswered = picked !== undefined;
  const isRight = hasAnswered && picked === q.correct;
  const lessonCode = getLessonCode(q.lessonId);
  const correctLetter = String.fromCharCode(65 + q.correct);

  return `
    <div class="exam-q-card${hasAnswered ? (isRight ? ' is-answered-ok' : ' is-answered-err') : ''}" data-q-card="${q.id}">
      <div class="exam-q-head">
        <span class="mono-inline exam-q-num">${String(q.num).padStart(2, '0')} / ${EXAM_META.mcqCount}</span>
        <div class="exam-q-meta">
          ${q.slide ? `<span class="mono-muted">${escapeHtml(q.slide)}</span>` : ''}
          <button type="button" class="crumb-link mono-inline" data-open-lesson="${normalizeLessonId(q.lessonId)}">Lesson ${lessonCode} →</button>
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
                <button type="button" class="crumb-link mono-inline" data-open-lesson="${normalizeLessonId(w.lessonId)}">Lesson ${getLessonCode(w.lessonId)} →</button>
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

  main.querySelectorAll('[data-select-variant]').forEach((b) =>
    b.addEventListener('click', () => {
      state.examVariantId = b.dataset.selectVariant;
      state.examSingleIdx = 0;
      state.examFilter = 'all';
      navigate('exam', state.examVariantId, false);
    })
  );

  main.querySelectorAll('[data-exam-section]').forEach((b) =>
    b.addEventListener('click', () => {
      state.examSection = b.dataset.examSection;
      renderExam(main);
    })
  );

  main.querySelectorAll('[data-exam-layout]').forEach((b) =>
    b.addEventListener('click', () => {
      state.examLayout = b.dataset.examLayout;
      renderExam(main);
    })
  );

  main.querySelectorAll('[data-exam-filter]').forEach((b) =>
    b.addEventListener('click', () => {
      state.examFilter = b.dataset.examFilter;
      renderExam(main);
    })
  );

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

  main.querySelectorAll('[data-open-lesson]').forEach((b) =>
    b.addEventListener('click', () => navigate('tracker', b.dataset.openLesson, false))
  );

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

      const q = variant.mcq.find((item) => item.id === qId);
      const cardEl = root.querySelector(`[data-q-card="${qId}"]`);
      if (q && cardEl) {
        const wrapper = document.createElement('div');
        wrapper.innerHTML = renderExamQuestionCard(q, optIdx).trim();
        const newCard = wrapper.firstElementChild;
        cardEl.replaceWith(newCard);
        newCard.querySelectorAll('[data-open-lesson]').forEach((b) =>
          b.addEventListener('click', () => navigate('tracker', b.dataset.openLesson, false))
        );
      }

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

// ==========================================================================
// 3. Global Search Modal (Ctrl + K) across Tracker Nodes & User Notes
// ==========================================================================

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
    return ALL_LESSONS.slice(0, 10).map((l) => ({
      kind: 'lesson',
      lessonId: l.id,
      type: `Lesson ${l.code}`,
      title: l.title,
      snippet: l.shortTitle,
    }));
  }
  const results = [];
  for (const n of ALL_NODES) {
    const userDef = state.notes[n.id] || '';
    const blob = `${n.label} ${n.hint || ''} ${userDef} lesson ${n.lessonId}`.toLowerCase();
    if (blob.includes(q)) {
      results.push({
        kind: 'node',
        nodeId: n.id,
        lessonId: n.lessonId,
        type: `Lesson ${n.lessonId}`,
        title: n.label,
        snippet: userDef.trim() || n.hint || 'Определение ещё не заполнено',
      });
      if (results.length >= 16) break;
    }
  }
  return results;
}

function selectSearchResult(rec) {
  closeSearch();
  if (state.view !== 'tracker' || state.trackerFilter !== 'all') {
    state.trackerFilter = 'all';
    navigate('tracker', rec.lessonId, false);
  }
  if (rec.kind === 'node') {
    const li = document.querySelector(`[data-node-id="${rec.nodeId}"]`);
    if (li) {
      let cur = li.parentElement;
      while (cur) {
        if (cur.tagName === 'DETAILS') cur.open = true;
        cur = cur.parentElement;
      }
      li.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const ta = li.querySelector('[data-note-node]');
      if (ta) setTimeout(() => ta.focus(), 150);
      return;
    }
  }
  jumpToTrackerLesson(rec.lessonId);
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
  document.getElementById('brand-home').addEventListener('click', () => navigate('tracker'));

  document.querySelectorAll('[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.dataset.mode));
  });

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
if (state.view === 'tracker' && state.activeLessonId) {
  setTimeout(() => jumpToTrackerLesson(state.activeLessonId), 50);
}
