import type { About, Education, Faq, Job, Story } from '../types'

export const about: About = {
  name: 'Alaa Otay',
  role: 'Full-stack & AI engineer · CTO, Mitus AI',
  location: 'Monastir, Tunisia',
  timezone: 'UTC+1',
  availability: 'Open to freelance projects and full-time roles',
  availabilityWithoutRoles: 'Open to freelance and startup projects',
  bio: [
    'I build software the way an owner would: decide what to build, design it, write it, ship it, watch it in production and fix it when it breaks.',
    'In 2026 that meant leading engineering at Mitus AI, tech-leading a medical wearable platform, and running 140 automations for a health-tech company, while finishing a software engineering degree with a thesis measured in production.'
  ],
  portraitAlt: 'Portrait of Alaa Otay',
  intro: 'You work with me directly, from the first call to the handover. No account managers, no hand-offs to juniors.',
  facts: [
    { value: 'CTO', label: 'at Mitus AI since 2026' },
    { value: '7', label: 'countries I have shipped work for' },
    { value: '3', label: 'working languages: Arabic, French, English' },
    { value: '2026', label: 'software engineering degree, ISIMM' }
  ],
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Fluent' },
    { name: 'French', level: 'Fluent' }
  ],
  certifications: [
    { title: 'Generative AI learning path', issuer: 'Google Cloud', date: '2025-02' },
    { title: 'Vue.js', issuer: 'Independent study', date: '2024-09' },
    { title: 'Laravel', issuer: 'Brightcoding', date: '2024-01' }
  ]
}

export const story: Story = {
  kicker: 'Production story',
  title: 'The data pipeline that had been dead for five months',
  lede: 'In June 2026, working alone, I found that the eSteps sensor-data collector had stopped months earlier without a single alert. The insoles kept recording. The cloud had stopped listening.',
  timeline: [
    { at: 'Detect', text: 'Spotted the gap between what phones recorded and what the cloud stored.' },
    { at: 'Trace', text: 'Followed the break across the MQTT broker, the Python collector and Parse.' },
    { at: 'Fix', text: '11 pull requests across 6 repositories: collector, safe-to-retry ingest, alerts.' },
    { at: 'Secure', text: 'Closed 3 security holes and rotated 4 credentials found on the way.' },
    { at: 'Recover', text: 'Backfilled 156 accounts with a guarded migration script: dry run, batches, audit log.' }
  ],
  results: [
    { value: '11', label: 'pull requests in 6 repos' },
    { value: '156', label: 'accounts backfilled' },
    { value: '0', label: 'data lost', tone: 'signal' }
  ],
  lesson: 'Since then, every pipeline I build alerts when data stops arriving, not only when something throws.'
}

