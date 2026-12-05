/**
 * ============================================================================
 * PORTFOLIO DATA & CONFIGURATION (projects.js)
 * ============================================================================
 * Edit this file to:
 *  1. Paste your personal GitHub, LinkedIn, Email, and Resume links.
 *  2. Add new projects by appending an object to the `PROJECTS` array.
 *  3. Uncomment one of the "Coming Soon" templates at the bottom when ready.
 * ============================================================================
 */

const SITE_LINKS = {
  github: 'https://github.com/naitik-ranjan',
  linkedin: 'https://www.linkedin.com/in/naitik-ranjan-048b23428/',
  email: 'naitikranjan2020@gmail.com',
  resume: '[INSERT_RESUME_LINK]',
};

/**
 * Interactive Skills Inspector Metadata
 * Powers click-to-inspect details & project cross-linking in the Skills section.
 */
const SKILL_INSPECTOR = {
  Python: {
    group: 'Languages',
    level: 'Core Focus',
    summary: 'Building modular CLI engines, automation scripts, rule evaluators, and structured file-handling pipelines.',
    relatedProjects: ['hostel-warden-engine'],
  },
  'JavaScript (ES6+)': {
    group: 'Languages',
    level: 'Core Focus',
    summary: 'Writing clean client-side state logic, DOM architectures, async workflows, and interactive UI components.',
    relatedProjects: ['smart-hostel-complaints', 'agrilink-sih26132'],
  },
  HTML5: {
    group: 'Web Development',
    level: 'Production Ready',
    summary: 'Structuring accessible, semantic documents with clean ARIA landmarks and SEO-ready markup.',
    relatedProjects: ['smart-hostel-complaints', 'agrilink-sih26132'],
  },
  CSS3: {
    group: 'Web Development',
    level: 'Production Ready',
    summary: 'Designing glassmorphic interfaces, CSS Grid/Flexbox layouts, theme variables, and smooth micro-interactions.',
    relatedProjects: ['smart-hostel-complaints', 'agrilink-sih26132'],
  },
  'Responsive UI': {
    group: 'Web Development',
    level: 'Production Ready',
    summary: 'Crafting fluid layouts that adapt cleanly across mobile viewports, tablets, and wide desktop screens.',
    relatedProjects: ['smart-hostel-complaints', 'agrilink-sih26132'],
  },
  'LocalStorage API': {
    group: 'Web Development',
    level: 'Applied',
    summary: 'Persisting structured JSON application state offline in the browser without backend database overhead.',
    relatedProjects: ['smart-hostel-complaints'],
  },
  'Git & GitHub Pages': {
    group: 'Web Development',
    level: 'Workflow',
    summary: 'Version-controlling repositories, managing feature branches, and shipping static web apps reliably.',
    relatedProjects: ['smart-hostel-complaints', 'hostel-warden-engine', 'agrilink-sih26132'],
  },
};

