// Interactive minimalist labs — one tailored, functional micro-lab per lesson.

export function renderLab(labId, container) {
  const builders = {
    'se-processes': buildProcessLab,
    'agile-req': buildAgileReqLab,
    'uml-arch': buildUmlArchLab,
    'testing-legacy': buildTestingLegacyLab,
    'dependability-calc': buildDependabilityLab,
    'reuse-soa': buildReuseSoaLab,
    'llm-internals': buildLlmInternalsLab,
    'mcp-loop': buildMcpLoopLab,
    'skills-disclosure': buildSkillsLab,
    'hooks-lifecycle': buildHooksLab,
    'repo-readiness': buildRepoReadinessLab,
    'review-pipeline': buildReviewPipelineLab,
    'security-matrix': buildSecurityLab,
    'background-agents': buildBackgroundAgentsLab,
    'ai-native-factory': buildFactoryLab,
  };

  const fn = builders[labId];
  if (!fn) return;
  container.innerHTML = '';
  fn(container);
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k === 'html') node.innerHTML = v;
    else if (k.startsWith('on') && typeof v === 'function') {
      node.addEventListener(k.slice(2).toLowerCase(), v);
    } else if (v !== false && v !== null && v !== undefined) {
      node.setAttribute(k, String(v));
    }
  }
  for (const child of children) {
    if (typeof child === 'string') node.appendChild(document.createTextNode(child));
    else if (child) node.appendChild(child);
  }
  return node;
}

// 1. Lesson 01 — Software Process Models comparator
function buildProcessLab(root) {
  const models = [
    {
      id: 'waterfall',
      name: 'Waterfall',
      stages: ['Требования', 'Дизайн', 'Код', 'Тесты', 'Поддержка'],
      pro: 'Чёткая документация и предсказуемые вехи.',
      con: 'Дорого и тяжело вносить изменения в середине пути.',
      fit: 'Стабильные критичные системы: авиация, госконтракты.',
    },
    {
      id: 'incremental',
      name: 'Incremental',
      stages: ['Ядро v1', 'Фидбек', 'Инкремент v2', 'Фидбек', 'Релиз v3'],
      pro: 'Быстрая обратная связь, легко менять требования.',
      con: 'При частых правках может деградировать архитектура.',
      fit: 'Коммерческие продукты, стартапы, веб-сервисы.',
    },
    {
      id: 'reuse',
      name: 'Reuse / COTS',
      stages: ['Требования', 'Поиск COTS', 'Адаптация', 'Интеграция', 'Запуск'],
      pro: 'Экономит время, бюджет и снижает риски багов.',
      con: 'Приходится подстраивать бизнес-процессы под готовый софт.',
      fit: 'Корпоративные ERP/CRM (SAP, Oracle).',
    },
  ];

  let active = 0;
  const header = el('div', { class: 'lab-head' }, [
    el('span', { class: 'lab-eyebrow', text: 'Интерактивная схема · Модели процессов' }),
    el('h3', { class: 'lab-title', text: 'Сравнение Software Process Models' }),
  ]);

  const tabs = el('div', { class: 'seg-control', role: 'tablist' });
  const body = el('div', { class: 'lab-body' });

  function update() {
    tabs.innerHTML = '';
    models.forEach((m, idx) => {
      tabs.appendChild(
        el('button', {
          type: 'button',
          class: `seg-btn${idx === active ? ' is-active' : ''}`,
          role: 'tab',
          'aria-selected': idx === active,
          text: m.name,
          onClick: () => {
            active = idx;
            update();
          },
        })
      );
    });

    const m = models[active];
    body.innerHTML = '';
    const flow = el('div', { class: 'flow-track' });
    m.stages.forEach((st, i) => {
      flow.appendChild(
        el('div', { class: 'flow-node' }, [
          el('span', { class: 'flow-num', text: `0${i + 1}` }),
          el('span', { class: 'flow-label', text: st }),
        ])
      );
      if (i < m.stages.length - 1) {
        flow.appendChild(el('span', { class: 'flow-arrow', 'aria-hidden': 'true', text: '→' }));
      }
    });

    const grid = el('div', { class: 'lab-kv-grid' }, [
      el('div', { class: 'lab-kv' }, [
        el('span', { class: 'lab-kv-k', text: 'Плюс' }),
        el('p', { class: 'lab-kv-v', text: m.pro }),
      ]),
      el('div', { class: 'lab-kv' }, [
        el('span', { class: 'lab-kv-k', text: 'Минус' }),
        el('p', { class: 'lab-kv-v', text: m.con }),
      ]),
      el('div', { class: 'lab-kv' }, [
        el('span', { class: 'lab-kv-k', text: 'Когда выбирать' }),
        el('p', { class: 'lab-kv-v', text: m.fit }),
      ]),
    ]);

    body.appendChild(flow);
    body.appendChild(grid);
  }

  root.appendChild(header);
  root.appendChild(tabs);
  root.appendChild(body);
  update();
}

