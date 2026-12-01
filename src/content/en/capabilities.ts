import type { CapabilityStage } from '../types'

export const capabilities: CapabilityStage[] = [
  {
    id: 'architecture',
    index: '01',
    title: 'Architecture',
    body: 'Turn a fuzzy goal into a system: data model, service boundaries, failure modes, and what not to build yet.',
    tools: ['UML / C4', 'ADRs', 'Postgres schema design', 'Threat modelling'],
    proof: { label: 'Mitus AI pipeline', href: '/work/mitus-ai' }
  },
  {
    id: 'design',
    index: '02',
    title: 'Product & UI design',
    body: 'Flows, design systems and interfaces people can use on a bad phone in a second language.',
    tools: ['Figma', 'Design systems', 'RTL / i18n', 'WCAG 2.2'],
    proof: { label: 'Conductores Unidos', href: '/work/conductores-unidos' }
  },
  {
    id: 'frontend',
    index: '03',
    title: 'Frontend',
    body: 'Fast, accessible apps with real-time state, maps, charts and offline-tolerant behaviour.',
    tools: ['Vue 3', 'React 19', 'TypeScript', 'Tailwind', 'Pinia', 'TanStack Query', 'Mapbox', 'three.js'],
    proof: { label: 'Doctor dashboard', href: '/work/esteps-care-platform' }
  },
  {
    id: 'backend',
    index: '04',
    title: 'Backend & APIs',
    body: 'APIs that stay correct under retries, races and partial failure.',
    tools: ['FastAPI', 'Node', 'Parse Server', 'Django REST', 'SQLModel', 'Drizzle', 'Redis', 'WebSockets'],
    proof: { label: 'AI ops control plane', href: '/work/ai-ops-control-plane' }
  },
  {
    id: 'data',
    index: '05',
    title: 'Data & pipelines',
    body: 'Ingest, store and move data without losing or doubling it, from 100 Hz sensors to lead lists.',
    tools: ['PostgreSQL', 'Supabase', 'pgvector', 'InfluxDB', 'MQTT', 'DBOS', 'Alembic'],
    proof: { label: 'eSteps care platform', href: '/work/esteps-care-platform' }
  },
  {
    id: 'agents',
    index: '06',
    title: 'AI agents & RAG',
    body: 'Assistants and agents with routing, retrieval, evals, cost tracking and a human in the loop.',
    tools: ['Claude API', 'Gemini', 'OpenAI', 'RAG on pgvector', 'Prompt caching', 'Voice', 'MCP'],
    proof: { label: 'Ask MITUS', href: '/work/mitus-ai' }
  },
  {
    id: 'vision',
    index: '07',
    title: 'ML & computer vision',
    body: 'Video to measurements: pose, detection, 3D lifting, validated against lab data.',
    tools: ['PyTorch', 'YOLOv11', 'RF-DETR', 'Pose estimation', 'OpenCV', 'scikit-learn', 'XGBoost'],
    proof: { label: 'GPU CV engine', href: '/work/mitus-ai' }
  },
  {
    id: 'security',
    index: '08',
    title: 'Security',
    body: 'Least privilege, signed webhooks and secrets rotated on a schedule.',
    tools: ['RLS', 'CSRF', 'HMAC webhooks', 'JWT / OAuth2', 'RBAC', 'OWASP API Top 10', 'GDPR retention'],
    proof: { label: 'Control plane', href: '/work/ai-ops-control-plane' }
  },
  {
    id: 'devops',
    index: '09',
    title: 'DevOps & cloud',
    body: 'Releases with notes, monitoring and a rollback that has actually been rehearsed.',
    tools: ['Docker', 'Azure Container Apps', 'AWS', 'Coolify', 'Cloudflare Workers', 'Vercel', 'Railway', 'Sentry', 'PostHog'],
    proof: { label: '81 release notes', href: '/work/mitus-ai' }
  },
  {
    id: 'automation',
    index: '10',
    title: 'Automation & GTM',
    body: 'Workflows that find, qualify and reach the right people, then route the replies.',
    tools: ['n8n', 'Supabase triggers', 'Firecrawl', 'Reacher', 'Twilio', 'OpenAI', 'Claims linter'],
    proof: { label: '140 workflows', href: '/work/automation-gtm-engines' }
  }
]
