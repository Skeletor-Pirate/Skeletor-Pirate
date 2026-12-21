export const site = {
  name: 'Saksham Chawla',
  alias: 'Skeletor-Pirate',
  location: 'Dehradun, Uttarakhand, India',
  email: 'sakshamchawla167@gmail.com',
  role: 'Systems & Software Engineer',
  tagline:
    'B.Tech CSE student and software development intern. I build low-latency systems, post-quantum infrastructure, and full-stack products that ship to production.',
  links: {
    github: 'https://github.com/Skeletor-Pirate',
    linkedin: 'https://www.linkedin.com/in/saksham-chawla-065895364/',
    leetcode: 'https://leetcode.com/u/SkeletorPirate/',
    ieee: 'https://ieeexplore.ieee.org/document/11748870',
  },
  resume: 'Saksham_Chawla_CV.pdf',
}

export const roles = [
  'Low-latency C++20 & market-data systems',
  'Carbon-aware post-quantum control planes',
  'Production full-stack engineering',
  'AppSec & verifiable AI agents',
]

export const heroStats = [
  { value: 201, suffix: '', label: 'DSA problems solved', note: 'LeetCode · 106E / 85M / 10H' },
  { value: 30, suffix: '', label: 'Merged upstream PRs', note: 'OWASP · watchdog · AnyPS5 · CareSentry' },
  { value: 9.0, suffix: '', label: 'SGPA, semester 1', decimals: 1, note: 'B.Tech CSE · Graphic Era' },
  { value: 1, suffix: '', label: 'IEEE publication', note: 'ICACT 2026 · EEG stress detection' },
]

export const education = {
  institution: 'Graphic Era Deemed to be University',
  degree: 'B.Tech — Computer Science & Engineering',
  period: '2025 — 2029',
  location: 'Dehradun, Uttarakhand',
  scores: [
    { label: 'Semester 1', value: '9.0 SGPA' },
    { label: 'Semester 2', value: '8.95 SGPA' },
  ],
}

export type Project = {
  id: string
  name: string
  kind: string
  summary: string
  bullets: string[]
  stack: string[]
  year: string
  repo?: string
  featured?: boolean
  metric?: { label: string; value: string }
}