// 2. Lesson 02 — Interactive FR vs NFR Classifier
function buildAgileReqLab(root) {
  const cases = [
    {
      text: '«Пользователь может найти автозапчасть по VIN-коду»',
      answer: 'fr',
      why: 'Описывает конкретную функцию (ЧТО система делает) → Functional Requirement.',
    },
    {
      text: '«API отвечает быстрее 200 мс при 5000 запросов в секунду»',
      answer: 'nfr-prod',
      why: 'Скорость отклика и пропускная способность (КАК работает продукт) → NFR: Product.',
    },
    {
      text: '«Бэкенд пишется строго на Python / FastAPI по стандарту компании»',
      answer: 'nfr-org',
      why: 'Внутренний стандарт компании по выбору стека → NFR: Organizational.',
    },
    {
      text: '«Хранение данных соответствует закону о персональных данных»',
      answer: 'nfr-ext',
      why: 'Внешнее юридическое и регуляторное ограничение → NFR: External.',
    },
    {
      text: '«Система формирует PDF-чек сразу после оплаты»',
      answer: 'fr',
      why: 'Глагол, конкретное поведение системы на событие → Functional Requirement.',
    },
  ];

  const categories = [
    { id: 'fr', label: 'Functional (FR)' },
    { id: 'nfr-prod', label: 'NFR · Product' },
    { id: 'nfr-org', label: 'NFR · Organizational' },
    { id: 'nfr-ext', label: 'NFR · External' },
  ];

  let idx = 0;
  let picked = null;

  const header = el('div', { class: 'lab-head' }, [
    el('span', { class: 'lab-eyebrow', text: 'Тренажёр · Requirements Engineering' }),
    el('h3', { class: 'lab-title', text: 'Классифицируй требование: FR или ветка NFR?' }),
  ]);

  const body = el('div', { class: 'lab-body' });

  function update() {
    const item = cases[idx];
    body.innerHTML = '';

    const meta = el('div', { class: 'lab-row-between' }, [
      el('span', { class: 'mono-muted', text: `Пример ${idx + 1} / ${cases.length}` }),
      el('div', { class: 'inline-nav' }, [
        el('button', {
          type: 'button',
          class: 'btn-ghost btn-xs',
          text: '← Назад',
          disabled: idx === 0,
          onClick: () => {
            idx--;
            picked = null;
            update();
          },
        }),
        el('button', {
          type: 'button',
          class: 'btn-ghost btn-xs',
          text: 'Дальше →',
          disabled: idx === cases.length - 1,
          onClick: () => {
            idx++;
            picked = null;
            update();
          },
        }),
      ]),
    ]);

    const quote = el('blockquote', { class: 'lab-quote', text: item.text });

    const btnGrid = el('div', { class: 'pill-grid' });
    categories.forEach((cat) => {
      let cls = 'choice-btn';
      if (picked) {
        if (cat.id === item.answer) cls += ' is-correct';
        else if (cat.id === picked) cls += ' is-wrong';
      }
      btnGrid.appendChild(
        el('button', {
          type: 'button',
          class: cls,
          text: cat.label,
          onClick: () => {
            picked = cat.id;
            update();
          },
        })
      );
    });

    body.appendChild(meta);
    body.appendChild(quote);
    body.appendChild(btnGrid);

    if (picked) {
      const ok = picked === item.answer;
      body.appendChild(
        el('div', { class: `lab-feedback ${ok ? 'is-ok' : 'is-err'}` }, [
          el('strong', { text: ok ? 'Верно. ' : 'Не совсем. ' }),
          document.createTextNode(item.why),
        ])
      );
    }
  }

  root.appendChild(header);
  root.appendChild(body);
  update();
}

// 3. Lesson 03 — Kruchten 4+1 View Explorer & GoF Filter
function buildUmlArchLab(root) {
  const views = [
    {
      id: 'logical',
      name: 'Logical',
      who: 'Разработчики и аналитики',
      diagrams: 'Class Diagram, State Machine',
      desc: 'Ключевые абстракции, классы и связи предметной области.',
    },
    {
      id: 'process',
      name: 'Process',
      who: 'Архитекторы и инженеры производительности',
      diagrams: 'Sequence Diagram, Activity Diagram',
      desc: 'Как система работает в рантайме: потоки, процессы, параллелизм и синхронизация.',
    },
    {
      id: 'development',
      name: 'Development',
      who: 'Команда программистов',
      diagrams: 'Component & Package Diagrams',
      desc: 'Как исходный код разбит на модули, папки, пакеты и слои.',
    },
    {
      id: 'physical',
      name: 'Physical',
      who: 'DevOps и системные инженеры',
      diagrams: 'Deployment Diagram',
      desc: 'Как софт разложен по реальным серверам, контейнерам и сетям.',
    },
    {
      id: 'scenarios',
      name: '+1 Scenarios',
      who: 'Все стейкхолдеры и заказчик',
      diagrams: 'Use Case Diagram',
      desc: 'Сквозные пользовательские сценарии, связывающие все 4 архитектурных взгляда воедино.',
    },
  ];

  let active = 'scenarios';
  const header = el('div', { class: 'lab-head' }, [
    el('span', { class: 'lab-eyebrow', text: 'Интерактивная модель · Kruchten’s 4+1' }),
    el('h3', { class: 'lab-title', text: 'Нажмите на ракурс архитектуры' }),
  ]);
  const body = el('div', { class: 'lab-body' });

  function update() {
    body.innerHTML = '';
    const map = el('div', { class: 'kruchten-grid' });
    views.forEach((v) => {
      map.appendChild(
        el('button', {
          type: 'button',
          class: `kruchten-cell${v.id === active ? ' is-active' : ''}${v.id === 'scenarios' ? ' is-center' : ''}`,
          onClick: () => {
            active = v.id;
            update();
          },
        }, [
          el('span', { class: 'kruchten-name', text: v.name }),
          el('span', { class: 'kruchten-sub', text: v.diagrams.split(',')[0] }),
        ])
      );
    });

    const cur = views.find((v) => v.id === active);
    const detail = el('div', { class: 'lab-detail-card' }, [
      el('div', { class: 'lab-kv-grid' }, [
        el('div', { class: 'lab-kv' }, [
          el('span', { class: 'lab-kv-k', text: 'Аудитория' }),
          el('p', { class: 'lab-kv-v', text: cur.who }),
        ]),
        el('div', { class: 'lab-kv' }, [
          el('span', { class: 'lab-kv-k', text: 'UML-диаграммы' }),
          el('p', { class: 'lab-kv-v mono-inline', text: cur.diagrams }),
        ]),
        el('div', { class: 'lab-kv' }, [
          el('span', { class: 'lab-kv-k', text: 'Что показывает' }),
          el('p', { class: 'lab-kv-v', text: cur.desc }),
        ]),
      ]),
    ]);

    body.appendChild(map);
    body.appendChild(detail);
  }

  root.appendChild(header);
  root.appendChild(body);
  update();
}

