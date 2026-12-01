import type { CapabilityStage } from '../types'

export const capabilities: CapabilityStage[] = [
  {
    id: 'architecture',
    index: '01',
    title: 'Architecture',
    body: 'Transformer un objectif flou en système : modèle de données, frontières entre services, modes de défaillance, et ce qu’il ne faut pas encore construire.',
    tools: ['UML / C4', 'ADR', 'Conception de schémas Postgres', 'Modélisation des menaces'],
    proof: { label: 'Pipeline Mitus AI', href: '/work/mitus-ai' }
  },
  {
    id: 'design',
    index: '02',
    title: 'Produit & design UI',
    body: 'Parcours, design systems et interfaces utilisables sur un téléphone bas de gamme, dans une seconde langue.',
    tools: ['Figma', 'Design systems', 'RTL / i18n', 'WCAG 2.2'],
    proof: { label: 'Conductores Unidos', href: '/work/conductores-unidos' }
  },
  {
    id: 'frontend',
    index: '03',
    title: 'Frontend',
    body: 'Des applications rapides et accessibles, avec état temps réel, cartes, graphiques et un comportement tolérant au hors-ligne.',
    tools: ['Vue 3', 'React 19', 'TypeScript', 'Tailwind', 'Pinia', 'TanStack Query', 'Mapbox', 'three.js'],
    proof: { label: 'Tableau de bord médecin', href: '/work/esteps-care-platform' }
  },
  {
    id: 'backend',
    index: '04',
    title: 'Backend & API',
    body: 'Des API qui restent correctes malgré les relances, les accès concurrents et les pannes partielles.',
    tools: ['FastAPI', 'Node', 'Parse Server', 'Django REST', 'SQLModel', 'Drizzle', 'Redis', 'WebSockets'],
    proof: { label: 'Plan de contrôle ops IA', href: '/work/ai-ops-control-plane' }
  },
  {
    id: 'data',
    index: '05',
    title: 'Données & pipelines',
    body: 'Ingérer, stocker et déplacer les données sans en perdre ni en dupliquer, des capteurs à 100 Hz aux listes de leads.',
    tools: ['PostgreSQL', 'Supabase', 'pgvector', 'InfluxDB', 'MQTT', 'DBOS', 'Alembic'],
    proof: { label: 'Plateforme de soins eSteps', href: '/work/esteps-care-platform' }
  },
  {
    id: 'agents',
    index: '06',
    title: 'Agents IA & RAG',
    body: 'Assistants et agents avec routage, recherche documentaire, évaluations, suivi des coûts et un humain dans la boucle.',
    tools: ['Claude API', 'Gemini', 'OpenAI', 'RAG sur pgvector', 'Cache de prompts', 'Voix', 'MCP'],
    proof: { label: 'Ask MITUS', href: '/work/mitus-ai' }
  },
  {
    id: 'vision',
    index: '07',
    title: 'ML & vision par ordinateur',
    body: 'De la vidéo aux mesures : pose, détection, passage en 3D, validés sur des données de laboratoire.',
    tools: ['PyTorch', 'YOLOv11', 'RF-DETR', 'Estimation de pose', 'OpenCV', 'scikit-learn', 'XGBoost'],
    proof: { label: 'Moteur CV sur GPU', href: '/work/mitus-ai' }
  },
  {
    id: 'security',
    index: '08',
    title: 'Sécurité',
    body: 'Moindre privilège, frontières signées et secrets sans surprise, renouvelés régulièrement.',
    tools: ['RLS', 'CSRF', 'Webhooks HMAC', 'JWT / OAuth2', 'RBAC', 'OWASP API Top 10', 'Conservation RGPD'],
    proof: { label: 'Plan de contrôle', href: '/work/ai-ops-control-plane' }
  },
  {
    id: 'devops',
    index: '09',
    title: 'DevOps & cloud',
    body: 'Des mises en production avec notes de version, supervision et un retour arrière réellement répété.',
    tools: ['Docker', 'Azure Container Apps', 'AWS', 'Coolify', 'Cloudflare Workers', 'Vercel', 'Railway', 'Sentry', 'PostHog'],
    proof: { label: '81 notes de version', href: '/work/mitus-ai' }
  },
  {
    id: 'automation',
    index: '10',
    title: 'Automatisation & GTM',
    body: 'Des workflows qui trouvent, qualifient et contactent les bonnes personnes, puis routent les réponses.',
    tools: ['n8n', 'Triggers Supabase', 'Firecrawl', 'Reacher', 'Twilio', 'OpenAI', 'Linter d’allégations'],
    proof: { label: '140 workflows', href: '/work/automation-gtm-engines' }
  }
]
