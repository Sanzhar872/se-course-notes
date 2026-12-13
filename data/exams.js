// Auto-assembled from KBTU Variant 0 and full lecture slides (Lessons #01-#15)
export const EXAM_META = {
  university: 'KBTU · School of Information Technology and Engineering',
  course: 'Software Engineering — Final Exam (Lessons #01–#15)',
  pointsPerMcq: 0.4,
  mcqCount: 60,
  mcqTotalPoints: 24,
  writingCount: 16,
  writingTotalPoints: 16,
};

export const EXAM_VARIANTS = [
  {
    "id": "v0",
    "code": "Variant 0",
    "badge": "Оригинал КБТУ",
    "title": "Variant 0 — Официальный образец",
    "subtitle": "Нулевой вариант KBTU (Lessons #01–#15) · 60 тестов × 0.4 б. = 24 б. + 16 письменных",
    "mcq": [
      {
        "id": "v0-q01",
        "num": 1,
        "lessonId": "01",
        "slide": "",
        "question": "What is software engineering?",
        "options": [
          "An engineering discipline concerned with all aspects of software production, from early specification through to maintaining the system after it has gone into use",
          "A set of programming techniques concerned only with writing efficient code quickly, treating specification and validation as separate work",
          "A management method for organizing hardware manufacturing and the logistics around it, unrelated to software",
          "A testing discipline limited to finding defects in the code before a release, with no design or maintenance work"
        ],
        "correct": 0,
        "explanation": "Software Engineering охватывает все этапы создания ПО — от ранней спецификации требований до сопровождения системы после запуска."
      },
      {
        "id": "v0-q02",
        "num": 2,
        "lessonId": "01",
        "slide": "",
        "question": "Which of the following is NOT one of the four fundamental software engineering activities?",
        "options": [
          "Software specification",
          "Software development",
          "Software validation",
          "Software marketing"
        ],
        "correct": 3,
        "explanation": "Четыре фундаментальные активности SE: Specification, Development, Validation и Evolution (маркетинг сюда не входит)."
      },
      {
        "id": "v0-q03",
        "num": 3,
        "lessonId": "01",
        "slide": "",
        "question": "What is the correct order of phases in the waterfall model?",
        "options": [
          "System and software design, requirements analysis and definition, implementation and unit testing, operation and maintenance, integration and system testing of the delivered product",
          "Requirements analysis, implementation and unit testing, system and software design, operation and maintenance, integration and system testing of the release",
          "Implementation and unit testing, requirements analysis, integration and system testing, system design, operation and maintenance",
          "Requirements analysis and definition, system and software design, implementation and unit testing, integration and system testing, operation and maintenance"
        ],
        "correct": 3,
        "explanation": "Каскадная модель идёт строго последовательно: Requirements → Design → Implementation & Unit Testing → Integration & System Testing → Operation & Maintenance."
      },
      {
        "id": "v0-q04",
        "num": 4,
        "lessonId": "02",
        "slide": "",
        "question": "How do user requirements differ from system requirements?",
        "options": [
          "User requirements are precise technical specifications with implementation detail written for developers; system requirements are high-level customer wishes in natural language",
          "User requirements describe only constraints on the system; system requirements describe only the functionality it must provide",
          "There is no real difference between them; both terms name the same document written at different stages of the project",
          "User requirements are written in natural language with diagrams for customers; system requirements are more detailed descriptions written for developers"
        ],
        "correct": 3,
        "explanation": "User requirements пишутся понятным языком и диаграммами для заказчика; System requirements — детальные технические спецификации для разработчиков."
      },
      {
        "id": "v0-q05",
        "num": 5,
        "lessonId": "02",
        "slide": "",
        "question": "What are functional requirements?",
        "options": [
          "Constraints on the services or functions offered by the system, including timing constraints, development process constraints, and constraints imposed by standards",
          "Statements of the services the system should provide, how it should react to particular inputs, and how it should behave in particular situations",
          "Requirements that apply to the system as a whole rather than to individual features, such as reliability",
          "Statements written only by the customer after the system has been delivered and formally accepted by the client"
        ],
        "correct": 1,
        "explanation": "Функциональные требования (FR) описывают, какие сервисы должна предоставлять система и как она реагирует на конкретные входы."
      },
      {
        "id": "v0-q06",
        "num": 6,
        "lessonId": "02",
        "slide": "",
        "question": "Which three categories of non-functional requirements are usually distinguished?",
        "options": [
          "Product requirements, organisational requirements, and external requirements",
          "Unit requirements, integration requirements, and system requirements for the delivered software",
          "Functional requirements, interface requirements, data requirements, and security requirements",
          "Alpha requirements, beta requirements, and final acceptance requirements for the release"
        ],
        "correct": 0,
        "explanation": "NFR по Соммервиллу делятся на 3 ветки: Product, Organisational и External requirements."
      },
      {
        "id": "v0-q07",
        "num": 7,
        "lessonId": "02",
        "slide": "",
        "question": "What is requirements validation?",
        "options": [
          "The process of writing down the user and system requirements in a formal requirements document that both sides sign",
          "The process of converting the requirements automatically into executable code and into acceptance tests",
          "The process of checking that the requirements define the system that the customer really wants",
          "The process of testing the finished system in the user's own environment"
        ],
        "correct": 2,
        "explanation": "Requirements validation проверяет, что записанные требования действительно определяют ту систему, которую хочет заказчик."
      },
      {
        "id": "v0-q08",
        "num": 8,
        "lessonId": "03",
        "slide": "",
        "question": "Which five UML diagram types are the most widely used?",
        "options": [
          "Activity diagrams, use case diagrams, sequence diagrams, class diagrams, and deployment diagrams",
          "Deployment diagrams, component diagrams, object diagrams, package diagrams, and timing diagrams",
          "Activity diagrams, use case diagrams, sequence diagrams, class diagrams, and state diagrams",
          "Class diagrams, state diagrams, object diagrams, composite diagrams"
        ],
        "correct": 2,
        "explanation": "5 самых используемых UML-диаграмм: Activity, Use Case, Sequence, Class и State diagrams."
      },
      {
        "id": "v0-q09",
        "num": 9,
        "lessonId": "03",
        "slide": "",
        "question": "What do context models show?",
        "options": [
          "The operational context of a system: what lies outside the system boundaries",
          "The dynamic behavior of a system while it is executing, including the sequence of messages exchanged between objects",
          "The classes in a system and the associations between them, shown as a static structure model",
          "The internal components of a system and their relationships"
        ],
        "correct": 0,
        "explanation": "Context models определяют границы системы (system boundaries) и показывают, какие внешние системы лежат за их пределами."
      },
      {
        "id": "v0-q10",
        "num": 10,
        "lessonId": "03",
        "slide": "",
        "question": "What are sequence diagrams in UML primarily used to model?",
        "options": [
          "Only the interactions between a system and its external agents, with no modeling of how the objects inside the system exchange messages",
          "The static structure of the system: the classes it contains and the associations between them",
          "The data storage structures of the system and the way records are linked to each other",
          "The interactions between the actors and the objects in a system, and the interactions between the objects themselves"
        ],
        "correct": 3,
        "explanation": "Sequence diagrams моделируют хронологию взаимодействий между акторами и объектами, а также между самими объектами системы."
      },
      {
        "id": "v0-q11",
        "num": 11,
        "lessonId": "03",
        "slide": "",
        "question": "Which three types of abstract system model does model-driven architecture (MDA) recommend?",
        "options": [
          "A computation independent model (CIM), a platform-independent model (PIM), and platform-specific models (PSM)",
          "A computation independent model (CIM), a platform-independent model (PIM), and a unified modeling language (UML) diagram set generated for each application platform",
          "A context model, an interaction model, and a structural model of the existing system",
          "A domain model, a data model, and a deployment model for the target environment"
        ],
        "correct": 0,
        "explanation": "MDA использует три уровня моделей: CIM → PIM → PSM (из которой генерируется код)."
      },
      {
        "id": "v0-q12",
        "num": 12,
        "lessonId": "03",
        "slide": "",
        "question": "Which architectural pattern separates the system's data (Model), its presentation to the user (View), and the user interaction logic (Controller)?",
        "options": [
          "Layered architecture",
          "MVC (Model-View-Controller)",
          "Repository architecture",
          "Pipe and filter design"
        ],
        "correct": 1,
        "explanation": "Паттерн MVC разделяет приложение на Model (данные), View (отображение) и Controller (обработка действий пользователя)."
      },
      {
        "id": "v0-q13",
        "num": 13,
        "lessonId": "04",
        "slide": "",
        "question": "What is the difference between validation and verification?",
        "options": [
          "Validation asks 'Are we building the product right?'; verification asks 'Are we building the right product?' for the customer who pays for it",
          "Validation is done only by customers; verification is done only by external regulators",
          "Validation asks \"Are we building the right product?\"; verification asks \"Are we building the product right?\"",
          "Both terms name exactly the same testing activity, carried out at the end of the project"
        ],
        "correct": 2,
        "explanation": "Validation = «Тот ли продукт мы строим?» (нужен ли клиенту); Verification = «Правильно ли мы строим продукт?» (соответствие спецификации)."
      },
      {
        "id": "v0-q14",
        "num": 14,
        "lessonId": "04",
        "slide": "",
        "question": "What are the three stages of testing a commercial software system typically goes through?",
        "options": [
          "Unit testing, component testing, and system testing of the integrated components",
          "Alpha testing, beta testing, and acceptance testing by the customer",
          "Development testing, release testing, and user testing",
          "Partition testing, guideline-based testing, and scenario testing of the requirements"
        ],
        "correct": 2,
        "explanation": "Коммерческое ПО проходит 3 крупных этапа тестирования: Development testing → Release testing → User testing."
      },
      {
        "id": "v0-q15",
        "num": 15,
        "lessonId": "04",
        "slide": "",
        "question": "What is test-driven development (TDD)?",
        "options": [
          "Defect testing carried out by the programmers who developed the software, interleaved with debugging to locate and fix the problems found in the code",
          "A practice where developers write automated unit tests before writing the production code, following the Red-Green-Refactor cycle",
          "A practice where automated tests are generated from the requirements document and then run by the test team at the end of each sprint before release",
          "Testing individual program units and object classes during development, without writing the tests before the code"
        ],
        "correct": 1,
        "explanation": "В TDD сначала пишется падающий unit-тест (Red), затем минимальный код под него (Green), затем чистка (Refactor)."
      },
      {
        "id": "v0-q16",
        "num": 16,
        "lessonId": "04",
        "slide": "",
        "question": "What is release testing?",
        "options": [
          "Testing performed by the development team while components are integrated, focused on the interactions between components",
          "Testing individual program units and object classes during development, before the components are integrated",
          "Informal experimentation by potential users with a new product before it is released to the wider market",
          "A usually black-box process where a separate testing team checks that a system release meets its requirements and is good enough for use"
        ],
        "correct": 3,
        "explanation": "Release testing проводит отдельная QA-команда методом black-box, проверяя готовую сборку на соответствие требованиям перед выпуском."
      },
      {
        "id": "v0-q17",
        "num": 17,
        "lessonId": "04",
        "slide": "",
        "question": "What are the three types of user testing?",
        "options": [
          "Unit testing, component testing, and system testing of the integrated system",
          "Performance testing, scenario testing, and requirements-based testing",
          "Alpha testing, beta testing, and acceptance testing",
          "Development testing, release testing, and maintenance testing"
        ],
        "correct": 2,
        "explanation": "Три типа пользовательского тестирования: Alpha (узкая группа с разработчиками), Beta (широкая аудитория) и Acceptance (приёмка заказчиком)."
      },
      {
        "id": "v0-q18",
        "num": 18,
        "lessonId": "05a",
        "slide": "",
        "question": "What are the principal dependability properties of a software system?",
        "options": [
          "Performance, usability, portability, and reusability of the delivered components",
          "Acceptability, efficiency, maintainability, and cost of ownership over the system's life",
          "Availability, reliability, safety, and security",
          "Correctness, completeness, consistency, and clarity of the delivered code"
        ],
        "correct": 2,
        "explanation": "Четыре главных (principal) свойства Dependability: Availability, Reliability, Safety и Security (плюс Resilience)."
      },
      {
        "id": "v0-q19",
        "num": 19,
        "lessonId": "05a",
        "slide": "",
        "question": "What is the difference between availability and reliability?",
        "options": [
          "Availability is the probability that the system correctly delivers services as expected by users; reliability is the probability that the system is up and running",
          "Both terms mean the same thing in practice: the percentage of time during which the system is online and reachable from the corporate network",
          "Availability is the probability that the system is up and running and able to deliver useful services; reliability is the probability that it correctly delivers services as expected by users",
          "Availability concerns data security and access control; reliability concerns how fast the system can be repaired after a failure"
        ],
        "correct": 2,
        "explanation": "Availability — система сейчас запущена и отвечает; Reliability — она корректно выдаёт ожидаемые результаты в течение времени."
      },
      {
        "id": "v0-q20",
        "num": 20,
        "lessonId": "05a",
        "slide": "",
        "question": "What is now perhaps the largest single cause of system failures in socio-technical systems?",
        "options": [
          "Hardware failure due to worn-out or end-of-life components in the data centre",
          "Software failure due to design errors that only appear under heavy load",
          "Compiler defects in the build toolchain that silently change the generated code",
          "Operational failure: human operators making mistakes"
        ],
        "correct": 3,
        "explanation": "Operational failure (ошибки людей-операторов) — крупнейшая одиночная причина сбоев современных социотехнических систем."
      },
      {
        "id": "v0-q21",
        "num": 21,
        "lessonId": "05a",
        "slide": "",
        "question": "What is resilience as a dependability property?",
        "options": [
          "A judgment of how likely it is that the system can resist accidental or deliberate intrusions while continuing to operate exactly as users expect it to in normal everyday use",
          "A judgment of how likely the system is to cause damage to people or to its environment while it is running in normal operation",
          "The extent to which the system can be repaired and returned to service after a failure, together with the time and the cost that the repair takes",
          "A judgment of how well a system can maintain the continuity of its critical services in the presence of disruptive events such as equipment failure and cyberattacks"
        ],
        "correct": 3,
        "explanation": "Resilience (живучесть) — способность поддерживать работу критически важных сервисов даже во время кибератаки или отказа оборудования."
      },
      {
        "id": "v0-q22",
        "num": 22,
        "lessonId": "06",
        "slide": "",
        "question": "What is an LLM, actually?",
        "options": [
          "A search engine that retrieves answers from indexed web pages",
          "A rule-based expert system with a hand-written knowledge base",
          "A symbolic reasoning engine based on formal logic and inference rules",
          "An autoregressive model for next-token prediction"
        ],
        "correct": 3,
        "explanation": "LLM — это авторегрессионная нейросеть, предсказывающая статистически наиболее вероятный следующий токен."
      },
      {
        "id": "v0-q23",
        "num": 23,
        "lessonId": "06",
        "slide": "",
        "question": "What is the correct order of the LLM training stages?",
        "options": [
          "Self-supervised pretraining, then supervised finetuning, then preference tuning",
          "Preference tuning, then self-supervised pretraining, then supervised finetuning of the base model",
          "Supervised finetuning, then preference tuning, then pretraining",
          "Self-supervised pretraining, then deployment, then supervised finetuning of the deployed model"
        ],
        "correct": 0,
        "explanation": "Порядок обучения LLM: 1) Self-supervised pretraining → 2) Supervised fine-tuning (SFT) → 3) Preference tuning (RLHF)."
      },
      {
        "id": "v0-q24",
        "num": 24,
        "lessonId": "06",
        "slide": "",
        "question": "Which of the following is NOT a limitation of LLMs?",
        "options": [
          "Hallucinations, such as inventing APIs that do not exist",
          "Latency and cost per request at scale",
          "Context window limits on the prompt size",
          "Inability to understand code"
        ],
        "correct": 3,
        "explanation": "LLM отлично понимают и генерируют код; их реальные ограничения — галлюцинации, задержки, стоимость и размер контекстного окна."
      },
      {
        "id": "v0-q25",
        "num": 25,
        "lessonId": "07",
        "slide": "",
        "question": "What is an agent loop?",
        "options": [
          "A single request-response exchange in which the LLM answers the user's prompt directly from its training data without invoking any tools",
          "A loop in the build system that compiles the code the agent generates and reruns the build until it passes without errors",
          "A training loop used to finetune the language model on the team's own codebase and commit history",
          "The continuous, iterative execution cycle that allows an autonomous AI agent to solve multi-step problems instead of giving a single-shot response"
        ],
        "correct": 3,
        "explanation": "Agent loop — итеративный цикл (Think → Act → Observe), позволяющий агенту решать многошаговые задачи вместо одного ответа."
      },
      {
        "id": "v0-q26",
        "num": 26,
        "lessonId": "07",
        "slide": "",
        "question": "What is the ReAct (Reason and Acting) architecture pattern?",
        "options": [
          "An iterative loop where the agent observes the environment, reasons about the next step, invokes a tool, and adapts based on the result",
          "Splitting a complex goal into a full sequence of sub-tasks upfront and then executing the tools, reducing redundant re-planning across the run",
          "Requiring human approval before the agent executes any high-risk action, with configurable intervention thresholds for each tool the agent can call",
          "A central coordinator that delegates work to specialized domain sub-agents, such as code generation and schema validation"
        ],
        "correct": 0,
        "explanation": "ReAct чередует рассуждение (Reason), вызов инструмента (Act) и наблюдение результата (Observe) на каждом шаге."
      },
      {
        "id": "v0-q27",
        "num": 27,
        "lessonId": "07",
        "slide": "",
        "question": "What does the Human-in-the-Loop (HITL) pattern do?",
        "options": [
          "Removing humans entirely from the workflow so that the agent can execute high-risk actions at maximum speed",
          "Implements safety checks, approval gates, and intervention thresholds before the agent executes high-risk actions",
          "Training humans to write better prompts so that the agent needs fewer corrections",
          "Routing requests between multiple LLM providers to reduce cost and avoid rate limits"
        ],
        "correct": 1,
        "explanation": "HITL вводит обязательные точки согласования и проверки человеком перед выполнением рискованных действий агента."
      },
      {
        "id": "v0-q28",
        "num": 28,
        "lessonId": "07",
        "slide": "",
        "question": "What is MCP?",
        "options": [
          "Model Control Program: a proprietary compiler maintained by a single model vendor that translates natural-language prompts into agent instructions",
          "Multi-Client Protocol: a chat standard shared by coding IDEs so that they can display the same conversation to several developers",
          "Model Context Protocol: an open-source, standardized framework that bridges LLMs and external data sources, tools, and enterprise systems (the \"USB-C\" for AI)",
          "A proprietary API belonging to a single model vendor that other tools are not allowed to implement or extend"
        ],
        "correct": 2,
        "explanation": "MCP (Model Context Protocol) — открытый стандарт («USB-C для ИИ»), соединяющий LLM с внешними инструментами и данными."
      },
      {
        "id": "v0-q29",
        "num": 29,
        "lessonId": "08",
        "slide": "",
        "question": "What are Agent Skills?",
        "options": [
          "A proprietary plugin format owned by a single IDE vendor that adds saved prompts, snippets, and templates to that editor's built-in AI assistant panel and to its chat sidebar",
          "A protocol that connects agents to live external data sources and enterprise systems through a standardized server interface and a shared authentication layer",
          "An open standard for packaging reusable workflows, domain expertise, and new capabilities into portable folders that any AI agent can discover and use",
          "Saved snapshots of an agent's runtime state that let it resume a task after an interruption without losing the work it had already done or repeating its tool calls"
        ],
        "correct": 2,
        "explanation": "Agent Skills — открытый стандарт упаковки повторяемых рабочих процессов и экспертизы в переносимые папки с SKILL.md."
      },
      {
        "id": "v0-q30",
        "num": 30,
        "lessonId": "08",
        "slide": "",
        "question": "How does the three-tier progressive disclosure model of Agent Skills work?",
        "options": [
          "The entire skill folder, including scripts and reference files, loads into the context window at startup",
          "The skill loads only when the user manually pastes it into the chat, and reference files are never loaded at all",
          "Skills are compiled into binaries so that they take fewer tokens at runtime and start faster than plain markdown",
          "Only the name and description load at startup; the full SKILL.md loads when the skill is triggered; reference files load only when needed during execution"
        ],
        "correct": 3,
        "explanation": "3 уровня Progressive Disclosure: Discovery (name + description) → Activation (полный SKILL.md) → Execution (references/ и scripts/ по мере нужды)."
      },
      {
        "id": "v0-q31",
        "num": 31,
        "lessonId": "08",
        "slide": "",
        "question": "How do Agent Skills and MCP relate to each other?",
        "options": [
          "Skills connect the agent to external tools and live data, while MCP supplies the procedural instructions for using those tools",
          "MCP gives the agent access to external tools and data; skills teach the agent what to do with those tools and data",
          "They are two names for the same open standard, one used by IDE vendors and the other used by model providers in their own products",
          "Skills replace the LLM entirely, and MCP replaces all of the agent's tools and data sources"
        ],
        "correct": 1,
        "explanation": "Аналогия «Кухня»: MCP — это приборы и продукты (доступ к инструментам и данным), а Skills — рецепты (как их правильно применять)."
      },
      {
        "id": "v0-q32",
        "num": 32,
        "lessonId": "08",
        "slide": "",
        "question": "What is a standard Agent Skill folder made of?",
        "options": [
          "A single plain-text file named prompt.txt containing one saved prompt, plus an optional binary manifest that the agent compiles at startup",
          "A SKILL.md file (YAML frontmatter plus markdown instructions) with optional scripts/, references/, and assets/ directories",
          "A compiled binary plus a configuration file that tells the agent which commands it may run",
          "Only a JSON manifest describing the agent's tools, permissions, and model settings, with no instruction file of its own to load"
        ],
        "correct": 1,
        "explanation": "Папка Skill обязательно содержит SKILL.md (YAML frontmatter + Markdown) и опционально scripts/, references/, assets/."
      },
      {
        "id": "v0-q33",
        "num": 33,
        "lessonId": "09",
        "slide": "",
        "question": "Why do projects use agent behavior files such as CLAUDE.md and AGENTS.md?",
        "options": [
          "They store checkpoints of the agent's runtime state so that the agent can resume a previous session with its earlier context restored",
          "AI models are stateless and start every session with zero context, so the file gives the agent persistent project rules and context from the first prompt",
          "They configure request routing, rate limits, and fallback providers in the LLM gateway so that every agent uses the cheapest available model for each kind of request it receives",
          "They log the agent's past conversations so that the team can bill each project for the tokens it used and audit what was asked"
        ],
        "correct": 1,
        "explanation": "LLM не хранят память между сессиями (stateless), поэтому CLAUDE.md / AGENTS.md задают постоянные правила проекта с первого промпта."
      },
      {
        "id": "v0-q34",
        "num": 34,
        "lessonId": "09",
        "slide": "",
        "question": "How is AGENTS.md best described?",
        "options": [
          "A README file written for machines instead of humans: a single, unified standard that multiple AI tools can read",
          "A license file that must be added to a repository before its code can legally be open-sourced or reused by AI coding tools",
          "A configuration file that lists the human contributors to the project and the reviewers who must approve each pull request",
          "A binary index that speeds up repository search for the agent, rebuilt whenever a file in the repository changes or a new file is added"
        ],
        "correct": 0,
        "explanation": "AGENTS.md — открытый стандарт «README для машин», понятный разным ИИ-инструментам (Cursor, Claude Code, Codex, Gemini CLI и др.)."
      },
      {
        "id": "v0-q35",
        "num": 35,
        "lessonId": "09",
        "slide": "",
        "question": "What are hooks in agentic AI?",
        "options": [
          "Deterministic scripts or callbacks that automatically execute at predefined points in the agent's lifecycle, acting as unskippable, hardcoded guards",
          "Probabilistic model calls that the LLM generates for itself at runtime, which may be skipped whenever the model judges that a step is unnecessary or redundant for the task",
          "Prompts that the agent writes for itself at runtime to remind itself of the next step in the plan, which it may rewrite, shorten, or skip at will whenever it prefers",
          "Git commands that commit and push the agent's changes to the remote branch after every file it edits"
        ],
        "correct": 0,
        "explanation": "Hooks — это детерминированные скрипты на событиях цикла агента, которые работают как жёсткие предохранители и не могут быть пропущены LLM."
      },
      {
        "id": "v0-q36",
        "num": 36,
        "lessonId": "09",
        "slide": "",
        "question": "Which is a recommended practice for AGENTS.md?",
        "options": [
          "Include as many concrete code snippets as possible, because exact examples age better than prose and keep the agent closer to the codebase",
          "Keep it under about 300 lines, use nested configuration files for large repos, and avoid code snippets that become outdated quickly",
          "Write it in YAML instead of markdown, and keep every rule in a single file longer than 1000 lines so that no rule is ever missed by the agent when it starts a task",
          "Keep it under about 50 lines and remove any reference to the repository's build and test commands"
        ],
        "correct": 1,
        "explanation": "Хороший AGENTS.md — компактный (< 300 строк), с вложенными файлами для поддиректорий и без быстро устаревающих сниппетов кода."
      },
      {
        "id": "v0-q37",
        "num": 37,
        "lessonId": "10",
        "slide": "",
        "question": "What is an agent-ready codebase?",
        "options": [
          "A software project structured and documented so that an autonomous AI coding agent can safely navigate, modify, test, and verify code without human hand-holding",
          "A repository deliberately kept free of tests, linters, and extra documentation so that an AI coding agent can navigate and edit it at maximum speed",
          "A codebase written entirely by AI agents, without any human involvement in its design, review, or testing",
          "A codebase that can be read only by the senior developers who already know its history and its conventions"
        ],
        "correct": 0,
        "explanation": "Agent-ready codebase позволяет автономному агенту безопасно ориентироваться, править код, запускать тесты и проверять результат самостоятельно."
      },
      {
        "id": "v0-q38",
        "num": 38,
        "lessonId": "10",
        "slide": "",
        "question": "What is tribal knowledge?",
        "options": [
          "The public documentation of a framework that everyone on the team has read at least once but quietly ignores in their daily practice",
          "Knowledge that has been written down in the AGENTS.md file and is automatically shared with every agent and developer who joins the repository",
          "Unwritten information, shortcuts, or procedures known by people within a team but never officially documented or widely shared",
          "Knowledge that only AI agents possess after they have been trained on the team's private repositories, documents, and internal wikis"
        ],
        "correct": 2,
        "explanation": "Tribal knowledge — неписаные знания и процедуры в головах команды, не зафиксированные в документации и ломающие агентов."
      },
      {
        "id": "v0-q39",
        "num": 39,
        "lessonId": "10",
        "slide": "",
        "question": "What breaks agents first in an AI-assisted codebase?",
        "options": [
          "Too many linters and formatting rules configured in the repository, which slow the agent down",
          "Too much documentation in the project, which fills the context window with irrelevant text",
          "No tests: the agent cannot verify correctness",
          "A fully pinned dependency list that prevents the agent from upgrading any package"
        ],
        "correct": 2,
        "explanation": "Отсутствие тестов первым ломает агентов: без автотестов агент не имеет петли обратной связи и не может проверить корректность своих правок."
      },
      {
        "id": "v0-q40",
        "num": 40,
        "lessonId": "11",
        "slide": "",
        "question": "What is agentic code review?",
        "options": [
          "A static analysis pass where a rule-bound tool checks the pull request diff for surface-level syntax problems and known anti-patterns, without reading any other files in the repository",
          "A human-only approval gate on every pull request, with no automated analysis involved at any stage of the process",
          "A manual review of a static patch in isolation from the rest of the repository, from its tests, and from its own history",
          "An autonomous AI-driven review where agents plan the review, inspect files beyond the direct diff, run validation checks, and post structured feedback on a pull request"
        ],
        "correct": 3,
        "explanation": "Agentic code review выходит за рамки diff: агент исследует связанные файлы репозитория, запускает проверки и даёт структурированный отчёт."
      },
      {
        "id": "v0-q41",
        "num": 41,
        "lessonId": "11",
        "slide": "",
        "question": "What error detection rate does code review achieve compared with different testing modes?",
        "options": [
          "25-45% for code review, compared to 55-60% for testing in the same study",
          "55-60% for code review, compared to 25-45% for testing",
          "90% for code review, compared with 14% for testing",
          "100% for code review, compared to 0% for testing"
        ],
        "correct": 1,
        "explanation": "По данным лекции 11, code review находит 55–60% дефектов против 25–45% у отдельных видов тестирования."
      },
      {
        "id": "v0-q42",
        "num": 42,
        "lessonId": "11",
        "slide": "",
        "question": "How does agentic code review differ from traditional linters and static analysis tools?",
        "options": [
          "It reviews only the changed lines in the pull request diff against a fixed set of rules, without opening related files or running the project's own tools",
          "It uses reason-and-act loops to open related files, trace data flows, cross-reference team policies, and run tools, instead of checking surface-level syntax against fixed rules",
          "It checks only surface-level syntax and style, much faster than a linter because it does not need to parse the code or open any other files in the repository",
          "It replaces human judgment completely on all changes, including security, personal data, and architecture decisions"
        ],
        "correct": 1,
        "explanation": "В отличие от линтеров с жёсткими правилами, агентское ревью использует цикл ReAct, отслеживает потоки данных и сверяется с политиками команды."
      },
      {
        "id": "v0-q43",
        "num": 43,
        "lessonId": "11",
        "slide": "",
        "question": "How should agentic code review relate to human judgment?",
        "options": [
          "It should fully replace human reviewers on all changes in the repository, because AI findings are always correct and human approval only slows the merge",
          "Humans should re-check every line the AI has already reviewed before any change is merged, because the AI may miss context",
          "It should support, not replace, human judgment: a human approves important fixes, especially for security, architecture, personal data, or production systems",
          "Human judgment is only needed for code style comments and formatting decisions, which the AI cannot judge"
        ],
        "correct": 2,
        "explanation": "ИИ-ревью усиливает, а не заменяет человека: критичные решения (безопасность, архитектура, персональные данные, прод) утверждает инженер."
      },
      {
        "id": "v0-q44",
        "num": 44,
        "lessonId": "12",
        "slide": "",
        "question": "What does security mean in the age of coding agents?",
        "options": [
          "Only checking the produced code for static flaws after the build, leaving the agent's runtime behavior outside the security model",
          "Only limiting which files and folders the agent is allowed to read while it works inside the repository",
          "Governing both the code an AI agent writes and the runtime actions the agent takes across the software delivery lifecycle",
          "Only encrypting the prompts that are sent to the model provider, with no checks on the code"
        ],
        "correct": 2,
        "explanation": "Современная безопасность охватывает и сам сгенерированный код (Code Security), и действия агента в рантайме по всему жизненному циклу."
      },
      {
        "id": "v0-q45",
        "num": 45,
        "lessonId": "12",
        "slide": "",
        "question": "What is SAST (Static Application Security Testing)?",
        "options": [
          "A black-box technique that mimics the actions of real-world hackers against a running system, using input fuzzing to uncover vulnerabilities",
          "A white-box technique that analyzes source code and binaries early in the software development life cycle",
          "An analysis of open-source packages and their transitive dependencies against a database of known vulnerabilities",
          "A manual code review performed by the security team before each release, using a checklist of known weaknesses"
        ],
        "correct": 1,
        "explanation": "SAST — метод white-box, анализирующий исходники и бинарники без запуска приложения на ранних этапах SDLC."
      },
      {
        "id": "v0-q46",
        "num": 46,
        "lessonId": "12",
        "slide": "",
        "question": "What is DAST (Dynamic Application Security Testing)?",
        "options": [
          "A white-box technique that analyzes binaries and source code early in the life cycle using pattern matching",
          "A scan of package metadata and transitive dependencies against a database of known vulnerabilities",
          "A black-box technique that mimics the actions of real-world hackers to uncover vulnerabilities, for example through input fuzzing",
          "A review of the system's architecture diagrams by the security team before implementation starts"
        ],
        "correct": 2,
        "explanation": "DAST — метод black-box, имитирующий атаки реальных злоумышленников (например, фаззинг входов) на работающий сервис."
      },
      {
        "id": "v0-q47",
        "num": 47,
        "lessonId": "12",
        "slide": "",
        "question": "What is prompt injection?",
        "options": [
          "A method of inserting hidden test cases into agent-generated code so that the code deviates from its expected behavior",
          "A technique for making prompts shorter so that fewer tokens are billed to the team",
          "A technique for faster model finetuning on a small set of examples collected from the team's own prompts and reviews",
          "Hidden or misleading instructions given to a generative AI system to make it deviate from its intended behavior"
        ],
        "correct": 3,
        "explanation": "Prompt injection — скрытые или вводящие в заблуждение инструкции во входных данных, заставляющие ИИ отклониться от исходной задачи."
      },
      {
        "id": "v0-q48",
        "num": 48,
        "lessonId": "13",
        "slide": "",
        "question": "What is a background agent?",
        "options": [
          "An in-editor assistant that completes code inline inside your open IDE while you work, applying its changes directly to the active workspace files on your own local machine as you type",
          "A chat assistant that answers questions about the codebase from its training data and from files you paste into the conversation, without running any tools of its own and without leaving the conversation when the window closes",
          "An agent that only runs while you watch and steer it turn by turn in an open session, stopping when you close the editor",
          "An AI agent that executes multi-step tasks asynchronously outside a live interactive session, typically on remote cloud infrastructure, and returns a finished result for review"
        ],
        "correct": 3,
        "explanation": "Background agent работает асинхронно вне живой сессии (обычно в облачной песочнице) и возвращает готовый результат на ревью."
      },
      {
        "id": "v0-q49",
        "num": 49,
        "lessonId": "13",
        "slide": "",
        "question": "How do background coding agents differ from in-editor assistants?",
        "options": [
          "They require active supervision and real-time steering, running locally on your machine and using your own CPU, memory, and open ports at all times",
          "They run in a remote sandboxed cloud VM asynchronously and deliver a dedicated git branch, commit evidence, or a reviewable pull request",
          "They apply their changes directly to the files in your active workspace, so you see every edit appear in the editor as it is made and can undo it",
          "They run only on your local CPU and memory, with no access to remote infrastructure or cloud services"
        ],
        "correct": 1,
        "explanation": "Фоновые агенты изолированы в облачных VM и отдают отдельную ветку или Pull Request с доказательствами проверок."
      },
      {
        "id": "v0-q50",
        "num": 50,
        "lessonId": "13",
        "slide": "",
        "question": "Which of these can trigger a background agent run?",
        "options": [
          "Only a manual command typed into the IDE at the start of an interactive session on your own machine",
          "Only a direct phone call or email from the engineering manager, followed by manual approval in the ticket system",
          "A pull request, a Slack thread, a Linear ticket, a webhook, or a schedule",
          "Only a scheduled daily meeting in which the team agrees which tasks the agents may pick up that day"
        ],
        "correct": 2,
        "explanation": "Запуск фонового агента может быть вызван PR, тредом в Slack, тикетом Linear, вебхуком или расписанием (cron)."
      },
      {
        "id": "v0-q51",
        "num": 51,
        "lessonId": "13",
        "slide": "",
        "question": "What operating model do background agents enable?",
        "options": [
          "Agents respond to events autonomously: when a CVE is published, agents scan repos and open a PR, moving toward a software factory",
          "A model where humans initiate every task and approve each step, keeping agents strictly inside the interactive session",
          "A model where agents only propose suggestions in the editor and a developer must copy each suggestion into the file by hand before it can be tested",
          "A model where all code must be reviewed line by line by a human before any agent may start work"
        ],
        "correct": 0,
        "explanation": "Event-driven автономные флоты реагируют на события (например, публикация CVE → скан репо → PR с патчем), приближаясь к Software Factory."
      },
      {
        "id": "v0-q52",
        "num": 52,
        "lessonId": "14",
        "slide": "",
        "question": "What is an LLM gateway?",
        "options": [
          "A centralized proxy and control layer that sits between your software applications and LLM providers like OpenAI, Anthropic, and Google",
          "A plugin inside the IDE that autocompletes code by calling the LLM directly, without any routing or budget enforcement",
          "A VPN that encrypts the traffic between the developers' laptops and the model provider, with no other function",
          "A database that stores all of the company's source code and documents so that the agents can search them"
        ],
        "correct": 0,
        "explanation": "LLM gateway — централизованный прокси и слой контроля между приложениями компании и провайдерами LLM (OpenAI, Anthropic, Google)."
      },
      {
        "id": "v0-q53",
        "num": 53,
        "lessonId": "14",
        "slide": "",
        "question": "Which capabilities does an LLM gateway provide?",
        "options": [
          "API caching, observability, robustness (fallbacks, routing, rate limiting), and governance (user control, PII leakage, request filtering)",
          "Model training, finetuning, and data labeling, so that the team can build and run its own language models instead of paying external providers",
          "Version control, issue tracking, and code review for every repository in the organization, hosted on an internal server",
          "Laptops, cloud accounts, and office space for each developer on the team, provided by the IT department"
        ],
        "correct": 0,
        "explanation": "LLM gateway обеспечивает кэширование, наблюдаемость, отказоустойчивость (fallback, routing, rate limiting) и управление доступом/защитой от утечки PII."
      },
      {
        "id": "v0-q54",
        "num": 54,
        "lessonId": "14",
        "slide": "",
        "question": "What are the three core components of AI-native team infrastructure?",
        "options": [
          "LLM gateway, MCP portal, and an org-wide knowledge base",
          "An IDE with built-in AI autocomplete, a shared Git server, and a corporate VPN for remote access",
          "A Git server, a CI pipeline, an issue tracker, and a wiki for design notes",
          "Laptops, cloud accounts, office space, and a meeting room budget"
        ],
        "correct": 0,
        "explanation": "Три опоры инфраструктуры AI-native команды: LLM gateway, MCP portal и общеорганизационная база знаний (org-wide knowledge base)."
      },
      {
        "id": "v0-q55",
        "num": 55,
        "lessonId": "14",
        "slide": "",
        "question": "Why do teams need AI-native infrastructure?",
        "options": [
          "Because AI coding tools are already well coordinated across every role, LLM usage is essentially free, and agents work best with completely unrestricted access to every system in the company",
          "Unmanaged token spend becomes a real infrastructure cost, agents need governed access to models and tools, and teams need metrics showing AI spend turns into real output",
          "Because AI coding tools are already coordinated across all roles, so no additional infrastructure or governance work is needed",
          "Because LLM usage is free at the scale the company uses it, so no cost management or budget control is ever needed"
        ],
        "correct": 1,
        "explanation": "Без инфраструктуры расходы на токены выходят из-под контроля, доступ агентов не управляем и невозможно измерить реальную отдачу."
      },
      {
        "id": "v0-q56",
        "num": 56,
        "lessonId": "15",
        "slide": "",
        "question": "What is a software factory?",
        "options": [
          "An outsourcing company in which a large team of developers writes the code manually in their offices, working from a fixed specification document handed to them by the client",
          "A fleet of cloud-based background agents that take work from wherever it originates (an issue, a Slack thread, a Sentry alert, a cron schedule), do it in an isolated sandbox, and return a pull request",
          "A fleet of chatbots that answer developers' questions about the codebase from a shared knowledge base, without ever changing any files in the repository",
          "A factory that builds and ships the physical computers and servers on which the company's software runs, with no software development involved"
        ],
        "correct": 1,
        "explanation": "Software Factory — флот облачных фоновых агентов, принимающих задачи из разных триггеров, выполняющих их в песочницах и возвращающих PR."
      },
      {
        "id": "v0-q57",
        "num": 57,
        "lessonId": "15",
        "slide": "",
        "question": "What is the feedback loop in a software factory?",
        "options": [
          "When a defect gets through, the system captures why and turns it into a doc, a skill, a lint rule, or a tool, so the defect rate falls over time",
          "A process where every defect that reaches production is fixed silently by a human developer before anyone investigates why",
          "A process where defects are silently ignored so that the factory keeps shipping at the same speed without any investigation of the root cause at all",
          "A list of open defects that nobody reads, kept only so that the team can show it to an auditor"
        ],
        "correct": 0,
        "explanation": "Каждая проскочившая ошибка превращается в новое правило (документацию, Skill, правило линтера или инструмент), снижая число дефектов в будущем."
      },
      {
        "id": "v0-q58",
        "num": 58,
        "lessonId": "15",
        "slide": "",
        "question": "Which metrics are used for a software factory?",
        "options": [
          "Cost per PR, cycle time, human touches per PR, and share of merged PRs that went through the factory (not lines of code or tokens)",
          "Lines of code written and number of tokens generated, because raw volume is the most direct measure of productivity",
          "Number of agents running and the number of hours each of them runs per day, averaged over the month",
          "Lines of code per engineer per week, compared with the historical average for the same team"
        ],
        "correct": 0,
        "explanation": "Метрики Software Factory: стоимость PR, время цикла, количество касаний человеком на PR и доля смерженных PR от фабрики (не строки кода)."
      },
      {
        "id": "v0-q59",
        "num": 59,
        "lessonId": "15",
        "slide": "",
        "question": "What do humans do in a software factory?",
        "options": [
          "Writing every line of code themselves, treating the factory only as a spell-checker and formatter for their own manual work",
          "Approving every single action the agent takes in real time, before each tool call it wants to make is allowed to run",
          "Leaving the company once the factory is running and letting the agents maintain the product",
          "Move from execution toward intent, judgment, governance, and system design, and stay accountable for what ships"
        ],
        "correct": 3,
        "explanation": "Люди переходят от ручного исполнения к формулированию намерений, суждению, governance, архитектуре и сохраняют ответственность за релиз."
      },
      {
        "id": "v0-q60",
        "num": 60,
        "lessonId": "15",
        "slide": "",
        "question": "How is review handled in a software factory?",
        "options": [
          "Humans review every pull request line by line, regardless of its risk, because agents cannot be trusted",
          "Review is routed by risk: humans own security, data, and payments, and risk tiers decide what still needs human review",
          "Every change ships to production with no review at all, because the agents already ran the tests, the linters, and the security scan",
          "An AI judge replaces all human accountability and signs off on every change that reaches the repository, with no human in the loop"
        ],
        "correct": 1,
        "explanation": "Ревью маршрутизируется по уровню риска: критичные зоны (безопасность, данные, платежи) закрепляются за людьми."
      }
    ],
    "writing": [
      {
        "id": "v0-w01",
        "num": 1,
        "lessonId": "01",
        "slide": "",
        "question": "Explain the waterfall process model. Why can it be problematic for large software projects?",
        "modelAnswer": "The waterfall model executes phases sequentially (requirements, design, implementation/unit testing, integration/system testing, operation/maintenance), requiring sign-off before moving to the next phase. It is problematic for large projects because requirements inevitably change during development, and revisiting earlier phases is expensive and rigid."
      },
      {
        "id": "v0-w02",
        "num": 2,
        "lessonId": "01",
        "slide": "",
        "question": "Name the four fundamental software engineering activities and briefly say what happens in each.",
        "modelAnswer": "1) Software Specification: defining what the system must do and its constraints. 2) Software Development: designing and implementing the software. 3) Software Validation: checking that the software meets customer needs. 4) Software Evolution: modifying the system after release to meet changing business and market demands."
      },
      {
        "id": "v0-w03",
        "num": 3,
        "lessonId": "02",
        "slide": "",
        "question": "What is a user story in agile development? Give one example.",
        "modelAnswer": "A user story is a concise, user-centered description of a software requirement written in the template 'As a [role], I want [action], so that [benefit]'. Example: 'As a shopper, I want to filter products by price so that I can find affordable options faster.'"
      },
      {
        "id": "v0-w04",
        "num": 4,
        "lessonId": "03",
        "slide": "",
        "question": "What is the UML used for in software engineering? Name two UML diagram types and what each shows.",
        "modelAnswer": "UML (Unified Modeling Language) is a standard graphical language for visualizing, specifying, and documenting software systems. Examples: Class diagrams show static system structure (classes, attributes, methods, relationships); Sequence diagrams show chronological message exchanges between actors and objects."
      },
      {
        "id": "v0-w05",
        "num": 5,
        "lessonId": "04",
        "slide": "",
        "question": "Explain test-driven development (TDD) and name its three-step cycle.",
        "modelAnswer": "TDD is an engineering practice where developers write automated unit tests before writing production code, guiding clean design and continuous verification. Its three-step cycle is Red (write a failing test) -> Green (write minimal code to pass) -> Refactor (clean up code while keeping tests green)."
      },
      {
        "id": "v0-w06",
        "num": 6,
        "lessonId": "05a",
        "slide": "",
        "question": "Define availability and explain how it differs from reliability.",
        "modelAnswer": "Availability is the probability that a system is up, running, and able to deliver useful services at a given moment (Uptime / (Uptime + Downtime)). Reliability is the probability of failure-free, correct operation over a specified period—a server can be available (responding fast) yet unreliable (returning wrong data)."
      },
      {
        "id": "v0-w07",
        "num": 7,
        "lessonId": "06",
        "slide": "",
        "question": "What does it mean that a large language model is an autoregressive model trained for next-token prediction?",
        "modelAnswer": "It means the model generates output sequentially one token at a time by predicting the probability distribution of the next token conditioned on all preceding tokens P(x_t | x_1, ..., x_{t-1}), rather than retrieving fixed answers or applying hand-written logic rules."
      },
      {
        "id": "v0-w08",
        "num": 8,
        "lessonId": "07",
        "slide": "",
        "question": "What problem does the Model Context Protocol (MCP) solve, and how?",
        "modelAnswer": "MCP solves the M x N integration problem where every AI client needed custom connectors for every external tool or data source. It acts as an open standard ('USB-C for AI') using Host, Client (1:1), and Server components over JSON-RPC, reducing complexity to M + N."
      },
      {
        "id": "v0-w09",
        "num": 9,
        "lessonId": "08",
        "slide": "",
        "question": "What is an Agent Skill, and what does its one required file contain?",
        "modelAnswer": "An Agent Skill is an open standard for packaging reusable workflows and domain expertise into a portable folder any AI agent can discover and execute. Its single required file, SKILL.md, contains YAML frontmatter (name and description for discovery/triggering) plus step-by-step Markdown instructions."
      },
      {
        "id": "v0-w10",
        "num": 10,
        "lessonId": "09",
        "slide": "",
        "question": "What are hooks in an AI agent system, and why are they used instead of trusting the model's judgment?",
        "modelAnswer": "Hooks are deterministic scripts or callbacks triggered automatically at fixed agent lifecycle points (e.g., PreToolUse, PostToolUse). They are used because LLMs are probabilistic and may ignore prompt instructions, whereas hooks act as unskippable, hardcoded safety and quality guards."
      },
      {
        "id": "v0-w11",
        "num": 11,
        "lessonId": "10",
        "slide": "",
        "question": "What is tribal knowledge, why is it a risk, and how does an agent-ready repository help?",
        "modelAnswer": "Tribal knowledge is undocumented team know-how, shortcuts, and setup quirks kept only in people's heads. It is a risk because AI agents cannot ask colleagues and will fail or hallucinate. An agent-ready repository encodes this explicitly via AGENTS.md, .env.example, linters, CI, and automated tests."
      },
      {
        "id": "v0-w12",
        "num": 12,
        "lessonId": "11",
        "slide": "",
        "question": "How does agentic code review go beyond simply showing a diff to an AI?",
        "modelAnswer": "Agentic code review uses autonomous reason-and-act loops to inspect related files across the repository, trace data flows, cross-reference team policies, run tests/tools, and synthesize structured, risk-aware feedback rather than only scanning isolated changed lines."
      },
      {
        "id": "v0-w13",
        "num": 13,
        "lessonId": "12",
        "slide": "",
        "question": "What is prompt injection, and why is it especially dangerous for AI agents?",
        "modelAnswer": "Prompt injection hides malicious instructions inside untrusted external text (issues, logs, READMEs) to hijack an AI model's behavior. It is especially dangerous for agents because agents hold real tools—terminal access, file edits, Git, and APIs—so hijacking turns text into unauthorized real-world actions."
      },
      {
        "id": "v0-w14",
        "num": 14,
        "lessonId": "13",
        "slide": "",
        "question": "What is a background coding agent, and what kind of result does it typically return?",
        "modelAnswer": "A background coding agent runs asynchronously outside a live IDE session inside an isolated remote cloud sandbox/VM. It typically returns a dedicated git branch, test/verification evidence, or a reviewable Pull Request."
      },
      {
        "id": "v0-w15",
        "num": 15,
        "lessonId": "14",
        "slide": "",
        "question": "What is an LLM gateway and what benefits does it provide?",
        "modelAnswer": "An LLM gateway is a centralized proxy and control layer between company applications/agents and LLM providers. It provides API caching, observability, robustness (routing, fallbacks, rate limiting), and governance (budget controls, PII leakage prevention, request filtering)."
      },
      {
        "id": "v0-w16",
        "num": 16,
        "lessonId": "15",
        "slide": "",
        "question": "What is meant by 'software taste' and why does it matter?",
        "modelAnswer": "'Software taste' is an engineer's cultivated judgment about simplicity, architectural coherence, maintainability, and user experience. In the AI era, when agents can generate vast amounts of plausible code cheaply, taste matters because humans must decide what is worth building and reject bloated or fragile designs."
      }
    ]
  },
  {
    "id": "v1",
    "code": "Variant 1",
    "badge": "Новый вариант",
    "title": "Variant 1 — Экзаменационный вариант I",
    "subtitle": "Составлен по полным слайдам лекций #01–#15 · 60 тестов × 0.4 б. = 24 б. + 16 письменных",
    "mcq": [
      {
        "id": "v1-q01",
        "num": 1,
        "lessonId": "01",
        "slide": "L01 · Slide 70",
        "question": "According to Lesson 01, which statement accurately describes software costs in long-lived computer systems?",
        "options": [
          "Hardware acquisition costs consistently exceed software costs throughout a system's lifecycle.",
          "Initial development costs are typically several times higher than ongoing maintenance costs.",
          "Software costs often dominate system costs, and maintenance costs may be several times development costs.",
          "Maintenance costs become negligible once the software passes initial customer validation."
        ],
        "correct": 2,
        "explanation": "Согласно слайду 70, стоимость ПО часто превышает стоимость железа, а для долгоживущих систем расходы на сопровождение (maintenance) могут в несколько раз превосходить затраты на первоначальную разработку."
      },
      {
        "id": "v1-q02",
        "num": 2,
        "lessonId": "01",
        "slide": "L01 · Slide 76",
        "question": "Which group lists the four essential attributes of good software identified in Lesson 01?",
        "options": [
          "Acceptability, dependability and security, efficiency, and maintainability",
          "Portability, profitability, rapid prototyping, and modularity",
          "Scalability, open-source licensing, usability, and code readability",
          "Interoperability, backward compatibility, efficiency, and low hardware cost"
        ],
        "correct": 0,
        "explanation": "На слайде 76 перечислены ровно четыре обязательных атрибута качественного ПО: Acceptability, Dependability and security, Efficiency и Maintainability."
      },
      {
        "id": "v1-q03",
        "num": 3,
        "lessonId": "01",
        "slide": "L01 · Slide 110",
        "question": "Which four activities are explicitly included under 'Software Design & Implementation' in Lesson 01?",
        "options": [
          "Feasibility study, requirements elicitation, system validation, and process improvement",
          "Unit testing, integration testing, release deployment, and user acceptance testing",
          "Prototyping, incremental delivery, configuration auditing, and maintenance planning",
          "Architectural design, database design, interface design, and component selection and design"
        ],
        "correct": 3,
        "explanation": "Слайд 110 выделяет четыре подэтапа активности Software Design & Implementation: Architectural Design, Database design, Interface design и Component selection and design."
      },
      {
        "id": "v1-q04",
        "num": 4,
        "lessonId": "02",
        "slide": "L02 · Slides 19–20",
        "question": "Under which condition is custom system development within an organization particularly well suited to agile methods?",
        "options": [
          "When the project is governed by strict external regulations and numerous independent external stakeholders",
          "When there is clear customer commitment to participate in development and few external stakeholders or regulations",
          "When the system is outsourced to a separate vendor under a rigid, unchanging contract specification",
          "When the customer delegates all requirement decisions to developers until final system delivery"
        ],
        "correct": 1,
        "explanation": "На слайде 20 указано, что Agile особенно успешен для внутренней заказной разработки, когда заказчик готов активно участвовать в процессе, а внешних стейкхолдеров и регуляций немного."
      },
      {
        "id": "v1-q05",
        "num": 5,
        "lessonId": "02",
        "slide": "L02 · Slide 83",
        "question": "Which sequence lists the four stages of the requirements elicitation process presented in Lesson 02?",
        "options": [
          "Discovery, classification and organization, prioritization and negotiation, and specification",
          "Feasibility analysis, architectural design, prototyping, and change management",
          "Interviewing, coding, unit testing, and system deployment",
          "Storyboarding, database design, interface specification, and release validation"
        ],
        "correct": 0,
        "explanation": "Слайд 83 перечисляет 4 этапа Requirements elicitation: discovery, classification and organization, prioritization and negotiation и specification."
      },
      {
        "id": "v1-q06",
        "num": 6,
        "lessonId": "02",
        "slide": "L02 · Slide 85",
        "question": "What is ethnography in the context of requirements elicitation?",
        "options": [
          "A formal mathematical notation used to prove consistency across system requirements",
          "A quantitative survey method used to rank non-functional requirements by implementation cost",
          "An observational technique used to understand operational processes and derive software requirements to support them",
          "A structured interview protocol where managers approve system specifications before coding begins"
        ],
        "correct": 2,
        "explanation": "Согласно слайду 85, Ethnography — это метод наблюдения, позволяющий изучить реальные рабочие процессы и вывести требования для ПО."
      },
      {
        "id": "v1-q07",
        "num": 7,
        "lessonId": "02",
        "slide": "L02 · Slide 101",
        "question": "According to Lesson 02 (citing Rittel and Webber, 1973), what are 'wicked' problems in requirements engineering?",
        "options": [
          "Legacy software defects caused by developers skipping unit testing during implementation",
          "Security vulnerabilities introduced when systems are connected to public cloud infrastructure",
          "Technical performance bottlenecks that occur when hardware cannot support real-time constraints",
          "Complex problems that cannot be completely defined, causing requirements for large systems to change continuously"
        ],
        "correct": 3,
        "explanation": "На слайде 101 отмечено, что требования к крупным системам постоянно меняются, так как они решают «wicked» problems — задачи, которые невозможно полностью определить заранее."
      },
      {
        "id": "v1-q08",
        "num": 8,
        "lessonId": "03",
        "slide": "L03 · Slides 17–20",
        "question": "Which of the following is NOT one of the three common ways graphical system models are used according to Lesson 03?",
        "options": [
          "To stimulate and focus discussion about an existing or proposed system",
          "To guarantee a complete, exhaustive representation of every detail of the system",
          "To document the structure and operation of an existing system",
          "To serve as a detailed system description that can generate a system implementation"
        ],
        "correct": 1,
        "explanation": "Слайд 17 подчёркивает, что модель не является полным представлением системы; реальные цели — обсуждение, документирование и генерация реализации."
      },
      {
        "id": "v1-q09",
        "num": 9,
        "lessonId": "03",
        "slide": "L03 · Slide 55",
        "question": "What fundamental assumption underlies event-driven behavioral modeling?",
        "options": [
          "Every system interaction must be triggered exclusively by batch data files becoming available",
          "System components communicate only through shared centralized databases without state changes",
          "A system has a finite number of states, and external or internal events may trigger transitions between states",
          "System execution can be fully specified using only static class associations without dynamic behavior"
        ],
        "correct": 2,
        "explanation": "На слайде 55 Event-driven modeling исходит из предположения о конечном числе состояний системы, переходы между которыми вызываются внешними и внутренними событиями."
      },
      {
        "id": "v1-q10",
        "num": 10,
        "lessonId": "03",
        "slide": "L03 · Slides 73–74",
        "question": "How does 'architecture in the large' differ from 'architecture in the small'?",
        "options": [
          "It addresses complex enterprise systems comprising multiple systems and components distributed across different computers and organizations, rather than decomposing a single program",
          "It focuses strictly on low-level class attributes and private methods inside a single stand-alone application",
          "It applies only to open-source desktop tools, whereas architecture in the small applies exclusively to cloud platforms",
          "It replaces graphical block diagrams with automated code generation from computation-independent models"
        ],
        "correct": 0,
        "explanation": "Architecture in the small касается декомпозиции одной программы (слайд 73), а Architecture in the large описывает распределённые корпоративные экосистемы из множества систем (слайд 74)."
      },
      {
        "id": "v1-q11",
        "num": 11,
        "lessonId": "03",
        "slide": "L03 · Slide 124",
        "question": "Why is interface specification considered an essential step in object-oriented design?",
        "options": [
          "It removes the need to hide private local state inside individual objects",
          "It automatically translates natural language user stories into executable machine code",
          "It ensures that all subsystems are implemented sequentially by a single developer",
          "It enables objects and subsystems to be designed in parallel because other developers can assume the interface will be implemented"
        ],
        "correct": 3,
        "explanation": "Согласно слайду 124, спецификация интерфейсов позволяет проектировать объекты и подсистемы параллельно на основе зафиксированного контракта."
      },
      {
        "id": "v1-q12",
        "num": 12,
        "lessonId": "03",
        "slide": "L03 · Slide 149",
        "question": "In the host-target software development model, how are the host and the target defined?",
        "options": [
          "The host is the remote cloud server for end users, and the target is the developer's local IDE",
          "The host is the development platform where software is built, and the target is the separate execution platform where it runs",
          "The host is the legacy database system, and the target is the open-source version control repository",
          "The host is the customer organization, and the target is the outsourcing vendor writing the SRS"
        ],
        "correct": 1,
        "explanation": "На слайде 149 Host — платформа разработки, где ПО создаётся, а Target — отдельная платформа исполнения, где оно запускается."
      },
      {
        "id": "v1-q13",
        "num": 13,
        "lessonId": "04",
        "slide": "L04 · Slide 40",
        "question": "Which unit test case selection strategy involves identifying groups of inputs that share common characteristics and should be processed in the same way?",
        "options": [
          "Guideline-based testing",
          "Partition testing",
          "Scenario testing",
          "Regression testing"
        ],
        "correct": 1,
        "explanation": "Partition testing группирует входные данные с общими характеристиками, которые система должна обрабатывать одинаково. Guideline-based testing опирается на общие правила и опыт поиска типичных ошибок."
      },
      {
        "id": "v1-q14",
        "num": 14,
        "lessonId": "04",
        "slide": "L04 · Slide 65",
        "question": "During release testing, what is the primary objective of performance testing?",
        "options": [
          "To verify that each individual class operation transitions correctly across all internal object states",
          "To confirm that every requirement in the requirements document maps to at least one functional test",
          "To ensure the integrated system handles its intended load by increasing load until performance becomes unacceptable",
          "To validate that end users find the user interface intuitive inside their own operational environment"
        ],
        "correct": 2,
        "explanation": "Performance testing проверяет эмерджентные свойства (performance, reliability) полностью интегрированной системы: нагрузку постепенно увеличивают до тех пор, пока производительность не станет неприемлемой."
      },
      {
        "id": "v1-q15",
        "num": 15,
        "lessonId": "04",
        "slide": "L04 · Slide 110",
        "question": "In the evolution and servicing lifecycle model, which statement accurately describes the servicing stage?",
        "options": [
          "The software remains useful, but only bug fixes and environmental adaptations are made without adding new functionality",
          "The software is actively enhanced with major new business features requested by stakeholders in regular releases",
          "The software may still remain in operational use, but all maintenance and modification activities have permanently stopped",
          "The software is automatically re-engineered from scratch using translation tools to migrate to a modern architecture"
        ],
        "correct": 0,
        "explanation": "На стадии Servicing ПО всё ещё приносит пользу, но изменения ограничиваются исправлением багов и адаптацией к внешней среде — новая функциональность уже не добавляется."
      },
      {
        "id": "v1-q16",
        "num": 16,
        "lessonId": "04",
        "slide": "L04 · Slide 144",
        "question": "According to the legacy system assessment matrix, which management strategy is recommended for a system with low technical quality and high business value?",
        "options": [
          "Scrap the system completely and redesign business processes so it is no longer needed",
          "Continue operating the system using normal routine software maintenance",
          "Replace the system immediately with a generic COTS package or leave it unchanged",
          "Re-engineer the system to improve its maintainability or replace it if a suitable alternative exists"
        ],
        "correct": 3,
        "explanation": "Системы категории Low quality / High business value важны для бизнеса, но дороги в сопровождении, поэтому их следует подвергнуть re-engineering или заменить."
      },
      {
        "id": "v1-q17",
        "num": 17,
        "lessonId": "04",
        "slide": "L04 · Slide 184",
        "question": "What is the key distinction between refactoring and software reengineering?",
        "options": [
          "Refactoring adds new user-facing features continuously, whereas reengineering focuses strictly on fixing runtime defects",
          "Refactoring is a continuous preventative process during development and evolution, whereas reengineering restructures a legacy system after maintenance costs rise",
          "Refactoring requires automated source code translation tools, whereas reengineering is performed exclusively by end users during beta testing",
          "Refactoring applies only to plan-based waterfall projects, whereas reengineering is reserved solely for agile methodologies"
        ],
        "correct": 1,
        "explanation": "Refactoring — это непрерывное «превентивное обслуживание» во время разработки и эволюции, тогда как Reengineering перестраивает legacy-систему уже после роста затрат на сопровождение."
      },
      {
        "id": "v1-q18",
        "num": 18,
        "lessonId": "05a",
        "slide": "L05 · Slides 118–120",
        "question": "Why are reliability and availability considered necessary but not sufficient conditions for system safety?",
        "options": [
          "A system can conform reliably to an incorrect specification or contain dormant faults and still cause an accident",
          "Safety depends exclusively on hardware manufacturing quality and is unaffected by software behavior",
          "Reliable systems deliberately disable error-handling routines in order to preserve high availability metrics",
          "Safety can be fully guaranteed through quantitative availability metrics without conducting any hazard analysis"
        ],
        "correct": 0,
        "explanation": "Reliability гарантирует лишь соответствие спецификации, но при ошибке в самой спецификации или скрытых дефектах (dormant faults) надёжная система всё равно может быть небезопасной."
      },
      {
        "id": "v1-q19",
        "num": 19,
        "lessonId": "05a",
        "slide": "L05 · Slides 198–199",
        "question": "According to Reason's Swiss Cheese Model in resilience engineering, when does a system failure occur?",
        "options": [
          "Whenever a single defensive layer exhibits a static vulnerability during initial deployment",
          "Whenever an organization prioritizes operational security policies over technical encryption controls",
          "When dynamic vulnerabilities across all defensive layers align simultaneously so that every defense fails",
          "When automated recovery procedures restore non-critical services before reinstating critical business assets"
        ],
        "correct": 2,
        "explanation": "В модели швейцарского сыра (Reason's Swiss Cheese Model) системный сбой происходит, когда динамические «дыры» всех слоёв защиты выстраиваются в одну линию одновременно."
      },
      {
        "id": "v1-q20",
        "num": 20,
        "lessonId": "05b",
        "slide": "L05 · Slide 226",
        "question": "What major practical factor has hindered the widespread industrial uptake of Component-Based Software Engineering (CBSE)?",
        "options": [
          "Components cannot hide their internal implementation details behind well-defined interfaces",
          "Component-based systems cannot run on distributed enterprise hardware infrastructures",
          "Single object classes provide higher abstraction and better stand-alone reuse than software components",
          "Competing component standards such as EJB, COM/.NET, and CORBA CCM prevent cross-model interoperability"
        ],
        "correct": 3,
        "explanation": "Распространение CBSE затормозили конкурирующие несовместимые стандарты (EJB, COM/.NET, CORBA CCM), мешающие совместимости компонентов разных моделей."
      },
      {
        "id": "v1-q21",
        "num": 21,
        "lessonId": "05b",
        "slide": "L05 · Slide 242",
        "question": "How does delayed binding benefit applications built with a service-oriented architecture (SOA)?",
        "options": [
          "Applications can defer selecting and binding to services until deployment or execution, allowing adaptation to environmental changes",
          "Applications compile all external service implementations directly into a single static binary to eliminate network latency",
          "Service providers retain permanent ownership of the client's source code and automatically patch local databases",
          "Applications avoid using standard Internet protocols by locking communication to one vendor-specific middleware layer"
        ],
        "correct": 0,
        "explanation": "Отложенное связывание (delayed binding) позволяет выбирать и подключать сервисы на этапе развёртывания или выполнения, адаптируя приложение к изменениям среды."
      },
      {
        "id": "v1-q22",
        "num": 22,
        "lessonId": "06",
        "slide": "L06 · Slide 20",
        "question": "How are human and AI roles characterized under the Vibe Coding programming paradigm?",
        "options": [
          "The human writes every line of implementation code while AI runs static syntax checks",
          "The human acts as the director providing direction and quality control, while AI acts as the screenwriter handling implementation",
          "The human and AI alternate writing individual functions while a compiler resolves architectural conflicts",
          "The human delegates all architectural approvals to AI and only maintains production deployment scripts"
        ],
        "correct": 1,
        "explanation": "На слайде 20 указано, что в Vibe Coding роли полностью меняются: человек выступает режиссёром (direction & quality control), а ИИ — сценаристом (implementation)."
      },
      {
        "id": "v1-q23",
        "num": 23,
        "lessonId": "06",
        "slide": "L06 · Slide 52",
        "question": "In the four fundamental pillars of modern AI agents, how is the Memory pillar divided between short-term and long-term storage?",
        "options": [
          "System prompts serve as short-term memory, while Git commit history serves as long-term memory",
          "Local terminal logs serve as short-term memory, while relational SQL tables serve as long-term memory",
          "Compiled AST caches serve as short-term memory, while environment variables serve as long-term memory",
          "Context windows serve as short-term memory, while vector databases provide long-term memory across tasks"
        ],
        "correct": 3,
        "explanation": "Согласно слайду 52, в компоненте Memory роль краткосрочной памяти выполняет Context Window, а долгосрочной памяти между задачами — векторные базы данных (Vector Databases)."
      },
      {
        "id": "v1-q24",
        "num": 24,
        "lessonId": "06",
        "slide": "L06 · Slide 74",
        "question": "Which set of components belongs to coding agent Harness Design?",
        "options": [
          "System prompt, custom configuration files (AGENTS.md), tool list, plan mode, subagents, skills, hooks, and compaction",
          "Token vocabulary, positional embeddings, multi-head self-attention weights, and softmax output layers",
          "Kernel hypervisor, network load balancer, DNS resolver, and hardware GPU scheduler",
          "Product backlog, sprint burndown chart, velocity report, and stakeholder sign-off matrix"
        ],
        "correct": 0,
        "explanation": "На слайде 74 перечислены ключевые элементы Harness Design: System prompt, AGENTS.md, Tool list, Plan mode, Subagents, Skills, Hooks и Compaction."
      },
      {
        "id": "v1-q25",
        "num": 25,
        "lessonId": "07",
        "slide": "L07 · Slide 16",
        "question": "What is the primary operational advantage of the Plan-and-Execute agent architecture pattern?",
        "options": [
          "It eliminates the need for external tools by answering all queries strictly from pretrained weights",
          "It requires human approval before every individual token generated by the language model",
          "It splits complex goals into a full sequence of sub-tasks upfront before executing tools, reducing redundant re-planning tokens",
          "It forces the agent to discard its execution plan after every tool observation and restart from scratch"
        ],
        "correct": 2,
        "explanation": "На слайде 16 указано, что Plan-and-Execute заранее разбивает сложную цель на полную последовательность подзадач до вызова инструментов, сокращая лишние токены на повторное планирование."
      },
      {
        "id": "v1-q26",
        "num": 26,
        "lessonId": "07",
        "slide": "L07 · Slide 24",
        "question": "What role do AI agent checkpoints play in stateful agentic workflows?",
        "options": [
          "They save snapshots of an agent's runtime state at specific intervals to enable durable, stateful, and fault-tolerant execution",
          "They compress source code repositories into binary archives before uploading them to an LLM provider",
          "They benchmark token latency across competing LLM providers during initial model selection",
          "They replace authentication credentials whenever an agent connects to an external database"
        ],
        "correct": 0,
        "explanation": "Checkpoints (слайд 24) — это сохранённые снимки runtime-состояния агента на заданных интервалах, обеспечивающие отказоустойчивость и сохранность состояния без опоры на «память» LLM."
      },
      {
        "id": "v1-q27",
        "num": 27,
        "lessonId": "07",
        "slide": "L07 · Slide 48",
        "question": "Within the Model Context Protocol (MCP) topology, what is the exact responsibility of an MCP Client?",
        "options": [
          "It acts as the standalone external service that wraps a database or third-party REST API",
          "It serves as the primary user-facing desktop application where developers type prompts",
          "It trains the underlying LLM weights on newly discovered API documentation schemas",
          "It is a lightweight layer embedded inside the host that maintains a strict 1:1 connection with an individual MCP server"
        ],
        "correct": 3,
        "explanation": "На слайде 48 определено, что MCP Client встроен в Host и поддерживает строгое соединение 1:1 с конкретным MCP Server, отвечая за трансляцию протокола и согласование возможностей."
      },
      {
        "id": "v1-q28",
        "num": 28,
        "lessonId": "07",
        "slide": "L07 · Slide 55",
        "question": "Which two transport layers are specified in the lecture for Model Context Protocol (MCP) communication?",
        "options": [
          "FTP and SMTP",
          "stdio and SSE (Server-Sent Events)",
          "SOAP and GraphQL",
          "ICMP and UDP multicast"
        ],
        "correct": 1,
        "explanation": "Слайд 55 прямо указывает, что транспортный уровень MCP поддерживает stdio (для локальных процессов) и SSE (Server-Sent Events)."
      },
      {
        "id": "v1-q29",
        "num": 29,
        "lessonId": "08",
        "slide": "L08 · Slide 14",
        "question": "Under Agent Skills progressive disclosure, approximately how many tokens per skill are loaded at startup?",
        "options": [
          "Roughly 5,000–10,000 tokens covering all bundled scripts and assets",
          "Exactly 0 tokens because the agent scans the filesystem only after receiving an error",
          "Approximately 30–50 tokens per skill containing only the name and description metadata",
          "About 1,500–2,000 tokens containing the full SKILL.md markdown instructions"
        ],
        "correct": 2,
        "explanation": "На слайде 14 указано, что при старте загружаются только имя и описание каждого навыка (~30–50 токенов на skill), что защищает контекстное окно."
      },
      {
        "id": "v1-q30",
        "num": 30,
        "lessonId": "08",
        "slide": "L08 · Slide 24",
        "question": "How do Skills, MCP, and Subagents architecturally interact with the main coding agent?",
        "options": [
          "Skills connect bidirectionally to remote APIs, MCP flows one-way as static markdown, and Subagents replace the LLM",
          "Skills flow into the agent as knowledge, MCP connects bidirectionally for external capabilities, and Subagents are dispatched from the agent",
          "MCP is dispatched outward as an ephemeral worker, Skills run as background VMs, and Subagents store YAML metadata",
          "All three operate exclusively as unidirectional read-only prompts injected once at repository initialization"
        ],
        "correct": 1,
        "explanation": "На слайде 24 подчёркнута направленность связей: Skills поступают в агента как знания, MCP работает двунаправленно для внешних инструментов и данных, а Subagents запускаются (dispatched) от агента."
      },
      {
        "id": "v1-q31",
        "num": 31,
        "lessonId": "08",
        "slide": "L08 · Slide 50",
        "question": "What does the Agent Skills best practice 'Mine your own transcripts' recommend engineers do?",
        "options": [
          "Inspect past chat sessions where you intervened or corrected the agent and codify those workflows into reusable markdown skills",
          "Export all private user conversations into public pretraining datasets to fine-tune base models",
          "Delete conversation logs immediately after every task so skills never reference historical patterns",
          "Copy entire repository commit logs into a single SKILL.md file so the agent memorizes git history"
        ],
        "correct": 0,
        "explanation": "Слайд 50 советует изучать собственные чаты (transcripts), находить места, где приходилось поправлять агента, и оформлять эти повторяющиеся процедуры в виде markdown-навыков (Skills)."
      },
      {
        "id": "v1-q32",
        "num": 32,
        "lessonId": "08",
        "slide": "L08 · Slides 54–55",
        "question": "How does invoking a traditional API differ from invoking an MCP server according to Lesson 08?",
        "options": [
          "Traditional APIs are exclusively invoked by autonomous agents, whereas MCP servers require manual browser requests",
          "Traditional APIs forbid authentication headers, whereas MCP removes all schema definitions",
          "Traditional APIs only support local filesystem calls, whereas MCP only supports GraphQL queries",
          "With traditional APIs a developer or SDK manually manages auth, retries, pagination, and validation, whereas MCP exposes standardized tool definitions for an agent runtime"
        ],
        "correct": 3,
        "explanation": "На слайдах 54–55 показано, что при работе с обычными API разработчик или SDK сами реализуют auth, retries, pagination и валидацию, тогда как MCP предоставляет стандартизованные определения инструментов для вызова агентом."
      },
      {
        "id": "v1-q33",
        "num": 33,
        "lessonId": "09",
        "slide": "L09 · Slide 27",
        "question": "How should teams organize AGENTS.md files in large software repositories?",
        "options": [
          "Consolidate all subsystem documentation and full code examples into a single 3,000-line root file",
          "Store instructions exclusively inside binary compiled headers so agents cannot accidentally modify them",
          "Keep files concise (<300 lines) and use nested configuration files with the root AGENTS.md acting as a router to specialized docs",
          "Create a separate Git repository for AGENTS.md and forbid linking to local project documentation"
        ],
        "correct": 2,
        "explanation": "Слайд 27 рекомендует держать AGENTS.md компактным (<300 строк), а в крупных репозиториях использовать вложенные конфиги, где корневой AGENTS.md выступает маршрутизатором (router) к документам вроде docs/API-GATEWAY.md."
      },
      {
        "id": "v1-q34",
        "num": 34,
        "lessonId": "09",
        "slide": "L09 · Slide 30",
        "question": "Why are Hooks necessary even when strict behavioral rules are already written in AGENTS.md?",
        "options": [
          "Because LLMs are probabilistic and may make mistakes or skip instructions, whereas hooks act as unskippable, deterministic guards",
          "Because AGENTS.md files are ignored by all CLI coding agents during multi-file refactoring sessions",
          "Because hooks automatically retrain the LLM weights whenever a policy violation is detected",
          "Because Markdown files cannot express security policies or build commands in plain text"
        ],
        "correct": 0,
        "explanation": "Как объясняется на слайде 30, LLM по своей природе вероятностны (probabilistic) и могут пропустить инструкцию, поэтому для жёсткого соблюдения правил нужны детерминированные, необходяемые (unskippable) Hooks."
      },
      {
        "id": "v1-q35",
        "num": 35,
        "lessonId": "09",
        "slide": "L09 · Slide 41",
        "question": "What is the primary architectural difference between Sub-agents and Multi-agent systems as contrasted in Lesson 09?",
        "options": [
          "Sub-agents run exclusively on remote GPUs, while multi-agent systems run strictly inside local IDE tabs",
          "Sub-agents follow a Hierarchical / Hub-and-Spoke structure, whereas multi-agent systems follow a Peer-to-Peer / Network structure",
          "Sub-agents cannot invoke external tools, whereas multi-agent systems cannot use LLMs",
          "Sub-agents persist permanently across sessions, whereas multi-agent systems shut down after a single token"
        ],
        "correct": 1,
        "explanation": "На слайде 41 чётко разграничены их топологии: Sub-agents строятся по иерархической схеме (Hierarchical / Hub-and-Spoke), а Multi-agents — по сетевой одноранговой схеме (Peer-to-Peer / Network)."
      },
      {
        "id": "v1-q36",
        "num": 36,
        "lessonId": "09",
        "slide": "L09 · Slide 52",
        "question": "What specific problem does the Context7 MCP server solve for coding agents?",
        "options": [
          "It replaces Git worktrees by isolating local Docker containers across developer laptops",
          "It manages Jira sprint backlogs and automatically assigns tickets to QA engineers",
          "It runs production observability dashboards and alerts on-call engineers about server outages",
          "It provides up-to-date technical library documentation so agents never rely on stale definitions and hallucinate less"
        ],
        "correct": 3,
        "explanation": "На слайде 52 Context7 приведён как пример MCP-сервера технической документации: он даёт актуальные определения библиотек, предотвращая устаревший код и снижая галлюцинации."
      },
      {
        "id": "v1-q37",
        "num": 37,
        "lessonId": "10",
        "slide": "L10 · Slide 26",
        "question": "In the Evolution of Repo Readiness table, what key capability distinguishes Level 3 (Agent-Ready) from Level 2 (Documented)?",
        "options": [
          "Pinning package dependencies and running a local formatter for the first time",
          "Adding a .env.example template and initial architecture notes to remove tribal knowledge",
          "Automated enforcement via pre-commit hooks, CI pipelines, integration testing, and API schema docs creating an un-gameable validation loop",
          "Removing human code review completely and allowing agents to push straight to production without tests"
        ],
        "correct": 2,
        "explanation": "На слайде 26 уровень Level 3 (Agent-Ready) добавляет pre-commit hooks, CI-пайплайны, интеграционные тесты и схемы API, создавая надёжный (un-gameable) автоматизированный цикл проверки до ревью человеком."
      },
      {
        "id": "v1-q38",
        "num": 38,
        "lessonId": "10",
        "slide": "L10 · Slide 43",
        "question": "Which native Git mechanism is recommended in Lesson 10 to give parallel local coding agents isolated working directories on separate branches?",
        "options": [
          "git rebase --interactive",
          "git stash pop",
          "git cherry-pick --no-commit",
          "git worktree add"
        ],
        "correct": 3,
        "explanation": "На слайде 43 для изоляции локальных агентов приведена команда Git worktrees: git worktree add -b my-new-branch ../my-new-branch."
      },
      {
        "id": "v1-q39",
        "num": 39,
        "lessonId": "10",
        "slide": "L10 · Slide 40",
        "question": "How does Lesson 10 quantify the efficiency gain progression from Tab Complete (2021) to Synchronous Single-Task (2024) to Background Multi-Task (2026+)?",
        "options": [
          "~15% efficiency gains → ~25–35% efficiency gains → unlocking 2x+ efficiency gains",
          "~5% efficiency gains → ~10% efficiency gains → ~15% efficiency gains",
          "~50% efficiency gains → ~60% efficiency gains → ~75% efficiency gains",
          "~2x efficiency gains → ~1.5x efficiency gains → ~1.1x efficiency gains"
        ],
        "correct": 0,
        "explanation": "Слайд 40 показывает эволюцию прироста эффективности: Tab complete (2021) даёт ~15%, синхронное выполнение одной задачи (2024) — ~25–35%, а фоновая многозадачность (2026+) открывает прирост 2x+."
      },
      {
        "id": "v1-q40",
        "num": 40,
        "lessonId": "11",
        "slide": "L11 · Slide 14",
        "question": "According to the AT&T study cited in Lesson 11, what impact did systematic code review have on engineering outcomes?",
        "options": [
          "50% decrease in productivity and 10% decrease in defects",
          "14% increase in productivity and 90% decrease in defects",
          "90% increase in productivity and 14% decrease in defects",
          "25% increase in deployment latency and 40% decrease in test coverage"
        ],
        "correct": 1,
        "explanation": "На слайде 14 приведена статистика исследования AT&T: внедрение code review дало рост продуктивности на 14% и снижение числа дефектов на 90%."
      },
      {
        "id": "v1-q41",
        "num": 41,
        "lessonId": "11",
        "slide": "L11 · Slide 36",
        "question": "Which characteristic defines Stage 2 on the AI-Native Code Review Maturity Ladder?",
        "options": [
          "Humans manually review every line of code without automated assistance",
          "A single agent reviews diffs without any auto-fix loop or team standards",
          "Multi-agent risk-tiered review with built-in self-improvement and engineering standards stored in a skill knowledge base",
          "Static regex linters replacing both AI agents and human approvers on all pull requests"
        ],
        "correct": 2,
        "explanation": "На слайде 36 Stage 2 описывается как мультиагентное ревью с градацией по рискам (multi-agent risk-tiered review), встроенным самоулучшением и стандартами кода в базе знаний Skills."
      },
      {
        "id": "v1-q42",
        "num": 42,
        "lessonId": "11",
        "slide": "L11 · Slide 46",
        "question": "What does the 'Model Inverter' design principle advise when building an agentic code reviewer?",
        "options": [
          "Use a different LLM model for code review than the model used to generate the code",
          "Invert the chronological order of git commits before running static analysis",
          "Train a small local model exclusively on rejected pull requests to block all merges",
          "Reverse the priority order of review findings so formatting issues override security flaws"
        ],
        "correct": 0,
        "explanation": "Принцип Model Inverter (слайд 46) требует диверсифицировать модели: использовать для ревью другую модель, отличную от той, которая генерировала код, чтобы избежать общих «слепых зон»."
      },
      {
        "id": "v1-q43",
        "num": 43,
        "lessonId": "11",
        "slide": "L11 · Slide 44",
        "question": "In standard code review communication, what does the acronym PTAL mean?",
        "options": [
          "Patch Tested And Linted — automated CI checks passed",
          "Push To All Locations — deploy immediately to every environment",
          "Pending Technical Architecture Lock — blocked by design council",
          "Please Take A Look — shorthand used by a PR author to ask teammates to review their code"
        ],
        "correct": 3,
        "explanation": "Согласно слайду 44, PTAL расшифровывается как «Please Take A Look» — стандартное сокращение, которым автор PR просит коллег или ревьюеров посмотреть его код."
      },
      {
        "id": "v1-q44",
        "num": 44,
        "lessonId": "12",
        "slide": "L12 · Slides 27–28",
        "question": "What does Software Composition Analysis (SCA) primarily inspect to detect vulnerabilities?",
        "options": [
          "Live HTTP endpoints through brute-force rate-limit attacks and session token manipulation",
          "Open-source packages, package managers, transitive dependencies, IaC, and artifacts matched against vulnerability databases",
          "Natural-language system prompts to detect hidden jailbreak instructions in user chat logs",
          "Developer IDE keystrokes and cursor telemetry to spot copy-pasted credentials"
        ],
        "correct": 1,
        "explanation": "На слайдах 27–28 SCA определяется как глубокий анализ OSS-пакетов, пакетных менеджеров, IaC и образов, включая разрешение транзитивных зависимостей и сверку с базами уязвимостей."
      },
      {
        "id": "v1-q45",
        "num": 45,
        "lessonId": "12",
        "slide": "L12 · Slide 43",
        "question": "How do 'Intent breaking' and 'Identity spoofing' differ as AI agent attack vectors?",
        "options": [
          "Intent breaking targets SQL databases directly, whereas identity spoofing only affects CSS rendering",
          "Intent breaking disables unit tests in CI, whereas identity spoofing overwrites AGENTS.md files",
          "Intent breaking manipulates an agent's plan to redirect actions away from its original goal, whereas identity spoofing exploits compromised authentication to pose as legitimate agents",
          "Intent breaking occurs only during LLM pretraining, whereas identity spoofing occurs only during context compaction"
        ],
        "correct": 2,
        "explanation": "На слайде 43 разграничены оба вектора: Intent breaking перенаправляет план агента в сторону от исходной цели, а Identity spoofing использует скомпрометированную аутентификацию для выдачи себя за легитимного агента."
      },
      {
        "id": "v1-q46",
        "num": 46,
        "lessonId": "12",
        "slide": "L12 · Slide 48",
        "question": "Which core thesis does Lesson 12 emphasize regarding agentic AI security?",
        "options": [
          "Agentic AI security is purely an LLM training problem that disappears with larger parameter counts",
          "Agentic AI security isn't an LLM problem — it's a control problem",
          "Agentic AI security can be fully solved by replacing SAST with prompt engineering",
          "Agentic AI security applies only to production web servers and not to developer workstations"
        ],
        "correct": 1,
        "explanation": "Слайд 48 формулирует ключевой тезис лекции: «Agentic AI security isn't an LLM problem — it's a control problem» (главное — жёсткие контроли, права и песочницы вокруг агента)."
      },
      {
        "id": "v1-q47",
        "num": 47,
        "lessonId": "12",
        "slide": "L12 · Slide 51",
        "question": "What major limitation of AI-based SAST tools (such as Claude Code or Codex) is highlighted in Lesson 12?",
        "options": [
          "False positive rates can be extremely high (50–100% depending on the vulnerability), compared to 50%+ for traditional SAST",
          "They cannot read source code files unless the application is compiled into x86 machine code",
          "They never flag security vulnerabilities unless an explicit CVE number is typed into the prompt",
          "They require physical access to production load balancers before scanning local branches"
        ],
        "correct": 0,
        "explanation": "Слайд 51 предупреждает о крайне высоком уровне ложных срабатываний (false positives) в AI SAST: у Claude Code/Codex он может достигать 50–100% в зависимости от типа уязвимости (против 50%+ у традиционного SAST)."
      },
      {
        "id": "v1-q48",
        "num": 48,
        "lessonId": "13",
        "slide": "L13 · Slide 23",
        "question": "Which set of advantages is described under the 'End of Localhost' shift enabled by cloud background agents?",
        "options": [
          "Offline-only execution, manual dependency compilation, single-threaded debugging, and shared workstation ports",
          "Elimination of Git branches, direct editing of production databases, and removal of automated test suites",
          "Lower LLM token pricing, automatic model weight fine-tuning, and zero network latency",
          "No dependency setup mess ('works on my machine'), reproducible controllable environments, dedicated test instances, and near-infinite parallelizability"
        ],
        "correct": 3,
        "explanation": "Слайд 23 «End of Localhost» перечисляет четыре плюса облачных сред: исчезновение проблем настройки («works on my machine»), воспроизводимость и контроль, тестирование на выделенных инстансах и «бесконечная» параллелизуемость."
      },
      {
        "id": "v1-q49",
        "num": 49,
        "lessonId": "13",
        "slide": "L13 · Slide 42",
        "question": "What does E2B stand for, and what isolation technology does it use for each agent sandbox?",
        "options": [
          "Edge-to-Browser; isolated browser iframe workers",
          "Enterprise-to-Backend; shared Kubernetes pods without kernel isolation",
          "Execute to Build; lightweight Firecracker microVMs that start quickly and isolate untrusted code",
          "Elastic-to-Baremetal; physical dedicated servers provisioned per pull request"
        ],
        "correct": 2,
        "explanation": "На слайде 42 указано, что E2B («Execute to Build») — open-source облачная песочница, запускающая каждую сессию в лёгкой и быстро стартующей Firecracker microVM."
      },
      {
        "id": "v1-q50",
        "num": 50,
        "lessonId": "13",
        "slide": "L13 · Slide 49",
        "question": "In the Lesson 13 'Agent Teams' debugging use case, how do five spawned agent teammates resolve a complex bug?",
        "options": [
          "They investigate different hypotheses and communicate to try to disprove each other's theories like a scientific debate, then record the emerging consensus",
          "They each edit the same production file simultaneously until one build passes by chance",
          "They take turns running the exact same prompt sequentially without sharing any observations",
          "They wait for a human engineer to manually verify every hypothesis before reading application logs"
        ],
        "correct": 0,
        "explanation": "Слайд 49 описывает сценарий Agent Teams: 5 агентов проверяют разные гипотезы бага, спорят и пытаются опровергнуть теории друг друга (как в научной дискуссии), после чего фиксируют консенсус в документе."
      },
      {
        "id": "v1-q51",
        "num": 51,
        "lessonId": "13",
        "slide": "L13 · Slide 59",
        "question": "What adoption principle is recommended as the fourth meta skill for multi-agent orchestration?",
        "options": [
          "Immediately deploy at least twenty autonomous agents on day one to maximize throughput",
          "Build up to multi-agent gradually by scaling your agent count iteratively",
          "Avoid running more than one agent per organization to prevent merge conflicts",
          "Delegate architectural planning entirely to background agents before writing specifications"
        ],
        "correct": 1,
        "explanation": "Слайд 59 формулирует четвёртый мета-навык: «Build up to multi-agent (scale your agent count iteratively)» — наращивать число параллельных агентов постепенно."
      },
      {
        "id": "v1-q52",
        "num": 52,
        "lessonId": "14",
        "slide": "L14 · AI-Native Team Infrastructure",
        "question": "Which governance risk does an LLM gateway directly help organizations prevent?",
        "options": [
          "Syntax errors inside local Python unit tests before commit",
          "PII leakage, uncontrolled per-user token spend, and unmonitored model requests",
          "Merge conflicts between parallel git worktrees on a developer laptop",
          "Missing UML sequence diagrams in legacy documentation"
        ],
        "correct": 1,
        "explanation": "LLM gateway отвечает за governance: контроль пользователей и бюджетов, фильтрацию запросов и предотвращение утечки персональных данных (PII)."
      },
      {
        "id": "v1-q53",
        "num": 53,
        "lessonId": "14",
        "slide": "L14 · AI-Native Team Infrastructure",
        "question": "What is the role of an MCP portal inside AI-native team infrastructure?",
        "options": [
          "Replacing GitHub and GitLab as the primary source code repository",
          "Providing governed, centralized discovery and access control for internal MCP servers and enterprise tools",
          "Compiling Markdown skill files into native machine code for faster execution",
          "Hosting end-user static websites without any backend API"
        ],
        "correct": 1,
        "explanation": "MCP portal — один из трёх столпов AI-native инфраструктуры: он даёт централизованный и управляемый доступ агентов к инструментам и корпоративным серверам MCP."
      },
      {
        "id": "v1-q54",
        "num": 54,
        "lessonId": "14",
        "slide": "L14 · AI-Native Team",
        "question": "How does an AI-native team handle a production incident that occurs at 3:00 AM?",
        "options": [
          "Waiting until the next sprint planning meeting to inspect the error logs manually",
          "Letting an autonomous agent inspect error logs, diagnose the root cause, prepare or apply a policy-guarded safe patch, and deliver a morning summary",
          "Disabling all automated monitoring alerts overnight so engineers are not disturbed",
          "Rewriting the entire production service from scratch without running tests"
        ],
        "correct": 1,
        "explanation": "В AI-native команде агент автоматически анализирует логи инцидента, находит причину (например, отказ внешнего сервиса), применяет безопасный патч и готовит сводку к утру."
      },
      {
        "id": "v1-q55",
        "num": 55,
        "lessonId": "14",
        "slide": "L14 · AI-Native Team Infrastructure",
        "question": "Which robustness mechanism is typically implemented inside an LLM gateway?",
        "options": [
          "Automatic fallback between model providers, request routing, and rate limiting",
          "Manual line-by-line code review of every pull request by senior architects",
          "Physical hardware redundancy inside developer workstations",
          "Converting REST APIs into legacy SOAP XML envelopes"
        ],
        "correct": 0,
        "explanation": "Устойчивость (robustness) в LLM gateway включает маршрутизацию запросов, автоматический fallback на резервные модели и rate limiting."
      },
      {
        "id": "v1-q56",
        "num": 56,
        "lessonId": "15",
        "slide": "L15 · The Software Factory",
        "question": "Why are lines of code (LOC) and token counts poor metrics for evaluating a software factory?",
        "options": [
          "Because AI agents cannot produce more than a few dozen lines of code per day",
          "Because raw output volume does not measure delivery efficiency or quality, whereas cost per PR, cycle time, and human touches per PR do",
          "Because token counts are impossible to log in an LLM gateway",
          "Because modern software factories do not use pull requests or version control"
        ],
        "correct": 1,
        "explanation": "Объём сгенерированных строк или токенов не отражает реальную ценность; фабрику ПО оценивают по стоимости PR, cycle time, числу касаний человеком и доле смерженных PR."
      },
      {
        "id": "v1-q57",
        "num": 57,
        "lessonId": "15",
        "slide": "L15 · The Software Factory",
        "question": "In a software factory, which domains typically remain owned by human reviewers under risk-based routing?",
        "options": [
          "Formatting whitespace, import ordering, and comment capitalization",
          "Security-critical changes, sensitive data handling, and payment logic",
          "Auto-generated lockfiles and minor typo fixes in internal READMEs",
          "Color tweaks in non-production staging documentation"
        ],
        "correct": 1,
        "explanation": "При маршрутизации ревью по рискам люди сохраняют контроль над критичными зонами: безопасностью, данными и платежами."
      },
      {
        "id": "v1-q58",
        "num": 58,
        "lessonId": "15",
        "slide": "L15 · The Software Factory",
        "question": "What happens in a software factory's compounding feedback loop after a defect escapes into production?",
        "options": [
          "The root cause is encoded into a new doc, skill, lint rule, or tool so future agent runs avoid repeating it",
          "All background agents are permanently shut down and replaced with manual waterfall development",
          "The defect is patched silently without updating any repository instructions or tests",
          "The team increases token budgets without investigating why the check failed"
        ],
        "correct": 0,
        "explanation": "Петля обратной связи превращает каждый проскочивший баг в новое правило (документ, Skill, линтер или инструмент), чтобы уровень дефектов снижался со временем."
      },
      {
        "id": "v1-q59",
        "num": 59,
        "lessonId": "15",
        "slide": "L15 · The Future",
        "question": "What does 'software taste' refer to in modern AI-assisted software engineering?",
        "options": [
          "Memorizing the exact standard library syntax of every programming language without documentation",
          "Cultivated engineering judgment about clean architecture, simplicity, trade-offs, and product quality when evaluating agent output",
          "Choosing the most visually flashy animations for every internal developer tool",
          "Writing the longest possible system prompt regardless of token cost"
        ],
        "correct": 1,
        "explanation": "«Software taste» — инженерный вкус и суждение о простоте, чистоте архитектуры и качестве продукта, критически важные при приёмке кода от ИИ."
      },
      {
        "id": "v1-q60",
        "num": 60,
        "lessonId": "15",
        "slide": "L15 · The Future",
        "question": "How does the excavator-versus-shovel metaphor describe the future role of a software engineer?",
        "options": [
          "Engineers abandon system architecture and focus only on typing syntax faster",
          "Engineers move from manually writing every line ('digging with a shovel') to directing and verifying fleets of agents ('operating an excavator')",
          "Engineers are no longer responsible for the quality of shipped production software",
          "Engineers stop writing specifications and let agents guess business requirements"
        ],
        "correct": 1,
        "explanation": "Инженер переходит от ручной «копки лопатой» (набора синтаксиса) к управлению «экскаватором» (фабрикой агентов), фокусируясь на архитектуре и проверке результата."
      }
    ],
    "writing": [
      {
        "id": "v1-w01",
        "num": 1,
        "lessonId": "01",
        "slide": "L01 · Slides 67–69",
        "question": "Explain why software engineering is essential to modern society, national infrastructures, and the economies of developed nations.",
        "modelAnswer": "Modern governments, societies, and international businesses cannot operate without software. National infrastructures and utilities are controlled by computer-based systems, and most electrical products embed controlling software. Because the economies of all developed nations depend heavily on software—with software expenditure representing a significant fraction of GNP—software engineering provides the theories, methods, and tools needed for reliable, professional, and cost-effective software development."
      },
      {
        "id": "v1-w02",
        "num": 2,
        "lessonId": "01",
        "slide": "L01 · Slides 88, 102–105",
        "question": "Define what a software process is, explain what generic software process models represent, and name the three generic process models introduced in Lesson 01.",
        "modelAnswer": "A software process is a set of related activities that leads to the production of a software system. Generic software process models are high-level, abstract descriptions of software processes used to explain different approaches to software development. The three generic models introduced in Lesson 01 are: (1) the Waterfall Model, (2) Incremental Development, and (3) Integration and Configuration."
      },
      {
        "id": "v1-w03",
        "num": 3,
        "lessonId": "02",
        "slide": "L02 · Slides 96–98",
        "question": "Define the Software Requirements Specification (SRS) and explain how its required level of detail differs across outsourced projects, in-house iterative development, and agile approaches.",
        "modelAnswer": "The software requirements document (SRS) is an official statement of what system developers should implement, and it may include both user requirements and detailed system requirements. When a system is developed by a separate company (e.g., via outsourcing), the SRS must be detailed and precise. When an in-house, iterative development process is used, the document can be less detailed. Agile approaches typically avoid a formal SRS altogether, collecting requirements incrementally as short user stories on cards or whiteboards that the user prioritizes for the next increment."
      },
      {
        "id": "v1-w04",
        "num": 4,
        "lessonId": "03",
        "slide": "L03 · Slides 86, 89, 91, 95–103",
        "question": "Explain why a single diagram cannot represent all relevant information about a software system's architecture, describe the role of architectural views (including the 4+1 view model), and name four architectural patterns covered in Lesson 03.",
        "modelAnswer": "A single graphical model can only show one perspective or view of a system, making it impossible to capture all relevant architectural information in one diagram. Architectural views—such as the well-known 4+1 view model—organize these perspectives; in practice, conceptual views are almost always created to explain the architecture to stakeholders and inform architectural decisions. Architectural patterns are stylized, abstract descriptions of tried-and-tested good practice; Lesson 03 covers MVC (Model-View-Controller), Layered Architecture, Repository Architecture, Client-Server Architecture, and Pipe & Filter Architecture (any four)."
      },
      {
        "id": "v1-w05",
        "num": 5,
        "lessonId": "04",
        "slide": "L04 · Slides 163–169",
        "question": "Describe the three types of software maintenance and explain why adding new features during maintenance is usually more expensive than adding them during initial development.",
        "modelAnswer": "The three types of software maintenance are: (1) Fault repairs — fixing bugs, security vulnerabilities, and deficiencies in meeting requirements; (2) Environmental adaptation — modifying software to operate in a new hardware, OS, or platform environment; and (3) Functionality addition and modification — changing the system to satisfy new business requirements. Adding features during maintenance is typically more expensive because a new maintenance team must first spend effort understanding existing code, separating development from maintenance removes the incentive for developers to write maintainable code, maintenance work is often unpopular and staffed by less experienced engineers, and repeated changes degrade the program's structure over time."
      },
      {
        "id": "v1-w06",
        "num": 6,
        "lessonId": "05a",
        "slide": "L05 · Slides 176, 179–181",
        "question": "Explain the four resilience activities (Recognition, Resistance, Recovery, and Reinstatement) and state why resilience cannot be measured using quantitative metrics.",
        "modelAnswer": "The four resilience activities are: (1) Recognition — detecting early indications of system failure or cyberattack; (2) Resistance — applying proactive defenses or reactive isolation strategies to reduce the probability of failure; (3) Recovery — rapidly restoring critical system services after a failure so users are not severely affected; and (4) Reinstatement — restoring all remaining services so normal system operation resumes. Resilience cannot be measured quantitatively because there are no universal resilience metrics; it is a qualitative judgment that must be assessed by experts examining both the technical system and its operational processes."
      },
      {
        "id": "v1-w07",
        "num": 7,
        "lessonId": "06",
        "slide": "L06 · Slides 49–52",
        "question": "Explain the four fundamental pillars of a modern AI agent and describe how short-term and long-term memory are implemented.",
        "modelAnswer": "Modern AI agents operate on four pillars: (1) The Brain (Model), which evaluates goals, reasons over context, and creates plans; (2) The Hands (Tools), external APIs, databases, and sandboxes that let the agent interact with and modify the world; (3) The Central Nervous System (Orchestrator & Loop), a continuous Reason–Act–Observe loop that executes actions, inspects results, and adapts dynamically; and (4) Memory, where context windows serve as short-term memory and vector databases provide long-term memory across tasks and state changes."
      },
      {
        "id": "v1-w08",
        "num": 8,
        "lessonId": "07",
        "slide": "L07 · Slides 47–49, 54",
        "question": "Describe the three structural layers of the Model Context Protocol (MCP) and trace the end-to-end execution flow of a tool call.",
        "modelAnswer": "MCP consists of three layers: the MCP Host (user-facing LLM app like Cursor or Claude Desktop), the MCP Client (embedded inside the host, maintaining a strict 1:1 stateful connection with one server), and the MCP Server (standalone wrapper exposing external tools or data). In the execution flow: the client calls tools/list on the server; the server returns JSON tool descriptions and schemas; the host injects them into the model's context; the user prompt causes the model to emit a structured tool call; and the MCP server executes it and returns the result so the conversation resumes."
      },
      {
        "id": "v1-w09",
        "num": 9,
        "lessonId": "08",
        "slide": "L08 · Slides 54–56",
        "question": "Compare traditional APIs, MCP, and Agent Skills in terms of what they are, who invokes them, and their primary usage.",
        "modelAnswer": "Traditional APIs are HTTP/REST/GraphQL service interfaces invoked by human developers or SDKs, requiring the developer to manage auth, retries, pagination, and input validation. MCP provides standardized tool definitions exposed by a server and invoked by an LLM/agent runtime as structured tool calls to interact with external data and services. Agent Skills are higher-level reusable task packages and procedures invoked by the agent framework as a workflow abstraction that orchestrates multiple tools and steps to complete a repeatable job."
      },
      {
        "id": "v1-w10",
        "num": 10,
        "lessonId": "09",
        "slide": "L09 · Slides 36–43",
        "question": "Explain how Subagents implement a Divide-and-Conquer strategy, how they isolate context, and how their architecture differs from multi-agent systems.",
        "modelAnswer": "Subagents implement Divide-and-Conquer by breaking a large task into focused subtasks with clear inputs, outputs, and acceptance criteria, delegated at runtime by a main orchestrator agent. Each subagent runs in a cleanly separated context; once finished, it returns only a synthesized final summary to the parent and is immediately shut down. Architecturally, subagents follow a Hierarchical (Hub-and-Spoke) topology controlled by a parent orchestrator, whereas multi-agent systems follow a Peer-to-Peer (Network) topology."
      },
      {
        "id": "v1-w11",
        "num": 11,
        "lessonId": "10",
        "slide": "L10 · Slides 25–26",
        "question": "Outline the three core levels in the Evolution of Repo Readiness (Level 1 Baseline, Level 2 Documented, Level 3 Agent-Ready) and the missing gaps each level solves.",
        "modelAnswer": "Level 1 (Baseline) establishes local formatters, linters, type-checkers, basic unit tests, and pinned dependencies to eliminate environment syntax errors and compilation guessing. Level 2 (Documented) codifies workflows through .env.example templates, architecture schemas, and robust AGENTS.md rules to eliminate reliance on tribal knowledge and provide explicit negative guardrails. Level 3 (Agent-Ready) enforces standards automatically via pre-commit hooks, CI pipelines, integration tests, and API schema docs, giving the agent an un-gameable validation loop prior to human code review."
      },
      {
        "id": "v1-w12",
        "num": 12,
        "lessonId": "11",
        "slide": "L11 · Slides 34–36, 39",
        "question": "Explain the three stages of the AI-Native Code Review Maturity Ladder and describe how a Stage 2 multi-agent review pipeline operates.",
        "modelAnswer": "Stage 0 relies solely on humans reviewing everything, which cannot scale with AI-generated code volume. Stage 1 introduces a single-agent reviewer (ideally with an auto-fix loop), which improves throughput but leaves quality gains on the table. Stage 2 uses a multi-agent, risk-tiered review system with built-in self-improvement and team standards stored in a skill knowledge base; a pull request is inspected in parallel by specialized agents (Security, Architecture, Code Quality, Performance) whose findings are synthesized by an Aggregate Judge."
      },
      {
        "id": "v1-w13",
        "num": 13,
        "lessonId": "12",
        "slide": "L12 · Slides 23–28",
        "question": "Compare SAST, DAST, and SCA in terms of testing approach, typical techniques, and where they fit in the software development lifecycle.",
        "modelAnswer": "SAST (Static Application Security Testing) is a white-box technique analyzing source code and binaries early in the SDLC (where fixes are cheapest) via pattern matching to catch issues like SQL injection and XSS. DAST (Dynamic Application Security Testing) is a black-box technique used throughout the SDLC that mimics real hackers via input fuzzing, session token manipulation, header testing, and brute-force rate-limit tests, yielding fewer false positives. SCA (Software Composition Analysis) audits open-source packages, IaC, and images via metadata inspection, transitive dependency resolution, and matching against vulnerability databases."
      },
      {
        "id": "v1-w14",
        "num": 14,
        "lessonId": "13",
        "slide": "L13 · Slides 23, 26–29",
        "question": "Explain the 'End of Localhost' concept and describe the essential components of a 'Roll Your Own Background Agent Platform.'",
        "modelAnswer": "'End of Localhost' shifts development from local machines to cloud sandboxes, eliminating 'works on my machine' dependency issues, ensuring reproducibility and control, running tests on dedicated instances, and enabling massive parallelizability. A custom background agent platform combines: (1) an ephemeral, reproducible dev environment; (2) full access to the codebase, services, build system, documentation, code search, logs, metrics, and production-derived read-only data; and (3) implicit automation for building, linting, running tests, and opening pull requests."
      },
      {
        "id": "v1-w15",
        "num": 15,
        "lessonId": "14",
        "slide": "",
        "question": "Name the three core components of AI-native team infrastructure and explain why unmanaged AI tool adoption creates risk.",
        "modelAnswer": "The three core components are an LLM gateway, an MCP portal, and an org-wide knowledge base. Without them, unmanaged token usage becomes a major infrastructure cost, agents lack governed access to enterprise data/tools, and teams cannot measure whether AI spend produces real engineering output."
      },
      {
        "id": "v1-w16",
        "num": 16,
        "lessonId": "15",
        "slide": "",
        "question": "Explain how the feedback loop in a software factory reduces the defect rate over time.",
        "modelAnswer": "Whenever a defect escapes into review or production, the team captures its root cause and encodes the lesson directly into the factory—as documentation, a skill, a lint rule, a test, or a tool—so autonomous agents permanently avoid repeating the same class of mistake."
      }
    ]
  },
  {
    "id": "v2",
    "code": "Variant 2",
    "badge": "Новый вариант",
    "title": "Variant 2 — Экзаменационный вариант II",
    "subtitle": "Составлен по полным слайдам лекций #01–#15 · 60 тестов × 0.4 б. = 24 б. + 16 письменных",
    "mcq": [
      {
        "id": "v2-q01",
        "num": 1,
        "lessonId": "01",
        "slide": "L01 · Slide 80",
        "question": "Which four professional areas are highlighted under Software Engineering Ethics in Lesson 01?",
        "options": [
          "Profitability, market competitiveness, rapid delivery, and patent exclusivity",
          "Confidentiality, competence, intellectual property rights, and computer misuse",
          "Acceptability, maintainability, efficiency, and dependability",
          "Requirements validation, process improvement, prototyping, and version control"
        ],
        "correct": 1,
        "explanation": "На слайде 80 выделены четыре направления этики SE: Confidentiality, Competence, Intellectual property rights и Computer misuse."
      },
      {
        "id": "v2-q02",
        "num": 2,
        "lessonId": "01",
        "slide": "L01 · Slides 114–115",
        "question": "Which two strategies are presented in Lesson 01 for coping with changing requirements in software processes?",
        "options": [
          "Strict waterfall phasing and formal contract freezing",
          "Hardware virtualization and batch processing",
          "Outsourcing specification and post-release auditing",
          "Prototyping and incremental delivery"
        ],
        "correct": 3,
        "explanation": "В разделе Coping with change (слайды 114–115) приведены два способа снизить цену изменений: Prototyping и Incremental Delivery."
      },
      {
        "id": "v2-q03",
        "num": 3,
        "lessonId": "01",
        "slide": "L01 · Slides 71–72",
        "question": "What two primary causes of software project failures are highlighted in Lesson 01?",
        "options": [
          "Increasing system complexity and failure to use software engineering methods",
          "Excessive documentation and reliance on high-level programming languages",
          "Using open-source libraries and deploying applications to cloud infrastructure",
          "High hardware acquisition costs and slow network bandwidth"
        ],
        "correct": 0,
        "explanation": "Слайды 71–72 называют две главные причины провалов проектов: рост сложности систем и отказ от методов Software Engineering."
      },
      {
        "id": "v2-q04",
        "num": 4,
        "lessonId": "02",
        "slide": "L02 · Slides 29–33",
        "question": "Which set lists the four agile development techniques specifically highlighted in Lesson 02?",
        "options": [
          "Waterfall phasing, formal SRS authoring, ethnography, and model-driven code generation",
          "Database normalization, interface freezing, batch compilation, and post-release validation",
          "User stories, refactoring, test-first development, and pair programming",
          "Context modeling, deployment diagramming, host-target execution, and licensing"
        ],
        "correct": 2,
        "explanation": "На слайдах 29–33 выделены четыре техники Agile: User stories, Refactoring, Test-first development и Pair programming."
      },
      {
        "id": "v2-q05",
        "num": 5,
        "lessonId": "02",
        "slide": "L02 · Slide 68",
        "question": "Which statement accurately characterizes non-functional requirements according to Lesson 02?",
        "options": [
          "They exclusively describe step-by-step inputs and outputs for individual user interface screens",
          "They often apply to the system as a whole and may relate to emergent properties such as reliability, response time, and memory use",
          "They are optional implementation hints that never involve timing constraints, process constraints, or standards",
          "They are written only after software deployment to evaluate customer satisfaction"
        ],
        "correct": 1,
        "explanation": "Слайд 68: NFR задают ограничения ко всей системе целиком и связаны с эмерджентными свойствами (reliability, response time, memory use)."
      },
      {
        "id": "v2-q06",
        "num": 6,
        "lessonId": "02",
        "slide": "L02 · Slide 95",
        "question": "In requirements specification, how does Lesson 02 define use cases?",
        "options": [
          "Free-form prose paragraphs written exclusively for database administrators",
          "Automated unit test scripts written before production code is implemented",
          "Hardware topology charts showing server clusters and network links",
          "A way of describing interactions between users and a system using a graphical model and structured text"
        ],
        "correct": 3,
        "explanation": "Слайд 95 определяет Use cases как описание взаимодействий между пользователями и системой через графическую модель и структурированный текст."
      },
      {
        "id": "v2-q07",
        "num": 7,
        "lessonId": "02",
        "slide": "L02 · Slide 98",
        "question": "According to Lesson 02, when does a software requirements specification (SRS) need to be especially detailed and precise?",
        "options": [
          "When the system is to be developed by a separate company, such as through outsourcing",
          "When an in-house team uses an iterative development process with continuous customer access",
          "When a small startup builds a prototype using whiteboard user stories",
          "When requirements are already guaranteed never to change after system installation"
        ],
        "correct": 0,
        "explanation": "Согласно слайду 98, при передаче разработки сторонней компании (outsourcing) SRS должен быть максимально детальным и точным."
      },
      {
        "id": "v2-q08",
        "num": 8,
        "lessonId": "03",
        "slide": "L03 · Slides 24–25, 29",
        "question": "Which organization controls the UML standard, and what two core components does UML define?",
        "options": [
          "The IEEE Computer Society; it defines a compiler and a runtime virtual machine",
          "The World Wide Web Consortium (W3C); it defines a database schema and a query language",
          "The Object Management Group (OMG); it defines a graphical notation and a single meta-model",
          "The Apache Software Foundation; it defines a testing framework and a build pipeline"
        ],
        "correct": 2,
        "explanation": "Слайды 24–25 и 29: стандарт UML контролирует консорциум OMG; UML задаёт графическую нотацию и единую метамодель (meta-model)."
      },
      {
        "id": "v2-q09",
        "num": 9,
        "lessonId": "03",
        "slide": "L03 · Slide 47",
        "question": "In system modeling, what is the difference between static and dynamic structural models?",
        "options": [
          "Static models are written in natural language, whereas dynamic models are written in SQL",
          "Static models show external system boundaries, whereas dynamic models show legal licensing terms",
          "Static models are used only in waterfall projects, whereas dynamic models are used only in Scrum",
          "Static models show the organization of the system design, whereas dynamic models show the organization of the system when it is executing"
        ],
        "correct": 3,
        "explanation": "На слайде 47 Structural models делятся на static (структура дизайна системы) и dynamic (структура системы во время выполнения)."
      },
      {
        "id": "v2-q10",
        "num": 10,
        "lessonId": "03",
        "slide": "L03 · Slide 75",
        "question": "According to Bass et al. (2012), as presented in Lesson 03, what are the three main advantages of explicitly designing and documenting software architecture?",
        "options": [
          "Zero maintenance cost, automatic code generation, and elimination of unit testing",
          "Stakeholder communication, system analysis, and large-scale reuse",
          "Faster CPU clock speed, reduced memory hardware prices, and simplified user licensing",
          "Guaranteed requirements stability, shorter user stories, and smaller development teams"
        ],
        "correct": 1,
        "explanation": "Слайд 75 (Bass et al., 2012): явное проектирование архитектуры даёт Stakeholder communication, System analysis и Large-scale reuse."
      },
      {
        "id": "v2-q11",
        "num": 11,
        "lessonId": "03",
        "slide": "L03 · Slides 108–111",
        "question": "What do application architectures capture, and which trio represents examples given in Lesson 03?",
        "options": [
          "The principal reusable characteristics of a class of systems; examples include transaction processing, information, and language processing systems",
          "The physical wiring of computer hardware; examples include routers, CPUs, and solid-state drives",
          "The individual coding style rules of a team; examples include indentation, naming, and comments",
          "The legal distribution rights of software; examples include proprietary, shareware, and public-domain licenses"
        ],
        "correct": 0,
        "explanation": "Слайды 108–111: Application architectures отражают переиспользуемые черты целых классов систем — Transaction processing, Information и Language processing systems."
      },
      {
        "id": "v2-q12",
        "num": 12,
        "lessonId": "03",
        "slide": "L03 · Slide 159",
        "question": "What does Lesson 03 emphasize about open-source licensing and code ownership?",
        "options": [
          "Publishing source code under an open-source model automatically transfers ownership to the public domain with no restrictions",
          "Open-source software cannot legally be used by commercial enterprises or server infrastructure",
          "Free availability of source code does not mean anyone can do whatever they wish with it, because the developer legally still owns the code",
          "Open-source projects prohibit volunteer developers from contributing over the Internet"
        ],
        "correct": 2,
        "explanation": "Слайд 159: открытость кода не означает отсутствие правил — юридически автор сохраняет права и задаёт условия лицензией."
      },
      {
        "id": "v2-q13",
        "num": 13,
        "lessonId": "04",
        "slide": "L04 · Slide 16",
        "question": "Which fundamental principle of software testing is expressed by Edsger Dijkstra's well-known quote?",
        "options": [
          "Automated unit tests guarantee complete conformance between a program and its formal specification",
          "Exhaustive black-box testing eliminates all residual defects before a system enters production",
          "Testing can only show the presence of errors in software, never prove their absence",
          "Development testing should always be performed after user acceptance testing to reduce debugging costs"
        ],
        "correct": 2,
        "explanation": "Высказывание Дейкстры: «Testing can only show the presence of errors, not their absence» — тестирование выявляет ошибки, но не доказывает их полное отсутствие."
      },
      {
        "id": "v2-q14",
        "num": 14,
        "lessonId": "04",
        "slide": "L04 · Slides 42–45",
        "question": "In component testing, which type of interface allows one component to request a service from another component by sending it a message?",
        "options": [
          "Parameter interface",
          "Shared memory interface",
          "Procedural interface",
          "Message passing interface"
        ],
        "correct": 3,
        "explanation": "В Message passing interfaces один компонент запрашивает сервис у другого, отправляя сообщение (в отличие от Parameter, Shared memory и Procedural)."
      },
      {
        "id": "v2-q15",
        "num": 15,
        "lessonId": "04",
        "slide": "L04 · Slide 64",
        "question": "What characterizes scenario testing as an approach to release testing?",
        "options": [
          "Devising realistic stories of typical system usage that real users can relate to and deriving test cases from them",
          "Inspecting every branch and loop condition in the source code to verify internal control-flow correctness",
          "Writing automated unit tests strictly before implementing any production code in a Red-Green-Refactor cycle",
          "Continuously increasing transaction volume until system throughput drops below contractual thresholds"
        ],
        "correct": 0,
        "explanation": "Scenario testing строит тест-кейсы для release testing на основе реалистичных историй типичного использования системы."
      },
      {
        "id": "v2-q16",
        "num": 16,
        "lessonId": "04",
        "slide": "L04 · Slide 126",
        "question": "What handover problem commonly occurs when an agile development team transfers a system to a plan-based evolution team?",
        "options": [
          "The evolution team inherits excessive formal specifications that cannot be translated into source code",
          "The evolution team expects detailed documentation to support evolution, which is not produced in agile processes",
          "The evolution team is forced to remove automated regression suites because plan-based processes forbid testing",
          "The evolution team cannot modify user interfaces because agile teams never communicate with customers"
        ],
        "correct": 1,
        "explanation": "При передаче от agile-разработки к plan-based сопровождению команда эволюции ожидает подробную документацию, которой в agile-процессе обычно нет."
      },
      {
        "id": "v2-q17",
        "num": 17,
        "lessonId": "04",
        "slide": "L04 · Slide 187",
        "question": "Which code 'bad smell' occurs when the same group of data items (class fields or method parameters) repeatedly appears together across several places in a program and should be encapsulated in an object?",
        "options": [
          "Speculative generality",
          "Long methods",
          "Data clumping",
          "Duplicate code"
        ],
        "correct": 2,
        "explanation": "Data clumping — повторение одной и той же группы полей или параметров в разных местах программы; её стоит объединить в отдельный объект."
      },
      {
        "id": "v2-q18",
        "num": 18,
        "lessonId": "05a",
        "slide": "L05 · Slides 65–66",
        "question": "How does a refinement-based formal method differ from a verification-based formal method?",
        "options": [
          "Refinement relies exclusively on informal user testing, whereas verification relies on mathematical models",
          "Refinement evaluates operational security policies, whereas verification measures hardware mean time to failure",
          "Refinement applies only after a system enters phase-out, whereas verification is restricted to requirements elicitation",
          "Refinement systematically transforms a specification into a lower-level implementation, whereas verification proves equivalence between two representations"
        ],
        "correct": 3,
        "explanation": "Refinement-based методы (например, B method) систематически трансформируют спецификацию в реализацию, а verification-based доказывают эквивалентность двух представлений."
      },
      {
        "id": "v2-q19",
        "num": 19,
        "lessonId": "05a",
        "slide": "L05 · Slide 106",
        "question": "Which reliability metric is measured by counting the number of system failures given a number of service requests, irrespective of the time over which those demands occur?",
        "options": [
          "Mean Time to Failure (MTTF)",
          "Probability of Failure on Demand (POFOD)",
          "Rate of Occurrence of Failures (ROCOF)",
          "System Availability"
        ],
        "correct": 1,
        "explanation": "POFOD (Probability of Failure on Demand) измеряет вероятность отказа при поступлении запроса независимо от интервала времени."
      },
      {
        "id": "v2-q20",
        "num": 20,
        "lessonId": "05b",
        "slide": "L05 · Slide 218",
        "question": "Which of the following is identified in the lecture as a key problem impeding systematic software reuse?",
        "options": [
          "The 'not-invented-here' syndrome, along with the effort required to maintain component libraries and adapt components",
          "The inability of reusable components to comply with industry standards or improve system dependability",
          "The requirement that all reused components must be written in assembly language for real-time execution",
          "The complete absence of any cost or schedule reduction when reusing existing application families"
        ],
        "correct": 0,
        "explanation": "Ключевые барьеры Software Reuse: синдром «Not-invented-here», затраты на ведение библиотек, поиск и адаптацию компонентов."
      },
      {
        "id": "v2-q21",
        "num": 21,
        "lessonId": "05b",
        "slide": "L05 · Slides 263, 266",
        "question": "Why does the lecture note that C is often preferred over Java for real-time software engineering?",
        "options": [
          "Java cannot run on embedded hardware devices that use standard operating system kernels",
          "Object-oriented systems incur performance overhead to mediate attribute access and operation calls, which can prevent meeting real-time deadlines",
          "Real-time systems only require correct computational outputs and are unaffected by response timing",
          "C automatically provides formal mathematical proof that all concurrent processes are deadlock-free"
        ],
        "correct": 1,
        "explanation": "В real-time критично соблюдение дедлайнов; ООП-языки (вроде Java) добавляют накладные расходы и непредсказуемые паузы, поэтому часто выбирают C."
      },
      {
        "id": "v2-q22",
        "num": 22,
        "lessonId": "06",
        "slide": "L06 · Slide 34",
        "question": "How does the Transformer architecture enable modern LLMs to process input text efficiently?",
        "options": [
          "By converting source code into deterministic if/then decision trees before generating tokens",
          "By processing words strictly sequentially one token at a time using recurrent hidden loops",
          "By using self-attention mechanisms to process entire sequences of words in parallel rather than one word at a time",
          "By querying external SQL databases during every forward pass to verify factual accuracy"
        ],
        "correct": 2,
        "explanation": "На слайде 34 указано, что архитектура Transformer использует механизм self-attention для параллельной обработки целых последовательностей слов вместо пословной обработки."
      },
      {
        "id": "v2-q23",
        "num": 23,
        "lessonId": "06",
        "slide": "L06 · Slide 26",
        "question": "What distinguishes the training of Reasoning Models from standard three-stage LLM training?",
        "options": [
          "Extending training with chain-of-thought reasoning traces, tool-use integration, and reinforcement learning to evaluate reasoning steps and backtrack",
          "Skipping self-supervised pretraining entirely and training only on curated human preference pairs",
          "Removing all transformer self-attention layers in favor of rule-based symbolic compilers",
          "Restricting training corpora solely to Wikipedia articles without any programming code"
        ],
        "correct": 0,
        "explanation": "Слайд 26 показывает, что reasoning-модели дообучаются на цепочках рассуждений (chain-of-thought traces), интеграции инструментов и RL для оценки шагов рассуждения и отката (backtrack)."
      },
      {
        "id": "v2-q24",
        "num": 24,
        "lessonId": "06",
        "slide": "L06 · Slides 53–56",
        "question": "How does an AI Agent fundamentally differ from both traditional Bots and AI Assistants?",
        "options": [
          "Bots use vector databases, AI Assistants use rigid if/then menus, and AI Agents only answer single-turn trivia",
          "Bots run on cloud GPUs, AI Assistants run in terminals, and AI Agents cannot call external software tools",
          "Bots and AI Assistants own their own control loops, whereas AI Agents wait for manual user confirmation after every word",
          "Bots follow rigid if/then rules and AI Assistants rely on constant turn-by-turn human prompting, whereas AI Agents take a high-level goal, independently plan micro-tasks, and execute them via tools"
        ],
        "correct": 3,
        "explanation": "Слайды 53–56 чётко разделяют системы: Bots работают по жёстким правилам if/then, AI Assistants требуют постоянного промптинга шаг за шагом, а AI Agents сами декомпозируют высокоуровневую цель и выполняют подзадачи через инструменты."
      },
      {
        "id": "v2-q25",
        "num": 25,
        "lessonId": "07",
        "slide": "L07 · Slides 26–28",
        "question": "What is the conceptual distinction between Function Calling and Tool Use in agentic AI?",
        "options": [
          "Function Calling is used only for Python scripts, while Tool Use is used only for web browsers",
          "Function Calling is the underlying technical protocol where the model outputs a structured payload (e.g., JSON), while Tool Use is the macro capability or design pattern for interacting with the environment",
          "Function Calling executes code inside the LLM weights, while Tool Use disables structured outputs",
          "Function Calling applies exclusively to multi-agent teams, while Tool Use applies only to single-shot chatbots"
        ],
        "correct": 1,
        "explanation": "На слайдах 26–28 показано: Function Calling — это технический протокол выдачи структурированного JSON-запроса (имя функции и аргументы), а Tool Use — макропаттерн взаимодействия агента с внешней средой."
      },
      {
        "id": "v2-q26",
        "num": 26,
        "lessonId": "07",
        "slide": "L07 · Slides 50, 52",
        "question": "How does MCP simplify integration scaling across M LLM hosts and N external tools, and what output protocol does it enforce?",
        "options": [
          "It converts M + N connectors into M × N custom adapters using XML-SOAP envelopes",
          "It eliminates all servers by embedding N tool runtimes inside each host via binary gRPC",
          "It requires M² connectors across hosts while using unstructured plain-text responses",
          "It reduces integration effort from M × N custom connectors to M + N connectors and enforces consistent formatting via JSON-RPC"
        ],
        "correct": 3,
        "explanation": "На слайдах 50 и 52 подчёркнуто, что MCP сокращает сложность интеграций с M × N до M + N коннекторов и обеспечивает единый формат обмена на базе JSON-RPC."
      },
      {
        "id": "v2-q27",
        "num": 27,
        "lessonId": "07",
        "slide": "L07 · Slide 54",
        "question": "In the MCP runtime flow, how does the host initially discover what tools an MCP server offers?",
        "options": [
          "The LLM guesses function names from pretraining data until the server stops returning HTTP 404 errors",
          "The MCP Client calls tools/list on the MCP server, which returns JSON tool names, summaries, and schemas injected into the model's context",
          "The MCP Server pushes compiled binary executables directly into the user's IDE workspace",
          "The developer manually pastes every tool's source code into each user prompt before execution"
        ],
        "correct": 1,
        "explanation": "По слайду 54 сначала MCP Client вызывает tools/list у сервера, сервер возвращает JSON с описаниями и схемами инструментов, а Host подставляет этот JSON в контекст модели."
      },
      {
        "id": "v2-q28",
        "num": 28,
        "lessonId": "07",
        "slide": "L07 · Slide 10",
        "question": "When an LLM inside a coding agent loop (such as Cursor, Windsurf, or Claude Code) emits a tool call, where is that tool actually executed?",
        "options": [
          "Inside the LLM's self-attention transformer layers on the inference GPU",
          "Inside the model provider's pretraining pipeline before the next token is sampled",
          "Off-LLM by the coding agent client, which runs the tool and feeds the result back into the loop",
          "Directly inside the user's browser cache without notifying the agent client"
        ],
        "correct": 2,
        "explanation": "Слайд 10 подчёркивает: «Sometimes the LLM issues tool calls which the client executes (off-LLM)» — сама LLM лишь генерирует вызов, а выполняет его клиентская обвязка."
      },
      {
        "id": "v2-q29",
        "num": 29,
        "lessonId": "08",
        "slide": "L08 · Slide 42",
        "question": "During the Activation phase of Progressive Disclosure for Agent Skills, what acts as the semantic trigger to load a skill's full SKILL.md instructions?",
        "options": [
          "The skill's description metadata matching the intent of the user's prompt",
          "A hardcoded line number specified manually by the user in every prompt",
          "The total byte size of Python files stored inside the optional scripts/ directory",
          "The alphabetical order of folders located in the agent's root directory"
        ],
        "correct": 0,
        "explanation": "На слайде 42 указано, что на этапе Activation описание навыка (description) служит семантическим триггером: при совпадении с намерением промпта агент динамически подгружает полный SKILL.md."
      },
      {
        "id": "v2-q30",
        "num": 30,
        "lessonId": "08",
        "slide": "L08 · Slide 30",
        "question": "What is RePPIT in the context of Agent Skill categories?",
        "options": [
          "A sandboxing hypervisor designed to isolate browser parsing skills in cloud VMs",
          "A binary serialization protocol replacing YAML frontmatter inside SKILL.md files",
          "A repository readiness scoring website requiring an 80% threshold per tier",
          "A 5-step framework designed to train engineers and AI coding agents to ship production-quality code 2–3x faster"
        ],
        "correct": 3,
        "explanation": "Слайд 30 определяет RePPIT как 5-шаговый фреймворк (в категории Code understanding and planning), помогающий инженерам и агентам выпускать production-код в 2–3 раза быстрее."
      },
      {
        "id": "v2-q31",
        "num": 31,
        "lessonId": "08",
        "slide": "L08 · Slides 49, 52",
        "question": "Which pair of best practices is recommended in Lesson 08 when designing and maintaining Agent Skills?",
        "options": [
          "Bundle ten unrelated workflows into one mega-skill and avoid automated verification checks",
          "Keep scope focused (one skill, one clearly defined task) and maintain a verification skill so the agent can check its own work in an improvement loop",
          "Embed full project credentials inside SKILL.md and disable progressive disclosure for faster startup",
          "Rewrite every CLI utility from scratch in natural language prompts rather than calling scripts"
        ],
        "correct": 1,
        "explanation": "Слайды 49 и 52 рекомендуют принцип «one skill, one clearly defined task» (фокусированный скоуп) и поддержку verification skill для цикла самопроверки и улучшения результата."
      },
      {
        "id": "v2-q32",
        "num": 32,
        "lessonId": "08",
        "slide": "L08 · Slide 63",
        "question": "According to Lesson 08, what recurring tension ('see-saw') characterizes the historical evolution of IDEs?",
        "options": [
          "Functionality consolidation versus developer customization",
          "Cloud compilation versus physical floppy-disk deployment",
          "Open-source licensing versus mandatory closed-source compilers",
          "Graphical user interfaces versus complete elimination of text editors"
        ],
        "correct": 0,
        "explanation": "На слайде 63 отмечено, что в эволюции IDE всегда наблюдается баланс («see-saw») между консолидацией функциональности (functionality consolidation) и кастомизацией под разработчика (developer customization)."
      },
      {
        "id": "v2-q33",
        "num": 33,
        "lessonId": "09",
        "slide": "L09 · Slides 39–40",
        "question": "How does the Divide-and-Conquer strategy used by Subagents improve reliability on complex engineering tasks?",
        "options": [
          "By merging all subtasks into one giant context window so a single agent sees every raw log simultaneously",
          "By removing acceptance criteria so subagents can freely redefine project requirements",
          "By breaking large tasks into smaller subtasks with clear input, output, and acceptance criteria verified at each step, lowering error probability and easing bug localization",
          "By running identical duplicate prompts across multiple models without delegating distinct workstreams"
        ],
        "correct": 2,
        "explanation": "На слайдах 39–40 описана стратегия Divide and Conquer: разбивка большой задачи на подзадачи с чёткими входами, выходами и критериями приёмки снижает вероятность ошибок и упрощает их локализацию."
      },
      {
        "id": "v2-q34",
        "num": 34,
        "lessonId": "09",
        "slide": "L09 · Slides 33–34",
        "question": "Which predefined Hook event type intercepts an agent immediately before it executes a tool, making it ideal for blocking sensitive actions?",
        "options": [
          "PostToolUse",
          "PreToolUse",
          "PreCompact",
          "UserPromptSubmit"
        ],
        "correct": 1,
        "explanation": "Событие PreToolUse (слайды 33–34) срабатывает непосредственно перед вызовом инструмента и позволяет детерминированно заблокировать опасное или чувствительное действие."
      },
      {
        "id": "v2-q35",
        "num": 35,
        "lessonId": "09",
        "slide": "L09 · Slides 38, 43",
        "question": "What happens to a Subagent after it finishes executing its delegated narrow subtask?",
        "options": [
          "It transfers its entire raw token transcript into the parent's context and remains idle permanently",
          "It promotes itself to replace the main orchestrator agent for the remainder of the session",
          "It automatically merges its branch to production without notifying the orchestrator",
          "It returns only a synthesized final summary message to the parent agent and is immediately shut down"
        ],
        "correct": 3,
        "explanation": "На слайдах 38 и 43 указано, что по завершении узкой задачи субагент возвращает родителю только сжатый итоговый ответ (synthesized summary / only final message) и немедленно завершается."
      },
      {
        "id": "v2-q36",
        "num": 36,
        "lessonId": "09",
        "slide": "L09 · Slide 60",
        "question": "Which operational workflow defines the role of an 'Agent Manager' as contrasted with Traditional and AI-Assisted developers?",
        "options": [
          "Plan tasks → Configure context → Manage multiple Agents → Review results → Continuously optimize",
          "Write code manually → Compile locally → Email patches → Deploy code",
          "Guide a single autocomplete model → Accept inline suggestions → Deploy code",
          "Disable configuration files → Prompt ad hoc → Skip reviews → Ship directly"
        ],
        "correct": 0,
        "explanation": "Слайд 60 задаёт цикл работы Agent Manager: Plan tasks → Configure context → Manage multiple Agents → Review results → Continuously optimize."
      },
      {
        "id": "v2-q37",
        "num": 37,
        "lessonId": "10",
        "slide": "L10 · Slides 25–26",
        "question": "What pass threshold is typically required to clear a repository readiness tier, and what core gap does Level 2 (Documented) eliminate?",
        "options": [
          "50% threshold; Level 2 eliminates the need for version control systems",
          "100% threshold; Level 2 eliminates all runtime bugs in production databases",
          "80% threshold; Level 2 eliminates reliance on tribal knowledge using .env.example templates, architecture schemas, and AGENTS.md",
          "60% threshold; Level 2 eliminates linters and type-checkers from local workflows"
        ],
        "correct": 2,
        "explanation": "На слайдах 25–26 указано, что для прохождения уровня обычно нужен порог 80%, а Level 2 (Documented) устраняет зависимость от tribal knowledge через .env.example, архитектурные схемы и AGENTS.md."
      },
      {
        "id": "v2-q38",
        "num": 38,
        "lessonId": "10",
        "slide": "L10 · Slide 45",
        "question": "What notable drawback (con) of local multi-agent orchestrators (such as Conductor, Cursor parallel agents, or Claude Code Swarms) is identified in Lesson 10?",
        "options": [
          "Shared local resources such as databases and open ports are not completely isolated, and UIs can be occasionally rigid",
          "They cannot create Git branches or run unit tests in local repositories",
          "They require purchasing dedicated on-premises mainframe hardware for every developer",
          "They prevent engineers from using AGENTS.md or MCP servers during local runs"
        ],
        "correct": 0,
        "explanation": "Слайд 45 называет два минуса локальных оркестраторов: иногда жёсткий UI и неполная изоляция общих локальных ресурсов (баз данных и портов)."
      },
      {
        "id": "v2-q39",
        "num": 39,
        "lessonId": "10",
        "slide": "L10 · Slide 23",
        "question": "Which list accurately reflects the four structural pillars of an agent-ready codebase?",
        "options": [
          "Monolithic single-file scripts, implicit tribal conventions, multi-step manual builds, and hidden env configs",
          "Prompt-only workflows, disabled linters, unpinned dependencies, and manual deployment checklists",
          "Hardcoded credentials, duplicated documentation, flat unindexed folders, and manual SSH tunnels",
          "Dedicated AI & Rule Directories, Progressive Disclosure, Modular Code Layout, and Single-Command Ergonomics"
        ],
        "correct": 3,
        "explanation": "Слайд 23 выделяет 4 структурных столпа agent-ready кодовой базы: Dedicated AI & Rule Directories, Progressive Disclosure, Modular Code Layout и Single-Command Ergonomics."
      },
      {
        "id": "v2-q40",
        "num": 40,
        "lessonId": "11",
        "slide": "L11 · Slides 39, 41",
        "question": "In the multi-agent AI-Native Code Review architecture shown in Lesson 11, what component consolidates outputs from specialized Security, Architecture, Code Quality, and Performance review agents?",
        "options": [
          "A static syntax formatter",
          "An automated merge bot that bypasses all comments",
          "An Aggregate Judge",
          "A Git worktree dispatcher"
        ],
        "correct": 2,
        "explanation": "На схеме слайда 39 выводы четырёх профильных ревью-агентов (Security, Architecture, Code Quality, Performance) поступают в финальный узел Aggregate Judge."
      },
      {
        "id": "v2-q41",
        "num": 41,
        "lessonId": "11",
        "slide": "L11 · Slide 49",
        "question": "How should an agentic code reviewer allocate LLM models to optimize cost efficiency according to Lesson 11?",
        "options": [
          "Use the most expensive frontier model for every step, including simple context gathering",
          "Use a cheap/fast model for code context, a smaller/medium higher-reasoning model for browser use, and a frontier model for deep bug analysis",
          "Use a cheap/fast model exclusively for deep security analysis and a frontier model only for formatting",
          "Rotate models randomly on each pull request regardless of task complexity"
        ],
        "correct": 1,
        "explanation": "Слайд 49 распределяет модели по сложности: Code context → cheap/fast model, Browser use → smaller/medium model с более высоким reasoning, Deep bug analysis → frontier model."
      },
      {
        "id": "v2-q42",
        "num": 42,
        "lessonId": "11",
        "slide": "L11 · Slide 50",
        "question": "Which two real-world artifacts are recommended for evaluating the effectiveness of an agentic code reviewer?",
        "options": [
          "Synthetic hello-world snippets and developer typing speed benchmarks",
          "Total lines of code added per sprint and count of open Slack channels",
          "Number of stylistic nitpicks posted and average comment word count",
          "Historical pull requests with known bugs and detected production incidents that required reverts"
        ],
        "correct": 3,
        "explanation": "На слайде 50 (Evaluations) указаны два практических ориентира для оценки ревью-агента: исторические PR с известными багами и выявленные инциденты с откатами (reverts)."
      },
      {
        "id": "v2-q43",
        "num": 43,
        "lessonId": "11",
        "slide": "L11 · Slides 43, 45",
        "question": "What do the code review acronyms LGTM and WIP signify on a pull request?",
        "options": [
          "LGTM ('Looks Good To Me') approves the PR as ready to merge; WIP ('Work In Progress') marks the PR as incomplete and not ready to merge",
          "LGTM blocks merging due to missing tests; WIP grants emergency approval for hotfix deployment",
          "LGTM requests an automated linter run; WIP triggers a production rollback",
          "LGTM indicates a draft architecture document; WIP confirms security audit sign-off"
        ],
        "correct": 0,
        "explanation": "Согласно слайдам 43 и 45, LGTM («Looks Good To Me») означает одобрение PR к слиянию, а WIP («Work In Progress») помечает незавершённый PR, который пока нельзя мержить."
      },
      {
        "id": "v2-q44",
        "num": 44,
        "lessonId": "12",
        "slide": "L12 · Slide 26",
        "question": "Which set of testing techniques is characteristic of Dynamic Application Security Testing (DAST), and what advantage does it offer over SAST?",
        "options": [
          "AST pattern matching and transitive dependency resolution; runs only before code is written",
          "Static binary disassembly and package manifest inspection; guarantees zero runtime overhead",
          "Input fuzzing, session token manipulation, configuration/header testing, and brute-force rate-limit tests; offers fewer false positives",
          "Prompt compaction and context window summarization; eliminates all authentication requirements"
        ],
        "correct": 2,
        "explanation": "Слайд 26 относит к техникам DAST input fuzzing, манипуляцию токенами сессий, тестирование конфигураций/заголовков и brute-force тесты rate-limit, отмечая меньшее число ложных срабатываний (fewer false positives)."
      },
      {
        "id": "v2-q45",
        "num": 45,
        "lessonId": "12",
        "slide": "L12 · Slides 39, 41",
        "question": "How do 'Tool misuse' and 'Code attacks' differ among new AI agent attack vectors?",
        "options": [
          "Tool misuse targets only static CSS files, whereas code attacks only target Jira tickets",
          "Tool misuse manipulates an agent via deceptive prompts to abuse its integrated tools, whereas code attacks exploit an agent's ability to execute code to gain unauthorized access to the execution environment",
          "Tool misuse steals SSL certificates during TLS handshakes, whereas code attacks block network firewalls",
          "Tool misuse happens exclusively in human code reviews, whereas code attacks occur only in offline documentation"
        ],
        "correct": 1,
        "explanation": "По слайдам 39 и 41 Tool misuse обманными промптами заставляет агента злоупотребить подключёнными инструментами, а Code attacks эксплуатируют право агента запускать код для несанкционированного доступа к среде выполнения."
      },
      {
        "id": "v2-q46",
        "num": 46,
        "lessonId": "12",
        "slide": "L12 · Slide 33",
        "question": "Which common security practice grants a coding agent only scoped credentials and restricted read/write limits instead of full developer or admin access?",
        "options": [
          "Least-Privilege Agent Identities",
          "Automated Penetration Testing",
          "Context Window Compaction",
          "Unrestricted Local Execution"
        ],
        "correct": 0,
        "explanation": "Слайд 33 описывает практику Least-Privilege Agent Identities: агенту выдаются строго ограниченные учётные данные и права чтения/записи вместо полных прав разработчика или администратора."
      },
      {
        "id": "v2-q47",
        "num": 47,
        "lessonId": "12",
        "slide": "L12 · Slide 53",
        "question": "Why is 'nondeterministic analysis' considered a serious limitation when using LLMs for security vulnerability detection?",
        "options": [
          "Because deterministic regex linters always consume more GPU memory than frontier LLMs",
          "Because LLMs refuse to analyze any source code written in statically typed languages",
          "Because running the exact same prompt multiple times can yield different results, leaving uncertainty about whether all vulnerabilities were caught",
          "Because nondeterministic scans automatically commit unverified patches to the main branch"
        ],
        "correct": 2,
        "explanation": "На слайде 53 указано, что из-за недетерминированности (nondeterministic analysis) повторный запуск одного и того же промпта даёт разные результаты, поэтому нельзя быть уверенным, что найдены все уязвимости."
      },
      {
        "id": "v2-q48",
        "num": 48,
        "lessonId": "13",
        "slide": "L13 · Slide 28",
        "question": "In a 'Roll Your Own Background Agent Platform', what type of production data access is typically provided to ephemeral agent environments?",
        "options": [
          "Unrestricted read-write administrative access to live customer payment tables",
          "Production-derived read-only data alongside codebase, logs, metrics, and code search",
          "Zero access to logs, metrics, or build systems to prevent context expansion",
          "Manual CSV exports emailed to the agent after each compilation step"
        ],
        "correct": 1,
        "explanation": "Слайд 28 перечисляет компоненты собственной платформы фоновых агентов: эфемерная воспроизводимая среда с доступом к коду, сервисам, логам, метрикам и production-derived (read-only) данным."
      },
      {
        "id": "v2-q49",
        "num": 49,
        "lessonId": "13",
        "slide": "L13 · Slide 32",
        "question": "What distinguishes Coder among the sandbox and cloud development providers introduced in Lesson 13?",
        "options": [
          "It is an in-editor autocomplete plugin limited exclusively to JavaScript files",
          "It is a serverless GPU training platform with no support for cloud dev environments",
          "It is a public SaaS-only code review tool that forbids on-premises deployment",
          "It is a self-hosted platform that runs cloud development environments and AI coding agents on your own cloud or on-premises infrastructure"
        ],
        "correct": 3,
        "explanation": "На слайде 32 Coder определён как self-hosted платформа, позволяющая запускать облачные среды разработки и ИИ-агентов в собственном облаке или на on-premises инфраструктуре компании."
      },
      {
        "id": "v2-q50",
        "num": 50,
        "lessonId": "13",
        "slide": "L13 · Slide 47",
        "question": "What is the core architectural purpose of Multi-Agent Patterns?",
        "options": [
          "To merge all tools, memory, and responsibilities into one overloaded monolithic agent",
          "To eliminate human oversight and disable failure handling across distributed systems",
          "To provide reusable designs defining how multiple specialized agents divide work, communicate, route tasks, set context boundaries, and handle failures",
          "To replace Git repositories with ephemeral in-memory key-value stores"
        ],
        "correct": 2,
        "explanation": "Согласно слайду 47, Multi-Agent Patterns — это переиспользуемые архитектурные схемы разделения работы, коммуникации, маршрутизации задач, границ контекста и обработки сбоев между специализированными агентами."
      },
      {
        "id": "v2-q51",
        "num": 51,
        "lessonId": "13",
        "slide": "L13 · Slide 57",
        "question": "Under the 'Planning, scoping, architecting' meta skill for multi-agent orchestration, what work cadence is recommended?",
        "options": [
          "Deciding task complexity before starting and structuring work into planning windows plus quick task windows",
          "Starting coding immediately without scoping and relying on background agents to guess architecture",
          "Limiting every engineering session to a single unstructured 8-hour debugging chat",
          "Avoiding upfront complexity assessment so all tasks receive identical compute budgets"
        ],
        "correct": 0,
        "explanation": "Слайд 57 рекомендует заранее оценивать сложность задач, удерживать контроль над контекстом и разделять работу на окна планирования и окна быстрых задач (planning windows + quick task windows)."
      },
      {
        "id": "v2-q52",
        "num": 52,
        "lessonId": "14",
        "slide": "L14 · AI-Native Team Infrastructure",
        "question": "Why does an AI-native organization maintain an org-wide knowledge base alongside an LLM gateway and MCP portal?",
        "options": [
          "To store compiled binary artifacts instead of using a container registry",
          "To give both humans and agents shared, authoritative context on architecture, standards, and business rules across repositories",
          "To replace automated unit tests with prose descriptions of expected behavior",
          "To prevent engineers from using version control systems like Git"
        ],
        "correct": 1,
        "explanation": "Общеорганизационная база знаний даёт всем агентам и командам единый актуальный источник архитектурных правил, стандартов и доменного контекста."
      },
      {
        "id": "v2-q53",
        "num": 53,
        "lessonId": "14",
        "slide": "L14 · AI-Native Team Infrastructure",
        "question": "Which combination best reflects the four core capability groups of an LLM gateway?",
        "options": [
          "API caching, observability, robustness, and governance",
          "Hardware assembly, payroll processing, marketing analytics, and recruiting",
          "UI wireframing, CSS animation, font hosting, and image compression",
          "Unit testing, beta testing, acceptance testing, and waterfall sign-off"
        ],
        "correct": 0,
        "explanation": "Четыре группы возможностей LLM gateway: API caching, observability, robustness (fallback/routing/rate limiting) и governance (контроль доступа, PII, фильтрация)."
      },
      {
        "id": "v2-q54",
        "num": 54,
        "lessonId": "14",
        "slide": "L14 · AI-Native Team Infrastructure",
        "question": "What business problem makes observability and metrics essential in AI-native team infrastructure?",
        "options": [
          "LLMs cannot output JSON without an external analytics dashboard",
          "Organizations need visibility to prove that growing token spend actually converts into shipped engineering output",
          "Code repositories cannot be cloned unless every commit includes a token count",
          "Agents refuse to run unit tests without a billing report"
        ],
        "correct": 1,
        "explanation": "Наблюдаемость и метрики нужны, чтобы отслеживать реальные затраты на токены и видеть, как они превращаются в полезный результат разработки."
      },
      {
        "id": "v2-q55",
        "num": 55,
        "lessonId": "14",
        "slide": "L14 · AI-Native Team",
        "question": "What distinguishes an AI-native engineering team from a traditional team that simply installs an autocomplete plugin?",
        "options": [
          "An AI-native team integrates governed AI workflows end-to-end across coding, deployment, log monitoring, incident diagnosis, and maintenance from day one",
          "An AI-native team forbids human engineers from reading pull requests or architecture diagrams",
          "An AI-native team disables CI pipelines to ship generated code faster",
          "An AI-native team uses only offline stand-alone scripts without version control"
        ],
        "correct": 0,
        "explanation": "В AI-native команде ИИ встроен во весь цикл доставки с первого дня — от кода и деплоя до мониторинга логов и безопасного ремонта на бою."
      },
      {
        "id": "v2-q56",
        "num": 56,
        "lessonId": "15",
        "slide": "L15 · The Software Factory",
        "question": "Which set of metrics directly measures the efficiency and autonomy of a software factory?",
        "options": [
          "Average file length and total number of Slack messages sent per sprint",
          "Cost per PR, cycle time, human touches per PR, and share of merged PRs processed by the factory",
          "Total prompt characters typed and number of installed IDE themes",
          "Count of daily standup meetings held per month"
        ],
        "correct": 1,
        "explanation": "Ключевые метрики Software Factory: cost per PR, cycle time, human touches per PR и доля смерженных PR, прошедших через фабрику."
      },
      {
        "id": "v2-q57",
        "num": 57,
        "lessonId": "15",
        "slide": "L15 · The Software Factory",
        "question": "What stays firmly with human engineers even in a highly automated software factory?",
        "options": [
          "Manually formatting every indentation and semicolon across the codebase",
          "Intent, judgment, governance, system design, and final accountability for what ships",
          "Running every single shell command interactively without automation",
          "Copy-pasting stack traces into a chat window by hand"
        ],
        "correct": 1,
        "explanation": "Человек отвечает за намерение (intent), суждение (judgment), governance, системный дизайн и финальную ответственность за то, что уходит в прод."
      },
      {
        "id": "v2-q58",
        "num": 58,
        "lessonId": "15",
        "slide": "L15 · The Software Factory",
        "question": "Which trigger sources can feed work into a cloud-based software factory?",
        "options": [
          "Only printed paper specifications signed during annual planning",
          "Issues, Slack threads, Sentry alerts, webhooks, and scheduled cron jobs",
          "Only manual keystrokes entered inside a single developer's local terminal",
          "Only post-release customer phone calls logged in a spreadsheet"
        ],
        "correct": 1,
        "explanation": "Фабрика ПО забирает работу отовсюду, где она возникает: тикеты/issues, треды Slack, алерты Sentry и расписания cron."
      },
      {
        "id": "v2-q59",
        "num": 59,
        "lessonId": "15",
        "slide": "L15 · The Software Factory",
        "question": "In a risk-routed review model, what decides whether a factory-produced pull request requires human sign-off?",
        "options": [
          "Whether the pull request was created on a weekday or a weekend",
          "Risk tiers—routing low-risk routine changes through automated checks while requiring human review for high-risk areas like security, data, and payments",
          "Random selection of 1% of pull requests regardless of what files changed",
          "The alphabetical order of the branch name"
        ],
        "correct": 1,
        "explanation": "Уровни риска (risk tiers) определяют маршрут проверки: критичные изменения в безопасности, данных и платежах обязательно проходят через человека."
      },
      {
        "id": "v2-q60",
        "num": 60,
        "lessonId": "15",
        "slide": "L15 · The Future",
        "question": "Why does classical software engineering knowledge (requirements, architecture, testing, dependability) remain vital in the software factory era?",
        "options": [
          "Because AI agents cannot write syntactically valid Python or TypeScript",
          "Because clear specifications, solid architecture, verification gates, and dependability criteria are the exact levers humans use to direct and validate agents",
          "Because cloud sandboxes cannot execute automated test suites",
          "Because software factories only work with waterfall documentation"
        ],
        "correct": 1,
        "explanation": "Классический фундамент SE стал главным рычагом управления агентами: именно требования, архитектура, тесты и надёжность задают рамки качества."
      }
    ],
    "writing": [
      {
        "id": "v2-w01",
        "num": 1,
        "lessonId": "01",
        "slide": "L01 · Slides 77–79",
        "question": "Explain the concept of Software Engineering diversity by naming at least five types of software applications from Lesson 01, and describe the shift highlighted under Internet software engineering.",
        "modelAnswer": "Software engineering covers a wide diversity of application types, including: (1) stand-alone applications, (2) interactive transaction-based applications, (3) embedded control systems, (4) batch processing systems, (5) entertainment systems, (6) systems of modeling and simulation, (7) data collection and analysis systems, and (8) systems of systems (any five). Under Internet software engineering, the web has become the primary platform for running applications, with organizations increasingly developing web-based and cloud-computing systems rather than local systems."
      },
      {
        "id": "v2-w02",
        "num": 2,
        "lessonId": "01",
        "slide": "L01 · Slides 110, 117–118",
        "question": "List the four key activities of Software Design & Implementation, and explain what software process improvement means and what industry pressures drive it.",
        "modelAnswer": "The four key activities under Software Design & Implementation are: Architectural design, Database design, Interface design, and Component selection and design. Software process improvement means understanding existing software processes and changing them to increase product quality and/or reduce costs and development time. It is driven by constant industry demand for cheaper, higher-quality software delivered to ever-tighter deadlines."
      },
      {
        "id": "v2-w03",
        "num": 3,
        "lessonId": "02",
        "slide": "L02 · Slides 101–104",
        "question": "Explain why requirements for large software systems continuously change (including 'wicked' problems and post-installation use), and distinguish between requirements management planning and requirements change management.",
        "modelAnswer": "Requirements for large systems constantly change because such systems often address 'wicked' problems that cannot be completely defined upfront (Rittel and Webber, 1973), and once a system is installed and regularly used, new requirements inevitably emerge—partly due to errors and omissions in the original requirements. Requirements management planning establishes how evolving requirements will be managed and selects automated support tools during the planning phase. Requirements change management is applied to all proposed changes after the requirements document is approved to evaluate whether the benefits of implementing new requirements justify their implementation costs."
      },
      {
        "id": "v2-w04",
        "num": 4,
        "lessonId": "03",
        "slide": "L03 · Slides 117–124",
        "question": "Describe the core characteristics of an object-oriented software system and outline the five stages of object-oriented design using UML presented in Lesson 03.",
        "modelAnswer": "An object-oriented system consists of interacting objects that maintain their own private local state and expose operations to manipulate that state; state cannot be accessed directly from outside, allowing objects to be understood and modified as stand-alone entities. The five stages of OOD using UML are: (1) System context and interactions (understanding external relationships), (2) Architectural design, (3) Object class identification, (4) Design models (showing classes and relationships as a bridge between requirements and implementation), and (5) Interface specification (enabling parallel design of objects and subsystems)."
      },
      {
        "id": "v2-w05",
        "num": 5,
        "lessonId": "04",
        "slide": "L04 · Slides 139, 175–178",
        "question": "Explain four reasons why replacing a legacy system is risky, and list the five main activities involved in software reengineering.",
        "modelAnswer": "Replacing a legacy system is risky because: (1) there is often no complete system specification; (2) the system is tightly integrated with organizational business processes; (3) undocumented business rules are embedded inside the legacy code; and (4) new software development may be delivered late or over budget. Software reengineering restructures or rewrites part or all of a legacy system without changing its functionality through five activities: source code translation, reverse engineering, program structure improvement, program modularisation, and data reengineering."
      },
      {
        "id": "v2-w06",
        "num": 6,
        "lessonId": "05b",
        "slide": "L05 · Slides 222, 226–227, 240",
        "question": "Explain why Component-Based Software Engineering (CBSE) emerged from object-oriented development, and state how an executable service in SOA differs from a traditional CBSE component.",
        "modelAnswer": "CBSE emerged because object-oriented development failed to deliver effective large-scale reuse—individual object classes were too detailed and specific, whereas components are higher-level, abstract, stand-alone service providers. Unlike a traditional CBSE component, an executable web service in SOA has only a 'provides' interface and no 'requires' interface, is loosely coupled, and is built from the outset on universal Internet and XML-based standards rather than competing vendor-specific component models (such as EJB, COM/.NET, or CORBA CCM)."
      },
      {
        "id": "v2-w07",
        "num": 7,
        "lessonId": "06",
        "slide": "L06 · Slides 18–20",
        "question": "Compare the three programming paradigms (Traditional Programming, AI-Assisted Programming, and Vibe Coding) in terms of human and AI responsibilities.",
        "modelAnswer": "In Traditional Programming, developers manually write every line of code with full control over logic and implementation. In AI-Assisted Programming (e.g., early GitHub Copilot), the human still leads coding while AI acts as a copilot offering line- or function-level suggestions. In Vibe Coding, roles completely reverse: the human acts as the director providing requirements, direction, and quality control in natural language, while AI acts as the screenwriter generating complete modules or entire projects."
      },
      {
        "id": "v2-w08",
        "num": 8,
        "lessonId": "07",
        "slide": "L07 · Slides 26–29",
        "question": "Differentiate between Function Calling and Tool Use, illustrating both with a concrete example.",
        "modelAnswer": "Tool Use is the macro design pattern or capability where an agent reasons that its static training data is insufficient and decides which external tools it needs to interact with its environment. Function Calling is the underlying technical protocol where the LLM translates that intent into a structured payload (such as JSON). For example, given 'Check order #12345 and email the supplier,' Tool Use recognizes the need for a database lookup and an email client, while Function Calling emits {\"name\": \"fetch_order_status\", \"arguments\": {\"order_id\": 12345}}."
      },
      {
        "id": "v2-w09",
        "num": 9,
        "lessonId": "08",
        "slide": "L08 · Slides 49–52",
        "question": "Describe four best practices for creating and maintaining Agent Skills, including transcript mining and verification skills.",
        "modelAnswer": "Key best practices include: (1) keeping scope focused—one skill for one clearly defined, portable task; (2) mining your own chat transcripts to turn recurring corrections and interventions into reusable markdown skills; (3) avoiding token waste by equipping agents with CLI tools and wrapping boilerplate in a skill; and (4) including explicit trigger phrases, applying progressive disclosure to reference files, and maintaining a verification skill so the agent can check and iteratively improve its own work."
      },
      {
        "id": "v2-w10",
        "num": 10,
        "lessonId": "09",
        "slide": "L09 · Slides 28–34",
        "question": "Explain why deterministic Hooks are needed alongside probabilistic LLM instructions, and list four hook lifecycle events with practical use cases.",
        "modelAnswer": "Because LLMs are probabilistic and can unpredictably skip or misinterpret instructions in prompts or AGENTS.md, Hooks provide deterministic, unskippable scripts that enforce policies without relying on AI discretion. Key lifecycle events include UserPromptSubmit (e.g., sanitizing user prompts), PreToolUse (blocking sensitive actions before execution), PostToolUse (running linters/formatters on generated code or tests after tasks), and PreCompact (handling actions right before context compaction)."
      },
      {
        "id": "v2-w11",
        "num": 11,
        "lessonId": "10",
        "slide": "L10 · Slides 21–22, 27–30",
        "question": "Explain why human developers can work around messy repositories while AI agents fail, and list the five items on the agent-ready environment checklist.",
        "modelAnswer": "Humans compensate for missing tests through manual testing, outdated docs by asking teammates, flaky builds by retrying, and inconsistent patterns through implicit tribal knowledge. Agents lack social channels and break without automated verification, reproducibility, or explicit rules. The agent-ready checklist requires: (1) sufficient test coverage, (2) a hermetic build system, (3) well-documented consistent design patterns with no outdated READMEs, (4) verifiable checks, and (5) an agent-specific playbook such as AGENTS.md."
      },
      {
        "id": "v2-w12",
        "num": 12,
        "lessonId": "11",
        "slide": "L11 · Slides 46–50",
        "question": "Discuss four core design principles for building an effective agentic code reviewer.",
        "modelAnswer": "An effective agentic code reviewer applies: (1) Model Inverter—using a different model for review than for code generation to avoid shared blind spots; (2) Verification—spinning up a dev container to dynamically test code flows rather than only reading static diffs; (3) Cost Efficiency—routing tasks by complexity (cheap/fast model for code context, medium higher-reasoning model for browser use, frontier model for deep bug analysis); and (4) Evaluations—benchmarking against historical PRs with known bugs and past incidents with reverts."
      },
      {
        "id": "v2-w13",
        "num": 13,
        "lessonId": "12",
        "slide": "L12 · Slides 36–43, 48",
        "question": "Explain why Lesson 12 argues that 'Agentic AI security isn't an LLM problem — it's a control problem,' and describe three AI agent attack vectors alongside controls that mitigate them.",
        "modelAnswer": "Because LLMs cannot reliably distinguish trusted instructions from untrusted data or self-enforce boundaries, security must rely on deterministic runtime controls around the agent. Key attack vectors include Prompt Injection (hidden instructions hijacking behavior), Tool Misuse (deceptive prompts abusing integrated tools), and Code Attacks (exploiting code execution to compromise the environment). Controls such as sandboxed execution in disposable containers, least-privilege scoped identities, policy-as-code pre-commit checks, and prompt injection defenses contain blast radius regardless of model mistakes."
      },
      {
        "id": "v2-w14",
        "num": 14,
        "lessonId": "13",
        "slide": "L13 · Slides 32–45",
        "question": "Compare four sandbox/cloud runtime providers covered in Lesson 13 (Coder, Vercel Sandbox, E2B, and Modal) in terms of their primary focus and runtime model.",
        "modelAnswer": "Coder is a self-hosted platform for running cloud development environments and coding agents on a team's own cloud or on-premises infrastructure. Vercel Sandbox runs untrusted or agent-generated code in isolated Linux microVMs with Drives for state persistence and fine-grained network/credential controls. E2B ('Execute to Build') is an open-source cloud runtime isolating each agent session inside fast-starting lightweight Firecracker microVMs. Modal is a serverless cloud infrastructure platform focused on running, training, and scaling production AI applications and managing GPU resources without manual server orchestration."
      },
      {
        "id": "v2-w15",
        "num": 15,
        "lessonId": "14",
        "slide": "",
        "question": "What capabilities does an LLM gateway provide for robustness and governance in an AI-native engineering team?",
        "modelAnswer": "For robustness, it provides multi-provider routing, automatic fallbacks, and rate limiting. For governance, it provides per-user/team access and budget control, PII leakage protection, and request filtering, alongside caching and observability."
      },
      {
        "id": "v2-w16",
        "num": 16,
        "lessonId": "15",
        "slide": "",
        "question": "Which metrics should be used to evaluate a software factory, and why are lines of code or token counts misleading?",
        "modelAnswer": "A software factory should be measured by cost per PR, cycle time, human touches per PR, and the share of merged PRs produced through the factory. Lines of code and token counts measure raw volume rather than delivered value and can reward verbose or low-quality output."
      }
    ]
  },
  {
    "id": "v3",
    "code": "Variant 3",
    "badge": "Новый вариант",
    "title": "Variant 3 — Экзаменационный вариант III",
    "subtitle": "Составлен по полным слайдам лекций #01–#15 · 60 тестов × 0.4 б. = 24 б. + 16 письменных",
    "mcq": [
      {
        "id": "v3-q01",
        "num": 1,
        "lessonId": "01",
        "slide": "L01 · Slide 118",
        "question": "How is software process improvement defined in Lesson 01?",
        "options": [
          "Replacing all software developers with automated code generators to remove human oversight",
          "Freezing an organization's current workflow permanently so that project schedules never vary",
          "Purchasing faster server hardware to compensate for unmaintainable application code",
          "Understanding existing processes and changing them to increase product quality and/or reduce costs and development time"
        ],
        "correct": 3,
        "explanation": "Слайд 118 определяет Process improvement как понимание и изменение процессов ради повышения качества и/или снижения затрат и сроков."
      },
      {
        "id": "v3-q02",
        "num": 2,
        "lessonId": "01",
        "slide": "L01 · Slides 103–105",
        "question": "Alongside the Waterfall Model, which two generic software process models are introduced in Lesson 01?",
        "options": [
          "Client-server development and layered architecture",
          "Incremental development and integration and configuration",
          "Model-driven architecture and ethnography",
          "Host-target compilation and open-source licensing"
        ],
        "correct": 1,
        "explanation": "Три базовые модели процессов на слайдах 103–105: Waterfall Model, Incremental Development и Integration and configuration."
      },
      {
        "id": "v3-q03",
        "num": 3,
        "lessonId": "01",
        "slide": "L01 · Slide 74",
        "question": "What are the two broad categories of software products distinguished in Lesson 01?",
        "options": [
          "Open-source software and closed-source legacy software",
          "Desktop applications and mobile smartphone applications",
          "General (generic) products/software and customized products/software",
          "Compiled binary software and interpreted scripting software"
        ],
        "correct": 2,
        "explanation": "Слайд 74 делит ПО на General (generic) products для широкого рынка и Customized products под конкретного заказчика."
      },
      {
        "id": "v3-q04",
        "num": 4,
        "lessonId": "02",
        "slide": "L02 · Slide 73",
        "question": "According to the classification in Lesson 02, interoperability requirements and legislative requirements belong to which subcategory of non-functional requirements?",
        "options": [
          "External requirements, arising from factors external to the system and its development process",
          "Product requirements, specifying execution speed and internal memory limits",
          "Organisational requirements, derived solely from internal team coding conventions",
          "Functional user requirements, describing individual customer UI workflows"
        ],
        "correct": 0,
        "explanation": "На слайде 73 External requirements включают требования совместимости (interoperability) и законодательные требования (legislative)."
      },
      {
        "id": "v3-q05",
        "num": 5,
        "lessonId": "02",
        "slide": "L02 · Slide 94",
        "question": "How does structured natural language specification differ from ordinary free-form natural language specification?",
        "options": [
          "It replaces all human-readable words with executable C++ or Java source code",
          "It eliminates the need for stakeholders to review or validate requirements",
          "It writes system requirements in a standardized way rather than as unconstrained free-form text",
          "It relies exclusively on UML deployment diagrams without any textual descriptions"
        ],
        "correct": 2,
        "explanation": "Слайд 94: Structured natural language оформляет требования по стандартизированному шаблону вместо произвольного текста."
      },
      {
        "id": "v3-q06",
        "num": 6,
        "lessonId": "02",
        "slide": "L02 · Slide 97",
        "question": "How do agile approaches typically manage user requirements instead of producing a formal SRS document?",
        "options": [
          "They collect requirements incrementally as short user stories on cards or whiteboards, prioritized by the user for the next increment",
          "They lock all system requirements in a multi-volume contract before writing the first line of code",
          "They rely solely on automated code scanners to infer requirements after deployment",
          "They delegate requirement prioritization exclusively to external regulatory auditors"
        ],
        "correct": 0,
        "explanation": "Слайд 97: в Agile требования собирают инкрементально в виде коротких карточек User stories, которые пользователь приоритизирует на следующий инкремент."
      },
      {
        "id": "v3-q07",
        "num": 7,
        "lessonId": "02",
        "slide": "L02 · Slide 104",
        "question": "When should requirements change management be applied, and why is it considered essential?",
        "options": [
          "Only during initial brainstorming before approval, to prevent stakeholders from proposing any new ideas",
          "Only after system retirement, to archive legacy codebases for future audits",
          "Only for hardware upgrades, to verify that target servers meet minimum memory standards",
          "To all proposed requirement changes after document approval, to evaluate whether their benefits justify the implementation costs"
        ],
        "correct": 3,
        "explanation": "Слайд 104: Requirements change management применяется ко всем правкам после утверждения спецификации для оценки соотношения пользы и стоимости."
      },
      {
        "id": "v3-q08",
        "num": 8,
        "lessonId": "03",
        "slide": "L03 · Slide 38",
        "question": "Why does Lesson 03 state that defining a system boundary is not a 'value-free judgment'?",
        "options": [
          "Because UML syntax forbids drawing external systems on context diagrams",
          "Because social and organizational concerns mean the boundary's position may be determined by nontechnical factors",
          "Because system boundaries can only be calculated after the final production code is benchmarked",
          "Because every system boundary must mirror the exact cost of underlying server hardware"
        ],
        "correct": 1,
        "explanation": "Слайд 38: выбор границы системы (system boundary) часто определяется социальными и организационными, а не только техническими факторами."
      },
      {
        "id": "v3-q09",
        "num": 9,
        "lessonId": "03",
        "slide": "L03 · Slide 54",
        "question": "What do data-driven behavioral models illustrate, and why are they useful during requirements analysis?",
        "options": [
          "They show the sequence of actions that process input data to generate output, illustrating end-to-end processing in a system",
          "They map each software class to its physical server node in a distributed cluster",
          "They track developer commits and merge conflicts across parallel software branches",
          "They define legal copyright permissions for open-source software libraries"
        ],
        "correct": 0,
        "explanation": "Слайд 54: Data-driven models показывают цепочку обработки входных данных до результата (end-to-end processing)."
      },
      {
        "id": "v3-q10",
        "num": 10,
        "lessonId": "03",
        "slide": "L03 · Slide 56",
        "question": "What is the defining characteristic of Model-Driven Engineering (MDE)?",
        "options": [
          "Developers avoid graphical models entirely and write all code manually in assembly language",
          "Models are drawn informally on whiteboards purely for brainstorming and discarded before coding",
          "Models rather than programs are the principal outputs of development, and executable programs are generated automatically from them",
          "System behavior is modeled only after deployment to diagnose production incidents"
        ],
        "correct": 2,
        "explanation": "Слайд 56: в MDE главным результатом разработки выступают модели, из которых исполняемый код генерируется автоматически."
      },
      {
        "id": "v3-q11",
        "num": 11,
        "lessonId": "03",
        "slide": "L03 · Slide 81",
        "question": "Which five non-functional characteristics are explicitly listed in Lesson 03 as key drivers when choosing a software architectural style and structure?",
        "options": [
          "Confidentiality, competence, intellectual property, computer misuse, and acceptability",
          "Performance, security, safety, availability, and maintainability",
          "User stories, refactoring, pair programming, test-first development, and Scrum",
          "Discovery, classification, prioritization, specification, and validation"
        ],
        "correct": 1,
        "explanation": "Слайд 81 перечисляет 5 нефункциональных драйверов выбора архитектуры: Performance, Security, Safety, Availability и Maintainability."
      },
      {
        "id": "v3-q12",
        "num": 12,
        "lessonId": "03",
        "slide": "L03 · Slides 126–128",
        "question": "From whose work were software design patterns originally derived, and what is the primary goal of patterns and pattern languages?",
        "options": [
          "Edsger Dijkstra's work on structured programming; to eliminate all runtime bugs mathematically",
          "Ian Sommerville's work on waterfall phases; to replace agile user stories with formal contracts",
          "Rittel and Webber's work on wicked problems; to prevent requirements from changing over time",
          "Christopher Alexander's work on building design; to describe best practices and capture good design experience for reuse"
        ],
        "correct": 3,
        "explanation": "Слайды 126–128: паттерны проектирования происходят от работ архитектора Кристофера Александера (1979) и фиксируют лучшие практики для переиспользования."
      },
      {
        "id": "v3-q13",
        "num": 13,
        "lessonId": "04",
        "slide": "L04 · Slides 14–15",
        "question": "What is the primary distinction between validation testing and defect testing?",
        "options": [
          "Validation testing is executed without running the code, whereas defect testing requires end-user acceptance sign-off",
          "Validation testing focuses exclusively on non-functional load limits, whereas defect testing verifies business value",
          "Validation testing is performed only after deployment, whereas defect testing replaces all forms of debugging",
          "Validation testing expects the system to work properly under expected use, whereas defect testing designs test cases specifically to expose bugs"
        ],
        "correct": 3,
        "explanation": "Validation testing проверяет нормальную работу при ожидаемом использовании, а Defect testing специально подбирает тест-кейсы, чтобы выявить ошибки."
      },
      {
        "id": "v3-q14",
        "num": 14,
        "lessonId": "04",
        "slide": "L04 · Slide 38",
        "question": "To achieve full feature coverage when unit testing an object class, what must a programmer test?",
        "options": [
          "All operations of the object, all attribute values, and all possible object states by simulating every state-changing event",
          "Only public constructor methods and external network interfaces used by composite subsystems",
          "A single representative method per class using black-box inputs provided by external business customers",
          "Only the private helper methods that have caused corrective maintenance requests in previous releases"
        ],
        "correct": 0,
        "explanation": "Полное покрытие класса при unit testing требует проверить все операции, значения всех атрибутов и все возможные состояния объекта через симуляцию событий."
      },
      {
        "id": "v3-q15",
        "num": 15,
        "lessonId": "04",
        "slide": "L04 · Slide 123",
        "question": "In which of the following situations may an urgent software change be implemented without going through all standard stages of the software engineering process?",
        "options": [
          "When developers want to eliminate speculative generality and clean up long methods during routine refactoring",
          "When a serious fault must be repaired to restore operation, an OS upgrade causes unexpected effects, or a competitor's release requires a rapid response",
          "When a legacy system with low business value and low quality is scheduled for complete phase-out",
          "When an organization begins developing a regulated safety-critical system requiring external certification"
        ],
        "correct": 1,
        "explanation": "Срочные правки в обход полного цикла допустимы при критической аварии, неожиданных последствиях изменений среды (ОС) или срочном ответе конкурентам."
      },
      {
        "id": "v3-q16",
        "num": 16,
        "lessonId": "04",
        "slide": "L04 · Slides 155–156",
        "question": "Which set of quantitative measurements indicates lower technical quality in a legacy application system?",
        "options": [
          "A decreasing number of change requests, a single unified user interface, and minimal database duplication",
          "High automated test coverage, frequent refactoring cycles, and standardized modern programming styles",
          "A high accumulated number of change requests, many distinct user interfaces, and a large volume of error-prone data",
          "A low rate of occurrence of failures, short restart times, and strict compliance with external regulators"
        ],
        "correct": 2,
        "explanation": "Низкое качество legacy-приложения проявляется через большое число запросов на изменения, множество разных интерфейсов и большой объём данных с ошибками и дублированием."
      },
      {
        "id": "v3-q17",
        "num": 17,
        "lessonId": "04",
        "slide": "L04 · Slide 174",
        "question": "Which group of process metrics can reveal a decline in software maintainability if their values increase over time?",
        "options": [
          "System uptime percentage, CPU throughput, memory footprint, and network bandwidth utilization",
          "Number of object classes, depth of inheritance trees, lines of documentation, and compiler optimization flags",
          "Number of beta testers registered, marketing budget, user training hours, and license revenue",
          "Corrective maintenance requests, average impact analysis time, average change implementation time, and outstanding change requests"
        ],
        "correct": 3,
        "explanation": "Падение сопровождаемости показывают 4 процессные метрики: рост числа запросов corrective maintenance, времени impact analysis, времени реализации правок и числа невыполненных запросов."
      },
      {
        "id": "v3-q18",
        "num": 18,
        "lessonId": "05a",
        "slide": "L05 · Slides 38–42",
        "question": "In the sociotechnical systems (STS) stack, what happens when a change occurs at the Society layer, such as a new government regulation?",
        "options": [
          "The change ripples through lower layers, leading to modifications in business processes and application software",
          "The change remains isolated at the Society layer because technical software layers are independent of social rules",
          "The change directly alters hardware equipment circuits without affecting organizational or business process layers",
          "The change only impacts middleware communications while leaving application requirements completely unchanged"
        ],
        "correct": 0,
        "explanation": "Слои STS-стека взаимосвязаны: изменение на уровне Society (новый закон) вызывает волну правок (ripple effect) вниз до бизнес-процессов и кода."
      },
      {
        "id": "v3-q19",
        "num": 19,
        "lessonId": "05a",
        "slide": "L05 · Slide 159",
        "question": "Which statement correctly identifies a major difference between security requirements specification and safety requirements specification?",
        "options": [
          "Safety systems must assume an intelligent hostile adversary, whereas security systems only handle accidental operator errors",
          "Security requirements are always simple positive constraints, whereas safety requirements are exclusively 'shall not' rules",
          "Shutting down a system can prevent a safety-related failure, whereas causing a shutdown may be the deliberate aim of a security attack",
          "Security root causes are always transparent after a failure, whereas safety failures are deliberately concealed by hardware"
        ],
        "correct": 2,
        "explanation": "В safety экстренная остановка часто предотвращает катастрофу, тогда как в security выведение системы из строя (DoS) само может быть целью атакующего."
      },
      {
        "id": "v3-q20",
        "num": 20,
        "lessonId": "05b",
        "slide": "L05 · Slide 231",
        "question": "Among the core characteristics of distributed systems, which property specifically refers to the ability to use hardware and software from different vendors?",
        "options": [
          "Resource sharing",
          "Openness",
          "Scalability",
          "Concurrency"
        ],
        "correct": 1,
        "explanation": "Openness (открытость) распределённой системы означает совместимость оборудования и ПО от разных поставщиков."
      },
      {
        "id": "v3-q21",
        "num": 21,
        "lessonId": "05b",
        "slide": "L05 · Slides 254, 257",
        "question": "During service engineering interface design, how does SOAP message design differ from REST interface design?",
        "options": [
          "SOAP maps operations onto standard HTTP resource methods, whereas REST defines XML message structures converted into WSDL",
          "SOAP skips logical interface design completely, whereas REST prohibits defining exceptions or operation parameters",
          "SOAP is restricted exclusively to embedded real-time devices, whereas REST requires CORBA middleware to operate",
          "SOAP designs input/output message structures converted to a WSDL description, whereas REST maps operations onto REST methods and required resources"
        ],
        "correct": 3,
        "explanation": "В SOAP проектируется структура входных/выходных XML-сообщений с конвертацией в WSDL; в REST операции отображаются на REST-методы и ресурсы."
      },
      {
        "id": "v3-q22",
        "num": 22,
        "lessonId": "06",
        "slide": "L06 · Slides 39–40",
        "question": "In Lesson 06's evolution-of-capabilities analogy, how are LLM, RAG, AI Agent, and MCP mapped?",
        "options": [
          "LLM = Hands, RAG = Nervous System, AI Agent = Books, MCP = Brain",
          "LLM = Books, RAG = Brain, AI Agent = Nervous System, MCP = Hands",
          "LLM = Nervous System, RAG = Hands, AI Agent = Brain, MCP = Books",
          "LLM = Brain, RAG = Brain + Books, AI Agent = Brain + Hands, MCP = Nervous System"
        ],
        "correct": 3,
        "explanation": "На слайдах 39–40 эволюция представлена метафорой: LLM — Brain (думает и пишет), RAG — Brain + Books (читает внешние данные), AI Agent — Brain + Hands (действует через инструменты), MCP — Nervous System (соединяет всё)."
      },
      {
        "id": "v3-q23",
        "num": 23,
        "lessonId": "06",
        "slide": "L06 · Slide 69",
        "question": "Which developer adoption workflow is defined as headless tools living inside the terminal, exemplified by Claude Code and Aider?",
        "options": [
          "IDE Agents",
          "Multi-Agent Virtual Teams",
          "CLI Agents",
          "Static Autocomplete Copilots"
        ],
        "correct": 2,
        "explanation": "На слайде 69 CLI Agents описаны как headless-инструменты, работающие прямо в терминале (примеры — Claude Code и Aider), в отличие от IDE Agents (Cursor, Windsurf) и Multi-Agent Environments (Replit Agent)."
      },
      {
        "id": "v3-q24",
        "num": 24,
        "lessonId": "06",
        "slide": "L06 · Slide 30",
        "question": "What typical pricing structure for top LLMs is cited under practical limitations in Lesson 06?",
        "options": [
          "$1–3 per million input tokens and $10+ per million output tokens",
          "$10+ per million input tokens and $1–3 per million output tokens",
          "Flat $0.01 per repository regardless of input or output token volume",
          "Free output tokens paired with $100 per million input tokens"
        ],
        "correct": 0,
        "explanation": "На слайде 30 приведена ориентировочная стоимость лучших моделей: $1–3 за миллион входных (input) токенов и $10+ за миллион выходных (output) токенов."
      },
      {
        "id": "v3-q25",
        "num": 25,
        "lessonId": "07",
        "slide": "L07 · Slide 51",
        "question": "How does the Model Context Protocol (MCP) extend concepts from Language Server Protocols (LSP)?",
        "options": [
          "By restricting communication solely to syntax highlighting inside local editors",
          "By enabling proactive agentic workflows rather than purely reactive ones as in LSP",
          "By replacing JSON-RPC with manual HTTP polling triggered by human keystrokes",
          "By removing support for external APIs so agents only inspect local abstract syntax trees"
        ],
        "correct": 1,
        "explanation": "На слайде 51 отмечено, что MCP развивает идеи Language Server Protocol (LSP), переходя от чисто реактивных сценариев (как в LSP) к проактивным агентным рабочим процессам."
      },
      {
        "id": "v3-q26",
        "num": 26,
        "lessonId": "07",
        "slide": "L07 · Slide 17",
        "question": "How does a Multi-Agent (Orchestrator-Worker / Hierarchical) architecture pattern operate?",
        "options": [
          "A single monolithic prompt executes sequentially without ever invoking sub-agents",
          "Every sub-agent independently rewrites the orchestrator's system prompt after each tool call",
          "A thin routing layer or central coordinator delegates work to specialized domain sub-agents such as code generation or schema validation",
          "Human engineers manually copy JSON responses between unconnected LLM chat windows"
        ],
        "correct": 2,
        "explanation": "По слайду 17 в схеме Multi-Agent (Orchestrator-Worker / Hierarchical) тонкий слой маршрутизации или центральный координатор делегирует подзадачи специализированным доменным субагентам."
      },
      {
        "id": "v3-q27",
        "num": 27,
        "lessonId": "07",
        "slide": "L07 · Slide 37",
        "question": "Who originally introduced the Model Context Protocol (MCP), and where was it later donated for open governance?",
        "options": [
          "Introduced by Anthropic in late 2024 and later donated to the Linux Foundation's Agentic AI Foundation",
          "Introduced by Microsoft in 2021 and kept as a proprietary Visual Studio extension",
          "Introduced by IEEE in 2017 alongside the original Transformer paper",
          "Introduced by GitHub in 2023 and restricted solely to GitHub Actions runners"
        ],
        "correct": 0,
        "explanation": "На слайде 37 указано, что MCP был представлен Anthropic в конце 2024 года, а затем передан в Agentic AI Foundation при Linux Foundation и поддержан OpenAI и Google DeepMind."
      },
      {
        "id": "v3-q28",
        "num": 28,
        "lessonId": "07",
        "slide": "L07 · Slides 47, 49",
        "question": "In MCP architecture, how does an MCP Host differ from an MCP Server?",
        "options": [
          "The MCP Host wraps external databases, while the MCP Server renders the user's IDE interface",
          "The MCP Host and MCP Server are interchangeable terms for the embedded 1:1 connection library",
          "The MCP Host runs only inside cloud microVMs, while the MCP Server runs inside LLM weights",
          "The MCP Host is the user-facing LLM application (e.g., Claude Desktop or IDE) coordinating interactions, while the MCP Server is a standalone process wrapping external data, APIs, or local environments"
        ],
        "correct": 3,
        "explanation": "Слайды 47 и 49 разграничивают роли: MCP Host — пользовательское LLM-приложение (Claude Desktop, IDE), а MCP Server — отдельный сервис-обёртка над данными, API или локальной средой."
      },
      {
        "id": "v3-q29",
        "num": 29,
        "lessonId": "08",
        "slide": "L08 · Slide 40",
        "question": "How do Agent Skills differ from both MCP and RAG in an agentic stack?",
        "options": [
          "MCP replaces vector databases, RAG executes bash scripts, and Agent Skills manage TLS certificates",
          "MCP connects agents to live data and RAG performs factual lookups, whereas Agent Skills provide the exact steps, rules, and local scripts required to execute a complex task",
          "Agent Skills fetch live weather APIs, MCP stores static markdown procedures, and RAG runs unit tests",
          "All three serve the identical role of injecting entire Git repositories into the system prompt"
        ],
        "correct": 1,
        "explanation": "Слайд 40 чётко разделяет три механизма: MCP подключает к живым данным/инструментам, RAG выполняет поиск фактов, а Agent Skills задают точные шаги, правила и локальные скрипты для сложной задачи."
      },
      {
        "id": "v3-q30",
        "num": 30,
        "lessonId": "08",
        "slide": "L08 · Slides 16, 20",
        "question": "Which statement accurately describes the standardization and ecosystem adoption of Agent Skills?",
        "options": [
          "Originally created by Anthropic, donated to the Agentic AI Foundation (AAIF), governed as an open standard at agentskills.io, and adopted by 26+ platforms",
          "A closed proprietary format restricted exclusively to Claude Desktop with no cross-platform specification",
          "A legacy IDE plugin specification deprecated in favor of inline tab completion",
          "An operating-system kernel module maintained exclusively for Linux Firecracker VMs"
        ],
        "correct": 0,
        "explanation": "Слайды 16 и 20 сообщают, что Agent Skills созданы Anthropic, переданы в Agentic AI Foundation (AAIF), стандартизованы на agentskills.io и поддерживаются более чем на 26 платформах."
      },
      {
        "id": "v3-q31",
        "num": 31,
        "lessonId": "08",
        "slide": "L08 · Slides 39, 50",
        "question": "Why does Lesson 08 recommend equipping agents with a CLI tool (such as browse.sh) and wrapping boilerplate in a skill?",
        "options": [
          "Because LLMs are unable to generate Markdown files without a graphical web browser",
          "To prevent agents from ever executing deterministic scripts during task completion",
          "To avoid burning tokens and time reinventing the wheel on repetitive browser, debugging, or boilerplate procedures",
          "To replace all MCP servers with manual copy-paste browser sessions"
        ],
        "correct": 2,
        "explanation": "Слайд 50 («Don't burn tokens/time reinventing the wheel») советует давать агентам CLI-инструменты (вроде browse.sh со слайда 39) и оборачивать шаблонную рутину в Skill."
      },
      {
        "id": "v3-q32",
        "num": 32,
        "lessonId": "08",
        "slide": "L08 · Slide 37",
        "question": "Which Agent Skill category is highlighted in Lesson 08 as especially useful for code review agents?",
        "options": [
          "Browser parsing skills",
          "Code style skills that define code-level best practices",
          "Cloud GPU provisioning skills",
          "Hardware driver compilation skills"
        ],
        "correct": 1,
        "explanation": "На слайде 37 категория «Code style» (описание code-level best practices) прямо отмечена как полезная для агентов code review."
      },
      {
        "id": "v3-q33",
        "num": 33,
        "lessonId": "09",
        "slide": "L09 · Slide 16",
        "question": "How does Lesson 09 distinguish a CLAUDE.md file from a regular one-off prompt?",
        "options": [
          "A one-off prompt is permanently saved in Git, while CLAUDE.md expires after a single message",
          "A one-off prompt overrides hooks deterministically, while CLAUDE.md executes bash commands directly",
          "A one-off prompt is only used by subagents, while CLAUDE.md is only read by human reviewers",
          "A prompt is a single request, whereas CLAUDE.md is a standing configuration that shapes all prompts that follow"
        ],
        "correct": 3,
        "explanation": "На слайде 16 сформулировано точное различие: «A prompt is a request. The claude.md file is a standing configuration. It shapes all prompts that follow.»"
      },
      {
        "id": "v3-q34",
        "num": 34,
        "lessonId": "09",
        "slide": "L09 · Slide 33",
        "question": "Which predefined Hook event type executes immediately before an agent compacts its conversation context?",
        "options": [
          "UserPromptSubmit",
          "PostToolUse",
          "PreCompact",
          "PreToolUse"
        ],
        "correct": 2,
        "explanation": "На слайде 33 среди стандартных событий хуков указано PreCompact, которое запускает детерминированный скрипт непосредственно перед сжатием (compaction) контекста."
      },
      {
        "id": "v3-q35",
        "num": 35,
        "lessonId": "09",
        "slide": "L09 · Slides 49, 54",
        "question": "Which pairing accurately matches MCP server categories to the example tools presented in Lesson 09?",
        "options": [
          "Observability (real-time production debugging) → Datadog / Sentry; Experiment tracking → Arize",
          "Observability → Notion / Confluence; Experiment tracking → Redshift",
          "Product management → Context7; Technical documentation → Jira / Linear",
          "Database exploration → Sentry; Documentation software → Arize"
        ],
        "correct": 0,
        "explanation": "Согласно слайдам 49 и 54, Datadog и Sentry используются как MCP-серверы Observability для отладки продакшена в реальном времени, а Arize — для Experiment tracking."
      },
      {
        "id": "v3-q36",
        "num": 36,
        "lessonId": "09",
        "slide": "L09 · Slides 61, 63",
        "question": "In the transition from 'Writing Code' to 'Managing Agents', what share of execution work do agents handle, and what was Boris Cherny's original vision for Claude Code?",
        "options": [
          "Agents handle ~20% of execution work; Claude Code was built strictly as a faster inline syntax highlighter",
          "Agents handle ~100% of architectural decisions; Claude Code was built to replace product managers",
          "Agents handle ~50% of deployment scripts; Claude Code was designed only for static linting",
          "Agents handle ~80% of execution work, freeing humans for business requirements and architecture; Claude Code was envisioned as an agent independently completing SE tasks so engineers level up into Agent Managers"
        ],
        "correct": 3,
        "explanation": "Слайды 61 и 63 отмечают, что агенты берут на себя ~80% рутинного исполнения, освобождая людей для бизнес-логики и архитектуры, а замысел Бориса Черни для Claude Code — превратить инженеров в Agent Managers."
      },
      {
        "id": "v3-q37",
        "num": 37,
        "lessonId": "10",
        "slide": "L10 · Slide 26",
        "question": "Which set of core characteristics defines Level 1 (Baseline) in the Evolution of Repo Readiness?",
        "options": [
          "Pre-commit hooks, full CI pipelines, integration testing, and OpenAPI schema docs",
          "Formatter, linter, type-checker, basic unit tests running locally, and all dependencies pinned",
          "Fully autonomous multi-agent cloud fleets shipping 1000+ PRs per week",
          "Architecture schemas, .env.example templates, and nested AGENTS.md routers"
        ],
        "correct": 1,
        "explanation": "На слайде 26 уровень Level 1 (Baseline) включает локальный formatter, linter, type-checker, базовые unit-тесты и зафиксированные (pinned) зависимости."
      },
      {
        "id": "v3-q38",
        "num": 38,
        "lessonId": "10",
        "slide": "L10 · Slides 29, 31",
        "question": "Why is a hermetic build system part of the agent-ready checklist, and what challenging real-world workload does an agent-ready repo unlock?",
        "options": [
          "It disables dependency caching so agents rewrite compilers; it unlocks single-file toy scripts",
          "It removes unit tests to speed up builds; it unlocks manual FTP deployments",
          "It guarantees reproducible builds independent of machine state; an agent-ready repo unlocks large migrations and brownfield codebase agent workloads",
          "It hides build logs from agents to save tokens; it unlocks purely greenfield static HTML pages"
        ],
        "correct": 2,
        "explanation": "Hermetic build system (слайд 29) гарантирует воспроизводимость сборки, а слайд 31 прямо указывает, что agent-ready окружение открывает крупные миграции и работу агентов с существующими (brownfield) кодовыми базами."
      },
      {
        "id": "v3-q39",
        "num": 39,
        "lessonId": "10",
        "slide": "L10 · Slide 54",
        "question": "According to the Lesson 10 conclusion on background coding agents, where do agents still fail consistently versus where do they deliver measurable value today?",
        "options": [
          "They fail on small well-scoped bug fixes, but excel at vague open-ended architectural rewrites",
          "They fail on unit test execution, but excel at guessing undocumented business strategies",
          "They fail when acceptance criteria are written down, but excel when requirements are left ambiguous",
          "They fail consistently on ambiguous requirements and complex architectural decisions, while delivering measurable value on scoped tasks with clear acceptance criteria"
        ],
        "correct": 3,
        "explanation": "Слайд 54 резюмирует: context engineering остаётся сложнейшей задачей, агенты стабильно ошибаются на размытых требованиях и сложной архитектуре, но приносят измеримую пользу на чётко очерченных задачах с ясными критериями приёмки."
      },
      {
        "id": "v3-q40",
        "num": 40,
        "lessonId": "11",
        "slide": "L11 · Slide 14",
        "question": "In the error-density study cited in Lesson 11 comparing programs without code review versus with code review, how did defect rates change?",
        "options": [
          "Dropped from 4.5 errors per 100 lines down to 0.82 errors per 100 lines",
          "Dropped from 25 errors per 100 lines down to 14 errors per 100 lines",
          "Remained flat at 4.5 errors per 100 lines while review time doubled",
          "Increased from 0.82 errors per 100 lines to 4.5 errors per 100 lines"
        ],
        "correct": 0,
        "explanation": "На слайде 14 приведён результат исследования: наличие code review снижало плотность ошибок с 4.5 до 0.82 ошибки на 100 строк кода."
      },
      {
        "id": "v3-q41",
        "num": 41,
        "lessonId": "11",
        "slide": "L11 · Slide 48",
        "question": "How does the 'Verify' design step strengthen an agentic code reviewer beyond reading static diffs?",
        "options": [
          "By asking the PR author via chat whether the code compiles on their laptop",
          "By spinning up a dev container to actively test different code flows",
          "By counting the number of comments in the pull request description",
          "By comparing only file modification timestamps against the main branch"
        ],
        "correct": 1,
        "explanation": "На слайде 48 принцип «Verify» предполагает запуск dev-контейнера (dev container) для реальной проверки различных сценариев выполнения (code flows)."
      },
      {
        "id": "v3-q42",
        "num": 42,
        "lessonId": "11",
        "slide": "L11 · Slide 56",
        "question": "Which group of tools is specifically listed under Security-focused options for AI code review in Lesson 11?",
        "options": [
          "Cursor, Windsurf, and Aider",
          "Jira, Linear, and Confluence",
          "Vercel deepsec, Wiz security, and Semgrep",
          "CodeRabbit, Greptile, and Graphite"
        ],
        "correct": 2,
        "explanation": "На слайде 56 в категории Security-инструментов для ревью указаны Vercel deepsec, Wiz security и Semgrep (тогда как CodeRabbit, Greptile, Devin и Claude Code относятся к General purpose)."
      },
      {
        "id": "v3-q43",
        "num": 43,
        "lessonId": "11",
        "slide": "L11 · Slides 61–63",
        "question": "Which statement best captures both a technical limitation of agentic code review and its core accountability rule?",
        "options": [
          "Agentic reviewers eliminate all edge cases, and the AI vendor assumes legal ownership of merged bugs",
          "Agentic reviewers struggle with complex business logic, architecture, and edge cases; ultimately, the human engineer owns all code merged and shipped, with no blaming of the AI",
          "Agentic reviewers never generate false positives, so human approval is unnecessary for security patches",
          "Agentic reviewers only fail on formatting issues while reliably catching all repository idioms"
        ],
        "correct": 1,
        "explanation": "Слайды 61–63 подчёркивают ограничения (ложные срабатывания, пропуск edge cases, неспособность решать сложную бизнес-логику и архитектуру) и главное правило ответственности: за слитый в продакшен код отвечает инженер, а не ИИ."
      },
      {
        "id": "v3-q44",
        "num": 44,
        "lessonId": "12",
        "slide": "L12 · Slides 29–31",
        "question": "What are the three Core Dimensions of security in the age of coding agents?",
        "options": [
          "Pretraining Safety, Tokenizer Compression, and GPU Thermal Control",
          "Physical Datacenter Locks, Employee Badges, and Email Spam Filters",
          "Code Formatting, Unit Test Speed, and Sprint Velocity Tracking",
          "Code & Artifact Security, Agent Runtime & Tool Security, and Lifecycle & Governance"
        ],
        "correct": 3,
        "explanation": "Слайды 29–31 выделяют три базовых измерения безопасности: Code & Artifact Security, Agent Runtime & Tool Security и Lifecycle & Governance."
      },
      {
        "id": "v3-q45",
        "num": 45,
        "lessonId": "12",
        "slide": "L12 · Slide 45",
        "question": "What is 'Shift-left security' as defined in Lesson 12?",
        "options": [
          "Embedding security testing, threat modeling, and controls into the earliest SDLC stages (planning, design, coding) rather than waiting until testing or deployment",
          "Moving all security audits to post-deployment incident response teams after customers report breaches",
          "Migrating source code repositories from cloud providers back to local developer workstations",
          "Shifting vulnerability triage exclusively onto frontend developers during UI styling reviews"
        ],
        "correct": 0,
        "explanation": "Слайд 45 определяет Shift-left security как встраивание тестирования безопасности, threat modeling и контролей на самые ранние этапы SDLC (planning, design, coding), а не перед релизом."
      },
      {
        "id": "v3-q46",
        "num": 46,
        "lessonId": "12",
        "slide": "L12 · Slide 49",
        "question": "How does Lesson 12 define Automated Penetration Testing?",
        "options": [
          "Manually hiring external consultants once a year to review printed architecture diagrams",
          "Scanning package.json lockfiles solely for outdated open-source license headers",
          "Blocking all outbound internet traffic from developer laptops using static host files",
          "Using specialized software and AI-driven tools to simulate cyberattacks—discovering, exploiting, and validating weaknesses without continuous human intervention"
        ],
        "correct": 3,
        "explanation": "На слайде 49 Automated penetration testing определяется как использование специализированного ПО и ИИ-инструментов для симуляции кибератак (обнаружение, эксплуатация и валидация уязвимостей без постоянного участия человека)."
      },
      {
        "id": "v3-q47",
        "num": 47,
        "lessonId": "12",
        "slide": "L12 · Slide 53",
        "question": "In LLM security limitations, what do 'Context rot' and 'Compaction' refer to?",
        "options": [
          "Context rot is hard-drive corruption in cloud VMs; compaction is Docker image layer squashing",
          "Context rot is outdated CVE database entries; compaction is deleting old Git branches",
          "Context rot means not all context retains equal effectiveness as context grows; compaction summarizes history so information fits into the context window",
          "Context rot is syntax errors in Markdown; compaction is minifying JavaScript bundles for production"
        ],
        "correct": 2,
        "explanation": "На слайде 53 указано, что Context rot отражает неравномерное качество восприятия разросшегося контекста («not all context is created equally»), а Compaction — это суммаризация истории, чтобы уместить данные в контекстное окно."
      },
      {
        "id": "v3-q48",
        "num": 48,
        "lessonId": "13",
        "slide": "L13 · Slides 26–27",
        "question": "What autonomous output scale is cited in Lesson 13 as a popular trend among companies building their own background agent platforms?",
        "options": [
          "Shipping 1000+ pull requests per week fully autonomously",
          "Shipping at most 1–2 pull requests per quarter with manual copy-paste",
          "Eliminating pull requests entirely in favor of unreviewed direct commits",
          "Limiting autonomous runs to single-line comment edits only"
        ],
        "correct": 0,
        "explanation": "Слайд 27 отмечает, что собственные платформы фоновых агентов стали популярным трендом среди компаний, автономно выпускающих 1000+ PR в неделю."
      },
      {
        "id": "v3-q49",
        "num": 49,
        "lessonId": "13",
        "slide": "L13 · Slides 34, 44",
        "question": "How do Vercel Sandbox and Modal differ in their primary focus among the cloud providers covered in Lesson 13?",
        "options": [
          "Vercel Sandbox is an on-premises Jira server, while Modal is a browser-based Markdown linter",
          "Vercel Sandbox runs untrusted or agent-generated code in isolated Linux microVMs with Drives and network controls, while Modal is a serverless cloud platform for running, training, and scaling AI apps and managing GPU resources",
          "Vercel Sandbox exclusively trains foundation LLM weights on GPUs, while Modal only hosts static HTML previews",
          "Both platforms run solely on local developer laptops without any virtualization or cloud infrastructure"
        ],
        "correct": 1,
        "explanation": "По слайдам 34 и 44 Vercel Sandbox запускает недоверенный/агентский код в изолированных Linux microVM с Drives и контролем сети, а Modal — бессерверная облачная платформа для запуска, обучения и масштабирования AI-приложений с управлением GPU."
      },
      {
        "id": "v3-q50",
        "num": 50,
        "lessonId": "13",
        "slide": "L13 · Slide 50",
        "question": "In Lesson 13's 'Agent Teams' pull request review example (PR #142), how are responsibilities divided across the three spawned reviewers?",
        "options": [
          "One on Git history rebasing, one on CSS colors, and one on Slack notifications",
          "One on billing estimates, one on marketing copy, and one on HR onboarding",
          "All three run the exact same static linter without specialization",
          "One focused on security implications, one checking performance impact, and one validating test coverage"
        ],
        "correct": 3,
        "explanation": "Слайд 50 приводит конкретный пример Agent Teams для PR #142: три ревьюера специализируются на (1) security implications, (2) performance impact и (3) test coverage."
      },
      {
        "id": "v3-q51",
        "num": 51,
        "lessonId": "13",
        "slide": "L13 · Slides 56–59",
        "question": "Which set accurately lists the four 'Meta skills for multi-agent orchestration' taught in Lesson 13?",
        "options": [
          "Manual memory allocation, assembly optimization, bare-metal racking, and BIOS tuning",
          "Single-file editing, avoiding git branches, disabling code review, and maximizing ad-hoc chat length",
          "Delegation & multi-threading; Planning, scoping & architecting; Code/plan reading; and Building up to multi-agent iteratively",
          "Prompt memorization, disabling automated tests, manual dependency installation, and sequential single-tasking"
        ],
        "correct": 2,
        "explanation": "Слайды 56–59 перечисляют 4 мета-навыка оркестрации: Delegation & multi-threading, Planning/scoping/architecting, Code/plan reading (из-за узкого места в ревью) и итеративное масштабирование числа агентов."
      },
      {
        "id": "v3-q52",
        "num": 52,
        "lessonId": "14",
        "slide": "L14 · AI-Native Team Infrastructure",
        "question": "Where does an LLM gateway sit in an organization's architecture?",
        "options": [
          "Inside the browser's local storage as a client-side cache",
          "As a centralized proxy and control layer between internal applications/agents and external LLM providers such as OpenAI, Anthropic, and Google",
          "Directly inside the CPU hardware pipeline of each developer laptop",
          "Between the database engine and the operating system kernel"
        ],
        "correct": 1,
        "explanation": "LLM gateway располагается как централизованный прокси и слой контроля между приложениями/агентами компании и провайдерами LLM."
      },
      {
        "id": "v3-q53",
        "num": 53,
        "lessonId": "14",
        "slide": "L14 · AI-Native Team Infrastructure",
        "question": "How does API caching inside an LLM gateway benefit an AI-native team?",
        "options": [
          "It eliminates the need for automated regression testing",
          "It reduces redundant model calls, lowering latency and token expenditure for repeated queries",
          "It permanently freezes the codebase so no pull requests can be merged",
          "It converts dynamic runtime errors into compile-time warnings"
        ],
        "correct": 1,
        "explanation": "Кэширование API в LLM gateway сокращает повторные вызовы моделей, снижая задержки и расходы на токены."
      },
      {
        "id": "v3-q54",
        "num": 54,
        "lessonId": "14",
        "slide": "L14 · AI-Native Team Infrastructure",
        "question": "Which symptom indicates a team lacks proper AI-native infrastructure?",
        "options": [
          "Every repository has automated unit tests and CI checks",
          "Shadow AI usage causes unmanaged token bills, ungoverned tool access, and zero visibility into engineering ROI",
          "Pull requests are automatically checked by linters before merge",
          "Shared architectural rules are documented in an org-wide knowledge base"
        ],
        "correct": 1,
        "explanation": "Отсутствие AI-native инфраструктуры приводит к неконтролируемым расходам на токены, неуправляемому доступу к инструментам и отсутствию метрик отдачи."
      },
      {
        "id": "v3-q55",
        "num": 55,
        "lessonId": "14",
        "slide": "L14 · AI-Native Team",
        "question": "Why must automated incident repair in an AI-native team rely on strong repository guardrails?",
        "options": [
          "Because agents need deterministic safety checks, tests, and controlled rollout mechanisms so an automated production fix does not cause a worse outage",
          "Because monitoring tools cannot output plain-text error logs",
          "Because agents can only run when all production servers are turned off",
          "Because guardrails remove the need to ever review morning incident summaries"
        ],
        "correct": 0,
        "explanation": "Безопасный авторемонт на бою возможен только при наличии тестов, хуков, ограничений прав и контролируемого деплоя (Feature Flags / Rollback)."
      },
      {
        "id": "v3-q56",
        "num": 56,
        "lessonId": "15",
        "slide": "L15 · The Software Factory",
        "question": "What does a software factory return after taking an incoming work item from a trigger like a Sentry alert or Linear issue?",
        "options": [
          "A raw list of unverified ideas pasted into a private text file",
          "A reviewable pull request produced inside an isolated cloud sandbox",
          "A direct unverified edit pushed straight to production without version control",
          "A hardware purchase order for additional physical servers"
        ],
        "correct": 1,
        "explanation": "Фоновые агенты фабрики выполняют задачу в изолированной облачной песочнице и возвращают готовый Pull Request на проверку."
      },
      {
        "id": "v3-q57",
        "num": 57,
        "lessonId": "15",
        "slide": "L15 · The Software Factory",
        "question": "What does the metric 'human touches per PR' capture in a software factory?",
        "options": [
          "How many keyboard keys a developer pressed while typing a commit message",
          "How much manual human intervention is still required to guide, fix, or shepherd a factory-generated PR to merge",
          "The number of end users who clicked a button after deployment",
          "The count of physical monitors attached to an engineer's desk"
        ],
        "correct": 1,
        "explanation": "Метрика «human touches per PR» показывает, сколько ручных вмешательств человека требуется на один PR фабрики до слияния."
      },
      {
        "id": "v3-q58",
        "num": 58,
        "lessonId": "15",
        "slide": "L15 · The Software Factory",
        "question": "Why does 'software taste' become MORE valuable as code generation becomes cheap and abundant?",
        "options": [
          "Because cheap generation floods teams with plausible options, making human judgment essential to keep systems coherent, simple, and maintainable",
          "Because AI models can no longer generate boilerplate code",
          "Because software taste replaces automated security testing and CI pipelines",
          "Because teams stop needing product requirements once they have good taste"
        ],
        "correct": 0,
        "explanation": "Когда генерация кода становится дешёвой и массовой, именно «software taste» позволяет отсекать переусложнённые и хрупкие решения."
      },
      {
        "id": "v3-q59",
        "num": 59,
        "lessonId": "15",
        "slide": "L15 · The Software Factory",
        "question": "How does accountability work in an AI-driven software factory?",
        "options": [
          "Accountability transfers completely to the LLM vendor whenever an agent opens a PR",
          "Human engineers remain accountable for what ships, focusing on intent, governance, risk-routed review, and system design",
          "No one is accountable because defects are automatically ignored",
          "Accountability applies only to manually typed lines of code"
        ],
        "correct": 1,
        "explanation": "Даже в автоматизированной Software Factory финальную ответственность за всё, что выходит в продакшн, несут инженеры."
      },
      {
        "id": "v3-q60",
        "num": 60,
        "lessonId": "15",
        "slide": "L15 · The Software Factory",
        "question": "When a defect slips through a software factory, which artifact is a valid way to close the feedback loop?",
        "options": [
          "Turning the root cause into a new lint rule, Agent Skill, documentation update, or verification tool",
          "Deleting the failing test case so CI passes faster",
          "Hiding the incident report from the rest of the engineering team",
          "Forbidding the use of background sandboxes for all future pull requests"
        ],
        "correct": 0,
        "explanation": "Замыкание петли обратной связи в Software Factory — превращение причины дефекта в правило линтера, Skill, документ или инструмент проверки."
      }
    ],
    "writing": [
      {
        "id": "v3-w01",
        "num": 1,
        "lessonId": "01",
        "slide": "L01 · Slide 80",
        "question": "Name and briefly explain the four key areas of Software Engineering ethics highlighted in Lesson 01.",
        "modelAnswer": "The four key areas of software engineering ethics are: (1) Confidentiality—respecting the confidentiality of employers and clients even without formal agreements; (2) Competence—not misrepresenting one's level of competence or accepting work beyond one's skills; (3) Intellectual property rights—respecting local laws governing patents, copyright, and ownership of software; and (4) Computer misuse—not using technical skills to misuse other people's computers (from trivial gaming on employer machines to malware or unauthorized access)."
      },
      {
        "id": "v3-w02",
        "num": 2,
        "lessonId": "01",
        "slide": "L01 · Slides 70, 114–115",
        "question": "Explain how software development and maintenance costs compare over the lifetime of long-lived systems, and name the two strategies presented in Lesson 01 for coping with requirements change.",
        "modelAnswer": "Software costs often dominate total computer system costs (frequently exceeding hardware costs), and maintaining software costs more than developing it—for long-lived systems, maintenance costs may be several times higher than initial development costs. To cope with changing requirements efficiently, Lesson 01 highlights two main strategies: Prototyping (building an early version to clarify requirements) and Incremental Delivery (delivering the system in smaller increments so feedback can shape later stages)."
      },
      {
        "id": "v3-w03",
        "num": 3,
        "lessonId": "02",
        "slide": "L02 · Slides 19–20, 29–33",
        "question": "Describe the two kinds of system development where agile methods have been particularly successful, and list the four agile development techniques highlighted in Lesson 02.",
        "modelAnswer": "Agile methods have been especially successful in: (1) product development where a software company builds a small or medium-sized product for sale (virtually all modern products and apps), and (2) custom system development within an organization where there is clear customer commitment to participate in development and few external stakeholders or regulations affecting the software. The four agile development techniques highlighted in Lesson 02 are: User stories, Refactoring, Test-first development, and Pair programming."
      },
      {
        "id": "v3-w04",
        "num": 4,
        "lessonId": "03",
        "slide": "L03 · Slides 146–149, 153–159",
        "question": "Explain the three key implementation issues discussed in Lesson 03 (reuse, configuration management, and host-target development), and explain what open-source development is along with its key legal licensing principle.",
        "modelAnswer": "The three implementation issues are: (1) Reuse—shifting from building software entirely from scratch (1960s–1990s, limited to language libraries) toward reusing existing software components and off-the-shelf systems; (2) Configuration management—managing constant change so team members do not interfere with one another's work; and (3) Host-target development—developing software on one computer/platform (the host) while executing it on a separate machine/platform (the target). Open-source development publishes source code and invites volunteer developers via the Internet to participate; however, free availability of source code does not mean anyone can do whatever they wish with it, because legally the developer (individual or company) still owns the code and governs its use via licensing."
      },
      {
        "id": "v3-w05",
        "num": 5,
        "lessonId": "04",
        "slide": "L04 · Slides 35–37, 46–47",
        "question": "Describe the three stages of development testing and explain why development testing is normally interleaved with debugging.",
        "modelAnswer": "The three stages of development testing are: (1) Unit testing — testing individual program units or object classes in isolation; (2) Component testing — integrating several units into composite components and verifying that their interfaces behave according to specification; and (3) System testing — integrating some or all components to verify their interactions, compatibility, and timely data transfer across interfaces. Development testing is normally interleaved with debugging because it is primarily a defect testing process aimed at discovering bugs, so developers locate the root cause in the code and fix defects immediately as tests reveal them."
      },
      {
        "id": "v3-w06",
        "num": 6,
        "lessonId": "05a",
        "slide": "L05 · Slides 81–87",
        "question": "Explain why faults do not always cause errors and errors do not always cause failures, and describe the three approaches to fault management in reliability engineering.",
        "modelAnswer": "Faults do not always result in errors because the faulty code may never be executed or the erroneous state may be transient and corrected before an error arises; similarly, errors do not always cause system failures if built-in error detection and recovery or protection facilities handle them. The three fault management approaches are: (1) Fault avoidance — using development techniques that minimize human mistakes and prevent faults from entering the system; (2) Fault detection and removal — applying V&V techniques to find and remove faults before deployment; and (3) Fault tolerance — using run-time techniques (typically redundancy and diversity) so that faults or errors do not lead to system failure."
      },
      {
        "id": "v3-w07",
        "num": 7,
        "lessonId": "06",
        "slide": "L06 · Slides 61–64",
        "question": "Describe the four core capabilities an AI coding agent performs inside a workspace using its Reason–Act–Observe loop.",
        "modelAnswer": "Using a Reason–Act–Observe loop, an AI coding agent can: (1) Analyze Entire Repositories (Context Engineering) by reading file structures, indexing dependencies, and learning team conventions; (2) Execute System Tools inside a sandboxed terminal (e.g., git, npm test, docker) and inspect error logs; (3) Self-Correct & Debug by observing compilation or unit test failures, reasoning about root causes, editing code, and re-running tests until they pass; and (4) Submit Pull Requests by taking a ticket (e.g., Jira or GitHub Issues), implementing multi-file changes, and opening a PR for human review."
      },
      {
        "id": "v3-w08",
        "num": 8,
        "lessonId": "07",
        "slide": "L07 · Slides 15–16, 24",
        "question": "Contrast the ReAct and Plan-and-Execute architecture patterns, and explain the role of checkpoints in stateful agentic workflows.",
        "modelAnswer": "ReAct (Reason and Acting) uses a flexible iterative loop where the agent observes its environment, reasons about the next step, invokes a tool, and adapts after each observation. Plan-and-Execute decomposes a complex goal into a complete sequence of sub-tasks upfront before executing tools, reducing redundant re-planning tokens. Checkpoints complement these architectures by saving snapshots of runtime state at specific intervals, making workflows durable, stateful, and fault-tolerant without relying on the LLM to 'remember' context."
      },
      {
        "id": "v3-w09",
        "num": 9,
        "lessonId": "08",
        "slide": "L08 · Slides 14, 42",
        "question": "Explain how the three stages of Progressive Disclosure (Discovery, Activation, Execution) protect the LLM context window while enabling complex agent workflows.",
        "modelAnswer": "Progressive Disclosure avoids bloating the context window by loading skill details lazily across three stages: (1) Discovery—at startup, the agent reads only lightweight metadata (name and description, ~30–50 tokens per skill); (2) Activation—when a user prompt semantically matches a skill's description, the agent dynamically pulls the full SKILL.md instructions into active context; and (3) Execution—the agent follows the procedural rules and loads reference files or runs bundled deterministic scripts/templates only when needed."
      },
      {
        "id": "v3-w10",
        "num": 10,
        "lessonId": "09",
        "slide": "L09 · Slides 56–63",
        "question": "Trace the evolution from Traditional Developer to AI-Assisted Developer to Agent Manager, and explain what human engineers focus on when agents handle ~80% of execution work.",
        "modelAnswer": "Traditional developers write code, review code, and deploy code manually. AI-assisted developers guide AI to write code, review AI code, and deploy it. Agent Managers plan tasks, configure context (AGENTS.md, hooks, subagents), coordinate multiple agents, review results, and continuously optimize workflows. Because agents handle roughly 80% of execution work, humans are liberated—not replaced—to focus on understanding business requirements, making architectural decisions, safeguarding quality baselines, and anticipating technical direction."
      },
      {
        "id": "v3-w11",
        "num": 11,
        "lessonId": "10",
        "slide": "L10 · Slides 43–45, 54",
        "question": "Compare Git worktrees and local multi-agent orchestrators for local agent isolation, noting their trade-offs and the current task-scoping limitations of background agents.",
        "modelAnswer": "Git worktrees (git worktree add) provide lightweight native branch isolation into separate directories so parallel agents do not overwrite each other's files. Multi-agent orchestrators (e.g., Conductor, Cursor parallel agents, Claude Code Swarms) abstract away low-level worktree setup, but can have rigid UIs and do not completely isolate shared local resources such as databases and ports. Overall, context engineering remains the hardest problem: agents still fail consistently on ambiguous requirements and complex architecture, delivering reliable value mainly on well-scoped tasks with clear acceptance criteria."
      },
      {
        "id": "v3-w12",
        "num": 12,
        "lessonId": "11",
        "slide": "L11 · Slides 19–20, 61–63",
        "question": "Explain why code review has become the new engineering bottleneck, list major limitations of agentic code reviewers, and state the core rule of code ownership.",
        "modelAnswer": "Because AI coding tools dramatically accelerate code and PR generation, human review capacity cannot keep pace, leading to bottlenecks, review fatigue, and code churn. Agentic code review helps as a first-pass filter, but has major limitations: higher setup/configuration overhead, false positives requiring continuous tuning, inability to fully capture repo idioms, edge cases, or complex business logic and architectural trade-offs, and extra caution needed for security changes. Ultimately, human engineers remain strictly accountable: you own all code merged and shipped—never blame the AI."
      },
      {
        "id": "v3-w13",
        "num": 13,
        "lessonId": "12",
        "slide": "L12 · Slides 29–35, 51–53",
        "question": "Outline the three Core Dimensions of security in the coding-agent era and discuss three key limitations of using LLMs for security vulnerability detection.",
        "modelAnswer": "The three Core Dimensions are: (1) Code & Artifact Security (catching hardcoded secrets, insecure APIs, vulnerable dependencies, and IaC misconfigs); (2) Agent Runtime & Tool Security (controlling file edits, shell commands, credentials, and network calls); and (3) Lifecycle & Governance (enforcing guardrails across IDEs, terminals, PRs, and CI/CD). Key LLM detection limitations include very high false positive rates in AI SAST (50–100%), unrealistic evaluation benchmarks, nondeterministic analysis (different runs of the same prompt yielding different findings), and context rot requiring compaction."
      },
      {
        "id": "v3-w14",
        "num": 14,
        "lessonId": "13",
        "slide": "L13 · Slides 47–50, 56–59",
        "question": "Define Multi-Agent Patterns (illustrating with an Agent Teams example) and summarize the four meta skills required for multi-agent orchestration.",
        "modelAnswer": "Multi-Agent Patterns are reusable architectural designs defining how multiple specialized agents divide work, communicate, route tasks, isolate context boundaries, and handle failures instead of overloading one agent. For example, in an Agent Teams debugging workflow, five agent teammates investigate competing bug hypotheses and debate to disprove each other's theories until consensus is documented. Orchestrating multiple agents requires four meta skills: (1) delegation and multi-threading, (2) planning, scoping, and architecting (planning windows + quick task windows), (3) strong code and plan reading since review is the bottleneck, and (4) scaling agent count iteratively."
      },
      {
        "id": "v3-w15",
        "num": 15,
        "lessonId": "14",
        "slide": "",
        "question": "Why do engineering teams need AI-native infrastructure instead of letting developers adopt AI tools ad hoc?",
        "modelAnswer": "Ad-hoc adoption leads to unmanaged token spending, ungoverned agent access to sensitive systems and PII, and no metrics connecting AI cost to engineering output. AI-native infrastructure (LLM gateway, MCP portal, org-wide knowledge base) brings cost control, security governance, and measurable ROI."
      },
      {
        "id": "v3-w16",
        "num": 16,
        "lessonId": "15",
        "slide": "",
        "question": "How is code review handled in a software factory, and what remains the human engineer's core responsibility?",
        "modelAnswer": "Review is routed by risk tiers: low-risk routine changes rely on automated validation, while humans own high-risk domains such as security, data, and payments. Humans shift from manual coding to setting intent, governance, system design, exercising software taste, and remaining accountable for what ships."
      }
    ]
  }
];