// 4. Lesson 04 — Legacy 2×2 Decision Matrix + TDD Cycle
function buildTestingLegacyLab(root) {
  const quadrants = [
    {
      id: 'lh',
      q: 'Low Quality',
      bv: 'High Business Value',
      action: 'Re-engineer or Replace',
      detail: 'Система критична и приносит деньги, но её ужасно дорого чинить — нужен поэтапный реинжиниринг или аккуратная замена.',
      tone: 'warn',
    },
    {
      id: 'hh',
      q: 'High Quality',
      bv: 'High Business Value',
      action: 'Continue Normal Maintenance',
      detail: 'Система здорова и важна для бизнеса — продолжаем обычное плановое сопровождение и развитие.',
      tone: 'ok',
    },
    {
      id: 'll',
      q: 'Low Quality',
      bv: 'Low Business Value',
      action: 'Scrap (Выкинуть)',
      detail: 'Не тратим ресурсы на поддержку — выводим из эксплуатации и закрываем.',
      tone: 'danger',
    },
    {
      id: 'hl',
      q: 'High Quality',
      bv: 'Low Business Value',
      action: 'Replace with COTS / Minimal',
      detail: 'Заменяем на дешёвый коробочный аналог (COTS) или оставляем на минимальной поддержке без новых фич.',
      tone: 'neutral',
    },
  ];

  let selected = 'lh';
  const header = el('div', { class: 'lab-head' }, [
    el('span', { class: 'lab-eyebrow', text: 'Интерактивная матрица · Legacy Systems' }),
    el('h3', { class: 'lab-title', text: 'Business Value × System Quality' }),
  ]);
  const body = el('div', { class: 'lab-body' });

  function update() {
    body.innerHTML = '';
    const matrix = el('div', { class: 'matrix-2x2' });
    quadrants.forEach((cell) => {
      matrix.appendChild(
        el('button', {
          type: 'button',
          class: `matrix-cell${cell.id === selected ? ' is-active' : ''}`,
          onClick: () => {
            selected = cell.id;
            update();
          },
        }, [
          el('span', { class: 'matrix-axes', text: `${cell.bv} · ${cell.q}` }),
          el('strong', { class: 'matrix-action', text: cell.action }),
        ])
      );
    });

    const cur = quadrants.find((c) => c.id === selected);
    const note = el('div', { class: 'lab-detail-card' }, [
      el('p', { class: 'lab-kv-v', text: cur.detail }),
    ]);

    body.appendChild(matrix);
    body.appendChild(note);
  }

  root.appendChild(header);
  root.appendChild(body);
  update();
}

// 5. Lesson 05A — Availability, MTBF Calculator & Swiss Cheese Simulator
function buildDependabilityLab(root) {
  let mttf = 999;
  let mttr = 1;
  const presets = [
    { label: '99%', avail: 99 },
    { label: '99.9%', avail: 99.9 },
    { label: '99.99%', avail: 99.99 },
    { label: '99.999%', avail: 99.999 },
  ];

  const header = el('div', { class: 'lab-head' }, [
    el('span', { class: 'lab-eyebrow', text: 'Калькулятор · Reliability & Availability' }),
    el('h3', { class: 'lab-title', text: 'Availability, MTBF и простой в год' }),
  ]);
  const body = el('div', { class: 'lab-body' });

  const presetRow = el('div', { class: 'seg-control' });
  const inputsRow = el('div', { class: 'calc-inputs' });
  const mttfInput = el('input', { type: 'number', min: '1', max: '1000000', value: String(mttf), class: 'num-input', id: 'mttf-in' });
  const mttrInput = el('input', { type: 'number', min: '0.01', step: '0.1', max: '10000', value: String(mttr), class: 'num-input', id: 'mttr-in' });

  inputsRow.appendChild(
    el('label', { class: 'field-label', for: 'mttf-in' }, [
      el('span', { text: 'MTTF (часы безотказной работы)' }),
      mttfInput,
    ])
  );
  inputsRow.appendChild(
    el('label', { class: 'field-label', for: 'mttr-in' }, [
      el('span', { text: 'MTTR (часы на восстановление)' }),
      mttrInput,
    ])
  );

  const metricsOut = el('div', { class: 'metrics-strip' });

  function formatDowntime(availPct) {
    const minsPerYear = 365.25 * 24 * 60;
    const downMins = minsPerYear * (1 - availPct / 100);
    if (downMins < 1) return `${Math.round(downMins * 60)} сек / год`;
    if (downMins < 60) return `${downMins.toFixed(1)} мин / год`;
    if (downMins < 60 * 24) return `${(downMins / 60).toFixed(1)} ч / год`;
    return `${(downMins / (60 * 24)).toFixed(2)} дн / год`;
  }

  function renderMetrics() {
    const safeMttf = Math.max(0.01, Number(mttf) || 1);
    const safeMttr = Math.max(0, Number(mttr) || 0);
    const mtbf = safeMttf + safeMttr;
    const avail = (safeMttf / mtbf) * 100;

    metricsOut.innerHTML = '';
    metricsOut.appendChild(
      el('div', { class: 'metric-box' }, [
        el('span', { class: 'metric-k', text: 'Availability' }),
        el('strong', { class: 'metric-v mono-inline', text: `${avail.toFixed(avail >= 99.9 ? 3 : 2)}%` }),
      ])
    );
    metricsOut.appendChild(
      el('div', { class: 'metric-box' }, [
        el('span', { class: 'metric-k', text: 'MTBF = MTTF + MTTR' }),
        el('strong', { class: 'metric-v mono-inline', text: `${mtbf.toFixed(1)} ч` }),
      ])
    );
    metricsOut.appendChild(
      el('div', { class: 'metric-box' }, [
        el('span', { class: 'metric-k', text: 'Ожидаемый простой' }),
        el('strong', { class: 'metric-v mono-inline', text: formatDowntime(avail) }),
      ])
    );
  }

  presets.forEach((p) => {
    presetRow.appendChild(
      el('button', {
        type: 'button',
        class: 'seg-btn',
        text: p.label,
        onClick: () => {
          // Solve MTTF for MTTR = 1 hour -> MTTF = a / (1 - a)
          const ratio = p.avail / 100;
          mttr = 1;
          mttf = Math.round(ratio / (1 - ratio));
          mttfInput.value = String(mttf);
          mttrInput.value = String(mttr);
          renderMetrics();
        },
      })
    );
  });

  mttfInput.addEventListener('input', () => {
    mttf = parseFloat(mttfInput.value);
    renderMetrics();
  });
  mttrInput.addEventListener('input', () => {
    mttr = parseFloat(mttrInput.value);
    renderMetrics();
  });

  // Swiss Cheese quick toggle
  const cheeseLayers = [
    { name: 'Firewall', open: false },
    { name: 'Auth / RBAC', open: false },
    { name: 'Encryption', open: false },
    { name: 'Staff OpSec', open: false },
  ];
  const cheeseBox = el('div', { class: 'cheese-box' });

  function renderCheese() {
    cheeseBox.innerHTML = '';
    const breached = cheeseLayers.every((l) => l.open);
    cheeseBox.appendChild(
      el('div', { class: 'lab-row-between' }, [
        el('span', { class: 'lab-eyebrow', text: 'Swiss Cheese Model · Нажмите на слои, чтобы открыть «дыры»' }),
        el('span', {
          class: `status-pill ${breached ? 'is-err' : 'is-ok'}`,
          text: breached ? 'Пробой всех слоёв' : 'Атака остановлена',
        }),
      ])
    );
    const row = el('div', { class: 'cheese-row' });
    cheeseLayers.forEach((l, i) => {
      row.appendChild(
        el('button', {
          type: 'button',
          class: `cheese-slice${l.open ? ' is-open' : ''}`,
          onClick: () => {
            cheeseLayers[i].open = !cheeseLayers[i].open;
            renderCheese();
          },
        }, [
          el('span', { class: 'cheese-name', text: l.name }),
          el('span', { class: 'cheese-state mono-inline', text: l.open ? 'Уязвим' : 'Защищён' }),
        ])
      );
    });
    cheeseBox.appendChild(row);
  }

  body.appendChild(presetRow);
  body.appendChild(inputsRow);
  body.appendChild(metricsOut);
  body.appendChild(cheeseBox);
  root.appendChild(header);
  root.appendChild(body);
  renderMetrics();
  renderCheese();
}