export const projects: Project[] = [
  {
    id: 'quant-harvest',
    name: 'quant-harvest',
    kind: 'Distributed systems · Cryptography',
    summary: 'A carbon-aware control plane that schedules post-quantum workloads against the grid.',
    bullets: [
      'Defers ML-KEM post-quantum batch jobs until regional grid carbon intensity is at its lowest, trading compute for measurable emissions reduction.',
      'Job state lives in SQLite WAL mode with Prometheus instrumentation for carbon and scheduling telemetry.',
    ],
    stack: ['Go', 'SQLite WAL', 'ML-KEM', 'Prometheus'],
    year: '2026',
    repo: 'https://github.com/Skeletor-Pirate/quant-harvest',
    featured: true,
    metric: { label: 'Scheduling signal', value: 'grid carbon intensity' },
  },
  {
    id: 'itchstream',
    name: 'itchstream / fastbook',
    kind: 'Low-latency C++ · Market data',
    summary: 'NASDAQ ITCH 5.0 ingestion and a deterministic limit order book, built for the nanosecond budget.',
    bullets: [
      'C++20 ITCH 5.0 parser, dump, and paced replayer using mmap with length-validated walks.',
      'Deterministic limit order book and matching engine with price-time FIFO priority, exercised under ASan, UBSan, and fuzzing.',
    ],
    stack: ['C++20', 'mmap', 'ITCH 5.0', 'ASan / UBSan'],
    year: '2026',
    repo: 'https://github.com/Skeletor-Pirate/itchstream',
    featured: true,
    metric: { label: 'Order priority', value: 'price–time FIFO' },
  },
  {
    id: 'schrodinger',
    name: "Schrödinger's Codebase",
    kind: 'AI systems · Verifiable RL',
    summary: 'A virtual filesystem whose directories and binaries are generated at traversal time, then graded by execution.',
    bullets: [
      'Built the FUSE layer with fusepy so a LangChain agent materialises directories and executables from traversal context.',
      'Implemented an RLVR pipeline with sandboxed execution and binary scoring — +1 for passing tests, −0.5 above a 50 ms runtime, −1 on error — driving a PPO loop.',
    ],
    stack: ['Python', 'fusepy', 'LangChain', 'PPO', 'RLVR'],
    year: '2026 — present',
    repo: 'https://github.com/Skeletor-Pirate/Schrodinger-code',
    featured: true,
    metric: { label: 'Reward model', value: '+1 pass · −0.5 latency · −1 error' },
  },
  {
    id: 'glassbox',
    name: 'glassbox',
    kind: 'Agent orchestration · Observability',
    summary: 'An Obsidian vault wired as a transparent neural network, with LangGraph agents routed across it.',
    bullets: [
      'Maps markdown notes to neurons and wikilinks to synapses, making weight changes during training directly inspectable.',
      'LangGraph routing engine delegates refactoring and deep research to specialised vaults, with air-gapped VMs for agent sandboxing.',
    ],
    stack: ['Python', 'LangGraph', 'Obsidian', 'VMs'],
    year: '2026 — present',
    repo: 'https://github.com/Skeletor-Pirate/glassbox',
    metric: { label: 'Design goal', value: 'inspectable agents' },
  },
  {
    id: 'blast-radius',
    name: 'blast-radius-engine',
    kind: 'Security · eBPF',
    summary: 'Real-time kernel telemetry to contain cloud and identity lateral movement before it spreads.',
    bullets: [
      'eBPF observability captures process, network, and identity events at the kernel boundary.',
      'Sarvam AI triage condenses an incident into its reachable blast radius for faster containment decisions.',
    ],
    stack: ['Python', 'eBPF', 'Sarvam AI'],
    year: '2026',
    repo: 'https://github.com/Skeletor-Pirate/blast-radius-engine',
    metric: { label: 'Telemetry', value: 'kernel-level eBPF' },
  },
  {
    id: 'fpv',
    name: 'Tactile FPV Drone Combat',
    kind: 'Hardware · Real-time control',
    summary: 'A dual-glove wearable that flies an FPV drone and actuates a mounted targeting mechanism.',
    bullets: [
      'Gyroscope glove streams low-latency flight control input; a Raspberry Pi glove handles live FPV video and target actuation.',
      'Built the sensor fusion, radio link, and onboard control loop across Raspberry Pi, ESP32, and Arduino.',
    ],
    stack: ['Raspberry Pi', 'ESP32', 'Gyroscope', 'FPV'],
    year: '2025 — 2026',
    metric: { label: 'Control path', value: 'wearable → drone' },
  },
]

export const moreProjects = [
  {
    name: 'WildWatch-AI',
    description: 'NVIDIA NIM & Nemotron wildlife early-warning network for conflict mitigation at the edge.',
    repo: 'https://github.com/Skeletor-Pirate/WildWatch-AI',
    stack: 'Python · NVIDIA NIM',
  },
  {
    name: 'Genome_Firewall',
    description: 'Genomic sequence screening engine with a local biosecurity console and JSON reporting pipeline.',
    repo: 'https://github.com/Skeletor-Pirate/Genome_Firewall',
    stack: 'C++ · Python',
  },
]

export const experience = [
  {
    company: 'GridSphere',
    role: 'Software Development Intern',
    period: 'Jan 2026 — Present',
    mode: 'Remote',
    summary:
      'Full-stack delivery inside a live production product, working across the React frontend and Node.js API surface.',
    points: [
      'Shipped features across the full stack — React interfaces and Node.js endpoints — and integrated third-party APIs into a live application.',
      'Debugged and resolved user-facing production defects, validating every fix through testing before release.',
      'Worked through Git/GitHub code review and iterative delivery in a fast-paced startup workflow.',
    ],
    stack: ['React', 'Node.js', 'REST APIs', 'Git'],
  },
]

export const publication = {
  title: 'FastICA–Wavelet–CSP for Cross-Subject EEG Stress Detection',
  venue: '2026 International Conference on Advanced Computing Technologies (ICACT)',
  location: 'Kathmandu, Nepal · 1–2 Sep 2026',
  publisher: 'IEEE',
  doi: '10.1109/ICACT70625.2026.11748870',
  authors: 'A. Kumar, S. Chawla, N. Singh, D. P. Singh, S. H. Durgut, A. N. Shukla',
  link: 'https://ieeexplore.ieee.org/document/11748870',
  summary:
    'A transparent pipeline — FastICA, Morlet wavelets, regularised CSP, LDA — evaluated on the 40-subject SAM-40 EEG dataset.',
  results: [
    { label: 'Published split', value: 72.1 },
    { label: 'Leave-one-subject-out', value: 64.2 },
  ],
}