export const experience: Job[] = [
  {
    company: 'Mitus AI',
    place: 'Remote',
    role: 'CTO',
    start: '2026-05',
    end: null,
    summary: 'Engineering lead and release owner for a sports and rehab computer-vision platform used by clubs and physio clinics.',
    highlights: [
      'Shipped Rehab “Record once”, the Ask MITUS voice assistant on Claude and a GPU computer-vision engine',
      'Player scans 115× faster (61.6 min → 32 s); first-load JavaScript −36%',
      '1,750 commits and 374 merged pull requests since May 2026; no release without my sign-off',
      'Closed an RLS bypass and a CSRF hole; rehearsed rollbacks and rotated credentials',
      'Supervised an intern and ran the intern hiring pipeline'
    ],
    stack: ['TypeScript', 'React 19', 'Node', 'Postgres', 'FastAPI', 'PyTorch', 'YOLOv11', 'Azure', 'Claude API'],
    projects: ['mitus-ai']
  },
  {
    company: 'eSteps Health',
    place: 'Remote',
    role: 'Tech lead, eSteps care platform',
    start: '2026-06',
    end: null,
    summary: 'Tech lead on a smart-insole gait platform for clinicians (backend, doctor dashboard, mobile releases, data pipeline), plus the company’s automation and AI tooling.',
    highlights: [
      '1,325 of 1,325 tests green at deploy; mobile releases 1.0.47 → 1.0.61; wrote the engineering handbook',
      'Revived a sensor-data pipeline that had been silent for five months: 11 pull requests in 6 repositories, 156 accounts backfilled, 0 data lost',
      '140 n8n workflows across 17 systems: outbound with an AI reply classifier, a RAG chatbot on web and WhatsApp, hiring pipelines and ops alerts',
      'A Claude Code toolkit of 49 skills with a spending guard, and MCP servers for Discord and the task manager',
      'Redesigned esteps.studio in 5 languages and moved the product site to a Shopify theme',
      '451 of 467 pull requests merged across the eSteps repositories; 3 security holes closed, 4 credentials rotated'
    ],
    stack: ['Parse Server', 'Vue 3', 'React Native', 'Python', 'MQTT', 'InfluxDB', 'AWS', 'n8n', 'Claude Code'],
    projects: ['esteps-care-platform', 'automation-gtm-engines', 'agent-tooling-mcp', 'esteps-websites']
  },
  {
    company: 'Freelance and client projects',
    place: 'Remote',
    role: 'Full-stack and automation engineer',
    start: '2025-09',
    end: null,
    summary: 'Automation, AI and full-stack builds for clients in the United States, Italy and Qatar, plus my own ride-hailing product.',
    highlights: [
      'Email and SMS sales agent for a US solar installer: 6 n8n workflows, 71 nodes, CAN-SPAM and TCPA rules built in',
      'Outreach system for a marketing agency: 5 workflows, 124 nodes, reply handling, a WhatsApp handler on Twilio and RAG',
      'Brand-partnership agent for a content creator: 5 workflows, 83 nodes, 181 brands loaded',
      'Operator dashboard for an Italian MedTech company: Vue 3, live updates, Italian and English, PDF reports, Django REST, 61 tests',
      'Tabaq, a meal-photo nutrition prototype for a hospital research lab in Qatar: 8,156 foods, Arabic right-to-left',
      'Conductores Unidos, my own ride-hailing platform: 36 pull requests, 241 tests, live demo'
    ],
    stack: ['n8n', 'Supabase', 'Twilio', 'Vue 3', 'Django REST', 'FastAPI', 'Next.js', 'Vision LLM'],
    projects: ['conductores-unidos', 'solar-outbound', 'tabaq', 'la-visione']
  },
  {
    company: 'eSteps Health',
    place: 'Monastir · remote',
    role: 'Software engineer, engineering thesis (ES-OPS-09)',
    start: '2026-02',
    end: '2026-07',
    summary: 'Designed and built an AI operations control plane for five n8n pipelines, measured in a 4-week production trial.',
    highlights: [
      'Lead processing −52%, log review −76%, critical response 4–8 h → 47 min',
      '14 h of ops time saved per week; 1,042 AI calls for $0.24',
      '847 production callbacks with 0 duplicates; 9 of 10 OWASP API risks tested'
    ],
    stack: ['FastAPI', 'PostgreSQL', 'pgvector', 'n8n', 'Gemini', 'Vue 3', 'Docker'],
    projects: ['ai-ops-control-plane']
  },
  {
    company: 'Novalize (Nexilan Agency)',
    place: 'Switzerland · remote',
    role: 'Backend engineer intern',
    start: '2025-07',
    end: '2025-09',
    summary: 'Backend features for client applications at a Swiss digital agency.',
    highlights: [
      'FastAPI services with Supabase (Postgres, Auth, Storage)',
      'Nearby-driver search, WebSocket location tracking and driver notifications for a ride-hailing backend'
    ],
    stack: ['FastAPI', 'Supabase', 'WebSockets']
  },
  {
    company: '5DS',
    place: 'France · remote',
    role: 'Backend engineer intern',
    start: '2025-06',
    end: '2025-08',
    summary: 'Backend microservices for ComptaHub, an accounting SaaS.',
    highlights: [
      'Auth service with JWT, OAuth2 (Google, LinkedIn) and RBAC',
      'Real-time dashboards on PostgreSQL LISTEN/NOTIFY; async Excel export with live progress',
      'Docker, GitLab CI, SonarQube and OWASP checks in an Agile Scrum team'
    ],
    stack: ['FastAPI', 'PostgreSQL', 'Docker', 'GitLab CI']
  },
  {
    company: 'Yes2Dev',
    place: 'Medenine, Tunisia',
    role: 'Web developer intern',
    start: '2024-07',
    end: '2024-08',
    summary: 'A full restaurant management system.',
    highlights: ['Ordering, booking and an admin dashboard with RBAC and sales analytics'],
    stack: ['Laravel', 'MySQL', 'Bootstrap']
  }
]