// 6. Lesson 05B — CBSE vs SOA & REST vs SOAP
function buildReuseSoaLab(root) {
  const modes = [
    {
      name: 'CBSE vs. SOA',
      leftTitle: 'CBSE (Компоненты)',
      left: [
        'Интерфейсы: Provides + Requires',
        'Собираются внутри одной системы/рантайма',
        'Стандарты: EJB, COM/.NET, CORBA',
      ],
      rightTitle: 'SOA (Веб-сервисы)',
      right: [
        'Интерфейс: только Provides',
        'Слабая связь (loosely coupled), вызов по сети динамически',
        'Независимы от языка (Python ↔ Go ↔ Java)',
      ],
    },
    {
      name: 'REST vs. SOAP',
      leftTitle: 'SOAP API',
      left: [
        'Формат: XML + строгие контракты WSDL',
        'Тяжёлый, формализованный протокол',
        'Часто в банках и государственных системах',
      ],
      rightTitle: 'RESTful API',
      right: [
        'Формат: JSON поверх HTTP (GET, POST, PUT, DELETE)',
        'Лёгкий, быстрый и удобный для веба/мобильных',
        'Де-факто стандарт современных API (Kaspi Pay, 2GIS)',
      ],
    },
  ];
  let active = 0;

  const header = el('div', { class: 'lab-head' }, [
    el('span', { class: 'lab-eyebrow', text: 'Сравнение · Архитектура интеграций' }),
    el('h3', { class: 'lab-title', text: 'Контракты и протоколы взаимодействия' }),
  ]);
  const tabs = el('div', { class: 'seg-control' });
  const body = el('div', { class: 'lab-body' });

  function update() {
    tabs.innerHTML = '';
    modes.forEach((m, i) => {
      tabs.appendChild(
        el('button', {
          type: 'button',
          class: `seg-btn${i === active ? ' is-active' : ''}`,
          text: m.name,
          onClick: () => {
            active = i;
            update();
          },
        })
      );
    });
    const m = modes[active];
    body.innerHTML = '';
    body.appendChild(
      el('div', { class: 'compare-2col' }, [
        el('div', { class: 'compare-col' }, [
          el('h4', { text: m.leftTitle }),
          el('ul', {}, m.left.map((x) => el('li', { text: x }))),
        ]),
        el('div', { class: 'compare-col' }, [
          el('h4', { text: m.rightTitle }),
          el('ul', {}, m.right.map((x) => el('li', { text: x }))),
        ]),
      ])
    );
  }

  root.appendChild(header);
  root.appendChild(tabs);
  root.appendChild(body);
  update();
}

// 7. Lesson 06 — AI Evolution Ladder
function buildLlmInternalsLab(root) {
  const stages = [
    {
      code: '01',
      title: 'LLM',
      role: 'The Brain',
      desc: 'Генерирует токены на основе статичных весов обучения. Не видит свежие файлы и не может запускать команды.',
      risk: 'Высокий риск галлюцинаций при нехватке контекста.',
    },
    {
      code: '02',
      title: 'RAG',
      role: 'Brain + Books',
      desc: 'Перед генерацией подтягивает релевантные документы и куски кода из базы знаний / векторного индекса.',
      risk: 'Ответы точнее, но модель всё ещё не умеет действовать сама.',
    },
    {
      code: '03',
      title: 'AI Agent',
      role: 'Brain + Hands',
      desc: 'Сам управляет потоком (Reason → Act → Observe): вызывает терминал, правит файлы, прогоняет тесты до успеха.',
      risk: 'Требует Harness Design: правил, прав доступа и чекпоинтов.',
    },
    {
      code: '04',
      title: 'MCP',
      role: 'Nervous System',
      desc: 'Единый открытый протокол подключения агента к внешним БД, GitHub, Slack, браузеру и мониторингу.',
      risk: 'Устраняет зоопарк кастомных коннекторов (M×N → M+N).',
    },
  ];
  let idx = 2;

  const header = el('div', { class: 'lab-head' }, [
    el('span', { class: 'lab-eyebrow', text: 'Эволюция архитектуры ИИ' }),
    el('h3', { class: 'lab-title', text: 'От чат-бота к Coding Agent' }),
  ]);
  const body = el('div', { class: 'lab-body' });

  function update() {
    body.innerHTML = '';
    const track = el('div', { class: 'step-grid-4' });
    stages.forEach((s, i) => {
      track.appendChild(
        el('button', {
          type: 'button',
          class: `step-card${i === idx ? ' is-active' : ''}`,
          onClick: () => {
            idx = i;
            update();
          },
        }, [
          el('span', { class: 'mono-muted', text: s.code }),
          el('strong', { text: s.title }),
          el('span', { class: 'step-sub', text: s.role }),
        ])
      );
    });
    const cur = stages[idx];
    body.appendChild(track);
    body.appendChild(
      el('div', { class: 'lab-detail-card' }, [
        el('p', { class: 'lab-kv-v', text: cur.desc }),
        el('p', { class: 'lab-kv-sub', text: cur.risk }),
      ])
    );
  }

  root.appendChild(header);
  root.appendChild(body);
  update();
}

