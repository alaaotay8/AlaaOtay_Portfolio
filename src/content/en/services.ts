import type { ProcessStep, Service } from '../types'

export const services: Service[] = [
  {
    id: 'agents',
    name: 'AI assistant on your data',
    forWho: 'Support, sales or ops teams answering the same questions',
    outcome: 'A RAG assistant or agent over your docs and tools, on web, WhatsApp or voice, with a human review queue and a cost ledger.',
    includes: ['Ingestion from Drive, Notion or PDFs', 'An eval set and a quality score', 'Guardrails and escalation to a human', 'Usage and cost dashboard'],
    timeline: '2–4 weeks',
    price: '€800 – €2,500',
    image: 'mitus-agent',
    proof: '91% answer quality; 1,042 AI calls for $0.24'
  },
  {
    id: 'mvp',
    name: 'MVP & product build',
    forWho: 'Founders and teams with a product to ship, from first version to full platform',
    outcome: 'A scoped product built and deployed: auth, database, admin, real-time features, AI where it helps, tests and CI. A first version in 5 to 8 weeks; bigger products continue in phases, each with its own fixed price, demo and handover.',
    includes: ['Scope, architecture and data model', 'Vue or React frontend on FastAPI or Node with Postgres', 'Tests, CI, monitoring and a security pass', 'Weekly demos, docs and full handover'],
    timeline: '5–8 weeks, then phases',
    price: '€2,500 – €6,000',
    image: 'cu-clean',
    proof: 'Conductores Unidos: 36 PRs, 241 tests, live demo; Mitus AI shipped to clubs and clinics'
  },
  {
    id: 'rescue',
    name: 'Production rescue',
    forWho: 'Apps or pipelines that break, leak or silently stop',
    outcome: 'An audit, fixes for the critical issues, then tests, monitoring and runbooks so it stays fixed.',
    includes: ['Code and infra audit, ranked', 'Fixes for critical and high issues', 'Tests and alerts on failure paths', 'Runbook for your team'],
    timeline: '1–3 weeks',
    price: '€400 – €1,500',
    image: 'esteps-overview',
    proof: 'A 5-month silent outage recovered with 0 data lost'
  },
  {
    id: 'gtm',
    name: 'GTM & automation engine',
    forWho: 'Teams that need pipeline and less manual ops work, without a sales-ops hire',
    outcome: 'Signal-led outbound with verified emails, a 0–10 score and consent-checked sequences on email, LinkedIn and SMS, plus the n8n automations around it: reply handling, CRM sync, alerts and reports.',
    includes: ['ICP, signals and a scoring rubric', 'Enrichment with email verification', 'Sequences with a copy linter, consent gates and caps', 'n8n automations for replies, CRM, alerts and reports'],
    timeline: '3–5 weeks',
    price: '€1,200 – €3,000',
    image: 'n8n-outreach',
    proof: '140 n8n workflows built; 7,368 leads across 3 products; 4.4% reply rate on hand-researched outreach'
  },
  {
    id: 'fractional',
    image: 'mitus-rehab-board',
    name: 'Fractional CTO',
    forWho: 'Early teams that need technical leadership part-time',
    outcome: 'Architecture, release process, security and hiring for a young product: async reviews during the week and one evening call (UTC+1).',
    includes: ['Architecture and roadmap reviews', 'Release process, CI and monitoring', 'Security review and secret hygiene', 'Hiring loops and mentoring'],
    timeline: 'Monthly, 6–8 h a week',
    price: '€800 – €1,500 a month',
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
    proof: '1,750 commits and 374 merged PRs at Mitus AI since May 2026'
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
