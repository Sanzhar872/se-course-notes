export const TRACKER_META = {
  title: 'Software Engineering Study Tracker',
  subtitle: 'Lessons 01–15 · Интерактивное дерево тем',
  instructions:
    'Используйте структуру слева (Outline) для навигации, сворачивайте и разворачивайте ветки по стрелочкам и вписывайте свои определения прямо после тире — всё сохраняется локально в браузере.',
};

export const TRACKER_PARTS = [
  {
    id: 'part-1',
    roman: 'I',
    title: 'Часть I. Классика Software Engineering (фундамент)',
    shortTitle: 'Классика SE',
    lessons: [
      {
        id: '01',
        code: '01',
        title: 'Lesson 01: Intro to Software Engineering & Software processes',
        shortTitle: 'Intro to SE & Processes',
        groups: [
          {
            id: 'l01-g1',
            title: '1. Базовые определения и экономика ПО (Software Engineering Basics)',
            subgroups: [
              {
                id: 'l01-g1-1',
                title: '1.1. Фундаментальные понятия',
                nodes: [
                  { id: 'l01-n1', label: 'Software vs. Hardware' },
                  { id: 'l01-n2', label: 'Software Engineering vs. Programming / Coding' },
                  {
                    id: 'l01-n3',
                    label: 'Software Costs',
                    children: [
                      { id: 'l01-n3a', label: 'Development Costs' },
                      { id: 'l01-n3b', label: 'Maintenance Costs' },
                    ],
                  },
                ],
              },
              {
                id: 'l01-g1-2',
                title: '1.2. Типы программных продуктов (Kinds of Software Products)',
                nodes: [
                  { id: 'l01-n4', label: 'Generic Software Products' },
                  { id: 'l01-n5', label: 'Customized Software Products' },
                ],
              },
              {
                id: 'l01-g1-3',
                title: '1.3. Причины провала IT-проектов (Software Project Failures)',
                nodes: [
                  {
                    id: 'l01-n6',
                    label: 'Increasing System Complexity',
                    children: [
                      { id: 'l01-n6a', label: 'Smart, Connected Products' },
                      { id: 'l01-n6b', label: 'Product as a System' },
                      { id: 'l01-n6c', label: 'Systems of Systems' },
                    ],
                  },
                  { id: 'l01-n7', label: 'Failure to Use Software Engineering Methods' },
                ],
              },
              {
                id: 'l01-g1-4',
                title: '1.4. Разнообразие программных систем (Software Engineering Diversity — 8 типов)',
                nodes: [
                  { id: 'l01-n8', label: 'Stand-alone Applications' },
                  { id: 'l01-n9', label: 'Interactive Transaction-based Applications' },
                  { id: 'l01-n10', label: 'Embedded Control Systems' },
                  { id: 'l01-n11', label: 'Batch Processing Systems' },
                  { id: 'l01-n12', label: 'Entertainment Systems' },
                  { id: 'l01-n13', label: 'Systems for Modeling and Simulation' },
                  { id: 'l01-n14', label: 'Data Collection and Analysis Systems' },
                  { id: 'l01-n15', label: 'Systems of Systems' },
                ],
              },
              {
                id: 'l01-g1-5',
                title: '1.5. Веб и современные вычисления (Internet Software Engineering)',
                nodes: [
                  { id: 'l01-n16', label: 'The Web as a Platform' },
                  {
                    id: 'l01-n17',
                    label: 'Cloud Computing',
                    children: [
                      { id: 'l01-n17a', label: 'Public Cloud' },
                      { id: 'l01-n17b', label: 'Private Cloud' },
                      { id: 'l01-n17c', label: 'Hybrid Cloud' },
                    ],
                  },
                  { id: 'l01-n18', label: 'Ubiquitous Computing & DARQ' },
                ],
              },
            ],
          },
          {
            id: 'l01-g2',
            title: '2. Атрибуты хорошего ПО (Essential Attributes of Good Software)',
            nodes: [
              { id: 'l01-n19', label: 'Acceptability' },
              {
                id: 'l01-n20',
                label: 'Dependability and Security',
                children: [
                  { id: 'l01-n20a', label: 'Reliability' },
                  { id: 'l01-n20b', label: 'Safety' },
                  { id: 'l01-n20c', label: 'Security' },
                ],
              },
              {
                id: 'l01-n21',
                label: 'Efficiency',
                children: [
                  { id: 'l01-n21a', label: 'Memory (RAM)' },
                  { id: 'l01-n21b', label: 'Processor (CPU)' },
                  { id: 'l01-n21c', label: 'Response Time' },
                ],
              },
              { id: 'l01-n22', label: 'Maintainability' },
            ],
          },
          {
            id: 'l01-g3',
            title: '3. Этика программной инженерии (Software Engineering Ethics — 4 области)',
            nodes: [
              { id: 'l01-n23', label: 'Confidentiality' },
              { id: 'l01-n24', label: 'Competence' },
              { id: 'l01-n25', label: 'Intellectual Property Rights' },
              { id: 'l01-n26', label: 'Computer Misuse' },
            ],
          },
          {
            id: 'l01-g4',
            title: '4. Процесс разработки и артефакты (Software Process & Deliverables)',
            subgroups: [
              {
                id: 'l01-g4-0',
                title: '4.0. Базовые понятия процесса',
                nodes: [
                  { id: 'l01-n27', label: 'Software Process' },
                  { id: 'l01-n28', label: 'Process Activity' },
                  { id: 'l01-n29', label: 'Process Deliverable' },
                ],
              },
              {
                id: 'l01-g4-1',
                title: '4.1. Software Specification (Requirements Engineering Process)',
                nodes: [
                  { id: 'l01-n30', label: 'Feasibility Study', hint: 'Deliverable: Feasibility Report' },
                  { id: 'l01-n31', label: 'Requirements Elicitation and Analysis', hint: 'Deliverable: System Models' },
                  { id: 'l01-n32', label: 'Requirements Specification', hint: 'Deliverable: User and System Requirements' },
                  { id: 'l01-n33', label: 'Requirements Validation', hint: 'Deliverable: Requirements Document' },
                ],
              },
              {
                id: 'l01-g4-2',
                title: '4.2. Software Development (Design & Implementation)',
                nodes: [
                  {
                    id: 'l01-n34',
                    label: 'Основные задачи проектирования (Design Tasks)',
                    children: [
                      { id: 'l01-n34a', label: 'Architectural Design' },
                      { id: 'l01-n34b', label: 'Database Design' },
                      { id: 'l01-n34c', label: 'Interface Design', hint: 'Operation names, parameters, returned values' },
                      { id: 'l01-n34d', label: 'Component Selection and Design' },
                    ],
                  },
                  {
                    id: 'l01-n35',
                    label: 'Дополнительные практики реализации',
                    children: [
                      { id: 'l01-n35a', label: 'Discovery & Proof of Concept (PoC)' },
                      { id: 'l01-n35b', label: 'Data Migration' },
                    ],
                  },
                ],
              },
              {
                id: 'l01-g4-3',
                title: '4.3. Software Validation (Verification & Validation — V-Model)',
                nodes: [
                  { id: 'l01-n36', label: 'Verification vs. Validation' },
                  {
                    id: 'l01-n37',
                    label: 'Уровни тестирования',
                    children: [
                      { id: 'l01-n37a', label: 'Unit / Module Testing' },
                      { id: 'l01-n37b', label: 'Sub-system Integration Testing' },
                      { id: 'l01-n37c', label: 'System Integration Testing' },
                      {
                        id: 'l01-n37d',
                        label: 'Acceptance Testing',
                        children: [
                          { id: 'l01-n37d1', label: 'Alpha Testing' },
                          { id: 'l01-n37d2', label: 'Beta Testing' },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                id: 'l01-g4-4',
                title: '4.4. Software Evolution (на слайде опечатка «Evaluation»)',
                nodes: [
                  {
                    id: 'l01-n38',
                    label: 'Процесс изменения (Evolution Cycle)',
                    children: [
                      { id: 'l01-n38a', label: 'Change Request' },
                      { id: 'l01-n38b', label: 'Impact Analysis' },
                      { id: 'l01-n38c', label: 'Release Planning' },
                      { id: 'l01-n38d', label: 'Change Implementation' },
                      { id: 'l01-n38e', label: 'System Release' },
                    ],
                  },
                  {
                    id: 'l01-n39',
                    label: 'Типы изменений (входят в Release Planning)',
                    children: [
                      { id: 'l01-n39a', label: 'Fault Repair' },
                      { id: 'l01-n39b', label: 'Platform Adaptation' },
                      { id: 'l01-n39c', label: 'System Enhancement' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'l01-g5',
            title: '5. Модели процессов разработки (Software Process Models)',
            subgroups: [
              {
                id: 'l01-g5-1',
                title: '5.1. Generic Process Models',
                nodes: [{ id: 'l01-n40', label: 'Generic Process Model' }],
              },
              {
                id: 'l01-g5-2',
                title: '5.2. Waterfall Model (Каскадная модель — 5 фаз)',
                nodes: [
                  { id: 'l01-n41', label: '1. Requirements Analysis and Definition' },
                  { id: 'l01-n42', label: '2. System and Software Design' },
                  { id: 'l01-n43', label: '3. Implementation and Unit Testing' },
                  { id: 'l01-n44', label: '4. Integration and System Testing' },
                  { id: 'l01-n45', label: '5. Operation and Maintenance' },
                ],
              },
              {
                id: 'l01-g5-3',
                title: '5.3. Incremental Development (Инкрементальная разработка)',
                nodes: [
                  { id: 'l01-n46', label: 'Increment-1 → Increment-2 → Increment-3', hint: 'Analysis, Design, Code, Test' },
                ],
              },
              {
                id: 'l01-g5-4',
                title: '5.4. Integration and Configuration (Reuse-oriented SE)',
                nodes: [
                  { id: 'l01-n47', label: 'COTS (Commercial Off-The-Shelf)', hint: 'e.g., SAP ERP, Oracle' },
                  {
                    id: 'l01-n48',
                    label: 'Этапы сборки из готовых решений',
                    children: [
                      { id: 'l01-n48a', label: 'Requirements Specification' },
                      { id: 'l01-n48b', label: 'Software Discovery & Software Evaluation' },
                      { id: 'l01-n48c', label: 'Requirements Refinement', hint: 'повторяется после оценки рынка' },
                      { id: 'l01-n48d', label: 'Configure Application System', hint: 'если доступна готовая система' },
                      { id: 'l01-n48e', label: 'Adapt Components / Develop New Components → Integrate System', hint: 'если доступны компоненты' },
                    ],
                  },
                ],
              },
              {
                id: 'l01-g5-5',
                title: '5.5. Agile Process Model',
                nodes: [
                  { id: 'l01-n49', label: 'Agile Cycle', hint: 'Plan → Design → Develop → Test → Deploy → Review → Launch' },
                ],
              },
            ],
          },
          {
            id: 'l01-g6',
            title: '6. Работа с изменениями и улучшение процессов (Coping with Change & Process Improvement)',
            subgroups: [
              {
                id: 'l01-g6-1',
                title: '6.1. Coping with Change (снижение переделок и ранний фидбек)',
                nodes: [
                  { id: 'l01-n50', label: 'Prototyping' },
                  { id: 'l01-n51', label: 'Incremental Delivery' },
                ],
              },
              {
                id: 'l01-g6-2',
                title: '6.2. Process Improvement',
                nodes: [{ id: 'l01-n52', label: 'Process Improvement' }],
              },
            ],
          },
          {
            id: 'l01-g7',
            title: '7. Эпоха ИИ и Vibe Coding (AI-Driven Software Engineering)',
            subgroups: [
              {
                id: 'l01-g7-1',
                title: '7.1. Сдвиг парадигмы и уровни абстракции',
                nodes: [
                  { id: 'l01-n53', label: 'From Writing Code to Reading Code' },
                  { id: 'l01-n54', label: 'Levels of Abstraction', hint: 'Machine code → Assembly → High-level languages → Natural language + AI' },
                  { id: 'l01-n55', label: 'Human Intent → AI → Code' },
                ],
              },
              {
                id: 'l01-g7-2',
                title: '7.2. Vibe Coding vs. Traditional Coding',
                nodes: [
                  { id: 'l01-n56', label: 'Vibe Coding (Andrej Karpathy)' },
                  { id: 'l01-n57', label: 'Traditional Coding vs. Vibe Coding', hint: 'Syntax, Manual Typing vs. Outcome, Prompting AI' },
                ],
              },
              {
                id: 'l01-g7-3',
                title: '7.3. ИИ в инженерном цикле (AI-Driven SE Lifecycle)',
                nodes: [
                  { id: 'l01-n58', label: 'Agentic Orchestration & Verification' },
                  { id: 'l01-n59', label: 'AI in Requirements, Design, Code/Test Cases, Maintenance' },
                ],
              },
            ],
          },
        ],
      },
      {
        id: '02',
        code: '02',
        title: 'Lesson 02: Agile software development & Requirements engineering',
        shortTitle: 'Agile & Requirements',
        groups: [
          {
            id: 'l02-g1',
            title: '1. Agile и гибкие методологии',
            subgroups: [
              {
                id: 'l02-g1-1',
                title: '1.1. Основы и ценности Agile',
                nodes: [
                  { id: 'l02-n1', label: 'Plan-based vs. Agile Development' },
                  { id: 'l02-n2', label: 'Agile Manifesto (4 values)' },
                ],
              },
              {
                id: 'l02-g1-2',
                title: '1.2. Фреймворки и практики Agile',
                nodes: [
                  {
                    id: 'l02-n3',
                    label: 'Scrum',
                    children: [
                      { id: 'l02-n3a', label: 'Product Owner, Scrum Master, Development Team' },
                      { id: 'l02-n3b', label: 'Product Backlog, Sprint Backlog, Sprint, Daily Scrum, Review, Retrospective' },
                    ],
                  },
                  { id: 'l02-n4', label: 'Kanban' },
                  {
                    id: 'l02-n5',
                    label: 'Extreme Programming (XP)',
                    children: [
                      { id: 'l02-n5a', label: 'User Stories, Pair Programming, TDD, Refactoring, Continuous Integration' },
                    ],
                  },
                  { id: 'l02-n6', label: 'Scaling Agile Methods' },
                ],
              },
            ],
          },
          {
            id: 'l02-g2',
            title: '2. Инженерия требований (Requirements Engineering)',
            subgroups: [
              {
                id: 'l02-g2-1',
                title: '2.1. Типы требований',
                nodes: [
                  { id: 'l02-n7', label: 'User Requirements vs. System Requirements' },
                  { id: 'l02-n8', label: 'Functional Requirements' },
                  {
                    id: 'l02-n9',
                    label: 'Non-Functional Requirements',
                    children: [
                      { id: 'l02-n9a', label: 'Product Requirements' },
                      { id: 'l02-n9b', label: 'Organizational Requirements' },
                      { id: 'l02-n9c', label: 'External Requirements' },
                    ],
                  },
                ],
              },
              {
                id: 'l02-g2-2',
                title: '2.2. Процесс работы с требованиями',
                nodes: [
                  { id: 'l02-n10', label: 'Feasibility Study' },
                  { id: 'l02-n11', label: 'Requirements Elicitation', hint: 'Interviewing, Ethnography, Scenarios' },
                  { id: 'l02-n12', label: 'Requirements Specification (SRS)' },
                  { id: 'l02-n13', label: 'Requirements Validation' },
                  { id: 'l02-n14', label: 'Requirements Change Management' },
                ],
              },
            ],
          },
        ],
      },
      {
        id: '03',
        code: '03',
        title: 'Lesson 03: Systems modelling & Architectural design & Design and implementation',
        shortTitle: 'UML, Architecture & Patterns',
        groups: [
          {
            id: 'l03-g1',
            title: '1. Моделирование систем (System Modelling & UML)',
            nodes: [
              { id: 'l03-n1', label: 'Context Models (System Boundaries)' },
              { id: 'l03-n2', label: 'Interaction Models', hint: 'Use Case Diagram, Sequence Diagram' },
              { id: 'l03-n3', label: 'Structural Models', hint: 'Class Diagram: Association, Generalization, Aggregation, Composition' },
              { id: 'l03-n4', label: 'Behavioral Models', hint: 'Activity Diagram, State Machine Diagram; Data-driven vs. Event-driven' },
              { id: 'l03-n5', label: 'Model-Driven Architecture (MDA)', hint: 'CIM → PIM → PSM → Code' },
            ],
          },
          {
            id: 'l03-g2',
            title: '2. Архитектурное проектирование (Architectural Design)',
            nodes: [
              { id: 'l03-n6', label: 'Architectural Design Decisions' },
              {
                id: 'l03-n7',
                label: 'Architectural Views (4+1 View Model)',
                children: [
                  { id: 'l03-n7a', label: 'Logical View' },
                  { id: 'l03-n7b', label: 'Process View' },
                  { id: 'l03-n7c', label: 'Development View' },
                  { id: 'l03-n7d', label: 'Physical View' },
                  { id: 'l03-n7e', label: '+1 Scenarios' },
                ],
              },
              { id: 'l03-n8', label: 'Architectural Patterns', hint: 'MVC, Layered, Repository, Client-Server, Pipe and Filter' },
              { id: 'l03-n9', label: 'Application Architectures', hint: 'Transaction Processing, Information Systems, Language Processing' },
            ],
          },
          {
            id: 'l03-g3',
            title: '3. ООП-дизайн и реализация (Design & Implementation)',
            nodes: [
              { id: 'l03-n10', label: 'Object-Oriented Design using UML' },
              { id: 'l03-n11', label: 'Design Patterns (GoF)', hint: 'Creational, Structural, Behavioral' },
              { id: 'l03-n12', label: 'Implementation Issues', hint: 'Reuse, Configuration Management, Host-Target Development' },
              { id: 'l03-n13', label: 'Open-Source Development & Licensing' },
            ],
          },
        ],
      },
      {
        id: '04',
        code: '04',
        title: 'Lesson 04: Software testing & Software Evolution',
        shortTitle: 'Testing & Evolution',
        groups: [
          {
            id: 'l04-g1',
            title: '1. Тестирование ПО (Software Testing)',
            nodes: [
              { id: 'l04-n1', label: 'Verification vs. Validation (V&V)' },
              {
                id: 'l04-n2',
                label: 'Development Testing',
                children: [{ id: 'l04-n2a', label: 'Unit / Component / System Testing' }],
              },
              { id: 'l04-n3', label: 'Test-Driven Development (TDD)', hint: 'Red → Green → Refactor' },
              { id: 'l04-n4', label: 'Release Testing', hint: 'Black-box, Scenario, Performance/Load/Stress' },
              { id: 'l04-n5', label: 'User Testing', hint: 'Alpha, Beta, Acceptance' },
            ],
          },
          {
            id: 'l04-g2',
            title: '2. Эволюция ПО (Software Evolution)',
            nodes: [
              { id: 'l04-n6', label: 'Evolution Processes', hint: 'Evolution → Servicing → Phase-out' },
              { id: 'l04-n7', label: 'Legacy Systems', hint: 'Business Value vs. System Quality Matrix' },
              { id: 'l04-n8', label: 'Software Maintenance', hint: 'Fault Repairs, Environmental Adaptation, Functionality Addition' },
              { id: 'l04-n9', label: 'Reengineering vs. Refactoring & Code Smells' },
            ],
          },
        ],
      },
      {
        id: '05',
        code: '05',
        title: 'Lesson 05: Dependable systems & Advanced Software Engineering',
        shortTitle: 'Dependable & Advanced SE',
        groups: [
          {
            id: 'l05-g1',
            title: '1. Отказоустойчивые системы (Dependable Systems)',
            subgroups: [
              {
                id: 'l05-g1-1',
                title: '1.1. Свойства и метрики надёжности',
                nodes: [
                  {
                    id: 'l05-n1',
                    label: 'Dependability Properties',
                    children: [
                      { id: 'l05-n1a', label: 'Availability vs. Reliability' },
                      { id: 'l05-n1b', label: 'Safety vs. Security' },
                      { id: 'l05-n1c', label: 'Resilience' },
                    ],
                  },
                  { id: 'l05-n2', label: 'Failure Chain', hint: 'Human Error → System Fault → System Error → System Failure' },
                  { id: 'l05-n3', label: 'Reliability Metrics', hint: 'POFOD, ROCOF, MTTF, MTTR, MTBF' },
                  { id: 'l05-n4', label: 'Fault Management', hint: 'Fault Avoidance, Fault Detection, Fault Tolerance: Redundancy & Diversity' },
                  { id: 'l05-n5', label: 'Safety Case & Formal Methods' },
                ],
              },
              {
                id: 'l05-g1-2',
                title: '1.2. Кибербезопасность, живучесть и STS',
                nodes: [
                  { id: 'l05-n6', label: 'CIA Triad', hint: 'Confidentiality, Integrity, Availability' },
                  { id: 'l05-n7', label: 'Security Layers', hint: 'Infrastructure, Application, Operational' },
                  { id: 'l05-n8', label: 'Resilience Lifecycle', hint: 'Recognition → Resistance → Recovery → Reinstatement' },
                  { id: 'l05-n9', label: "Reason's Swiss Cheese Model" },
                  { id: 'l05-n10', label: 'Sociotechnical Systems (STS) Stack', hint: 'Equipment → OS → Data → Application → Business → Organization → Society' },
                ],
              },
            ],
          },
          {
            id: 'l05-g2',
            title: '2. Продвинутая инженерия ПО (Advanced SE)',
            subgroups: [
              {
                id: 'l05-g2-1',
                title: '2.1. Повторное использование и компоненты',
                nodes: [
                  { id: 'l05-n11', label: 'Software Reuse', hint: 'Not-Invented-Here Syndrome' },
                  { id: 'l05-n12', label: 'Component-Based Software Engineering (CBSE)', hint: 'Provides vs. Requires Interface' },
                ],
              },
              {
                id: 'l05-g2-2',
                title: '2.2. Распределённые системы, сервисы и Real-Time',
                nodes: [
                  { id: 'l05-n13', label: 'Distributed Software Engineering' },
                  { id: 'l05-n14', label: 'Service-Oriented Software Engineering (SOA)', hint: 'REST vs. SOAP' },
                  { id: 'l05-n15', label: 'Real-Time Software Engineering' },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'part-2',
    roman: 'II',
    title: 'Часть II. Современный разработчик с ИИ (The Modern Software Developer)',
    shortTitle: 'Разработка с ИИ',
    lessons: [
      {
        id: '06',
        code: '06',
        title: 'Lesson 06: The Internals of Coding Agents',
        shortTitle: 'Internals of Coding Agents',
        groups: [
          {
            id: 'l06-g1',
            title: '1. Архитектура языковых моделей и ограничения',
            nodes: [
              { id: 'l06-n1', label: 'Programming Paradigms', hint: 'Traditional → AI-Assisted → Vibe Coding' },
              { id: 'l06-n2', label: 'LLM Internals', hint: 'Transformer, Self-Attention, Tokens, Context Window, Autoregressive Prediction' },
              { id: 'l06-n3', label: 'LLM Training', hint: 'Pretraining → SFT → RLHF & Reasoning Models (CoT)' },
              { id: 'l06-n4', label: 'LLM Capabilities & Limitations', hint: 'Hallucinations, Context limits, Latency, Cost' },
            ],
          },
          {
            id: 'l06-g2',
            title: '2. Инжиниринг промптов, контекста и переход к агенту',
            nodes: [
              { id: 'l06-n5', label: 'Task Formulation & Context Selection' },
              { id: 'l06-n6', label: 'AI Capability Evolution', hint: 'LLM → RAG → AI Agent → MCP' },
              { id: 'l06-n7', label: 'SWE-Agent & Harness Design', hint: 'System prompt, AGENTS.md, Tools, Plan mode, Subagents, Compaction; Reason → Act → Observe' },
            ],
          },
        ],
      },
      {
        id: '07',
        code: '07',
        title: 'Lesson 07: Advanced Context Engineering',
        shortTitle: 'Context Engineering & MCP',
        groups: [
          {
            id: 'l07-g1',
            title: '1. Структура агента и цикл взаимодействия',
            nodes: [
              { id: 'l07-n1', label: '4 Pillars of AI Agents', hint: 'Brain, Hands, Nervous System, Memory' },
              { id: 'l07-n2', label: 'Agent Architecture Patterns', hint: 'ReAct, Plan-and-Execute, Single vs. Multi-Agent, HITL' },
              { id: 'l07-n3', label: 'Agent Loop', hint: 'Think → Act → Learn → Observe' },
              { id: 'l07-n4', label: 'Permissions & Checkpoints', hint: 'Allow / Ask / Block; Runtime state snapshots' },
            ],
          },
          {
            id: 'l07-g2',
            title: '2. Инструменты и протоколы',
            nodes: [
              { id: 'l07-n5', label: 'Tool Use vs. Function Calling' },
              { id: 'l07-n6', label: 'MCP (Model Context Protocol)', hint: 'MCP Host → MCP Client → MCP Server; Tools, Resources, Prompts' },
            ],
          },
        ],
      },
      {
        id: '08',
        code: '08',
        title: 'Lesson 08: Agent Skills and CLI',
        shortTitle: 'Agent Skills & CLI',
        groups: [
          {
            id: 'l08-g1',
            title: '1. Навыки агентов и работа в репозитории',
            nodes: [
              { id: 'l08-n1', label: 'Agent Skills & SKILL.md Anatomy', hint: 'YAML metadata, scripts/, references/, assets/' },
              { id: 'l08-n2', label: 'Progressive Disclosure', hint: 'Discovery → Activation → Execution' },
              { id: 'l08-n3', label: 'CLI Agents & AI-Native IDEs', hint: 'Tab-complete (Infilling), Semantic Index, Embeddings, Merkle Trees' },
              { id: 'l08-n4', label: 'RePPIT Framework', hint: 'Research → Propose → Plan → Implement → Test' },
            ],
          },
          {
            id: 'l08-g2',
            title: '2. Спецификации и интеграции',
            nodes: [
              { id: 'l08-n5', label: 'Specification-Driven Development & PRDs' },
              { id: 'l08-n6', label: 'APIs vs. MCP vs. Skills' },
            ],
          },
        ],
      },
      {
        id: '09',
        code: '09',
        title: 'Lesson 09: Customizing Your Agent and Repository',
        shortTitle: 'AGENTS.md & Hooks',
        groups: [
          {
            id: 'l09-g1',
            title: '1. Конфигурация репозитория и предохранители',
            nodes: [
              { id: 'l09-n1', label: 'Agent Behavior Files (CLAUDE.md, AGENTS.md)', hint: 'Hierarchy & Best Practices' },
              { id: 'l09-n2', label: 'Hooks', hint: 'UserPromptSubmit, PreToolUse, PostToolUse, PreCompact' },
            ],
          },
          {
            id: 'l09-g2',
            title: '2. Автономия и командная работа агентов',
            nodes: [
              { id: 'l09-n3', label: 'Plan-Implement-Test-Review Loop & Human-in-the-Loop' },
              { id: 'l09-n4', label: 'Subagents (Freelancer) vs. Agent Teams (War Room)' },
              { id: 'l09-n5', label: 'Engineer as Agent Manager Role' },
            ],
          },
        ],
      },
      {
        id: '10',
        code: '10',
        title: 'Lesson 10: Agent-Ready Codebases',
        shortTitle: 'Agent-Ready Codebases',
        groups: [
          {
            id: 'l10-g1',
            title: '1. Подготовка кодовой базы к агентам',
            nodes: [
              { id: 'l10-n1', label: 'Agent-Ready Codebase vs. Tribal Knowledge' },
              { id: 'l10-n2', label: 'Repo Readiness Levels', hint: 'Level 1 (Baseline) → Level 2 (Documented) → Level 3 (Agent-Ready)' },
              { id: 'l10-n3', label: 'The Context Pyramid', hint: 'Root AGENTS.md → Skills → Nested AGENTS.md' },
              { id: 'l10-n4', label: '5 Levels of Autonomy', hint: '00 Human-driven → 04 Outside the loop' },
            ],
          },
          {
            id: 'l10-g2',
            title: '2. Изоляция окружения и оркестрация',
            nodes: [
              { id: 'l10-n5', label: 'Terminal Safety, Scripts & Rollback Mechanisms' },
              { id: 'l10-n6', label: 'In-Editor vs. Background Agents & Goal-Driven Loops (/goal)' },
              { id: 'l10-n7', label: 'Git Worktrees' },
            ],
          },
        ],
      },
      {
        id: '11',
        code: '11',
        title: 'Lesson 11: Agentic Code Review',
        shortTitle: 'Agentic Code Review',
        groups: [
          {
            id: 'l11-g1',
            title: '1. Автоматический анализ кода и тестирование',
            nodes: [
              { id: 'l11-n1', label: 'Agentic Code Review & Hierarchy of Needs', hint: 'Mental Alignment → Correct Solution → Design Discussion → Find Bugs → Style' },
              { id: 'l11-n2', label: 'PR Vocabulary', hint: 'PR, PTAL, WIP, LGTM' },
              { id: 'l11-n3', label: 'AI-Generated Test Suites' },
            ],
          },
          {
            id: 'l11-g2',
            title: '2. Многоагентное ревью и риски',
            nodes: [
              { id: 'l11-n4', label: 'Review Maturity Stages', hint: 'Stage 0 → Stage 1 → Stage 2' },
              { id: 'l11-n5', label: 'Multi-Agent PR Review & Model Inverter', hint: 'Security, Architecture, Quality, Performance + Aggregate Judge' },
              { id: 'l11-n6', label: 'Risk-Based Approval & Feature Flags' },
              { id: 'l11-n7', label: 'Security Scanning & Dependency Risks' },
            ],
          },
        ],
      },
      {
        id: '12',
        code: '12',
        title: 'Lesson 12: Security, Debugging & Maintenance',
        shortTitle: 'Security & Maintenance',
        groups: [
          {
            id: 'l12-g1',
            title: '1. Классическая безопасность и инструменты анализа',
            nodes: [
              { id: 'l12-n1', label: '3 Security Dimensions', hint: 'Code & Artifact, Agent Runtime & Tool, Lifecycle & Governance' },
              { id: 'l12-n2', label: 'AppSec Threats', hint: 'SQLi, XSS, Broken Auth, IDOR' },
              { id: 'l12-n3', label: 'Security Testing', hint: 'SAST (White-box), DAST (Black-box), SCA (CVE), Shift-Left Security' },
            ],
          },
          {
            id: 'l12-g2',
            title: '2. Векторы атак на ИИ-агентов, защита и ограничения',
            nodes: [
              { id: 'l12-n4', label: 'AI Agent Attack Vectors', hint: 'Prompt Injection, Tool Poisoning & Rug Pulls, Tool Misuse, Memory Injection' },
              { id: 'l12-n5', label: 'Security Controls', hint: 'Sandboxed Execution, Least-Privilege Identities, Policy-as-Code, Untrusted-Content Fencing' },
              { id: 'l12-n6', label: 'LLM Security Limitations', hint: 'False Positives, Non-determinism, Context Rot' },
            ],
          },
        ],
      },
      {
        id: '13',
        code: '13',
        title: 'Lesson 13: Background Agents',
        shortTitle: 'Background Agents',
        groups: [
          {
            id: 'l13-g1',
            title: '1. Облачные фоновые агенты и песочницы',
            nodes: [
              { id: 'l13-n1', label: 'Background Agents vs. In-Editor Agents («R.I.P. Localhost»)' },
              { id: 'l13-n2', label: 'Background Agent Lifecycle', hint: 'Submit goal → Queued → Running → Waiting → Completed / Failed' },
              { id: 'l13-n3', label: '5 Layers of Cloud Agent Platform & Sandboxes', hint: 'Orchestration, LLM Backbone, Context Engine, Execution Sandbox (E2B, Vercel, Daytona, Modal, Coder), Integration Layer' },
            ],
          },
          {
            id: 'l13-g2',
            title: '2. Паттерны координации, прототипирование и мета-навыки',
            nodes: [
              { id: 'l13-n4', label: 'Multi-Agent Coordination Patterns', hint: 'Subagents, Agent Teams, Generator–Verifier, Primary Model with Smart Friend, Event-Driven Fleets' },
              { id: 'l13-n5', label: 'Meta-Skills', hint: 'Delegation, Scoping, Code/Plan Reading, Iterative Scaling' },
              { id: 'l13-n6', label: 'Full-Stack & Rapid UI/UX Prototyping' },
            ],
          },
        ],
      },
      {
        id: '14',
        code: '14',
        title: 'Lesson 14: Building an AI-Native Team',
        shortTitle: 'AI-Native Team',
        groups: [
          {
            id: 'l14-g1',
            title: '1. Эксплуатация и мониторинг',
            nodes: [
              { id: 'l14-n1', label: 'AI-Native Team' },
              { id: 'l14-n2', label: 'Deployment & Logs' },
              { id: 'l14-n3', label: 'Monitoring and Observability' },
            ],
          },
          {
            id: 'l14-g2',
            title: '2. Реагирование на инциденты',
            nodes: [
              { id: 'l14-n4', label: 'Automated Incident Response & Diagnosis' },
              { id: 'l14-n5', label: 'Triaging, Debugging & Safe Repair' },
            ],
          },
        ],
      },
      {
        id: '15',
        code: '15',
        title: 'Lesson 15: The Software Factory + The Future',
        shortTitle: 'Software Factory + Future',
        groups: [
          {
            id: 'l15-g1',
            title: '1. Фабрика ПО и новые парадигмы',
            nodes: [
              { id: 'l15-n1', label: 'The Software Factory' },
              { id: 'l15-n2', label: 'Emerging AI Coding Paradigms' },
              { id: 'l15-n3', label: 'Future of Software Development Roles' },
            ],
          },
          {
            id: 'l15-g2',
            title: '2. Тренды индустрии и системные ограничения',
            nodes: [
              { id: 'l15-n4', label: 'Industry Trends and Predictions' },
              { id: 'l15-n5', label: 'System Limitations & Individual Defense' },
            ],
          },
        ],
      },
    ],
  },
];