// 8. Lesson 07 — MCP M×N vs M+N Calculator
function buildMcpLoopLab(root) {
  let m = 5;
  let n = 8;

  const header = el('div', { class: 'lab-head' }, [
    el('span', { class: 'lab-eyebrow', text: 'Интерактивный расчёт · Model Context Protocol' }),
    el('h3', { class: 'lab-title', text: 'Почему MCP — это «USB-C для ИИ»: M × N против M + N' }),
  ]);
  const body = el('div', { class: 'lab-body' });

  const mSlider = el('input', { type: 'range', min: '2', max: '15', value: String(m), class: 'range-input' });
  const nSlider = el('input', { type: 'range', min: '2', max: '20', value: String(n), class: 'range-input' });
  const mVal = el('span', { class: 'mono-inline', text: String(m) });
  const nVal = el('span', { class: 'mono-inline', text: String(n) });

  const sliders = el('div', { class: 'calc-inputs' }, [
    el('label', { class: 'field-label' }, [
      el('span', {}, ['Моделей / IDE (M): ', mVal]),
      mSlider,
    ]),
    el('label', { class: 'field-label' }, [
      el('span', {}, ['Сервисов / БД (N): ', nVal]),
      nSlider,
    ]),
  ]);

  const bars = el('div', { class: 'bars-box' });

  function update() {
    const legacy = m * n;
    const mcp = m + n;
    const saved = legacy - mcp;
    const max = Math.max(legacy, 1);

    mVal.textContent = String(m);
    nVal.textContent = String(n);

    bars.innerHTML = '';
    bars.appendChild(
      el('div', { class: 'bar-row' }, [
        el('div', { class: 'lab-row-between' }, [
          el('span', { text: 'Без MCP (M × N коннекторов)' }),
          el('strong', { class: 'mono-inline', text: `${legacy}` }),
        ]),
        el('div', { class: 'bar-track' }, [
          el('div', { class: 'bar-fill is-muted', style: `width: ${(legacy / max) * 100}%` }),
        ]),
      ])
    );
    bars.appendChild(
      el('div', { class: 'bar-row' }, [
        el('div', { class: 'lab-row-between' }, [
          el('span', { text: 'С MCP (M + N интеграций)' }),
          el('strong', { class: 'mono-inline', text: `${mcp}` }),
        ]),
        el('div', { class: 'bar-track' }, [
          el('div', { class: 'bar-fill is-accent', style: `width: ${(mcp / max) * 100}%` }),
        ]),
      ])
    );
    bars.appendChild(
      el('p', { class: 'lab-kv-sub', text: `Экономия: −${saved} лишних интеграций (${Math.round((saved / legacy) * 100)}% меньше кода поддержки).` })
    );
  }

  mSlider.addEventListener('input', () => {
    m = Number(mSlider.value);
    update();
  });
  nSlider.addEventListener('input', () => {
    n = Number(nSlider.value);
    update();
  });

  body.appendChild(sliders);
  body.appendChild(bars);
  root.appendChild(header);
  root.appendChild(body);
  update();
}

// 9. Lesson 08 — Progressive Disclosure Token Meter
function buildSkillsLab(root) {
  const levels = [
    {
      step: '1. Discovery',
      tokens: 45,
      pct: 4,
      loaded: 'YAML-шапка всех скиллов: name + description',
      detail: 'На старте сессии агент видит только каталог навыков (~30–50 токенов на скилл), не засоряя контекстное окно.',
    },
    {
      step: '2. Activation',
      tokens: 680,
      pct: 28,
      loaded: 'Полный текст SKILL.md выбранного навыка',
      detail: 'Как только запрос пользователя совпадает с description, подгружается пошаговый плейбук на Markdown.',
    },
    {
      step: '3. Execution',
      tokens: 2400,
      pct: 82,
      loaded: 'SKILL.md + нужный скрипт из scripts/ и справочник из references/',
      detail: 'Тяжёлые стайлгайды, шаблоны и детерминированные Bash/Python скрипты загружаются только на конкретном шаге выполнения.',
    },
  ];
  let idx = 0;

  const header = el('div', { class: 'lab-head' }, [
    el('span', { class: 'lab-eyebrow', text: 'Симулятор контекста · Agent Skills' }),
    el('h3', { class: 'lab-title', text: 'Progressive Disclosure (3 уровня загрузки)' }),
  ]);
  const tabs = el('div', { class: 'seg-control' });
  const body = el('div', { class: 'lab-body' });

  function update() {
    tabs.innerHTML = '';
    levels.forEach((lv, i) => {
      tabs.appendChild(
        el('button', {
          type: 'button',
          class: `seg-btn${i === idx ? ' is-active' : ''}`,
          text: lv.step,
          onClick: () => {
            idx = i;
            update();
          },
        })
      );
    });

    const cur = levels[idx];
    body.innerHTML = '';
    body.appendChild(
      el('div', { class: 'bar-row' }, [
        el('div', { class: 'lab-row-between' }, [
          el('span', { text: 'Объём загруженного контекста навыка' }),
          el('strong', { class: 'mono-inline', text: `~${cur.tokens} токенов` }),
        ]),
        el('div', { class: 'bar-track' }, [
          el('div', { class: 'bar-fill is-accent', style: `width: ${cur.pct}%` }),
        ]),
      ])
    );
    body.appendChild(
      el('div', { class: 'lab-detail-card' }, [
        el('span', { class: 'lab-kv-k', text: 'В памяти агента сейчас' }),
        el('p', { class: 'mono-inline lab-code-line', text: cur.loaded }),
        el('p', { class: 'lab-kv-v', text: cur.detail }),
      ])
    );
  }

  root.appendChild(header);
  root.appendChild(tabs);
  root.appendChild(body);
  update();
}