export const education: Education[] = [
  {
    degree: 'Engineering degree in Software Engineering (5-year, Master’s level)',
    school: 'ISIMM, University of Monastir',
    place: 'Monastir, Tunisia',
    start: '2021-09',
    end: '2026-07',
    detail: 'Thesis ES-OPS-09, an AI operations control plane, defended July 2026.'
  },
  {
    degree: 'Baccalaureate in Technical Sciences',
    school: 'Technical high school',
    place: 'Medenine, Tunisia',
    start: '2017-09',
    end: '2021-07',
    detail: 'Highest honours (mention Très bien), 16.65 / 20.'
  }
]

export const faq: Faq[] = [
  {
    id: 'freelanceAvailability',
    q: 'Do you take freelance projects alongside your role?',
    a: 'Yes. My day job (eSteps Health and Mitus AI) is full-time and remote, so client work runs on weekday evenings (UTC+1) and weekends: about 15 to 20 hours a week, one project at a time. You still get a demo every week and a reply within one working day, and I never reuse an employer’s or a client’s code.'
  },
  {
    id: 'pricing',
    q: 'How do you price?',
    a: 'Typical budgets: an automation or AI agent €800 – €2,500, a GTM engine €1,200 – €3,000, an MVP first version €2,500 – €6,000, a production rescue €400 – €1,500, fractional CTO €800 – €1,500 a month. After a free 30-minute call you get one fixed price, paid in milestones. Small changes after handover: €35 an hour.'
  },
  {
    id: 'scope',
    q: 'Can one person really cover design, frontend, backend, AI and DevOps?',
    a: 'For products from MVP to early scale, yes, and it is usually faster because nothing gets lost in hand-offs. I did exactly that on Mitus AI, the eSteps platform and Conductores Unidos. If a project needs a specialist (native iOS, a full brand identity), I say so in the scope.'
  },
  {
    id: 'ownership',
    q: 'Who owns the code and the accounts?',
    a: 'You do. Everything lives in your accounts or is transferred at handover: repositories, cloud, n8n, API keys, prompts and docs.'
  },
  {
    id: 'stack',
    q: 'Which stack do you use?',
    a: 'Python (FastAPI) or TypeScript (Node) on Postgres or Supabase, Vue or React on the front, n8n for automation, Claude, Gemini or OpenAI for AI, Docker on Azure, AWS or a VPS. If you already have a stack, I work in yours.'
  },
  {
    id: 'timezone',
    q: 'Where are you, and when are you online?',
    a: 'Monastir, Tunisia, UTC+1 all year. Calls on weekday evenings, 18:00 to 21:00 UTC+1 (midday on the US East Coast), and on weekends. Messages get a reply within one working day.'
  },
  {
    id: 'nda',
    q: 'Can I see the code of your employer and client work?',
    a: 'No. That code stays private, and this site shows outcomes, architecture and public material only. I am happy to walk through my own repositories or do a live technical session.'
  },
  {
    id: 'startupRole',
    q: 'Would you join a startup full-time?',
    a: 'Yes, as a founding or early engineer, if the problem is real and the team ships. Remote or relocating.'
  },
  {
    id: 'relocation',
    q: 'Are you open to full-time roles and relocation?',
    a: 'Yes. Remote with EU or Gulf hours, or relocation. My CV is on this site as a PDF and as a printable page.'
  }
]
