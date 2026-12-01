import type { ProcessStep, Service } from '../types'

export const services: Service[] = [
  {
    id: 'agents',
    name: 'Assistant IA sur vos données',
    forWho: 'Équipes support, ventes ou ops qui répondent sans cesse aux mêmes questions',
    outcome: 'Un assistant RAG ou un agent branché sur vos documents et vos outils, sur le web, WhatsApp ou à la voix, avec une file de revue humaine et un registre des coûts.',
    includes: ['Ingestion depuis Drive, Notion ou des PDF', 'Un jeu d’évaluation et un score de qualité', 'Garde-fous et escalade vers un humain', 'Tableau de bord d’usage et de coûts'],
    timeline: '2 à 4 semaines',
    price: '800 – 2 500 €',
    image: 'mitus-agent',
    proof: '91 % de qualité des réponses ; 1 042 appels IA pour 0,24 $'
  },
  {
    id: 'mvp',
    name: 'MVP et produit complet',
    forWho: 'Fondateurs et équipes avec un produit à lancer, de la première version à la plateforme complète',
    outcome: 'Un produit cadré, développé et déployé : authentification, base de données, administration, temps réel, IA quand elle sert, tests et CI. Une première version en 5 à 8 semaines ; les produits plus grands continuent par phases, chacune avec son prix fixe, sa démo et sa livraison.',
    includes: ['Cadrage, architecture et modèle de données', 'Frontend Vue ou React sur FastAPI ou Node avec Postgres', 'Tests, CI, supervision et revue de sécurité', 'Démos hebdomadaires, documentation et passation complète'],
    timeline: '5 à 8 semaines, puis par phases',
    price: '2 500 – 6 000 €',
    image: 'cu-clean',
    proof: 'Conductores Unidos : 36 PR, 241 tests, démo en ligne ; Mitus AI livré aux clubs et aux cliniques'
  },
  {
    id: 'rescue',
    name: 'Sauvetage de production',
    forWho: 'Applications ou pipelines qui plantent, fuient ou s’arrêtent sans prévenir',
    outcome: 'Un audit, la correction des problèmes critiques, puis tests, supervision et runbooks pour que la correction tienne.',
    includes: ['Audit du code et de l’infra, priorisé', 'Correction des problèmes critiques et majeurs', 'Tests et alertes sur les chemins d’échec', 'Runbook pour votre équipe'],
    timeline: '1–3 semaines',
    price: '400 – 1 500 €',
    image: 'esteps-overview',
    proof: 'Une panne silencieuse de 5 mois résolue, avec 0 perte de données'
  },
  {
    id: 'gtm',
    name: 'Moteur GTM et automatisation',
    forWho: 'Équipes qui veulent du pipeline et moins de travail manuel, sans recruter en sales ops',
    outcome: 'Une prospection guidée par les signaux avec e-mails vérifiés, un score de 0 à 10 et des séquences e-mail, LinkedIn et SMS contrôlées pour le consentement, plus les automatisations n8n autour : réponses, synchro CRM, alertes et rapports.',
    includes: ['ICP, signaux et grille de scoring', 'Enrichissement avec vérification des e-mails', 'Séquences avec linter de texte, consentement et plafonds', 'Automatisations n8n : réponses, CRM, alertes et rapports'],
    timeline: '3 à 5 semaines',
    price: '1 200 – 3 000 €',
    image: 'n8n-outreach',
    proof: '140 workflows n8n construits ; 7 368 leads sur 3 produits ; 4,4 % de réponses sur la prospection recherchée à la main'
  },
  {
    id: 'fractional',
    image: 'mitus-rehab-board',
    name: 'CTO à temps partagé',
    forWho: 'Jeunes équipes qui ont besoin d’un leadership technique à temps partiel',
    outcome: 'Architecture, processus de mise en production, sécurité et recrutement pour un jeune produit : revues asynchrones dans la semaine et un appel en soirée (UTC+1).',
    includes: ['Revues d’architecture et de roadmap', 'Processus de mise en production, CI et supervision', 'Revue de sécurité et hygiène des secrets', 'Processus de recrutement et mentorat'],
    timeline: 'Au mois, 6 à 8 h par semaine',
    price: '800 – 1 500 € par mois',
    proof: 'Responsable des mises en production chez Mitus AI ; pilotage du recrutement de stagiaires'
  },
  {
    id: 'founding',
    image: 'mitus-report',
    name: 'Ingénieur fondateur',
    forWho: 'Équipes de l’amorçage à la série A',
    outcome: 'Temps plein, à distance ou avec mobilité internationale. Je prends en charge un périmètre produit de bout en bout, de l’appel client à l’astreinte.',
    includes: ['Découverte produit avec les utilisateurs', 'Livraison full-stack et IA', 'Responsabilité de la production et astreinte', 'Automatisation GTM autour du produit'],
    timeline: 'Temps plein',
    price: '',
    proof: '1 750 commits et 374 PR fusionnées chez Mitus AI depuis mai 2026'
  },
  {
    id: 'roles',
    image: 'esteps-redesign-overview',
    name: 'Postes visés',
    forWho: 'Éditeurs de logiciels et équipes IA en entreprise',
    outcome: 'Ingénieur full-stack, ingénieur IA ou ML, ingénieur plateforme ou automatisation, forward-deployed engineer.',
    includes: ['Ingénierie produit IA : LLM, agents, vision par ordinateur', 'Équipes produit full-stack en TypeScript et Python', 'Plateforme, automatisation et outils internes', 'Ingénierie de solutions au contact des clients'],
    timeline: 'Temps plein',
    price: '',
    proof: 'Diplôme d’ingénieur en génie logiciel, ISIMM, 2026'
  }
]

export const process: ProcessStep[] = [
  {
    index: '01',
    when: 'Jours 1–2',
    title: 'Cadrage',
    body: 'Un appel gratuit de 30 minutes, puis un périmètre écrit : le problème, l’indicateur de réussite, ce qui est inclus ou exclu, le délai et un prix fixe.',
    artifact: 'Document de cadrage'
  },
  {
    index: '02',
    when: 'Chaque semaine',
    title: 'Développement',
    body: 'Des cycles courts avec une démo chaque semaine sur un lien de préproduction. Vous voyez un logiciel qui fonctionne, pas des points d’avancement.',
    artifact: 'Démo hebdo + changelog'
  },
  {
    index: '03',
    when: 'Dernière semaine',
    title: 'Fiabilisation',
    body: 'Tests sur les chemins d’échec, revue de sécurité, supervision et alertes avant que quoi que ce soit n’atteigne de vrais utilisateurs.',
    artifact: 'Rapport de tests + checklist sécurité'
  },
  {
    index: '04',
    when: 'Jour du lancement',
    title: 'Passation',
    body: 'Chaque compte, dépôt, workflow et prompt vous appartient. Documentation, runbooks et démonstration vidéo inclus.',
    artifact: 'Runbook + vidéo de démonstration'
  }
]