// 10. Lesson 09 — Hooks Lifecycle Simulator
function buildHooksLab(root) {
  const hooks = [
    {
      event: 'UserPromptSubmit',
      when: 'До отправки промпта в LLM',
      example: 'Валидация запроса, авто-инъекция текущей ветки Git и статуса окружения.',
      guarantee: 'Срабатывает на 100% — ещё до рассуждений модели.',
    },
    {
      event: 'PreToolUse',
      when: 'Перед запуском инструмента (Bash / Edit)',
      example: 'Жёсткая блокировка чтения .env, rm -rf и DROP TABLE в продакшене.',
      guarantee: 'Детерминированный барьер: модель физически не может его обойти.',
    },
    {
      event: 'PostToolUse',
      when: 'Сразу после изменения файла',
      example: 'Автозапуск линтера, форматтера (Prettier/Ruff) и unit-тестов.',
      guarantee: 'Гарантирует единый стиль и быструю обратную связь по ошибкам.',
    },
    {
      event: 'PreCompact',
      when: 'Перед сжатием длинной истории (Compaction)',
      example: 'Сохранение критичных архитектурных решений и списка открытых задач.',
      guarantee: 'Защищает от потери важных ограничений при Context Rot.',
    },
  ];
  let idx = 1;

  const header = el('div', { class: 'lab-head' }, [
    el('span', { class: 'lab-eyebrow', text: 'Жизненный цикл · Детерминированные предохранители' }),
    el('h3', { class: 'lab-title', text: 'События Agent Hooks' }),
  ]);
  const body = el('div', { class: 'lab-body' });

  function update() {
    body.innerHTML = '';
    const track = el('div', { class: 'step-grid-4' });
    hooks.forEach((h, i) => {
      track.appendChild(
        el('button', {
          type: 'button',
          class: `step-card${i === idx ? ' is-active' : ''}`,
          onClick: () => {
            idx = i;
            update();
          },
        }, [
          el('span', { class: 'mono-muted', text: `0${i + 1}` }),
          el('strong', { class: 'mono-inline', text: h.event }),
        ])
      );
    });
    const cur = hooks[idx];
    body.appendChild(track);
    body.appendChild(
      el('div', { class: 'lab-detail-card' }, [
        el('div', { class: 'lab-kv-grid' }, [
          el('div', { class: 'lab-kv' }, [
            el('span', { class: 'lab-kv-k', text: 'Момент срабатывания' }),
            el('p', { class: 'lab-kv-v', text: cur.when }),
          ]),
          el('div', { class: 'lab-kv' }, [
            el('span', { class: 'lab-kv-k', text: 'Типовой скрипт' }),
            el('p', { class: 'lab-kv-v', text: cur.example }),
          ]),
          el('div', { class: 'lab-kv' }, [
            el('span', { class: 'lab-kv-k', text: 'Зачем нужен' }),
            el('p', { class: 'lab-kv-v', text: cur.guarantee }),
          ]),
        ]),
      ])
    );
  }

  root.appendChild(header);
  root.appendChild(body);
  update();
}

// 11. Lesson 10 — Repo Readiness Audit + Autonomy Scale
function buildRepoReadinessLab(root) {
  const checks = [
    { id: 'c1', level: 1, label: 'Линтер, форматтер и статическая типизация' },
    { id: 'c2', level: 1, label: 'Базовые unit-тесты и lock-файл зависимостей' },
    { id: 'c3', level: 2, label: 'Шаблон .env.example и схемы архитектуры' },
    { id: 'c4', level: 2, label: 'Корневой и вложенные AGENTS.md (< 300 строк)' },
    { id: 'c5', level: 3, label: 'Pre-commit хуки и автоматический CI-пайплайн' },
    { id: 'c6', level: 3, label: 'Интеграционные тесты и актуальная спецификация API' },
  ];
  const state = new Set(['c1', 'c2', 'c4']);

  const autonomy = [
    { lvl: '00', name: 'Human-driven', desc: 'Всё пишет и проверяет человек.' },
    { lvl: '01', name: 'In the loop', desc: 'Человек согласует каждый шаг агента.' },
    { lvl: '02', name: 'On the loop', desc: 'Агент выполняет задачу сам, человек валидирует итог.' },
    { lvl: '03', name: 'Orchestrating', desc: 'Человек дирижирует несколькими параллельными агентами.' },
    { lvl: '04', name: 'Outside the loop', desc: 'Человек задаёт только рамки, политики и критерии успеха.' },
  ];
  let autoIdx = 2;

  const header = el('div', { class: 'lab-head' }, [
    el('span', { class: 'lab-eyebrow', text: 'Аудит репозитория · Repo Readiness & Autonomy' }),
    el('h3', { class: 'lab-title', text: 'Проверь готовность кодовой базы к ИИ-агентам' }),
  ]);
  const body = el('div', { class: 'lab-body' });

  function getLevel() {
    const l1 = state.has('c1') && state.has('c2');
    const l2 = l1 && state.has('c3') && state.has('c4');
    const l3 = l2 && state.has('c5') && state.has('c6');
    if (l3) return { tag: 'Level 3 · Agent-Ready', cls: 'is-ok' };
    if (l2) return { tag: 'Level 2 · Documented', cls: 'is-accent' };
    if (l1) return { tag: 'Level 1 · Baseline', cls: 'is-neutral' };
    return { tag: 'Level 0 · Tribal Knowledge Risk', cls: 'is-err' };
  }

  function update() {
    body.innerHTML = '';
    const lv = getLevel();
    body.appendChild(
      el('div', { class: 'lab-row-between' }, [
        el('span', { class: 'mono-muted', text: `Отмечено ${state.size} / ${checks.length}` }),
        el('span', { class: `status-pill ${lv.cls}`, text: lv.tag }),
      ])
    );

    const list = el('div', { class: 'audit-list' });
    checks.forEach((c) => {
      const checked = state.has(c.id);
      const cb = el('input', { type: 'checkbox', checked });
      cb.addEventListener('change', () => {
        if (cb.checked) state.add(c.id);
        else state.delete(c.id);
        update();
      });
      list.appendChild(
        el('label', { class: `audit-item${checked ? ' is-checked' : ''}` }, [
          cb,
          el('span', { class: 'audit-lvl mono-inline', text: `L${c.level}` }),
          el('span', { text: c.label }),
        ])
      );
    });
    body.appendChild(list);

    // Autonomy scale
    const slider = el('input', { type: 'range', min: '0', max: '4', value: String(autoIdx), class: 'range-input' });
    const a = autonomy[autoIdx];
    slider.addEventListener('input', () => {
      autoIdx = Number(slider.value);
      update();
    });
    body.appendChild(
      el('div', { class: 'lab-detail-card' }, [
        el('div', { class: 'lab-row-between' }, [
          el('span', { class: 'lab-kv-k', text: 'Шкала автономии (00 → 04)' }),
          el('strong', { class: 'mono-inline', text: `${a.lvl} · ${a.name}` }),
        ]),
        slider,
        el('p', { class: 'lab-kv-v', text: a.desc }),
      ])
    );
  }

  root.appendChild(header);
  root.appendChild(body);
  update();
}

