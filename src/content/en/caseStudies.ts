import type { CaseStudy } from '../types'

const mitus: CaseStudy = {
  slug: 'mitus-ai',
  kicker: 'Mitus AI · CTO',
  headline: 'From one phone video to an injury-risk report in minutes',
  context:
    'Mitus AI turns a single training or rehab video into biomechanics, injury-risk signals and return-to-play plans for sports clubs and physiotherapy clinics. A full player scan used to take over an hour and releases had no single owner. I cut the scan to seconds, then took release ownership: nothing reaches production without my sign-off.',
  role: [
    'CTO: architecture, roadmap, code review for the whole platform',
    'Release owner: 81 release notes, rollback drills, credential rotation',
    'Hands-on: 1,750 commits and 374 merged pull requests since May 2026'
  ],
  constraints: [
    'Video from consumer phones: any light, any angle, any distance',
    'Medical-adjacent product: the assistant must never diagnose',
    'English and Arabic, with right-to-left layouts',
    'Small team shipping weekly to paying pilots'
  ],
  diagram: {
    title: 'Video to report',
    caption: 'Uploads are checked before any GPU time is spent; analysis runs as durable jobs; results feed both the app and the assistant.',
    width: 1000,
    height: 360,
    nodes: [
      { id: 'video', label: 'Phone video', sub: 'training or rehab', x: 100, y: 80 },
      { id: 'qc', label: 'Quality gate', sub: 'refuses unreadable clips', x: 300, y: 80 },
      { id: 'jobs', label: 'DBOS jobs', sub: 'durable, resumable', x: 500, y: 80 },
      { id: 'cv', label: 'GPU CV engine', sub: 'pose · RF-DETR · 3D lift', x: 700, y: 80, tone: 'ember' },
      { id: 'metrics', label: 'Metrics & risk', sub: 'ROM · symmetry · reps', x: 900, y: 80, tone: 'signal' },
      { id: 'db', label: 'Postgres', sub: 'Drizzle · 114 migrations', x: 800, y: 270 },
      { id: 'assistant', label: 'Ask MITUS', sub: 'Claude · voice · cache', x: 560, y: 270 },
      { id: 'app', label: 'React 19 app', sub: 'clubs · clinics · EN/AR', x: 320, y: 270 },
      { id: 'ops', label: 'Azure + Sentry', sub: 'PostHog · rollbacks', x: 100, y: 270 }
    ],
    edges: [
      { from: 'video', to: 'qc' },
      { from: 'qc', to: 'jobs' },
      { from: 'jobs', to: 'cv' },
      { from: 'cv', to: 'metrics' },
      { from: 'metrics', to: 'db' },
      { from: 'db', to: 'assistant' },
      { from: 'assistant', to: 'app' },
      { from: 'app', to: 'ops' }
    ]
  },
  build: [
    {
      title: 'Rehab “Record once”',
      body: 'A physio films one session. The platform checks the recording, splits it into exercises, counts reps and holds, measures range of motion and symmetry, and drafts protocol steps in English and Arabic for the physio to approve. Shipped to production on 26 November 2026.'
    },
    {
      title: 'Ask MITUS assistant',
      body: 'Claude Haiku routes every question behind a medical boundary. Answers stream into a docked panel or live voice (a turn ends after 0.6 s of silence), with a one-hour prompt cache.'
    },
    {
      title: 'GPU computer-vision engine',
      body: 'Pose, detector and 3D-lifter models, RF-DETR behind a feature switch, running speed estimated from player height, and joint-angle accuracy checked against the OpenCap lab dataset.'
    },
    {
      title: 'Platform around it',
      body: 'Oura, WHOOP and insole data, 9 lifecycle email journeys, club pages, a private protocol builder, OCR roster import, long-video upload and Beta Terms at sign-up.'
    }
  ],
  decisions: [
    {
      title: 'Durable jobs instead of a queue plus cron',
      body: 'Analysis takes minutes and can fail halfway. DBOS workflows give retries and resumable steps inside Postgres, without running and monitoring a separate queue.'
    },
    {
      title: 'A cheap router in front of the assistant',
      body: 'Haiku classifies intent and the medical boundary first, so expensive calls only run on safe, answerable questions. Prompt caching keeps the repeated context cheap.'
    },
    {
      title: 'Model swaps behind switches',
      body: 'RF-DETR shipped behind a feature switch, so detectors could be compared on real uploads and rolled back in seconds.'
    },
    {
      title: 'One owner for every release',
      body: 'Weekly releases with written notes, a rollback drill and one sign-off. Slower on paper, far fewer surprises in production.'
    }
  ],
  reliability: [
    'Joint-angle accuracy checked against the OpenCap lab dataset',
    'Quality gate refuses clips the model cannot read instead of guessing',
    'Assistant declines diagnosis and points back to the clinician',
    'Test suites: engine 664, dashboard 387, API 333',
    'Closed a row-level-security bypass and a CSRF hole'
  ],
  results: [
    { compare: { before: 61.6, after: 0.53 }, value: '115×', label: 'faster player scans', note: '61.6 min → 32 s', tone: 'signal' },
    { value: '−36%', label: 'first-load JavaScript', tone: 'signal' },
    { value: '1–3 min', label: 'from clip to report', note: '84 production analyses' },
    { value: '81', label: 'release notes on main' },
    { value: '1,750', label: 'commits since May 2026', note: '374 merged pull requests' },
    { value: '2', label: 'security holes closed', note: 'RLS bypass, CSRF' }
  ],
  media: [
    {
      kind: 'video',
      src: '/media/mitus-rehab-demo.mp4',
      poster: 'mitus-rehab-reco',
      caption: 'Rehab V4, “record once, see every exercise”. Recorded on the production app with a demo clinic account.'
    },
    { kind: 'image', key: 'mitus-rehab-board', alt: 'Rehab board listing sessions to review and cases needing a decision', caption: 'The clinic’s day: sessions to review, cases that need a decision.' },
    { kind: 'image', key: 'mitus-readiness', alt: 'Squad readiness table with availability per player', caption: 'Squad readiness for coaches.' },
    { kind: 'image', key: 'mitus-guide-ar', alt: 'Filming guide in Arabic with right-to-left layout', caption: 'Arabic, right to left, same components.' },
    { kind: 'image', key: 'mitus-agent', alt: 'Ask MITUS assistant panel docked beside a player profile', caption: 'Ask MITUS, docked next to the player it is talking about.' },
    { kind: 'image', key: 'mitus-report', alt: 'Analysis result showing a medium risk score with key findings', caption: 'Report: risk score, findings and the evidence behind them.' },
    { kind: 'image', key: 'mitus-joint', alt: 'Rendered knee with joint-stress highlights', caption: 'Joint-stress visual from the product site.' }
  ],
  next: 'On-device pose estimation to cut upload time, and an eval that compares each drafted protocol with what the physio finally approves.'
}