export const awards = [
  {
    title: '1st Position — Algorush',
    detail: 'Coding competition, Utopia Tech Fest 2026, Graphic Era.',
    year: '2026',
  },
  {
    title: 'Most Innovative Project',
    detail: 'The Kiro Build Challenge, AWS Student Builder Group, Graphic Era. Verify ID: CERT-38F5BC92F78F.',
    year: 'Oct 2026',
  },
  {
    title: 'IEEE Co-author',
    detail: 'ICACT 2026, Kathmandu — cross-subject EEG stress detection.',
    year: 'Sep 2026',
  },
]

export const volunteering = [
  'Volunteer — Build, Deploy & Scale Your First Web Application workshop (17 Oct 2026), TBI-GEU & Techpreneur Club.',
  'Volunteer — Cloud Unlocked: Hands-On Cloud Computing with AWS (28 Oct 2026), TBI-GEU & Techpreneur Club.',
]

export type OpenSourceRepo = {
  name: string
  merged: number
  detail: string
  prs: string[]
  link: string
  lang: string
  extra?: { label: string; link: string }
  links?: { label: string; href: string }[]
  inReview?: boolean
}

export const openSource: { org: string; repos: OpenSourceRepo[] }[] = [
  {
    org: 'OWASP',
    repos: [
      {
        name: 'cve-lite-cli',
        merged: 5,
        detail: 'Fixed empty-scan errors, --prod-only reporting, multi-folder JSON output, test-type gates, and Pipfile.lock support under --python.',
        prs: ['#2073', '#1891', '#1870', '#1700', '#1687'],
        link: 'https://github.com/OWASP/cve-lite-cli/pulls?q=author%3ASkeletor-Pirate',
        lang: 'TypeScript',
      },
      {
        name: 'legacy2mcp',
        merged: 1,
        detail: 'Added a SAP ASE (Sybase) database dialect with catalog-backed metadata, parameter binding and TOP n row caps; SQS queue adapter in progress.',
        prs: ['#259'],
        link: 'https://github.com/OWASP/legacy2mcp/pulls?q=author%3ASkeletor-Pirate',
        lang: 'Python',
      },
      {
        name: 'CheatSheetSeries',
        merged: 5,
        detail: 'Added server-side enforcement and conversation integrity guidance, memory access control, and refined XML Security and XXE Prevention.',
        prs: ['#3207', '#3101', '#2954', '#2953', '#2904'],
        link: 'https://github.com/OWASP/CheatSheetSeries/pulls?q=author%3ASkeletor-Pirate',
        lang: 'Python',
      },
      {
        name: 'juice-shop/juice-shop',
        merged: 1,
        detail: 'Fixed an unhandled promise rejection in basket item quantity validation.',
        prs: ['#3562'],
        link: 'https://github.com/juice-shop/juice-shop/pull/3562',
        lang: 'TypeScript',
      },
      {
        name: 'DefectDojo/django-DefectDojo',
        merged: 1,
        detail: 'Showed freshly generated API keys once and stopped browser-refresh re-rotation.',
        prs: ['#16711'],
        link: 'https://github.com/DefectDojo/django-DefectDojo/pull/16711',
        lang: 'Python',
      },
    ],
  },
  {
    org: 'Systems, clinical & infrastructure',
    repos: [
      {
        name: 'openmrs/openmrs-core',
        merged: 1,
        detail: 'TRUNK-6468 JUnit tests for OpenmrsUtil.getFileAsString; five more PRs in review on clinical logic and dependency cleanup.',
        prs: ['#6804'],
        link: 'https://github.com/openmrs/openmrs-core/pulls?q=author%3ASkeletor-Pirate',
        lang: 'Java',
        extra: { label: '5 open PRs', link: 'https://github.com/openmrs/openmrs-core/pulls?q=author%3ASkeletor-Pirate' },
      },
      {
        name: 'gorakhargosh/watchdog',
        merged: 8,
        detail: 'Made Windows file lifecycle tests deterministic, deflaked queue assertions, added win_arm64 wheels, and fixed a reader race, a shell-injection bug and a racing watcher restart.',
        prs: ['#1410', '#1374', '#1373', '#1218', '#1215', '#1210', '#1209', '#1207'],
        link: 'https://github.com/gorakhargosh/watchdog/pulls?q=author%3ASkeletor-Pirate',
        lang: 'Python',
      },
      {
        name: 'boykopovar/AnyPS5',
        merged: 1,
        detail: 'C++ fix for libSceAgc inactive workload stream packet handling from DCB calls.',
        prs: ['#14295'],
        link: 'https://github.com/boykopovar/AnyPS5/pull/14295',
        lang: 'C++',
      },
      {
        name: 'FROSTY-MUG/CareSentry',
        merged: 4,
        detail: 'Hermes Studio attention workbench and a deterministic clinical gate.',
        prs: ['#7', '#6', '#4', '#1'],
        link: 'https://github.com/FROSTY-MUG/CareSentry/pulls?q=author%3ASkeletor-Pirate',
        lang: 'Python',
      },
    ],
  },
  {
    org: 'Open source in review',
    repos: [
      {
        name: 'opencost/opencost',
        merged: 0,
        detail: 'Clamped the last allocation step to the window end; approved by Copilot, awaiting maintainer merge.',
        prs: [],
        links: [{ label: '#4364', href: 'https://github.com/opencost/opencost/pull/4364' }],
        link: 'https://github.com/opencost/opencost/pull/4364',
        lang: 'Go',
        inReview: true,
      },
      {
        name: 'antrea-io/antrea',
        merged: 0,
        detail: 'Fixed an IPv6 range size overflow in NewIPRangeAllocator.',
        prs: [],
        links: [{ label: '#8758', href: 'https://github.com/antrea-io/antrea/pull/8758' }],
        link: 'https://github.com/antrea-io/antrea/pull/8758',
        lang: 'Go',
        inReview: true,
      },
      {
        name: 'aboutcode-org/univers',
        merged: 0,
        detail: 'Canonical Maven version hashing and dpkg-comparison Debian version equality.',
        prs: [],
        links: [
          { label: '#223', href: 'https://github.com/aboutcode-org/univers/pull/223' },
          { label: '#231', href: 'https://github.com/aboutcode-org/univers/pull/231' },
        ],
        link: 'https://github.com/aboutcode-org/univers/pulls?q=author%3ASkeletor-Pirate',
        lang: 'Python',
        inReview: true,
      },
      {
        name: 'pipe-cd/pipecd',
        merged: 0,
        detail: 'Fail the deployment stage cleanly when no deploy target is configured, instead of panicking the plugin process.',
        prs: [],
        links: [{ label: '#7848', href: 'https://github.com/pipe-cd/pipecd/pull/7848' }],
        link: 'https://github.com/pipe-cd/pipecd/pull/7848',
        lang: 'Go',
        inReview: true,
      },
    ],
  },
]

