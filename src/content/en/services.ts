import type { ProcessStep, Service } from '../types'

export const services: Service[] = [
  {
    id: 'automation',
    name: 'Automation sprint',
    forWho: 'Teams losing hours to manual ops work',
    outcome: 'One painful process mapped and automated in n8n, with error branches, alerts and an audit log.',
    includes: ['Process map and time-saved estimate', 'n8n workflows with error handling', 'Alerts to Slack, Discord or email', 'Docs and a recorded walkthrough'],
    timeline: '1–2 weeks',
    price: '',
    image: 'n8n-chatbot',
    proof: '14 h of ops time saved per week in a production trial'
  },
  {
    id: 'agents',
    name: 'AI assistant on your data',
    forWho: 'Support, sales or ops teams answering the same questions',
    outcome: 'A RAG assistant or agent over your docs and tools, on web, WhatsApp or voice, with a human review queue and a cost ledger.',
    includes: ['Ingestion from Drive, Notion or PDFs', 'An eval set and a quality score', 'Guardrails and escalation to a human', 'Usage and cost dashboard'],
    timeline: '2–3 weeks',
    price: '',
    image: 'mitus-agent',
    proof: '91% answer quality; 1,042 AI calls for $0.24'
  },
  {
    id: 'mvp',
    name: 'MVP sprint',
    forWho: 'Founders with a validated idea and no engineering team',
    outcome: 'A scoped web app built and deployed: auth, database, admin, real-time features, tests and CI.',
    includes: ['Architecture and data model', 'Vue or React frontend', 'FastAPI or Node on Postgres', 'Deploy, monitoring and handover'],
    timeline: '4–6 weeks',
    price: '',
    image: 'cu-clean',
    proof: 'Conductores Unidos: 36 PRs, 241 tests, live demo'
  },
  {
    id: 'phased',
    name: 'Product build in phases',
    forWho: 'Products that need more than six weeks',
    outcome: 'A larger build cut into 4 to 6 week phases. Each phase has its own fixed price, demo and handover, so you can stop or continue after any of them.',
    includes: ['Roadmap cut into phases', 'Fixed price and demo for each phase', 'Stop or continue after any phase', 'Monthly support after launch, if you want it'],
    timeline: '6 weeks and more, in phases',
    price: '',
    image: 'esteps-roster',
    proof: 'eSteps care platform: built and extended phase by phase since June 2026'
  },
  {
    id: 'rescue',
    name: 'Production rescue',
    forWho: 'Apps or pipelines that break, leak or silently stop',
    outcome: 'An audit, fixes for the critical issues, then tests, monitoring and runbooks so it stays fixed.',
    includes: ['Code and infra audit, ranked', 'Fixes for critical and high issues', 'Tests and alerts on failure paths', 'Runbook for your team'],
    timeline: '1–3 weeks',
    price: '',
    image: 'esteps-overview',
    proof: 'A 5-month silent outage recovered with 0 data lost'
  },
  {
    id: 'gtm',
    name: 'GTM engineering',
    forWho: 'Startups that need pipeline without a sales-ops hire',
    outcome: 'A signal-led outbound engine: public-data and news signals, enrichment with verified emails, a 0–10 score, consent-checked sequences on email, LinkedIn and SMS, reply classification and booking sync, plus a dashboard that names what blocks pipeline.',
    includes: ['ICP, scoring rubric and signal sources', 'Enrichment waterfall with email verification', 'Sending domain (SPF, DKIM, DMARC), caps and a copy linter', 'Reply classification, CRM sync and a blockers dashboard'],
    timeline: '2–4 weeks',
    price: '',
    image: 'gtm-runs',
    proof: '510 touches to 382 people; 72 bad sends stopped by the guards; a call with a US university researcher in 4 days'
  },
  {
    id: 'fractional',
    image: 'mitus-rehab-board',
    name: 'Fractional CTO',
    forWho: 'Early teams that need technical leadership part-time',
    outcome: 'Architecture, release process, security and hiring for a young product, a few days a week.',
    includes: ['Architecture and roadmap reviews', 'Release process, CI and monitoring', 'Security review and secret hygiene', 'Hiring loops and mentoring'],
    timeline: 'Monthly',
    price: '',
    proof: 'Release owner at Mitus AI; ran an intern hiring pipeline'
  },
  {
    id: 'founding',
    image: 'mitus-report',
    name: 'Founding engineer',
    forWho: 'Seed to Series A teams',
    outcome: 'Full-time, remote or relocating. I own a product surface end to end, from customer call to on-call.',
    includes: ['Product discovery with users', 'Full-stack and AI delivery', 'Production ownership and on-call', 'GTM automation around the product'],
    timeline: 'Full-time',
    price: '',
    proof: '1,745 commits and 387 PRs in 12 months at Mitus AI'
  },
  {
    id: 'roles',
    image: 'esteps-redesign-overview',
    name: 'Roles I am targeting',
    forWho: 'Product companies and enterprise AI teams',
    outcome: 'Full-stack engineer, AI or ML engineer, platform or automation engineer, forward-deployed engineer.',
    includes: ['AI product engineering: LLMs, agents, computer vision', 'Full-stack product teams in TypeScript and Python', 'Platform, automation and internal tools', 'Customer-facing solutions engineering'],
    timeline: 'Full-time',
    price: '',
    proof: 'Software engineering degree, ISIMM, 2026'
  }
]

export const process: ProcessStep[] = [
  {
    index: '01',
    when: 'Days 1–2',
    title: 'Scope',
    body: 'A free 30-minute call, then a written scope: the problem, the success metric, what is in and out, the timeline and a fixed price.',
    artifact: 'Scope document'
  },
  {
    index: '02',
    when: 'Every week',
    title: 'Build',
    body: 'Short cycles with a demo every week on a staging link. You see working software, not status updates.',
    artifact: 'Weekly demo + changelog'
  },
  {
    index: '03',
    when: 'Final week',
    title: 'Harden',
    body: 'Tests on the failure paths, a security review, monitoring and alerts before anything touches real users.',
    artifact: 'Test report + security checklist'
  },
  {
    index: '04',
    when: 'Launch day',
    title: 'Hand over',
    body: 'You own every account, repository, workflow and prompt. Docs, runbooks and a recorded walkthrough included.',
    artifact: 'Runbook + walkthrough video'
  }
]