const ops: CaseStudy = {
  slug: 'ai-ops-control-plane',
  kicker: 'Engineering thesis · eSteps Health',
  headline: 'Making five AI pipelines safe enough to trust',
  context:
    'eSteps ran growth and support on n8n automations driven by Gemini: lead generation, agency outreach, an influencer partnership agent and a RAG chatbot. They worked, but nobody could say what ran, what failed, what it cost, or whether an AI answer was safe to send. My engineering thesis (ES-OPS-09, defended July 2026) built the control plane in front of them and measured it in a 4-week production trial.',
  role: [
    'Sole engineer: architecture, backend, dashboard, deploy',
    'Designed the production trial and its measurements',
    'Wrote the report and defended it at ISIMM'
  ],
  constraints: [
    'n8n stays: the team edits workflows every day',
    'Callbacks arrive twice, late or out of order',
    'GDPR retention limits on personal data',
    'AI budget close to zero'
  ],
  diagram: {
    title: 'Control plane',
    caption: 'Every pipeline event crosses one signed, idempotent boundary before it touches data, money or a customer.',
    width: 1000,
    height: 360,
    nodes: [
      { id: 'pipes', label: '5 n8n pipelines', sub: 'Gemini 2.5 Flash', x: 100, y: 80 },
      { id: 'hooks', label: 'Signed webhooks', sub: 'HMAC + idempotency', x: 300, y: 80 },
      { id: 'api', label: 'FastAPI control plane', sub: 'audit · retention', x: 520, y: 80, tone: 'ember' },
      { id: 'db', label: 'Postgres 16', sub: 'pgvector · 6 DBs', x: 740, y: 80 },
      { id: 'dash', label: 'Mission control', sub: 'Vue 3 · Pinia', x: 920, y: 80, tone: 'signal' },
      { id: 'auth', label: 'JWT + RBAC', sub: '3 roles', x: 300, y: 270 },
      { id: 'review', label: 'Human review', sub: 'confidence < 0.70', x: 520, y: 270 },
      { id: 'ledger', label: 'AI cost ledger', sub: 'per call', x: 740, y: 270 },
      { id: 'infra', label: 'Coolify VPS', sub: 'Traefik · Nginx', x: 920, y: 270 }
    ],
    edges: [
      { from: 'pipes', to: 'hooks' },
      { from: 'hooks', to: 'api' },
      { from: 'api', to: 'db' },
      { from: 'db', to: 'dash' },
      { from: 'auth', to: 'api' },
      { from: 'api', to: 'review' },
      { from: 'api', to: 'ledger' },
      { from: 'dash', to: 'infra' }
    ]
  },
  build: [
    {
      title: 'Control plane',
      body: 'FastAPI with HMAC-signed webhooks, idempotency keys, JWT with three roles, an AI cost ledger and GDPR retention jobs.'
    },
    {
      title: 'Five pipelines',
      body: 'Lead generation (8 workflows), agency outreach (5), an influencer partnership agent (5), chatbot v4.2 (RAG on pgvector, web and WhatsApp) and a MedTech assistant in design.'
    },
    {
      title: 'Mission-control dashboard',
      body: 'Vue 3, Pinia and Chart.js: system health, a morning briefing, an insights hub with an AI memo, meeting prep and the review queue.'
    },
    { title: 'Deploy and load', body: 'Docker on a Coolify VPS behind Traefik and Nginx, load-tested with Locust.' }
  ],
  decisions: [
    {
      title: 'Put n8n behind a contract, don’t replace it',
      body: 'Rewriting the workflows would have stopped the business. Signing and deduplicating at the boundary gave control without taking the tool away from the team.'
    },
    {
      title: 'A confidence threshold, not blind trust',
      body: 'Answers under 0.70 confidence go to a human queue. Low-risk answers ship instantly; risky ones wait minutes instead of hours.'
    },
    {
      title: 'Idempotency in the database',
      body: 'Every callback carries a key enforced by a unique constraint, so retries are free and duplicates are impossible, not just unlikely.'
    },
    {
      title: 'Cheapest model that passes',
      body: 'Gemini 2.5 Flash plus Gemini embeddings, measured per call in the ledger before anything bigger was considered.'
    }
  ],
  reliability: [
    '847 production callbacks, 0 duplicates',
    'Chatbot p95 1.61 s; webhook p95 98 ms under a 100-request burst',
    '265 tests; coverage auth 94%, webhooks 91%',
    '9 of the 10 OWASP API Top 10 risks tested',
    '23 functional requirements traced to tests'
  ],
  results: [
    { compare: { before: 8, after: 3.8 }, value: '−52%', label: 'lead processing time', note: '8 → 3.8 min', tone: 'signal' },
    { compare: { before: 45, after: 11 }, value: '−76%', label: 'daily log review', note: '45 → 11 min', tone: 'signal' },
    { compare: { before: 360, after: 47 }, value: '47 min', label: 'critical response', note: 'was 4–8 h', tone: 'signal' },
    { value: '14 h', label: 'ops time saved per week' },
    { value: '91%', label: 'chatbot answer quality' },
    { value: '$0.24', label: 'for 1,042 Gemini calls' }
  ],
  media: [
    { kind: 'image', key: 'ops-briefing', alt: 'Mission-control overview with campaign progress and workflow health', caption: 'Mission control: what ran, what failed, what is next.' },
    { kind: 'image', key: 'ops-insights', alt: 'Insights hub with a weekly AI strategy memo and recent activity', caption: 'Insights hub with the weekly AI memo and the ops assistant.' },
    { kind: 'image', key: 'ops-systems', alt: 'Automation systems view with per-system success rates', caption: 'Every automation system with its success rate and cost.' },
    { kind: 'image', key: 'n8n-chatbot', alt: 'n8n canvas of the RAG chatbot v4.2', caption: 'Chatbot v4.2 on n8n: retrieval, answer, confidence, escalation.' }
  ],
  next: 'Replace the fixed 0.70 threshold with per-pipeline thresholds learned from reviewer decisions.'
}