const PROJECTS = [
  {
    id: 'smart-hostel-complaints',
    title: 'Smart Hostel Complaints & Maintenance Tracker',
    category: 'Web Development',
    year: '2026',
    status: 'Completed Prototype',
    description:
      'A responsive frontend web application designed to streamline student hostel maintenance requests, status tracking, and warden resolution workflows using browser localStorage persistence.',
    details:
      'Built to replace fragmented manual hostel complaint registers with a structured, transparent issue-tracking workflow. Students can submit categorized maintenance tickets (electrical, plumbing, Wi-Fi, carpentry) with priority tags, while wardens can filter, update resolution states, and persist state cleanly in browser localStorage.',
    highlights: [
      'Zero-backend client persistence powered by structured localStorage schemas.',
      'Real-time status pipeline (Pending -> In Progress -> Resolved) with category filtering.',
      'Responsive glassmorphic interface optimized for both mobile student access and desktop warden views.',
    ],
    architecture: {
      summary: 'Client-side reactive state loop backed by browser LocalStorage.',
      pipeline: [
        { stage: '01. Intake UI', detail: 'Validated ticket form (category, room, priority)' },
        { stage: '02. State Store', detail: 'Normalized JSON schema serialized to LocalStorage' },
        { stage: '03. Filter Engine', detail: 'Instant status & category query pipeline' },
        { stage: '04. Warden View', detail: 'One-click transition: Pending -> In Progress -> Resolved' },
      ],
      specs: [
        { label: 'Persistence', value: 'LocalStorage JSON' },
        { label: 'Runtime', value: 'Zero-Dependency ES6+' },
        { label: 'Primary Users', value: 'Students & Wardens' },
      ],
    },
    techStack: ['HTML5', 'CSS3', 'ES6+ JavaScript', 'LocalStorage'],
    links: {
      demo: '[DEMO_LINK]',
      github: '[GITHUB_LINK]',
    },
  },
  {
    id: 'hostel-warden-engine',
    title: 'Hostel Management System & Warden Decision Engine',
    category: 'Python / Systems',
    year: '2026',
    status: 'CLI Engine',
    description:
      'A command-line management system built in Python featuring automated curfew monitoring, night patrol logs, and rule-based warden decision workflows.',
    details:
      'Designed as a disciplined CLI systems prototype in Python 3.12 that models hostel operations without external database overhead. The rule engine evaluates student check-in timestamps against curfew policies, records night patrol anomalies, and generates structured audit logs via persistent file handling.',
    highlights: [
      'Modular CLI architecture separating data storage, rule evaluation, and terminal UI.',
      'Automated curfew compliance checks and rule-based escalation flags.',
      'Structured file-handling layer for reliable read/write patrol and attendance logs.',
    ],
    architecture: {
      summary: 'Modular Python CLI separating command routing, rule evaluation, and file I/O.',
      pipeline: [
        { stage: '01. CLI Router', detail: 'Interactive menu & input validation loop' },
        { stage: '02. Curfew Rules', detail: 'Timestamp delta evaluation & flag thresholds' },
        { stage: '03. Decision Engine', detail: 'Automated warden notice / escalation routing' },
        { stage: '04. Audit Log', detail: 'Persistent file storage for night patrol records' },
      ],
      specs: [
        { label: 'Runtime', value: 'Python 3.12' },
        { label: 'Storage', value: 'Structured File I/O' },
        { label: 'Logic Type', value: 'Rule-Based Engine' },
      ],
    },
    techStack: ['Python 3.12', 'CLI Architecture', 'File Handling'],
    links: {
      github: '[GITHUB_LINK]',
    },
  },
  {
    id: 'agrilink-sih26132',
    title: 'AgriLink — Farmer Market Linkage & Price Discovery Prototype (SIH26132)',
    category: 'Product / Hackathon Prototype',
    year: '2026',
    status: 'SIH26132 Concept',
    description:
      'A Smart India Hackathon prototype addressing direct farmer-to-market access, transparent price discovery, and supply chain efficiency.',
    details:
      'Conceptualized and prototyped for Smart India Hackathon (Problem Statement SIH26132). AgriLink reduces intermediary friction by connecting local producers directly with regional buyers, surfacing real-time mandi price benchmarks, and mapping transparent logistics handoffs.',
    highlights: [
      'End-to-end user flows tailored for low-friction farmer onboarding and buyer discovery.',
      'Transparent regional price comparison architecture to curb information asymmetry.',
      'System design blueprint covering produce listing, quality grading, and dispatch tracking.',
    ],
    architecture: {
      summary: 'Two-sided marketplace blueprint connecting rural producers to verified regional buyers.',
      pipeline: [
        { stage: '01. Farmer Listing', detail: 'Crop grade, quantity & harvest location capture' },
        { stage: '02. Price Index', detail: 'Mandi benchmark comparison & fair-price range' },
        { stage: '03. Buyer Match', detail: 'Direct discovery without middleman markup' },
        { stage: '04. Dispatch Flow', detail: 'Transparent pickup & settlement milestones' },
      ],
      specs: [
        { label: 'Problem ID', value: 'SIH26132' },
        { label: 'Focus', value: 'Agri Supply Chain' },
        { label: 'Deliverable', value: 'UI/UX + System Spec' },
      ],
    },
    techStack: ['UI/UX Prototyping', 'System Design', 'Web Tech'],
    links: {
      pitchDeck: '[PITCH_DECK_LINK]',
      github: '[GITHUB_LINK]',
    },
  },

  /* --------------------------------------------------------------------------
     COMING SOON / FUTURE PROJECT PLACEHOLDERS
     To add a new project, uncomment one of the blocks below and fill it in.
     -------------------------------------------------------------------------- */
  /*
  {
    id: 'future-project-1',
    title: 'Coming Soon — AI / ML Engineering Project',
    category: 'Artificial Intelligence',
    year: '2027',
    status: 'Planned',
    description:
      'Short 1-2 sentence overview of what this project builds and the problem it solves.',
    details:
      'Expanded technical write-up shown inside the project details modal.',
    highlights: [
      'Key architectural highlight or metric #1.',
      'Key architectural highlight or metric #2.',
      'Key architectural highlight or metric #3.',
    ],
    architecture: {
      summary: 'High-level system pipeline summary.',
      pipeline: [
        { stage: '01. Input', detail: 'Data ingestion & preprocessing' },
        { stage: '02. Model', detail: 'Inference or training pipeline' },
        { stage: '03. Output', detail: 'Interactive API or dashboard' },
      ],
      specs: [
        { label: 'Stack', value: 'Python / AI' },
      ],
    },
    techStack: ['Python', 'NumPy', 'FastAPI'],
    links: {
      demo: '[DEMO_LINK]',
      github: '[GITHUB_LINK]',
    },
  },
  */
  /*
  {
    id: 'future-project-2',
    title: 'Coming Soon — Full-Stack Web Application',
    category: 'Web Development',
    year: '2027',
    status: 'Planned',
    description:
      'Short 1-2 sentence overview of your next JavaScript or Python web build.',
    details:
      'Expanded technical write-up shown inside the project details modal.',
    highlights: [
      'Key architectural highlight or metric #1.',
      'Key architectural highlight or metric #2.',
      'Key architectural highlight or metric #3.',
    ],
    techStack: ['JavaScript (ES6+)', 'Python', 'HTML5', 'CSS3'],
    links: {
      github: '[GITHUB_LINK]',
    },
  },
  */
];

window.PORTFOLIO_DATA = {
  SITE_LINKS,
  SKILL_INSPECTOR,
  PROJECTS,
};
