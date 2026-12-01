import type { Project } from '../types'

export const projects: Project[] = [
  {
    slug: 'mitus-ai',
    title: 'Mitus AI',
    outcome: 'Turns one phone video into an injury-risk and recovery report in minutes, for sports clubs and physio clinics.',
    challenge: 'A full player scan took over an hour, and releases had no single owner.',
    visual: 'browser',
    frameLabel: 'mitus.ai',
    client: 'Mitus AI · eSteps Health',
    role: 'CTO · tech lead and release owner',
    period: '2026 → now',
    summary:
      'Sports and rehab intelligence from one phone video: pose estimation, injury-risk signals, return-to-play plans and a clinician assistant. I lead the engineering and own every production release.',
    kinds: ['ai', 'cv', 'fullstack', 'devops', 'product'],
    stack: ['TypeScript', 'React 19', 'Node', 'Postgres', 'FastAPI', 'YOLOv11', 'RF-DETR', 'DBOS', 'Azure', 'Claude API'],
    metric: { value: '115×', label: 'faster player scans', note: '61.6 min → 32 s', tone: 'signal' },
    cover: { kind: 'image', key: 'mitus-hero', alt: 'Mitus AI landing visual: a runner rendered as a skeleton with joint-load overlays' },
    demo: { src: '/media/mitus-rehab-loop.mp4', poster: 'mitus-rehab-board' },
    caseStudy: true,
    links: [
      { label: 'mitus.ai', href: 'https://mitus.ai' },
      { label: 'app.mitus.ai', href: 'https://app.mitus.ai' }
    ]
  },
  {
    slug: 'ai-ops-control-plane',
    title: 'AI operations control plane',
    outcome: 'Put five AI automations under control: leads handled twice as fast, 14 hours of ops work saved every week.',
    challenge: 'Five AI automations ran with no way to tell what ran, what failed, what it cost, or whether an AI reply was safe to send.',
    visual: 'browser',
    frameLabel: 'Ops briefing',
    client: 'eSteps Health · engineering thesis',
    role: 'Architect and sole engineer',
    period: 'Feb → Jul 2026',
    summary:
      'A FastAPI control plane that signs, deduplicates and audits events from five Gemini-driven n8n pipelines, with a mission-control dashboard and a human review queue for low-confidence AI answers.',
    kinds: ['ai', 'automation', 'fullstack', 'security'],
    stack: ['FastAPI', 'PostgreSQL', 'pgvector', 'n8n', 'Gemini', 'Vue 3', 'Docker', 'Locust'],
    metric: { value: '−52%', label: 'lead processing time', note: '8 → 3.8 min', tone: 'signal' },
    cover: { kind: 'image', key: 'ops-briefing', alt: 'AI ops morning briefing: decision hub and today’s priorities, with overdue follow-ups, tasks due today and hot uncontacted leads' },
    caseStudy: true,
    links: [{ label: 'Source (GitHub)', href: 'https://github.com/alaaotay-estepshealth/eSteps-Operations-dashboard' }]
  },
  {
    slug: 'gtm-engines',
    title: 'GTM engines & GTM OS',
    outcome: 'Four signal-led outbound engines and a control panel that names what blocks pipeline today.',
    challenge: 'Two health-tech products needed pipeline from cold markets without burning the sending domain or breaking consent rules.',
    visual: 'browser',
    frameLabel: 'GTM OS',
    client: 'Mitus AI · eSteps Health',
    role: 'GTM engineer: design, build, run',
    period: 'Jul → Oct 2026',
    summary:
      '33 n8n workflows (309 nodes) in five suites: signal harvesting, enrichment and verification, 0–10 scoring, human-approved waves, linted sends on email, LinkedIn, SMS and WhatsApp, reply classification and booking sync, watched by a GTM OS control panel with 525 tests.',
    kinds: ['automation', 'ai', 'data'],
    stack: ['n8n', 'Supabase', 'Node', 'OpenAI', 'Azure AI Foundry', 'Claude', 'Firecrawl', 'Reacher', 'Twilio'],
    metric: { value: '4.4%', label: 'reply rate on hand-researched outreach', note: '7,368 leads · 72 bad sends stopped before they left', tone: 'signal' },
    cover: { kind: 'image', key: 'gtm-runs', alt: 'Table of the outbound workflows that run unattended, with schedule, node count and state for each' },
    caseStudy: true
  },
  {
    slug: 'automation-gtm-engines',
    title: 'Automation & GTM engines',
    outcome: 'Outreach, replies, support and hiring on autopilot across 140 workflows, with guards that stop bad sends before they leave.',
    challenge: 'Two health-tech teams needed outreach, replies, support and hiring handled by automations they could trust.',
    visual: 'browser',
    frameLabel: 'n8n · Outreach engine',
    client: 'eSteps Health, Mitus AI and agency clients',
    role: 'Automation architect',
    period: 'Feb → Oct 2026',
    summary:
      '140 n8n workflows across 17 systems: multi-channel outbound with an AI reply classifier and consent gates, public-data prospecting, a RAG chatbot on web and WhatsApp, hiring pipelines and ops alerts.',
    kinds: ['automation', 'ai', 'data'],
    stack: ['n8n', 'Supabase', 'pgvector', 'Gemini', 'OpenAI', 'Claude', 'Firecrawl', 'Reacher', 'Twilio'],
    metric: { value: '140', label: 'n8n workflows in 17 systems', note: '118 live · outbound, RAG chatbot, hiring and ops alerts', tone: 'signal' },
    cover: { kind: 'image', key: 'n8n-outreach', alt: 'n8n canvas of the outreach engine with branching scoring and sequencing nodes' },
    caseStudy: true
  },
  {
    slug: 'esteps-care-platform',
    title: 'eSteps care platform',
    outcome: 'Keeps a medical wearable’s data flowing safely from the insole to the doctor, with every test green at release.',
    challenge: 'Gait data from a medical insole has to reach the doctor intact: Bluetooth to phone, MQTT to cloud, then a dashboard.',
    visual: 'phone',
    frameLabel: 'eSteps',
    client: 'eSteps Health',
    role: 'Tech lead',
    period: 'Jun 2026 → now',
    summary:
      'Smart-insole gait analysis in production: insole to phone over Bluetooth, MQTT to the cloud, and a doctor dashboard. I led backend, dashboard and mobile releases and wrote the engineering handbook.',
    kinds: ['fullstack', 'mobile', 'data', 'devops'],
    stack: ['Parse Server', 'Vue 3', 'React Native', 'Python', 'MQTT', 'InfluxDB', 'AWS'],
    metric: { value: '1,325', label: 'of 1,325 tests green at deploy', tone: 'signal' },
    cover: { kind: 'image', key: 'esteps-app', alt: 'eSteps patient app showing walk-test results' },
    caseStudy: true,
    links: [{ label: 'estepshealth.com', href: 'https://estepshealth.com' }]
  },
  {
    slug: 'conductores-unidos',
    title: 'Conductores Unidos',
    outcome: 'A complete ride-hailing app (riders, drivers, admin) for a driver cooperative where drivers keep 95% of each fare.',
    challenge: 'A driver cooperative in Mexico wanted its own ride-hailing app, so drivers keep the fare instead of a platform.',
    visual: 'browser',
    frameLabel: 'Rider + driver apps',
    client: 'Own product · demoed to a driver cooperative in Mexico',
    role: 'Founder-engineer',
    period: 'Dec 2025 → Jul 2026',
    summary:
      'A real-time ride-hailing platform with rider, driver and admin apps. Spanish first, prices in MXN, drivers keep 95% of every fare. Race-safe trip acceptance, live locations, one-time-passcode sign-in.',
    kinds: ['fullstack', 'product', 'security'],
    stack: ['FastAPI', 'SQLModel', 'Supabase Realtime', 'Vue 3', 'Pinia', 'Mapbox', 'Railway', 'Vercel'],
    metric: { value: '241', label: 'automated tests', note: '36 merged pull requests', tone: 'plain' },
    cover: { kind: 'image', key: 'cu-clean', alt: 'Rider and driver apps side by side on a dark map during a trip' },
    demo: { src: '/media/conductores-demo.mp4', poster: 'cu-clean', fit: 'contain' },
    caseStudy: true,
    links: [
      { label: 'Live demo (Taxini)', href: 'https://taxini-app.vercel.app' },
      { label: 'Public repo', href: 'https://github.com/alaaotay8/taxini-app-public' }
    ]
  },
  {
    slug: 'agent-tooling-mcp',
    title: 'Agent tooling & MCP servers',
    outcome: 'Gave a whole team AI agents they can use safely, with a hard cap on paid API spend.',
    challenge: 'Everyone used Claude Code differently, with no shared skills and no limit on paid API spend.',
    terminal: [
      { kind: 'cmd', text: './install.sh --team' },
      { kind: 'ok', text: 'skill router installed' },
      { kind: 'ok', text: '49 skills synced' },
      { kind: 'ok', text: 'MCP servers: discord, tasks' },
      { kind: 'ok', text: 'spend guard: hard cap on paid APIs' },
      { kind: 'cmd', text: 'claude' }
    ],
    visual: 'terminal',
    frameLabel: 'claude-code',
    client: 'eSteps team · open-source candidates',
    role: 'Builder',
    period: 'May → Oct 2026',
    summary:
      'A Claude Code toolkit that let a whole team use AI agents safely (installer, skill router, 49 skills, a spending guard on paid APIs), plus MCP servers that connect Claude to Discord and a task manager.',
    kinds: ['ai', 'devops', 'security'],
    stack: ['Claude Code', 'MCP', 'TypeScript', 'Cloudflare Workers', 'Node'],
    metric: { value: '49', label: 'skills shipped to the team', tone: 'plain' },
    cover: { kind: 'image', key: 'tooling-cover', alt: 'Title slide of the internal Claude toolkit presentation' },
    caseStudy: true
  },
  {
    slug: 'esteps-websites',
    title: 'eSteps Studio & eSteps Health websites',
    outcome: 'Redesigned two company websites: a 5-language studio site and a store-ready product site.',
    client: 'eSteps Health',
    role: 'Design and frontend',
    period: 'Jul → Sep 2026',
    summary:
      'Full redesign and brand kit for esteps.studio (React + Express, 5 languages, structured data for search) and the move of the eSteps Health Astro site into a Shopify theme with a native cart and n8n-wired forms.',
    kinds: ['product', 'fullstack'],
    stack: ['React', 'Express 5', 'Astro', 'GSAP', 'Shopify Liquid', 'n8n'],
    caseStudy: false,
    links: [{ label: 'esteps.studio', href: 'https://esteps.studio' }]
  },
  {
    slug: 'comptahub',
    title: 'ComptaHub',
    outcome: 'Sign-in and live dashboards for an accounting SaaS used by firms and small businesses.',
    visual: 'browser',
    frameLabel: 'comptahub',
    client: '5DS (France) · internship',
    role: 'Backend engineer',
    period: 'Jun → Aug 2025',
    summary:
      'Accounting SaaS on microservices: an auth service with JWT and OAuth2 (Google, LinkedIn), async Excel exports with live progress, and real-time statistics over WebSockets driven by PostgreSQL LISTEN/NOTIFY.',
    kinds: ['fullstack', 'security'],
    stack: ['FastAPI', 'PostgreSQL', 'WebSockets', 'Docker', 'GitLab CI'],
    cover: { kind: 'image', key: 'comptahub', alt: 'ComptaHub landing page with pricing plans' },
    caseStudy: false
  },
  {
    slug: 'tabaq',
    title: 'Tabaq: meal-photo nutrition intake',
    outcome: 'Snap a meal, get its nutrients: a prototype where dietitians review AI estimates instead of typing them.',
    client: 'Hospital research lab (Qatar) · prototype',
    role: 'Engineer',
    period: 'Aug 2026',
    summary:
      'A vision model returns only food items and grams; nutrients come from USDA and regional food tables (8,156 foods) and a dietitian signs off each result. Built fast, with Arabic right-to-left support.',
    kinds: ['ai', 'product'],
    stack: ['Next.js', 'TypeScript', 'Vision LLM'],
    caseStudy: false
  },
  {
    slug: 'solar-outbound',
    title: 'Solar outbound agent',
    outcome: 'An email and SMS sales assistant for a solar installer, built to follow US outreach rules.',
    client: 'US solar installer',
    role: 'Automation engineer',
    period: 'Mar 2026',
    summary:
      'Six n8n workflows (71 nodes): lead import and segmentation, nurture sequences, an email sales agent, an SMS agent on Twilio, a daily digest and an error handler, with CAN-SPAM and TCPA rules built in.',
    kinds: ['automation', 'ai'],
    stack: ['n8n', 'Supabase', 'Twilio', 'SendGrid', 'LLM router'],
    caseStudy: false
  },
  {
    slug: 'la-visione',
    title: 'La Visione: study-abroad agency site',
    outcome: 'Spec, brand and website for a study-abroad agency, from requirements to launch-ready pages.',
    client: 'Italian study-abroad agency · freelance',
    role: 'Spec, design and build',
    period: 'Sep 2025',
    summary:
      'A 23-section requirements spec, UML and workflow diagrams, a logo set and a responsive showcase site for a study-abroad agency.',
    kinds: ['product', 'fullstack'],
    stack: ['UML', 'HTML', 'CSS', 'Vite'],
    caseStudy: false
  },
  {
    slug: 'career-profile-generator',
    title: 'Career Profile Generator',
    outcome: 'Upload a CV, get back a clean, structured profile.',
    client: 'ISIMM Coding Night',
    role: 'Solo build',
    period: 'Apr 2025',
    summary:
      'Extracts structured CV data with Tesseract OCR (Hugging Face fallback) and an LLM constrained by JSON Schema, with validation and retries.',
    kinds: ['ai'],
    stack: ['FastAPI', 'Tesseract', 'OpenAI', 'JSON Schema'],
    cover: { kind: 'image', key: 'legacy-career_profile_generator', alt: 'Career Profile Generator upload screen' },
    caseStudy: false,
    links: [
      { label: 'Live', href: 'https://cv-insight-extractor.onrender.com' },
      { label: 'Source', href: 'https://github.com/alaaotay8/cv-insight-extractor' }
    ]
  },
  {
    slug: 'student-performance',
    title: 'Student Performance Predictor',
    outcome: 'Predicts student results from study habits with ensemble models.',
    client: 'Personal ML project',
    role: 'Solo build',
    period: '2025',
    summary:
      'Predicts academic performance with ensemble models (Random Forest, XGBoost) and SMOTE for class imbalance, served by FastAPI behind an interactive form.',
    kinds: ['ai', 'data'],
    stack: ['scikit-learn', 'XGBoost', 'FastAPI'],
    cover: { kind: 'image', key: 'legacy-student_performance_predictor', alt: 'Student performance prediction form with sliders' },
    caseStudy: false,
    links: [
      { label: 'Live', href: 'https://student-performance-predictor-ai-live.onrender.com' },
      { label: 'Source', href: 'https://github.com/alaaotay8/student-performance-ai' }
    ]
  },
  {
    slug: 'restaurant-management',
    title: 'Restaurant Management System',
    outcome: 'Online ordering, bookings and a sales dashboard for a restaurant.',
    client: 'Yes2Dev · internship',
    role: 'Full-stack',
    period: 'Jul → Aug 2024',
    summary: 'Ordering, booking and an admin dashboard with role-based access and sales analytics.',
    kinds: ['fullstack'],
    stack: ['Laravel', 'MySQL', 'Bootstrap'],
    cover: { kind: 'image', key: 'legacy-restaurant_management', alt: 'Restaurant admin dashboard' },
    caseStudy: false,
    links: [{ label: 'Source', href: 'https://github.com/alaaotay8/restaurant-management-system' }]
  }
]