const esteps: CaseStudy = {
  slug: 'esteps-care-platform',
  kicker: 'eSteps Health · tech lead',
  headline: 'Gait data from insole to doctor, safely',
  context:
    'eSteps makes a smart insole that measures gait for clinicians. Data flows from the insole to a phone over Bluetooth, through MQTT into the cloud, and onto a doctor dashboard. Since June 2026 I have been tech lead across the backend, the dashboard and the mobile releases.',
  role: [
    'Tech lead across 5 repositories: backend, dashboard, mobile, collector, docs',
    'Release manager for the mobile app, 1.0.47 → 1.0.61',
    'Wrote the engineering handbook: runbooks, audits, ship reports'
  ],
  constraints: [
    'Health data: privacy and audit trails first',
    'Bluetooth and mobile networks drop all the time',
    'Android 15 edge-to-edge changes landed mid-cycle',
    'Real patients and clinicians using it daily'
  ],
  diagram: {
    title: 'Insole to clinician',
    caption: 'At-least-once delivery everywhere, idempotent writes at every hop, so a dropped connection never means lost or doubled data.',
    width: 1000,
    height: 360,
    nodes: [
      { id: 'insole', label: 'Smart insole', sub: 'pressure + IMU', x: 100, y: 80 },
      { id: 'app', label: 'React Native app', sub: 'BLE chunks + keys', x: 300, y: 80 },
      { id: 'mqtt', label: 'MQTT broker', sub: 'QoS 1', x: 500, y: 80 },
      { id: 'collector', label: 'Python collector', sub: 'safe to retry', x: 700, y: 80, tone: 'ember' },
      { id: 'parse', label: 'Parse Server', sub: 'MongoDB · audit log', x: 900, y: 80 },
      { id: 'influx', label: 'InfluxDB', sub: '100 Hz raw signal', x: 700, y: 270 },
      { id: 'dash', label: 'Doctor dashboard', sub: 'Vue 3 · heatmaps · PDF', x: 900, y: 270, tone: 'signal' },
      { id: 'aws', label: 'AWS', sub: 'Amplify · EC2 · Sentry', x: 400, y: 270 }
    ],
    edges: [
      { from: 'insole', to: 'app', label: 'BLE' },
      { from: 'app', to: 'mqtt' },
      { from: 'mqtt', to: 'collector' },
      { from: 'collector', to: 'parse' },
      { from: 'collector', to: 'influx' },
      { from: 'influx', to: 'dash' },
      { from: 'parse', to: 'dash' },
      { from: 'dash', to: 'aws' }
    ]
  },
  build: [
    {
      title: 'Backend on Parse Server',
      body: 'Ingest that is safe to retry, cohort and admin functions, an action queue, and an approval flow with an audit log.'
    },
    {
      title: 'Doctor dashboard',
      body: 'Vue 3 with a 100 Hz raw-sensor panel, gait heatmaps, PDF and Excel export, and a fix for the digital-twin view.'
    },
    {
      title: 'Mobile releases',
      body: 'MQTT QoS 1 to stop data loss, Bluetooth chunking with an idempotency key, true-UTC timestamps, Android 15 edge-to-edge, and a release-gate test that blocks contaminated builds.'
    },
    {
      title: 'Review at scale',
      body: 'Led an AI-assisted review of 40 pull requests: 144 issues found, 58 of them critical or high, fixed before the pilot.'
    }
  ],
  decisions: [
    {
      title: 'Delete fabricated defaults',
      body: 'The app filled missing cadence with a hard-coded 60. I removed it: a gap on a chart is honest, an invented number in a medical report is not.'
    },
    {
      title: 'At-least-once plus idempotent ingest',
      body: 'QoS 1 means duplicates will happen. An idempotency key on every chunk means they do not matter.'
    },
    {
      title: 'The release gate is a test',
      body: 'A test fails the build if staging config leaks into a production bundle, instead of a checklist someone forgets on a Friday.'
    }
  ],
  reliability: [
    '1,325 of 1,325 tests passing at deploy (August 2026)',
    '1,597 tests in total: backend 727, dashboard 263, mobile 483, gait 124',
    'Written post-mortem for the data-loss incident',
    'Ship report for every production release'
  ],
  results: [
    { value: '1,325', label: 'of 1,325 tests green at deploy', tone: 'signal' },
    { value: '203', label: 'users on the platform', note: 'Sep 2026' },
    { value: '22,218', label: 'steps recorded', note: 'Sep 2026' },
    { value: '58', label: 'critical or high issues caught', note: '40-PR review' },
    { value: '0', label: 'data lost in the pipeline recovery', tone: 'signal' }
  ],
  media: [
    { kind: 'image', key: 'esteps-insole', alt: 'eSteps smart insoles on a wooden floor', caption: 'The insole. Everything else exists to make its data trustworthy.' },
    { kind: 'image', key: 'esteps-overview', alt: 'Doctor dashboard overview: one patient needs review this week, with weekly compliance and session counts', caption: 'Doctor dashboard in production: who needs attention this week. Demo clinic data.' },
    { kind: 'image', key: 'esteps-gait', alt: 'Gait at a glance: stride time, steps per minute and ground time with trend sparklines for timed walk tests', caption: 'Gait at a glance: stride time, cadence and ground time from the insole signal.' },
    { kind: 'image', key: 'esteps-roster', alt: 'Patient roster with status, EDSS score, engagement and last seen, filterable by review state', caption: 'Patient roster: filter by who needs review, who went silent, who is stable.' },
    { kind: 'image', key: 'esteps-redesign-overview', alt: 'Proposed dashboard redesign listing the patients needing attention with Open and Mark reviewed actions', caption: 'Redesign I proposed: the overview names the patient and lets the doctor act in one click.' },
    { kind: 'image', key: 'esteps-redesign-patient', alt: 'Proposed patient view showing gait numbers, why the patient was flagged, and log note or mark reviewed actions', caption: 'Proposed patient view: who, what changed, why it was flagged, and the next action.' },
    { kind: 'image', key: 'esteps-flow', alt: 'User-flow diagram from login to overview to a five-step patient read ending in a closed review', caption: 'The doctor journey I mapped: from a deep link to a closed review, with no dead ends.' },
    { kind: 'image', key: 'esteps-app', alt: 'Mobile app walk-test results screen', caption: 'Patient app: walk-test results.' }
  ],
  next: 'Per-patient silence alerts, so a clinician knows the same day when a sensor stops sending.'
}

