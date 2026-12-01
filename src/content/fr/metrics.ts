import type { Metric } from '../types'

export const metrics: Record<string, Metric> = {
  scan: { value: '115×', label: 'scans joueurs plus rapides', note: '61,6 min → 32 s · Mitus AI', tone: 'signal', compare: { before: 61.6, after: 0.53 } },
  tests: { value: '1 325', label: 'sur 1 325 tests verts au déploiement', note: 'plateforme de soins eSteps', tone: 'signal' },
  leadTime: { value: '−52 %', label: 'temps de traitement des leads', note: '8 → 3,8 min · essai en production', tone: 'signal', compare: { before: 8, after: 3.8 } },
  workflows: { value: '140', label: 'workflows n8n, 17 systèmes', note: '118 actifs · oct. 2026', tone: 'plain' },
  hoursSaved: { value: '14 h', label: 'de temps ops gagné par semaine', note: 'plan de contrôle des opérations IA', tone: 'signal' },
  aiCost: { value: '0,24 $', label: 'pour 1 042 appels IA', note: 'suivi dans un registre des coûts', tone: 'plain' },
  guarded: { value: '72', label: 'envois erronés bloqués avant le départ', note: 'linter et garde-fous de consentement', tone: 'signal' },
  commits: { value: '1 750', label: 'commits depuis mai 2026', note: 'et 374 pull requests fusionnées', tone: 'plain' },
  releases: { value: '81', label: 'notes de mise en production', note: 'aucune mise en production sans ma validation', tone: 'plain' },
  pullRequests: { value: '451', label: 'pull requests fusionnées', note: 'sur 467 dans les dépôts eSteps', tone: 'plain' },
  response: { value: '47 min', label: 'réponse aux incidents critiques', note: 'auparavant 4–8 h', tone: 'signal', compare: { before: 360, after: 47 } },
  dataLoss: { value: '0', label: 'perte de données à la récupération', note: 'panne silencieuse de 5 mois', tone: 'signal' }
}