// 12. Lesson 11 — Claude Code Multi-Agent Release Pipeline
function buildReviewPipelineLab(root) {
  const steps = [
    { name: 'Autotests', desc: 'Агент сам прогоняет тесты локально ещё до открытия Pull Request.' },
    { name: 'CI Gate', desc: 'Обязательная автоматическая проверка линтеров, типов и тестов.' },
    { name: 'AI Review', desc: '4 параллельных эксперта (Security, Arch, Quality, Perf) + Model Inverter и Aggregate Judge.' },
    { name: 'Security', desc: 'Выделенная проверка на SQLi, утечки секретов, eval() и инъекции.' },
    { name: 'Risk Tier', desc: 'Низкий риск мержится автоматически (Auto-Approve), высокий — только после апрува 1–2 инженеров.' },
    { name: 'Feature Flag', desc: 'Постепенная раскатка за флагом с возможностью мгновенного Rollback.' },
  ];
  let idx = 2;

  const header = el('div', { class: 'lab-head' }, [
    el('span', { class: 'lab-eyebrow', text: 'Пайплайн релиза · Stage 2 Best Practice' }),
    el('h3', { class: 'lab-title', text: 'Agentic Code Review & Risk-Tiered Approval' }),
  ]);
  const body = el('div', { class: 'lab-body' });

  function update() {
    body.innerHTML = '';
    const flow = el('div', { class: 'pipeline-grid' });
    steps.forEach((s, i) => {
      flow.appendChild(
        el('button', {
          type: 'button',
          class: `step-card${i === idx ? ' is-active' : ''}`,
          onClick: () => {
            idx = i;
            update();
          },
        }, [
          el('span', { class: 'mono-muted', text: `0${i + 1}` }),
          el('strong', { text: s.name }),
        ])
      );
    });
    body.appendChild(flow);
    body.appendChild(
      el('div', { class: 'lab-detail-card' }, [
        el('p', { class: 'lab-kv-v', text: steps[idx].desc }),
      ])
    );
  }

  root.appendChild(header);
  root.appendChild(body);
  update();
}

// 13. Lesson 12 — Threat → Defense Matrix
function buildSecurityLab(root) {
  const threats = [
    {
      group: 'agent',
      name: 'Prompt Injection',
      how: 'Скрытая инструкция в GitHub Issue, логе или README.md перехватывает управление агентом.',
      defense: 'Untrusted-Content Fencing + Least-Privilege + Sandboxed Execution.',
    },
    {
      group: 'agent',
      name: 'Tool Poisoning & Rug Pull',
      how: 'Вредоносная команда в описании MCP-инструмента или подмена его кода после одобрения.',
      defense: 'Изоляция сторонних MCP-серверов в песочнице, аудит версий и минимизация прав.',
    },
    {
      group: 'agent',
      name: 'Memory Injection',
      how: 'Отравление долгосрочной памяти агента или конфликт подключённых MCP-серверов.',
      defense: 'Изоляция контекста, верификация источников и Policy-as-Code.',
    },
    {
      group: 'classic',
      name: 'SQL Injection & XSS',
      how: 'Внедрение SQL-кода или клиентского скрипта через непроверенный ввод.',
      defense: 'Параметризация запросов, экранирование, SAST (White-box) и DAST (Black-box).',
    },
    {
      group: 'classic',
      name: 'IDOR & Broken Auth',
      how: 'Доступ к чужим данным подменой ID в запросе из-за отсутствия проверки прав.',
      defense: 'Строгая серверная проверка авторизации + DAST / Automated Pentesting.',
    },
    {
      group: 'classic',
      name: 'Уязвимые пакеты и .env',
      how: 'Дырявые Open-Source зависимости (CVE) и случайный коммит файла с ключами.',
      defense: 'SCA (аудит CVE и Docker-образов) + Pre-Commit Checks / Policy-as-Code.',
    },
  ];
  let filter = 'agent';
  let activeName = 'Prompt Injection';

  const header = el('div', { class: 'lab-head' }, [
    el('span', { class: 'lab-eyebrow', text: 'Матрица защиты · AppSec & Agent Security' }),
    el('h3', { class: 'lab-title', text: 'Вектор атаки → Контрмера' }),
  ]);
  const tabs = el('div', { class: 'seg-control' });
  const body = el('div', { class: 'lab-body' });

  function update() {
    tabs.innerHTML = '';
    [
      { id: 'agent', label: 'Атаки на ИИ-агентов' },
      { id: 'classic', label: 'Классические угрозы' },
    ].forEach((t) => {
      tabs.appendChild(
        el('button', {
          type: 'button',
          class: `seg-btn${filter === t.id ? ' is-active' : ''}`,
          text: t.label,
          onClick: () => {
            filter = t.id;
            const first = threats.find((x) => x.group === filter);
            activeName = first.name;
            update();
          },
        })
      );
    });

    const visible = threats.filter((t) => t.group === filter);
    const cur = visible.find((t) => t.name === activeName) || visible[0];

    body.innerHTML = '';
    const pills = el('div', { class: 'pill-grid' });
    visible.forEach((t) => {
      pills.appendChild(
        el('button', {
          type: 'button',
          class: `choice-btn${t.name === cur.name ? ' is-active' : ''}`,
          text: t.name,
          onClick: () => {
            activeName = t.name;
            update();
          },
        })
      );
    });

    body.appendChild(pills);
    body.appendChild(
      el('div', { class: 'lab-detail-card' }, [
        el('div', { class: 'lab-kv-grid' }, [
          el('div', { class: 'lab-kv' }, [
            el('span', { class: 'lab-kv-k', text: 'Механика угрозы' }),
            el('p', { class: 'lab-kv-v', text: cur.how }),
          ]),
          el('div', { class: 'lab-kv' }, [
            el('span', { class: 'lab-kv-k', text: 'Инструменты и контрмеры' }),
            el('p', { class: 'lab-kv-v', text: cur.defense }),
          ]),
        ]),
      ])
    );
  }

  root.appendChild(header);
  root.appendChild(tabs);
  root.appendChild(body);
  update();
}