const automation: CaseStudy = {
  slug: 'automation-gtm-engines',
  kicker: 'Automation & GTM engineering',
  headline: '140 workflows that run sales, support and ops without babysitting',
  context:
    'From February to October 2026 I designed, ran and documented the automation estate for eSteps Health and Mitus AI, plus systems for agency clients: 140 n8n workflows across 17 systems, 118 of them live, on self-hosted n8n.',
  role: [
    'Architect and builder of every system',
    'On call for failures; wrote the systems map used to onboard new people',
    'Fixed the database access rules behind the chatbot tables'
  ],
  constraints: [
    'Cold outreach rules: consent, opt-outs, deliverability',
    'Small budget: self-hosted n8n and cheap models',
    'Non-technical teammates edit copy and lists daily',
    'Personal data in every lead list'
  ],
  diagram: {
    title: 'Outbound engine',
    caption: 'Leads are sourced and scored before any message exists; every message passes guards; every reply is classified and routed.',
    width: 1000,
    height: 360,
    nodes: [
      { id: 'sources', label: 'Sources', sub: 'CMS · OpenAlex · news signals', x: 100, y: 80 },
      { id: 'score', label: 'Enrich + score', sub: '1–10 rubric', x: 300, y: 80 },
      { id: 'seq', label: 'Sequences', sub: 'email · LinkedIn · SMS', x: 500, y: 80, tone: 'ember' },
      { id: 'classify', label: 'AI reply classifier', sub: 'intent + routing', x: 700, y: 80 },
      { id: 'crm', label: 'CRM + booking', sub: 'folk CRM · calendar', x: 900, y: 80, tone: 'signal' },
      { id: 'guards', label: 'Guards', sub: 'consent · claims linter', x: 300, y: 270 },
      { id: 'state', label: 'Supabase', sub: 'state + guard triggers', x: 500, y: 270 },
      { id: 'rag', label: 'RAG chatbot', sub: 'Gemini · pgvector', x: 700, y: 270 },
      { id: 'alerts', label: 'Ops alerts', sub: 'health checks', x: 900, y: 270 }
    ],
    edges: [
      { from: 'sources', to: 'score' },
      { from: 'score', to: 'seq' },
      { from: 'seq', to: 'classify' },
      { from: 'classify', to: 'crm' },
      { from: 'guards', to: 'seq' },
      { from: 'seq', to: 'state' },
      { from: 'rag', to: 'crm' },
      { from: 'state', to: 'alerts' }
    ]
  },
  build: [
    {
      title: 'Outbound engines',
      body: 'Sequences for Mitus, US clinics and Italian clinicians, with an AI reply classifier, a manual LinkedIn queue, a consent gate and Supabase guard triggers.'
    },
    {
      title: 'Public-data prospecting',
      body: 'Swept 16,983 US physical-therapy organisations from CMS public data and generated 94 per-clinic briefing sheets automatically.'
    },
    {
      title: 'RAG chatbot',
      body: 'Drive to Supabase pgvector ingestion and a 43-node chatbot (v4.2) behind the website widget and WhatsApp.'
    },
    {
      title: 'Agency client systems',
      body: 'A US marketing agency (5 workflows, 124 nodes: outreach, replies, WhatsApp on Twilio, RAG), a creator brand-partnership agent (5 workflows, 83 nodes, 181 brands loaded) and an operator dashboard for an Italian MedTech.'
    },
    {
      title: 'GTM OS',
      body: 'A no-build control panel over the suites: funnel and blockers, work queues, a Claude reply writer with a lint step, a claims firewall and a 20-check health check.'
    }
  ],
  decisions: [
    {
      title: 'Seventeen small systems, not one monolith',
      body: 'Each system has clear inputs, outputs and an error branch. One breaking never takes the others down.'
    },
    {
      title: 'A claims linter before anything is sent',
      body: 'AI-written copy passes a linter that blocks unverifiable claims and banned phrases. Safer domain reputation, no embarrassing emails.'
    },
    {
      title: 'Fix the expensive bug first',
      body: 'One Gmail step was making about 16,000 API calls per run. Found it, fixed it, and added a check so it cannot come back.'
    }
  ],
  reliability: [
    '306 checks passing on the outbound suites',
    'Outbound validator: 121 of 121 passing',
    'GTM OS: 524 of 525 tests (one is date-dependent)',
    'Credentials stripped from every exported workflow'
  ],
  results: [
    { value: '140', label: 'workflows in 17 systems', note: '118 live', tone: 'plain' },
    { value: '72', label: 'bad sends stopped before they left', tone: 'signal' },
    { value: '510', label: 'touches to 382 people' },
    { value: '16,983', label: 'organisations swept', note: 'CMS public data' },
    { value: '4 days', label: 'to a call with a US university researcher', note: '77 emails, first 3 replies', tone: 'signal' }
  ],
  media: [
    { kind: 'image', key: 'n8n-outreach', alt: 'n8n canvas of the outreach engine with scoring and sequencing branches', caption: 'Outreach engine: scoring, HTML generation, sequencing.' },
    { kind: 'image', key: 'n8n-chatbot', alt: 'n8n canvas of the RAG chatbot', caption: 'RAG chatbot v4.2: 43 nodes behind the website widget and WhatsApp.' }
  ],
  next: 'Move the reply classifier onto an eval set of real labelled replies, with weekly drift checks.'
}