export const ossTotal = openSource
  .flatMap((group) => group.repos)
  .reduce((total, repo) => total + repo.merged, 0)

export const leetcode = {
  total: 201,
  breakdown: [
    { label: 'Easy', solved: 106, color: '#6EF2C4' },
    { label: 'Medium', solved: 85, color: '#F3C98B' },
    { label: 'Hard', solved: 10, color: '#FF8C8C' },
  ],
  url: 'https://leetcode.com/u/SkeletorPirate/',
}

export const skillGroups = [
  {
    label: 'Languages',
    items: ['Python', 'Java', 'C', 'Go', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    label: 'Web & backend',
    items: ['React', 'Node.js', 'Express.js', 'Spring Boot', 'REST APIs', 'Docker', 'Linux'],
  },
  {
    label: 'AI & systems',
    items: ['LangChain', 'LangGraph', 'Agentic workflows', 'RLVR', 'PPO', 'fusepy', 'Sandboxed VMs', 'Prometheus'],
  },
  {
    label: 'Data',
    items: ['MySQL', 'SQLite', 'Firebase / Firestore'],
  },
  {
    label: 'Hardware',
    items: ['Raspberry Pi', 'Arduino', 'ESP32', 'Gyroscope / IR / Ultrasonic sensors'],
  },
]

export const marqueeItems = [
  'C++20',
  'Go',
  'Python',
  'TypeScript',
  'React',
  'Node.js',
  'LangGraph',
  'eBPF',
  'ML-KEM',
  'PostgreSQL',
  'SQLite',
  'Prometheus',
  'Docker',
  'Linux',
  'AppSec',
  'Raspberry Pi',
]

export const focus = [
  { label: 'Building', value: 'Verifiable agent runtimes and low-latency tooling.' },
  { label: 'Reading', value: 'Post-quantum KEMs, order-book microstructure, eBPF internals.' },
  { label: 'Open to', value: '2026 systems, infrastructure, and product engineering internships.' },
]