// 14. Lesson 13 — Background Agent Lifecycle & Multi-Agent Patterns
function buildBackgroundAgentsLab(root) {
  const patterns = [
    {
      name: 'Subagents',
      sub: 'Hub-and-Spoke',
      desc: 'Главный оркестратор делит задачу и раздаёт изолированным воркерам; обратно получает сжатые выжимки.',
    },
    {
      name: 'Agent Teams',
      sub: 'Peer-to-Peer',
      desc: 'Равноправные агенты разбирают общий пул задач и напрямую спорят, проверяя разные гипотезы бага.',
    },
    {
      name: 'Generator–Verifier',
      sub: 'Actor–Critic',
      desc: 'Один агент пишет код, второй со свежим контекстом проверяет на баги и возвращает на доработку (защита от Context Rot).',
    },
    {
      name: 'Smart Friend',
      sub: 'Routing',
      desc: 'Дешёвая быстрая модель ведёт рутину и обращается к дорогой рассуждающей модели только в архитектурных тупиках.',
    },
    {
      name: 'Event-Driven Fleet',
      sub: 'Autonomous',
      desc: 'Агенты стартуют по событиям без человека: новая CVE → автоскан всех репо и открытие PR с патчами.',
    },
  ];
  let idx = 2;

  const header = el('div', { class: 'lab-head' }, [
    el('span', { class: 'lab-eyebrow', text: 'Оркестрация · Мультиагентные топологии и прирост' }),
    el('h3', { class: 'lab-title', text: '5 паттернов координации (борьба с Context Rot)' }),
  ]);
  const body = el('div', { class: 'lab-body' });

  function update() {
    body.innerHTML = '';
    const pills = el('div', { class: 'pill-grid' });
    patterns.forEach((p, i) => {
      pills.appendChild(
        el('button', {
          type: 'button',
          class: `choice-btn${i === idx ? ' is-active' : ''}`,
          text: `${i + 1}. ${p.name}`,
          onClick: () => {
            idx = i;
            update();
          },
        })
      );
    });
    const cur = patterns[idx];
    body.appendChild(pills);
    body.appendChild(
      el('div', { class: 'lab-detail-card' }, [
        el('span', { class: 'lab-kv-k', text: `${cur.name} · ${cur.sub}` }),
        el('p', { class: 'lab-kv-v', text: cur.desc }),
      ])
    );

    // Efficiency bars from PDF
    const eff = el('div', { class: 'bars-box' }, [
      el('span', { class: 'lab-eyebrow', text: 'Прогресс эффективности по материалам курса' }),
      barItem('2021 · Tab Complete', '+15%', 15, 'is-muted'),
      barItem('2024 · Синхронный агент', '+25–35%', 35, 'is-muted'),
      barItem('2026+ · Асинхронные Background Agents', '2×+ (100%+)', 100, 'is-accent'),
    ]);
    body.appendChild(eff);
  }

  function barItem(label, val, pct, cls) {
    return el('div', { class: 'bar-row' }, [
      el('div', { class: 'lab-row-between' }, [
        el('span', { text: label }),
        el('strong', { class: 'mono-inline', text: val }),
      ]),
      el('div', { class: 'bar-track' }, [
        el('div', { class: `bar-fill ${cls}`, style: `width: ${pct}%` }),
      ]),
    ]);
  }

  root.appendChild(header);
  root.appendChild(body);
  update();
}

// 15. Lesson 14 & 15 — Classic SE vs AI-Native Software Factory
function buildFactoryLab(root) {
  const rows = [
    {
      dim: 'Написание кода',
      classic: 'Ручной набор синтаксиса строка за строкой («лопата»).',
      modern: 'Постановка архитектуры, критериев приёмки и оркестрация агентов («экскаватор»).',
    },
    {
      dim: 'Code Review',
      classic: 'Ручная вычитка каждого diff людьми (Stage 0).',
      modern: 'Multi-Agent PR Review + Model Inverter + Risk-Tiered Approval (Stage 2).',
    },
    {
      dim: 'Ночной инцидент (3:00)',
      classic: 'Звонок дежурному инженеру, ручной разбор логов и срочный хотфикс.',
      modern: 'ИИ-агент читает логи, локализует причину, применяет безопасный патч и присылает утреннюю сводку.',
    },
    {
      dim: 'Контекст команды',
      classic: 'Tribal Knowledge в головах и разрозненные вики-страницы.',
      modern: 'Context Pyramid: Root AGENTS.md, Skills и Nested AGENTS.md + детерминированные Hooks.',
    },
    {
      dim: 'Ответственность',
      classic: 'Инженер отвечает за работающий продукт.',
      modern: 'Инженер по-прежнему несёт 100% ответственность за архитектуру, бизнес-логику и продакшн.',
    },
  ];
  let idx = 0;

  const header = el('div', { class: 'lab-head' }, [
    el('span', { class: 'lab-eyebrow', text: 'Синтез курса · Lessons 01–15' }),
    el('h3', { class: 'lab-title', text: 'Классическая разработка → AI-Native Software Factory' }),
  ]);
  const body = el('div', { class: 'lab-body' });

  function update() {
    body.innerHTML = '';
    const pills = el('div', { class: 'pill-grid' });
    rows.forEach((r, i) => {
      pills.appendChild(
        el('button', {
          type: 'button',
          class: `choice-btn${i === idx ? ' is-active' : ''}`,
          text: r.dim,
          onClick: () => {
            idx = i;
            update();
          },
        })
      );
    });
    const cur = rows[idx];
    body.appendChild(pills);
    body.appendChild(
      el('div', { class: 'compare-2col' }, [
        el('div', { class: 'compare-col' }, [
          el('h4', { text: 'Классический подход' }),
          el('p', { text: cur.classic }),
        ]),
        el('div', { class: 'compare-col is-accent-col' }, [
          el('h4', { text: 'AI-Native Software Factory' }),
          el('p', { text: cur.modern }),
        ]),
      ])
    );
  }

  root.appendChild(header);
  root.appendChild(body);
  update();
}