const gtm: CaseStudy = {
  slug: 'gtm-engines',
  kicker: 'GTM engineering',
  headline: 'An outbound machine that refuses to send a bad email',
  context:
    'From July to October 2026 I rebuilt outbound for Mitus AI and eSteps Health as four engines on self-hosted n8n and Supabase: football clubs over LinkedIn and email, US physical-therapy clinics sourced from CMS public data, funded health-tech founders, and Italian clinicians over phone, SMS and WhatsApp. Then I built GTM OS, a local control panel that reads the engines and names the one constraint blocking pipeline that day.',
  role: [
    'Designed the pipeline: signals, enrichment, verification, scoring, sequencing, reply handling',
    'Built and tested every workflow, validator and copy linter (51 of 51 commits on the Studio engine)',
    'Ran the weekly sprint reviews and wrote the post-mortems'
  ],
  constraints: [
    'A legal basis per country: CAN-SPAM postal gate, an Italy and France legitimate-interest assessment, a Germany guard, the Italian do-not-call register',
    'One sending domain with SPF, DKIM and DMARC, and daily caps per touch',
    'No claim the product cannot back: a claims firewall on every message',
    'Free public data first; paid lookups behind a hard spending cap'
  ],
  diagram: {
    title: 'Signal-led outbound',
    caption: 'Nothing is written until a lead has a signal, a verified address and a score; nothing is sent until a human approves the wave and the guards pass it.',
    width: 1000,
    height: 360,
    nodes: [
      { id: 'signals', label: 'Signals', sub: 'news · careers · CMS', x: 100, y: 80 },
      { id: 'enrich', label: 'Enrich + verify', sub: 'Firecrawl · Reacher', x: 300, y: 80 },
      { id: 'score', label: 'Score 0–10', sub: 'title · fit · urgency · intent', x: 500, y: 80 },
      { id: 'approve', label: 'Human approval', sub: 'one wave at a time', x: 700, y: 80, tone: 'ember' },
      { id: 'send', label: 'Guarded send', sub: 'linter · consent · caps', x: 900, y: 80 },
      { id: 'replies', label: 'Replies', sub: 'classified · drafted in thread', x: 900, y: 270 },
      { id: 'booking', label: 'Booking + CRM', sub: 'calendar · folk', x: 700, y: 270, tone: 'signal' },
      { id: 'os', label: 'GTM OS', sub: 'blockers · health checks', x: 500, y: 270 },
      { id: 'digest', label: 'Weekly digest', sub: 'what is blocked', x: 300, y: 270 }
    ],
    edges: [
      { from: 'signals', to: 'enrich' },
      { from: 'enrich', to: 'score' },
      { from: 'score', to: 'approve' },
      { from: 'approve', to: 'send' },
      { from: 'send', to: 'replies' },
      { from: 'replies', to: 'booking' },
      { from: 'booking', to: 'os' },
      { from: 'os', to: 'digest' }
    ]
  },
  build: [
    {
      title: 'Mitus engine',
      body: 'Six workflows (71 nodes): news signals graded A to D, a scored staff pool, Reacher verification, a daily human LinkedIn queue capped at 15, email touches with per-country gates, and replies classified and drafted in thread, never auto-sent.'
    },
    {
      title: 'US clinics engine',
      body: 'Seven workflows built around a public-data free asset: a per-clinic briefing sheet generated from CMS claims data, contact resolution with proof of ownership, and a weekly digest of what is blocked.'
    },
    {
      title: 'Studio engine',
      body: 'Eight workflows built test-first in git: careers-page and newsroom signals extracted by an LLM, an attribution gate on every contact, a Gmail draft queue with a linter, and a human who presses send.'
    },
    {
      title: 'Italian clinicians, multichannel',
      body: 'Eight workflows (104 nodes): a phone-first consent gate, then SMS and WhatsApp over Twilio and email, with STOP handling, delivery receipts and one conversation inbox.'
    },
    {
      title: 'GTM OS',
      body: 'A no-build control panel: today board, a blockers funnel that names the binding constraint, work queues read straight from n8n, a reply writer that keeps verified facts apart, n8n health grading and the claims-firewall gate.'
    }
  ],
  decisions: [
    {
      title: 'Only verified addresses are sent; a failed check never blocks a person on its own',
      body: 'Pattern-guessed addresses failed verification 81 to 87% of the time, so only verified addresses go out. A verifier that rejected a real address is not allowed to suppress anyone on its own.'
    },
    {
      title: 'Humans approve waves, machines refuse bad sends',
      body: 'The linter stopped 48 emails greeting people by their LinkedIn handle, 22 rows with no legal basis in Germany or Italy, and 2 off-target rows, all before anything left.'
    },
    {
      title: 'Measure the machine and the market separately',
      body: 'The engines ran on schedule and stayed green; the September review showed the market response was the constraint. The next quarter changed the offer, not the plumbing.'
    }
  ],
  reliability: [
    'Mitus validator 121 checks; Studio 56 of 56; Health 73; Italian suite 77 plus 40 linter tests',
    'GTM OS: 524 of 525 tests (one is date-dependent)',
    'A Gmail step went from about 16,000 API calls per run to one',
    'Every send logged in one touches table with a reconciler'
  ],
  results: [
    { value: '7,368', label: 'leads across 3 products', note: '341 verified emails' },
    { value: '72', label: 'bad sends stopped before they left', tone: 'signal' },
    { value: '510', label: 'touches to 382 people', note: 'by 24 September' },
    { value: '358', label: 'buying signals from 313 organisations', note: '$0 in API costs' },
    { value: '4 days', label: 'to a call with a US university researcher', note: 'research lane, 4.4% reply rate', tone: 'signal' }
  ],
  media: [
    { kind: 'image', key: 'gtm-runs', alt: 'Table of the Mitus and Studio workflows with schedule, node count and state', caption: 'What runs unattended every weekday, from the first sprint review.' },
    { kind: 'image', key: 'gtm-sequence', alt: 'Preview of a five-touch outbound sequence: a LinkedIn note and the first email, with caps and checks', caption: 'Every touch is previewed exactly as it lands, with its cap and its checks. Names are placeholders.' },
    { kind: 'image', key: 'gtm-exposure', alt: 'A per-clinic briefing sheet built from public CMS data, listing billed codes and allowed amounts', caption: 'The free asset: a per-clinic briefing generated from CMS public data. Clinic name replaced.' }
  ],
  next: 'Score replies against a labelled set, and let the blockers funnel open the next experiment on its own.'
}

