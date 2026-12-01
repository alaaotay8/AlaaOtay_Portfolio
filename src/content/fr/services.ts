import type { ProcessStep, Service } from '../types'

export const services: Service[] = [
  {
    id: 'automation',
    name: 'Sprint automatisation',
    forWho: 'Équipes qui perdent des heures en tâches ops manuelles',
    outcome: 'Un processus pénible cartographié et automatisé dans n8n, avec branches d’erreur, alertes et journal d’audit.',
    includes: ['Cartographie du processus et estimation du temps gagné', 'Workflows n8n avec gestion des erreurs', 'Alertes sur Slack, Discord ou par e-mail', 'Documentation et démonstration vidéo enregistrée'],
    timeline: '1–2 semaines',
    price: '',
    image: 'n8n-chatbot',
    proof: '14 h de temps ops gagné par semaine lors d’un essai en production'
  },
  {
    id: 'agents',
    name: 'Assistant IA sur vos données',
    forWho: 'Équipes support, ventes ou ops qui répondent sans cesse aux mêmes questions',
    outcome: 'Un assistant RAG ou un agent branché sur vos documents et vos outils, sur le web, WhatsApp ou à la voix, avec une file de revue humaine et un registre des coûts.',
    includes: ['Ingestion depuis Drive, Notion ou des PDF', 'Un jeu d’évaluation et un score de qualité', 'Garde-fous et escalade vers un humain', 'Tableau de bord d’usage et de coûts'],
    timeline: '2–3 semaines',
    price: '',
    image: 'mitus-agent',
    proof: '91 % de qualité des réponses ; 1 042 appels IA pour 0,24 $'
  },
  {
    id: 'mvp',
    name: 'Sprint MVP',
    forWho: 'Fondateurs avec une idée validée et sans équipe technique',
    outcome: 'Une application web cadrée, développée et déployée : authentification, base de données, administration, fonctions temps réel, tests et CI.',
    includes: ['Architecture et modèle de données', 'Frontend Vue ou React', 'FastAPI ou Node sur Postgres', 'Déploiement, supervision et passation'],
    timeline: '4–6 semaines',
    price: '',
    image: 'cu-clean',
    proof: 'Conductores Unidos : 36 PR, 241 tests, démo en ligne'
  },
  {
    id: 'phased',
    name: 'Produit construit par phases',
    forWho: 'Les produits qui demandent plus de six semaines',
    outcome: 'Un projet plus large découpé en phases de 4 à 6 semaines. Chaque phase a son prix fixe, sa démo et sa livraison : vous pouvez arrêter ou continuer après chacune.',
    includes: ['Roadmap découpée en phases', 'Prix fixe et démo pour chaque phase', 'Arrêt ou suite après chaque phase', 'Support mensuel après le lancement, si vous le souhaitez'],
    timeline: '6 semaines et plus, par phases',
    price: '',
    image: 'esteps-roster',
    proof: 'Plateforme de soins eSteps : construite et enrichie phase par phase depuis juin 2026'
  },
  {
    id: 'rescue',
    name: 'Sauvetage de production',
    forWho: 'Applications ou pipelines qui plantent, fuient ou s’arrêtent sans prévenir',
    outcome: 'Un audit, la correction des problèmes critiques, puis tests, supervision et runbooks pour que la correction tienne.',
    includes: ['Audit du code et de l’infra, priorisé', 'Correction des problèmes critiques et majeurs', 'Tests et alertes sur les chemins d’échec', 'Runbook pour votre équipe'],
    timeline: '1–3 semaines',
    price: '',
    image: 'esteps-overview',
    proof: 'Une panne silencieuse de 5 mois résolue, avec 0 perte de données'
  },
  {
    id: 'gtm',
    name: 'GTM engineering',
    forWho: 'Startups qui ont besoin de pipeline commercial sans recruter en sales ops',
    outcome: 'Un moteur de prospection guidé par les signaux : données publiques et actualités, enrichissement avec e-mails vérifiés, un score de 0 à 10, des séquences e-mail, LinkedIn et SMS contrôlées pour le consentement, la classification des réponses et la synchronisation des rendez-vous, plus un tableau de bord qui nomme ce qui bloque le pipeline.',
    includes: ['ICP, grille de scoring et sources de signaux', 'Enrichissement en cascade avec vérification des e-mails', 'Domaine d’envoi (SPF, DKIM, DMARC), plafonds et linter de texte', 'Classification des réponses, synchro CRM et tableau des blocages'],
    timeline: '2–4 semaines',
    price: '',
    image: 'gtm-runs',
    proof: '510 contacts auprès de 382 personnes ; 72 envois fautifs bloqués ; un appel avec un chercheur d’une université américaine en 4 jours'
  },
  {
    id: 'fractional',
    image: 'mitus-rehab-board',
    name: 'CTO à temps partagé',
    forWho: 'Jeunes équipes qui ont besoin d’un leadership technique à temps partiel',
    outcome: 'Architecture, processus de mise en production, sécurité et recrutement pour un jeune produit, quelques jours par semaine.',
    includes: ['Revues d’architecture et de roadmap', 'Processus de mise en production, CI et supervision', 'Revue de sécurité et hygiène des secrets', 'Processus de recrutement et mentorat'],
    timeline: 'Au mois',
    price: '',
    proof: 'Responsable des mises en production chez Mitus AI ; pilotage du recrutement de stagiaires'
  },
  {
    id: 'founding',
    image: 'mitus-report',
    name: 'Ingénieur fondateur',
    forWho: 'Équipes de l’amorçage à la série A',
    outcome: 'Temps plein, à distance ou avec relocalisation. Je prends en charge un périmètre produit de bout en bout, de l’appel client à l’astreinte.',
    includes: ['Découverte produit avec les utilisateurs', 'Livraison full-stack et IA', 'Responsabilité de la production et astreinte', 'Automatisation GTM autour du produit'],
    timeline: 'Temps plein',
    price: '',
    proof: '1 745 commits et 387 PR en 12 mois chez Mitus AI'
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