const conductores: CaseStudy = {
  slug: 'conductores-unidos',
  kicker: 'Own product · ride-hailing',
  headline: 'A ride-hailing platform built to survive a live demo',
  context:
    'Conductores Unidos is my own ride-hailing platform. It started as Taxini for Tunisia; I localised it for a driver cooperative in La Paz, Mexico: Spanish first, prices in MXN, and drivers keep 95% of every fare. Three apps, one backend, real-time everything.',
  role: [
    'Sole engineer and designer (Figma design system “RIIDE”)',
    '78 commits and 36 merged pull requests',
    'Ran the live demo for the cooperative'
  ],
  constraints: [
    'Two drivers must never accept the same ride',
    'Patchy mobile data on the street',
    'Spanish first, with a live English toggle',
    'Cheap to run: Railway, Vercel, Supabase'
  ],
  diagram: {
    title: 'Trip lifecycle',
    caption: 'Writes go to Postgres first; realtime is a fast path, polling is the safety net.',
    width: 1000,
    height: 380,
    nodes: [
      { id: 'rider', label: 'Rider app', sub: 'Vue 3 · Mapbox', x: 110, y: 60 },
      { id: 'driver', label: 'Driver app', sub: 'live location', x: 110, y: 190 },
      { id: 'admin', label: 'Admin panel', sub: 'approve · ban', x: 110, y: 320 },
      { id: 'api', label: 'FastAPI', sub: 'SQLModel · 17 migrations', x: 420, y: 190, tone: 'ember' },
      { id: 'db', label: 'Postgres', sub: 'SELECT … FOR UPDATE', x: 680, y: 100 },
      { id: 'rt', label: 'Supabase Realtime', sub: 'polling fallback', x: 900, y: 100, tone: 'signal' },
      { id: 'auth', label: 'OTP + JWT', sub: 'HttpOnly cookies', x: 680, y: 290 },
      { id: 'map', label: 'Mapbox GL', sub: 'driver pins', x: 900, y: 290 }
    ],
    edges: [
      { from: 'rider', to: 'api' },
      { from: 'driver', to: 'api' },
      { from: 'admin', to: 'api' },
      { from: 'api', to: 'db' },
      { from: 'db', to: 'rt' },
      { from: 'api', to: 'auth' },
      { from: 'rt', to: 'map' }
    ]
  },
  build: [
    {
      title: 'Race-safe dispatch',
      body: 'Accepting a trip locks the row (SELECT … FOR UPDATE), and a server-side pickup-confirm gate blocks impossible states.'
    },
    {
      title: 'Durable-first notifications',
      body: 'Every event is written to Postgres first, pushed over Supabase Realtime, and polled as a fallback when a socket drops.'
    },
    {
      title: 'Security',
      body: 'One-time passcodes, JWT in HttpOnly cookies, API-key middleware and an admin panel to approve, lock or ban drivers.'
    },
    {
      title: 'Bilingual interface',
      body: 'Vue 3, Pinia and Tailwind with about 300 strings per language and a live ES/EN toggle; Mapbox GL for maps.'
    }
  ],
  decisions: [
    {
      title: 'The 27-PR demo-prep day',
      body: 'On demo-prep day I shipped 27 pull requests: realtime state-sync fixes, logout on stale sessions, idempotent trip completion, and location updates cut from 4 round-trips to 2. The lessons became an 11-pattern debugging guide.'
    },
    {
      title: 'Fail fast when the database is down',
      body: 'The API answers 503 straight away. A clear error beats a 30-second spinner on a driver’s phone.'
    },
    {
      title: 'Finishing a trip can run twice',
      body: 'On a bad network it will. Completion is idempotent, so the second call is harmless.'
    }
  ],
  reliability: [
    '241 test functions across 27 files',
    '11 debugging patterns written up from real failures',
    'Stale-session (“zombie 401”) logout handled'
  ],
  results: [
    { value: '36', label: 'merged pull requests' },
    { value: '241', label: 'automated tests' },
    { value: '95%', label: 'of each fare to the driver', tone: 'signal' },
    { compare: { before: 4, after: 2 }, value: '4 → 2', label: 'round-trips per location update', tone: 'signal' },
    { value: '~300', label: 'strings per language' }
  ],
  media: [
    {
      kind: 'video',
      src: '/media/conductores-demo.mp4',
      poster: 'cu-clean',
      caption: 'Rider and driver apps side by side during a trip (Spanish UI).'
    },
    { kind: 'image', key: 'cu-map', alt: 'Rider app map screen asking where to go', caption: 'Rider app, original Taxini build.' },
    { kind: 'image', key: 'cu-arch', alt: 'Architecture diagram of the Taxini platform', caption: 'The original architecture drawing.' }
  ],
  next: 'Payout rules and surge pricing set by the cooperative itself, from the admin panel.'
}

const tooling: CaseStudy = {
  slug: 'agent-tooling-mcp',
  kicker: 'AI tooling',
  headline: 'Giving a whole team AI agents, with guardrails',
  context:
    'By mid-2026 everyone at eSteps used Claude Code differently, with no shared skills and no limit on paid API spend. I built a toolkit that made the good workflows the default and the expensive mistakes impossible, then MCP servers that connect Claude to the tools the team already lives in.',
  role: ['Designed and built the toolkit and both MCP servers', 'Trained the team and presented the toolkit internally'],
  constraints: [
    'Paid enrichment APIs that bill per call',
    'Non-engineers running agents',
    'Secrets must never reach the model',
    'Must install with one command'
  ],
  diagram: {
    title: 'Prompt to tool',
    caption: 'The router picks the skill chain; hooks, not prompts, enforce the limits.',
    width: 1000,
    height: 360,
    nodes: [
      { id: 'prompt', label: 'Prompt', sub: 'any teammate', x: 100, y: 80 },
      { id: 'router', label: 'Skill router', sub: 'picks the chain', x: 300, y: 80 },
      { id: 'skills', label: '49 skills', sub: 'outreach · QA · research', x: 500, y: 80, tone: 'ember' },
      { id: 'guard', label: 'Spend guard', sub: 'pre-tool hook', x: 700, y: 80, tone: 'signal' },
      { id: 'apis', label: 'Paid APIs', sub: 'capped per session', x: 900, y: 80 },
      { id: 'mcp', label: 'MCP servers', sub: 'remote + local', x: 500, y: 270 },
      { id: 'discord', label: 'discord-mcp', sub: 'Workers · OAuth', x: 700, y: 270 },
      { id: 'tasks', label: 'sp-tasks-mcp', sub: 'tasks P1–P3', x: 900, y: 270 }
    ],
    edges: [
      { from: 'prompt', to: 'router' },
      { from: 'router', to: 'skills' },
      { from: 'skills', to: 'guard' },
      { from: 'guard', to: 'apis' },
      { from: 'skills', to: 'mcp' },
      { from: 'mcp', to: 'discord' },
      { from: 'mcp', to: 'tasks' }
    ]
  },
  build: [
    {
      title: 'Installer and skill router',
      body: 'One command installs the toolkit. A router reads each prompt and loads the matching skill chain, so nobody memorises 49 names.'
    },
    { title: '49 skills', body: 'Outreach, list building, enrichment, copy review with a claims firewall, reports and research workflows.' },
    { title: 'Spend guard', body: 'A pre-tool hook with tests that caps spending on paid APIs, so an agent loop cannot drain credits.' },
    {
      title: 'discord-mcp',
      body: 'A remote MCP server on Cloudflare Workers: Discord sign-in, an allowlist re-checked on every tool call, and four tools: list, read, search, send.'
    },
    { title: 'sp-tasks-mcp', body: 'Lets Claude add and manage tasks with a category and P1–P3 priority through the app’s local REST API.' }
  ],
  decisions: [
    { title: 'Guardrails in hooks, not prompts', body: 'A model can ignore an instruction. It cannot ignore a hook that blocks the call.' },
    {
      title: 'Check permissions on every call',
      body: 'The Discord allowlist is checked per tool call, not once at login, so revoking access takes effect instantly.'
    }
  ],
  reliability: ['Tests on the spend-guard hook', 'Allowlist enforced server-side', 'Secrets kept in platform secrets, out of repos and tool output'],
  results: [
    { value: '49', label: 'skills shipped to the team' },
    { value: '1', label: 'command to install', tone: 'signal' },
    { value: '4', label: 'Discord tools for Claude', note: 'list · read · search · send' }
  ],
  media: [{ kind: 'image', key: 'tooling-cover', alt: 'Title slide reading Claude: the unfair advantage', caption: 'Internal toolkit presentation.' }],
  next: 'Open-source the general-purpose skills and discord-mcp once internal content is stripped.'
}

export const caseStudies: Record<string, CaseStudy> = {
  'mitus-ai': mitus,
  'ai-ops-control-plane': ops,
  'gtm-engines': gtm,
  'automation-gtm-engines': automation,
  'esteps-care-platform': esteps,
  'conductores-unidos': conductores,
  'agent-tooling-mcp': tooling
}
