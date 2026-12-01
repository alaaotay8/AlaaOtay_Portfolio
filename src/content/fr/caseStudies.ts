import type { CaseStudy } from '../types'

const mitus: CaseStudy = {
  slug: 'mitus-ai',
  kicker: 'Mitus AI · CTO',
  headline: 'D’une vidéo filmée au téléphone à un rapport de risque de blessure en quelques minutes',
  context:
    'Mitus AI transforme une seule vidéo d’entraînement ou de rééducation en données biomécaniques, signaux de risque de blessure et plans de retour au jeu pour les clubs sportifs et les cabinets de kinésithérapiesithérapie. Un scan complet d’un joueur prenait plus d’une heure et les mises en production n’avaient pas de responsable unique. J’ai ramené le scan à quelques secondes, puis j’ai pris la responsabilité des mises en production : rien n’arrive en production sans ma validation.',
  role: [
    'CTO : architecture, roadmap, revue de code sur toute la plateforme',
    'Responsable des mises en production : 81 notes de version, exercices de retour arrière, renouvellement des identifiants',
    'Sur le code : 1 750 commits et 374 pull requests fusionnées depuis mai 2026'
  ],
  constraints: [
    'Vidéos tournées sur des téléphones grand public : toute lumière, tout angle, toute distance',
    'Produit proche du médical : l’assistant ne doit jamais poser de diagnostic',
    'Anglais et arabe, avec des mises en page de droite à gauche',
    'Petite équipe qui livre chaque semaine à des pilotes payants'
  ],
  diagram: {
    title: 'De la vidéo au rapport',
    caption: 'Les vidéos sont vérifiées avant de consommer du temps GPU ; l’analyse tourne en jobs durables ; les résultats alimentent à la fois l’app et l’assistant.',
    width: 1000,
    height: 360,
    nodes: [
      { id: 'video', label: 'Vidéo smartphone', sub: 'entraînement ou rééducation', x: 100, y: 80 },
      { id: 'qc', label: 'Contrôle qualité', sub: 'refuse les clips illisibles', x: 300, y: 80 },
      { id: 'jobs', label: 'Jobs DBOS', sub: 'durables, reprenables', x: 500, y: 80 },
      { id: 'cv', label: 'Moteur CV GPU', sub: 'pose · RF-DETR · lift 3D', x: 700, y: 80, tone: 'ember' },
      { id: 'metrics', label: 'Mesures et risque', sub: 'amplitude · symétrie · rép.', x: 900, y: 80, tone: 'signal' },
      { id: 'db', label: 'Postgres', sub: 'Drizzle · 114 migrations', x: 800, y: 270 },
      { id: 'assistant', label: 'Ask MITUS', sub: 'Claude · voix · cache', x: 560, y: 270 },
      { id: 'app', label: 'App React 19', sub: 'clubs · cliniques · EN/AR', x: 320, y: 270 },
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
      title: 'Rehab « Record once »',
      body: 'Un kinésithérapeute filme une séance. La plateforme vérifie l’enregistrement, le découpe en exercices, compte les répétitions et les maintiens, mesure l’amplitude articulaire et la symétrie, et rédige les étapes du protocole en anglais et en arabe pour validation par le kinésithérapeute. Mis en production le 26 novembre 2026.'
    },
    {
      title: 'Assistant Ask MITUS',
      body: 'Claude Haiku oriente chaque question derrière une frontière médicale. Les réponses s’affichent en streaming dans un panneau ancré ou en voix live (un tour de parole se termine après 0,6 s de silence), avec un cache de prompt d’une heure.'
    },
    {
      title: 'Moteur de vision par ordinateur sur GPU',
      body: 'Modèles de pose, de détection et de passage en 3D, RF-DETR derrière un feature flag, vitesse de course estimée à partir de la taille du joueur, et précision des angles articulaires vérifiée sur le jeu de données de laboratoire OpenCap.'
    },
    {
      title: 'La plateforme autour',
      body: 'Données Oura, WHOOP et semelles, 9 parcours d’e-mails sur le cycle de vie, pages clubs, un éditeur de protocoles privé, import d’effectif par OCR, upload de longues vidéos et conditions Beta à l’inscription.'
    }
  ],
  decisions: [
    {
      title: 'Des jobs durables plutôt qu’une file d’attente et un cron',
      body: 'L’analyse prend plusieurs minutes et peut échouer à mi-chemin. Les workflows DBOS apportent relances et étapes reprenables directement dans Postgres, sans file d’attente séparée à exploiter et à surveiller.'
    },
    {
      title: 'Un routeur peu coûteux devant l’assistant',
      body: 'Haiku classe d’abord l’intention et vérifie la frontière médicale : les appels coûteux ne portent que sur des questions sûres et traitables. Le cache de prompt garde le contexte répété bon marché.'
    },
    {
      title: 'Changer de modèle derrière des flags',
      body: 'RF-DETR a été livré derrière un feature flag, pour comparer les détecteurs sur de vraies vidéos et revenir en arrière en quelques secondes.'
    },
    {
      title: 'Un seul responsable pour chaque mise en production',
      body: 'Des mises en production hebdomadaires avec notes écrites, un exercice de retour arrière et une seule validation. Plus lent sur le papier, beaucoup moins de surprises en production.'
    }
  ],
  reliability: [
    'Précision des angles articulaires vérifiée sur le jeu de données de laboratoire OpenCap',
    'Le contrôle qualité refuse les clips que le modèle ne sait pas lire, au lieu de deviner',
    'L’assistant refuse de poser un diagnostic et renvoie vers le clinicien',
    'Suites de tests : moteur 664, dashboard 387, API 333',
    'Correction d’un contournement de la row-level security et d’une faille CSRF'
  ],
  results: [
    { compare: { before: 61.6, after: 0.53 }, value: '115×', label: 'scans joueurs plus rapides', note: '61,6 min → 32 s', tone: 'signal' },
    { value: '−36 %', label: 'de JavaScript au premier chargement', tone: 'signal' },
    { value: '1–3 min', label: 'du clip au rapport', note: '84 analyses en production' },
    { value: '81', label: 'notes de version sur main' },
    { value: '1 750', label: 'commits depuis mai 2026', note: '374 pull requests fusionnées' },
    { value: '2', label: 'failles de sécurité corrigées', note: 'contournement RLS, CSRF' }
  ],
  media: [
    {
      kind: 'video',
      src: '/media/mitus-rehab-demo.mp4',
      poster: 'mitus-rehab-reco',
      caption: 'Rehab V4, « filmer une fois, voir chaque exercice ». Enregistré sur l’app de production avec un compte de clinique de démonstration.'
    },
    { kind: 'image', key: 'mitus-rehab-board', alt: 'Tableau Rehab listant les séances à revoir et les dossiers en attente de décision', caption: 'La journée de la clinique : séances à revoir, dossiers qui attendent une décision.' },
    { kind: 'image', key: 'mitus-readiness', alt: 'Tableau de l’état de forme de l’effectif avec la disponibilité de chaque joueur', caption: 'État de forme de l’effectif, pour les coachs.' },
    { kind: 'image', key: 'mitus-guide-ar', alt: 'Guide de tournage en arabe avec mise en page de droite à gauche', caption: 'En arabe, de droite à gauche, avec les mêmes composants.' },
    { kind: 'image', key: 'mitus-agent', alt: 'Panneau de l’assistant Ask MITUS ancré à côté d’un profil joueur', caption: 'Ask MITUS, ancré à côté du joueur dont il parle.' },
    { kind: 'image', key: 'mitus-report', alt: 'Résultat d’analyse affichant un score de risque moyen et les principaux constats', caption: 'Rapport : score de risque, constats et éléments qui les justifient.' },
    { kind: 'image', key: 'mitus-joint', alt: 'Rendu d’un genou avec les zones de contrainte articulaire mises en évidence', caption: 'Visuel de contrainte articulaire issu du site produit.' }
  ],
  next: 'Estimation de pose sur l’appareil pour réduire le temps d’upload, et une évaluation qui compare chaque protocole rédigé avec celui que le kinésithérapeute valide au final.'
}

const ops: CaseStudy = {
  slug: 'ai-ops-control-plane',
  kicker: 'Projet de fin d’études · eSteps Health',
  headline: 'Rendre cinq pipelines IA assez sûrs pour leur faire confiance',
  context:
    'eSteps faisait tourner sa croissance et son support sur des automatisations n8n pilotées par Gemini : génération de leads, prospection d’agences, un agent de partenariats avec des influenceurs et un chatbot RAG. Elles fonctionnaient, mais personne ne pouvait dire ce qui avait tourné, ce qui avait échoué, ce que ça coûtait, ni si une réponse IA pouvait partir sans risque. Mon projet de fin d’études (ES-OPS-09, soutenu en juillet 2026) a construit le plan de contrôle placé devant elles et l’a mesuré lors d’un essai de 4 semaines en production.',
  role: [
    'Seul ingénieur : architecture, backend, dashboard, déploiement',
    'Conception de l’essai en production et de ses mesures',
    'Rédaction du rapport et soutenance à l’ISIMM'
  ],
  constraints: [
    'n8n reste : l’équipe modifie les workflows tous les jours',
    'Les callbacks arrivent en double, en retard ou dans le désordre',
    'Limites de conservation RGPD sur les données personnelles',
    'Budget IA proche de zéro'
  ],
  diagram: {
    title: 'Plan de contrôle',
    caption: 'Chaque événement de pipeline franchit une frontière signée et idempotente avant de toucher aux données, à l’argent ou à un client.',
    width: 1000,
    height: 360,
    nodes: [
      { id: 'pipes', label: '5 pipelines n8n', sub: 'Gemini 2.5 Flash', x: 100, y: 80 },
      { id: 'hooks', label: 'Webhooks signés', sub: 'HMAC + idempotence', x: 300, y: 80 },
      { id: 'api', label: 'Plan de contrôle FastAPI', sub: 'audit · conservation', x: 520, y: 80, tone: 'ember' },
      { id: 'db', label: 'Postgres 16', sub: 'pgvector · 6 bases', x: 740, y: 80 },
      { id: 'dash', label: 'Supervision', sub: 'Vue 3 · Pinia', x: 920, y: 80, tone: 'signal' },
      { id: 'auth', label: 'JWT + RBAC', sub: '3 rôles', x: 300, y: 270 },
      { id: 'review', label: 'Revue humaine', sub: 'confiance < 0,70', x: 520, y: 270 },
      { id: 'ledger', label: 'Registre des coûts IA', sub: 'par appel', x: 740, y: 270 },
      { id: 'infra', label: 'VPS Coolify', sub: 'Traefik · Nginx', x: 920, y: 270 }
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
      title: 'Plan de contrôle',
      body: 'FastAPI avec webhooks signés en HMAC, clés d’idempotence, JWT à trois rôles, registre des coûts IA et tâches de conservation RGPD.'
    },
    {
      title: 'Cinq pipelines',
      body: 'Génération de leads (8 workflows), prospection d’agences (5), agent de partenariats influenceurs (5), chatbot v4.2 (RAG sur pgvector, web et WhatsApp) et un assistant MedTech en conception.'
    },
    {
      title: 'Tableau de bord de supervision',
      body: 'Vue 3, Pinia et Chart.js : santé du système, briefing du matin, hub d’analyses avec un mémo IA, préparation des réunions et file de revue.'
    },
    { title: 'Déploiement et charge', body: 'Docker sur un VPS Coolify derrière Traefik et Nginx, tests de charge avec Locust.' }
  ],
  decisions: [
    {
      title: 'Mettre n8n derrière un contrat, sans le remplacer',
      body: 'Réécrire les workflows aurait mis l’activité à l’arrêt. Signer et dédupliquer à la frontière a apporté le contrôle sans retirer l’outil à l’équipe.'
    },
    {
      title: 'Un seuil de confiance, pas une confiance aveugle',
      body: 'Les réponses sous 0,70 de confiance partent dans une file de revue humaine. Les réponses à faible risque partent immédiatement ; les risquées attendent quelques minutes au lieu de plusieurs heures.'
    },
    {
      title: 'L’idempotence dans la base de données',
      body: 'Chaque callback porte une clé imposée par une contrainte d’unicité : les relances ne coûtent rien et les doublons sont impossibles, pas seulement improbables.'
    },
    {
      title: 'Le modèle le moins cher qui fait le travail',
      body: 'Gemini 2.5 Flash et les embeddings Gemini, mesurés appel par appel dans le registre avant d’envisager quoi que ce soit de plus gros.'
    }
  ],
  reliability: [
    '847 callbacks en production, 0 doublon',
    'Chatbot p95 1,61 s ; webhook p95 98 ms sous une rafale de 100 requêtes',
    '265 tests ; couverture auth 94 %, webhooks 91 %',
    '9 des 10 risques de l’OWASP API Top 10 testés',
    '23 exigences fonctionnelles reliées à des tests'
  ],
  results: [
    { compare: { before: 8, after: 3.8 }, value: '−52 %', label: 'temps de traitement des leads', note: '8 → 3,8 min', tone: 'signal' },
    { compare: { before: 45, after: 11 }, value: '−76 %', label: 'revue quotidienne des logs', note: '45 → 11 min', tone: 'signal' },
    { compare: { before: 360, after: 47 }, value: '47 min', label: 'réponse aux incidents critiques', note: 'auparavant 4–8 h', tone: 'signal' },
    { value: '14 h', label: 'de temps ops gagné par semaine' },
    { value: '91 %', label: 'de qualité des réponses du chatbot' },
    { value: '0,24 $', label: 'pour 1 042 appels Gemini' }
  ],
  media: [
    { kind: 'image', key: 'ops-briefing', alt: 'Vue d’ensemble de la supervision avec l’avancement des campagnes et la santé des workflows', caption: 'Supervision : ce qui a tourné, ce qui a échoué, ce qui vient ensuite.' },
    { kind: 'image', key: 'ops-insights', alt: 'Hub d’analyses avec un mémo stratégique IA hebdomadaire et l’activité récente', caption: 'Hub d’analyses avec le mémo IA hebdomadaire et l’assistant ops.' },
    { kind: 'image', key: 'ops-systems', alt: 'Vue des systèmes d’automatisation avec le taux de réussite de chacun', caption: 'Chaque système d’automatisation avec son taux de réussite et son coût.' },
    { kind: 'image', key: 'n8n-chatbot', alt: 'Canevas n8n du chatbot RAG v4.2', caption: 'Chatbot v4.2 sur n8n : recherche, réponse, confiance, escalade.' }
  ],
  next: 'Remplacer le seuil fixe de 0,70 par des seuils propres à chaque pipeline, appris à partir des décisions des relecteurs.'
}

const esteps: CaseStudy = {
  slug: 'esteps-care-platform',
  kicker: 'eSteps Health · tech lead',
  headline: 'Les données de marche, de la semelle au médecin, en sécurité',
  context:
    'eSteps fabrique une semelle connectée qui mesure la marche pour les cliniciens. Les données passent de la semelle au téléphone en Bluetooth, puis par MQTT vers le cloud, jusqu’au tableau de bord du médecin. Depuis juin 2026, je suis tech lead sur le backend, le tableau de bord et les versions mobiles.',
  role: [
    'Tech lead sur 5 dépôts : backend, dashboard, mobile, collecteur, documentation',
    'Release manager de l’app mobile, 1.0.47 → 1.0.61',
    'Rédaction du manuel d’ingénierie : runbooks, audits, rapports de livraison'
  ],
  constraints: [
    'Données de santé : confidentialité et traçabilité d’abord',
    'Le Bluetooth et les réseaux mobiles décrochent en permanence',
    'Les changements edge-to-edge d’Android 15 sont arrivés en plein cycle',
    'De vrais patients et cliniciens l’utilisent chaque jour'
  ],
  diagram: {
    title: 'De la semelle au clinicien',
    caption: 'Livraison « au moins une fois » partout, écritures idempotentes à chaque étape : une connexion coupée ne veut jamais dire des données perdues ou en double.',
    width: 1000,
    height: 360,
    nodes: [
      { id: 'insole', label: 'Semelle connectée', sub: 'pression + IMU', x: 100, y: 80 },
      { id: 'app', label: 'App React Native', sub: 'blocs BLE + clés', x: 300, y: 80 },
      { id: 'mqtt', label: 'Broker MQTT', sub: 'QoS 1', x: 500, y: 80 },
      { id: 'collector', label: 'Collecteur Python', sub: 'relançable sans risque', x: 700, y: 80, tone: 'ember' },
      { id: 'parse', label: 'Parse Server', sub: 'MongoDB · journal d’audit', x: 900, y: 80 },
      { id: 'influx', label: 'InfluxDB', sub: 'signal brut à 100 Hz', x: 700, y: 270 },
      { id: 'dash', label: 'Dashboard médecin', sub: 'Vue 3 · heatmaps · PDF', x: 900, y: 270, tone: 'signal' },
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
      title: 'Backend sur Parse Server',
      body: 'Ingestion relançable sans risque, fonctions de cohortes et d’administration, une file d’actions et un circuit de validation avec journal d’audit.'
    },
    {
      title: 'Tableau de bord médecin',
      body: 'Vue 3 avec un panneau de capteurs bruts à 100 Hz, des cartes de chaleur de la marche, l’export PDF et Excel, et un correctif pour la vue jumeau numérique.'
    },
    {
      title: 'Versions mobiles',
      body: 'MQTT QoS 1 pour stopper les pertes de données, découpage Bluetooth avec clé d’idempotence, horodatage en vrai UTC, edge-to-edge sous Android 15, et un test de release qui bloque les builds contaminés.'
    },
    {
      title: 'Revue à grande échelle',
      body: 'Pilotage d’une revue assistée par IA de 40 pull requests : 144 problèmes trouvés, dont 58 critiques ou majeurs, corrigés avant le pilote.'
    }
  ],
  decisions: [
    {
      title: 'Supprimer les valeurs par défaut inventées',
      body: 'L’app comblait la cadence manquante avec un 60 codé en dur. Je l’ai supprimé : un trou dans un graphique est honnête, un chiffre inventé dans un rapport médical ne l’est pas.'
    },
    {
      title: 'Livraison au moins une fois, ingestion idempotente',
      body: 'Avec QoS 1, les doublons arriveront. Une clé d’idempotence sur chaque bloc les rend sans conséquence.'
    },
    {
      title: 'Le contrôle de release est un test',
      body: 'Un test fait échouer le build si de la configuration de staging fuit dans un bundle de production, au lieu d’une checklist que quelqu’un oublie un vendredi.'
    }
  ],
  reliability: [
    '1 325 tests sur 1 325 au vert au déploiement (août 2026)',
    '1 597 tests au total : backend 727, dashboard 263, mobile 483, marche 124',
    'Post-mortem écrit pour l’incident de perte de données',
    'Rapport de livraison pour chaque mise en production'
  ],
  results: [
    { value: '1 325', label: 'sur 1 325 tests verts au déploiement', tone: 'signal' },
    { value: '203', label: 'utilisateurs sur la plateforme', note: 'sept. 2026' },
    { value: '22 218', label: 'pas enregistrés', note: 'sept. 2026' },
    { value: '58', label: 'problèmes critiques ou majeurs détectés', note: 'revue de 40 PR' },
    { value: '0', label: 'perte de données à la reprise du pipeline', tone: 'signal' }
  ],
  media: [
    { kind: 'image', key: 'esteps-insole', alt: 'Semelles connectées eSteps sur un parquet', caption: 'La semelle. Tout le reste existe pour rendre ses données fiables.' },
    { kind: 'image', key: 'esteps-overview', alt: 'Vue d’ensemble du tableau de bord médecin : un patient à revoir cette semaine, avec l’observance et le nombre de sessions', caption: 'Tableau de bord médecin en production : qui a besoin d’attention cette semaine. Données d’une clinique de démonstration.' },
    { kind: 'image', key: 'esteps-gait', alt: 'La marche en un coup d’œil : temps de foulée, pas par minute et temps d’appui avec courbes de tendance', caption: 'La marche en un coup d’œil : foulée, cadence et temps d’appui issus du signal de la semelle.' },
    { kind: 'image', key: 'esteps-roster', alt: 'Liste des patients avec statut, score EDSS, engagement et dernière activité, filtrable par état de revue', caption: 'Liste des patients : à revoir, silencieux, stables, en un filtre.' },
    { kind: 'image', key: 'esteps-redesign-overview', alt: 'Refonte proposée du tableau de bord listant les patients à surveiller avec les actions Ouvrir et Marquer comme revu', caption: 'Refonte que j’ai proposée : la vue d’ensemble nomme le patient et permet d’agir en un clic.' },
    { kind: 'image', key: 'esteps-redesign-patient', alt: 'Vue patient proposée avec les chiffres de marche, la raison du signalement et les actions note ou revu', caption: 'Vue patient proposée : qui, ce qui a changé, pourquoi il est signalé, et l’action suivante.' },
    { kind: 'image', key: 'esteps-flow', alt: 'Parcours utilisateur de la connexion à la vue d’ensemble puis une lecture patient en cinq étapes jusqu’à une revue close', caption: 'Le parcours médecin que j’ai cartographié : d’un lien direct à une revue close, sans impasse.' },
    { kind: 'image', key: 'esteps-app', alt: 'Écran de résultats du test de marche dans l’app mobile', caption: 'App patient : résultats du test de marche.' }
  ],
  next: 'Des alertes de silence par patient, pour qu’un clinicien sache le jour même qu’un capteur n’envoie plus rien.'
}

const automation: CaseStudy = {
  slug: 'automation-gtm-engines',
  kicker: 'Automatisation et GTM engineering',
  headline: '140 workflows qui font tourner ventes, support et ops sans surveillance constante',
  context:
    'De février à octobre 2026, j’ai conçu, exploité et documenté tout le parc d’automatisations d’eSteps Health et de Mitus AI, ainsi que des systèmes pour des clients d’agence : 140 workflows n8n répartis sur 17 systèmes, dont 118 actifs, sur n8n auto-hébergé.',
  role: [
    'Architecte et développeur de chaque système',
    'D’astreinte sur les pannes ; auteur de la cartographie des systèmes utilisée pour intégrer les nouveaux arrivants',
    'Correction des règles d’accès à la base de données derrière les tables du chatbot'
  ],
  constraints: [
    'Règles de la prospection à froid : consentement, désinscriptions, délivrabilité',
    'Petit budget : n8n auto-hébergé et modèles peu coûteux',
    'Des collègues non techniques modifient textes et listes chaque jour',
    'Des données personnelles dans chaque liste de leads'
  ],
  diagram: {
    title: 'Moteur de prospection',
    caption: 'Les leads sont sourcés et scorés avant qu’un seul message n’existe ; chaque message passe des garde-fous ; chaque réponse est classée et routée.',
    width: 1000,
    height: 360,
    nodes: [
      { id: 'sources', label: 'Sources', sub: 'CMS · OpenAlex · signaux presse', x: 100, y: 80 },
      { id: 'score', label: 'Enrichissement + score', sub: 'barème 1–10', x: 300, y: 80 },
      { id: 'seq', label: 'Séquences', sub: 'e-mail · LinkedIn · SMS', x: 500, y: 80, tone: 'ember' },
      { id: 'classify', label: 'Classifieur IA', sub: 'intention + routage', x: 700, y: 80 },
      { id: 'crm', label: 'CRM + prise de RDV', sub: 'folk CRM · agenda', x: 900, y: 80, tone: 'signal' },
      { id: 'guards', label: 'Garde-fous', sub: 'consentement · allégations', x: 300, y: 270 },
      { id: 'state', label: 'Supabase', sub: 'état + triggers de garde', x: 500, y: 270 },
      { id: 'rag', label: 'Chatbot RAG', sub: 'Gemini · pgvector', x: 700, y: 270 },
      { id: 'alerts', label: 'Alertes ops', sub: 'contrôles de santé', x: 900, y: 270 }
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
      title: 'Moteurs de prospection',
      body: 'Séquences pour Mitus, des cliniques américaines et des cliniciens italiens, avec un classifieur IA des réponses, une file LinkedIn manuelle, un contrôle du consentement et des triggers de garde Supabase.'
    },
    {
      title: 'Prospection sur données publiques',
      body: 'Balayage de 16 983 structures de kinésithérapie américaines à partir des données publiques CMS, et génération automatique de 94 fiches de briefing, une par clinique.'
    },
    {
      title: 'Chatbot RAG',
      body: 'Ingestion de Drive vers Supabase pgvector et un chatbot de 43 nœuds (v4.2) derrière le widget du site et WhatsApp.'
    },
    {
      title: 'Systèmes pour clients d’agence',
      body: 'Une agence marketing américaine (5 workflows, 124 nœuds : prospection, réponses, WhatsApp sur Twilio, RAG), un agent de partenariats de marque pour créateurs (5 workflows, 83 nœuds, 181 marques chargées) et un tableau de bord opérateur pour une MedTech italienne.'
    },
    {
      title: 'GTM OS',
      body: 'Un panneau de contrôle sans build au-dessus des suites : funnel et points de blocage, files de travail, un rédacteur de réponses Claude avec étape de lint, un pare-feu d’allégations et un contrôle de santé en 20 points.'
    }
  ],
  decisions: [
    {
      title: 'Dix-sept petits systèmes, pas un monolithe',
      body: 'Chaque système a des entrées, des sorties et une branche d’erreur clairement définies. Si l’un tombe, les autres continuent.'
    },
    {
      title: 'Un linter d’allégations avant tout envoi',
      body: 'Les textes rédigés par l’IA passent par un linter qui bloque les allégations invérifiables et les formulations interdites. Une réputation de domaine mieux protégée, aucun e-mail embarrassant.'
    },
    {
      title: 'Corriger d’abord le bug qui coûte cher',
      body: 'Une étape Gmail faisait environ 16 000 appels d’API par exécution. Je l’ai trouvée, corrigée, et j’ai ajouté un contrôle pour qu’elle ne puisse pas revenir.'
    }
  ],
  reliability: [
    '306 contrôles au vert sur les suites de prospection',
    'Validateur de prospection : 121 sur 121 au vert',
    'GTM OS : 524 tests sur 525 (un dépend de la date)',
    'Identifiants retirés de chaque workflow exporté'
  ],
  results: [
    { value: '140', label: 'workflows dans 17 systèmes', note: '118 actifs', tone: 'plain' },
    { value: '72', label: 'envois erronés bloqués avant le départ', tone: 'signal' },
    { value: '510', label: 'contacts auprès de 382 personnes' },
    { value: '16 983', label: 'structures analysées', note: 'données publiques CMS' },
    { value: '4 jours', label: 'jusqu’à un appel avec un chercheur d’une université américaine', note: '77 e-mails, 3 premières réponses', tone: 'signal' }
  ],
  media: [
    { kind: 'image', key: 'n8n-outreach', alt: 'Canevas n8n du moteur de prospection, avec ses branches de scoring et de séquençage', caption: 'Moteur de prospection : scoring, génération HTML, séquençage.' },
    { kind: 'image', key: 'n8n-chatbot', alt: 'Canevas n8n du chatbot RAG', caption: 'Chatbot RAG v4.2 : 43 nœuds derrière le widget du site et WhatsApp.' }
  ],
  next: 'Évaluer le classifieur de réponses sur un jeu de vraies réponses annotées, avec un contrôle de dérive chaque semaine.'
}

const gtm: CaseStudy = {
  slug: 'gtm-engines',
  kicker: 'GTM engineering',
  headline: 'Une machine de prospection qui refuse d’envoyer un mauvais e-mail',
  context:
    'De juillet à octobre 2026, j’ai reconstruit la prospection de Mitus AI et d’eSteps Health en quatre moteurs sur n8n auto-hébergé et Supabase : des clubs de football par LinkedIn et e-mail, des cabinets de kinésithérapiesithérapie américains repérés dans les données publiques CMS, des fondateurs health-tech financés, et des cliniciens italiens par téléphone, SMS et WhatsApp. J’ai ensuite construit GTM OS, un tableau de bord local qui lit les moteurs et nomme chaque jour la contrainte qui bloque le pipeline.',
  role: [
    'Conception du pipeline : signaux, enrichissement, vérification, scoring, séquences, gestion des réponses',
    'Développement et tests de chaque workflow, validateur et linter de texte (51 commits sur 51 pour le moteur Studio)',
    'Revues de sprint hebdomadaires et post-mortems'
  ],
  constraints: [
    'Une base légale par pays : mention postale CAN-SPAM, analyse d’intérêt légitime pour l’Italie et la France, garde-fou Allemagne, liste d’opposition italienne',
    'Un seul domaine d’envoi avec SPF, DKIM et DMARC, et des plafonds quotidiens par contact',
    'Aucune affirmation que le produit ne peut prouver : un pare-feu d’allégations sur chaque message',
    'Données publiques gratuites d’abord ; recherches payantes derrière un plafond de dépense'
  ],
  diagram: {
    title: 'Prospection guidée par les signaux',
    caption: 'Rien n’est rédigé sans signal, adresse vérifiée et score ; rien ne part sans validation humaine de la vague et sans passage des garde-fous.',
    width: 1000,
    height: 360,
    nodes: [
      { id: 'signals', label: 'Signaux', sub: 'presse · recrutement · CMS', x: 100, y: 80 },
      { id: 'enrich', label: 'Enrichir + vérifier', sub: 'Firecrawl · Reacher', x: 300, y: 80 },
      { id: 'score', label: 'Score 0–10', sub: 'poste · fit · urgence · intention', x: 500, y: 80 },
      { id: 'approve', label: 'Validation humaine', sub: 'une vague à la fois', x: 700, y: 80, tone: 'ember' },
      { id: 'send', label: 'Envoi contrôlé', sub: 'linter · consentement · plafonds', x: 900, y: 80 },
      { id: 'replies', label: 'Réponses', sub: 'classées · brouillon dans le fil', x: 900, y: 270 },
      { id: 'booking', label: 'RDV + CRM', sub: 'agenda · folk', x: 700, y: 270, tone: 'signal' },
      { id: 'os', label: 'GTM OS', sub: 'blocages · contrôles', x: 500, y: 270 },
      { id: 'digest', label: 'Récap hebdo', sub: 'ce qui bloque', x: 300, y: 270 }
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
      title: 'Moteur Mitus',
      body: 'Six workflows (71 nœuds) : signaux presse notés de A à D, un vivier de contacts scoré, vérification Reacher, une file LinkedIn quotidienne traitée par un humain et plafonnée à 15, des e-mails filtrés par pays, et des réponses classées et rédigées dans le fil, jamais envoyées automatiquement.'
    },
    {
      title: 'Moteur cabinets américains',
      body: 'Sept workflows autour d’un contenu offert issu des données publiques : une fiche par cabinet générée à partir des remboursements CMS, la recherche de contacts avec preuve de rattachement, et un récapitulatif hebdomadaire de ce qui bloque.'
    },
    {
      title: 'Moteur Studio',
      body: 'Huit workflows développés en test-first sous git : signaux tirés des pages carrières et des actualités par un LLM, une vérification d’origine pour chaque contact, une file de brouillons Gmail avec linter, et un humain qui appuie sur Envoyer.'
    },
    {
      title: 'Cliniciens italiens, multicanal',
      body: 'Huit workflows (104 nœuds) : consentement obtenu d’abord par téléphone, puis SMS et WhatsApp via Twilio et e-mail, avec gestion du STOP, accusés de réception et une boîte de conversation unique.'
    },
    {
      title: 'GTM OS',
      body: 'Un tableau de bord sans build : vue du jour, un entonnoir des blocages qui nomme la contrainte principale, des files de travail lues directement dans n8n, un rédacteur de réponses qui sépare les faits vérifiés, un contrôle de santé de n8n et le pare-feu d’allégations.'
    }
  ],
  decisions: [
    {
      title: 'Seules les adresses vérifiées partent ; un échec de vérification ne bloque jamais une personne à lui seul',
      body: 'Les adresses devinées échouaient à la vérification dans 81 à 87 % des cas : seules les adresses vérifiées partent. Un vérificateur qui a rejeté une adresse réelle ne peut exclure personne à lui seul.'
    },
    {
      title: 'Les humains valident les vagues, la machine refuse les mauvais envois',
      body: 'Le linter a bloqué 48 e-mails qui saluaient les gens par leur identifiant LinkedIn, 22 lignes sans base légale en Allemagne ou en Italie et 2 lignes hors cible, avant tout envoi.'
    },
    {
      title: 'Mesurer la machine et le marché séparément',
      body: 'Les moteurs ont tourné à l’heure et sont restés au vert ; la revue de septembre a montré que la contrainte venait de la réponse du marché. Le trimestre suivant a changé l’offre, pas la tuyauterie.'
    }
  ],
  reliability: [
    'Validateur Mitus : 121 contrôles ; Studio 56 sur 56 ; Health 73 ; suite italienne 77 plus 40 tests de linter',
    'GTM OS : 524 tests sur 525 (un dépend de la date)',
    'Une étape Gmail est passée d’environ 16 000 appels d’API par exécution à un seul',
    'Chaque envoi journalisé dans une table unique avec un réconciliateur'
  ],
  results: [
    { value: '7 368', label: 'leads sur 3 produits', note: '341 e-mails vérifiés' },
    { value: '72', label: 'envois erronés bloqués avant le départ', tone: 'signal' },
    { value: '510', label: 'contacts auprès de 382 personnes', note: 'au 24 septembre' },
    { value: '358', label: 'signaux d’achat sur 313 organisations', note: '0 $ de coûts d’API' },
    { value: '4 jours', label: 'jusqu’à un appel avec un chercheur d’une université américaine', note: 'piste recherche, 4,4 % de réponses', tone: 'signal' }
  ],
  media: [
    { kind: 'image', key: 'gtm-runs', alt: 'Tableau des workflows Mitus et Studio avec horaire, nombre de nœuds et état', caption: 'Ce qui tourne sans surveillance chaque jour ouvré, extrait de la première revue de sprint.' },
    { kind: 'image', key: 'gtm-sequence', alt: 'Aperçu d’une séquence de prospection en cinq étapes : une note LinkedIn et le premier e-mail, avec plafonds et contrôles', caption: 'Chaque contact est prévisualisé tel qu’il arrive, avec son plafond et ses contrôles. Noms fictifs.' },
    { kind: 'image', key: 'gtm-exposure', alt: 'Fiche par cabinet générée à partir des données publiques CMS, avec codes facturés et montants autorisés', caption: 'Le contenu offert : une fiche par cabinet générée à partir des données publiques CMS. Nom du cabinet remplacé.' }
  ],
  next: 'Noter les réponses sur un jeu étiqueté, et laisser l’entonnoir des blocages lancer seul la prochaine expérience.'
}

const conductores: CaseStudy = {
  slug: 'conductores-unidos',
  kicker: 'Produit personnel · VTC',
  headline: 'Une plateforme de VTC conçue pour tenir une démo en direct',
  context:
    'Conductores Unidos est ma propre plateforme de VTC. Elle a commencé sous le nom de Taxini pour la Tunisie ; je l’ai adaptée pour une coopérative de chauffeurs de La Paz, au Mexique : espagnol en priorité, prix en MXN, et les chauffeurs gardent 95 % de chaque course. Trois apps, un backend, tout en temps réel.',
  role: [
    'Seul ingénieur et designer (design system Figma « RIIDE »)',
    '78 commits et 36 pull requests fusionnées',
    'Démo en direct devant la coopérative'
  ],
  constraints: [
    'Deux chauffeurs ne doivent jamais accepter la même course',
    'Données mobiles instables dans la rue',
    'Espagnol en priorité, avec bascule en anglais à la volée',
    'Peu coûteux à faire tourner : Railway, Vercel, Supabase'
  ],
  diagram: {
    title: 'Cycle de vie d’une course',
    caption: 'Les écritures vont d’abord dans Postgres ; le temps réel est la voie rapide, le polling le filet de sécurité.',
    width: 1000,
    height: 380,
    nodes: [
      { id: 'rider', label: 'App passager', sub: 'Vue 3 · Mapbox', x: 110, y: 60 },
      { id: 'driver', label: 'App chauffeur', sub: 'position en direct', x: 110, y: 190 },
      { id: 'admin', label: 'Panneau admin', sub: 'valider · bannir', x: 110, y: 320 },
      { id: 'api', label: 'FastAPI', sub: 'SQLModel · 17 migrations', x: 420, y: 190, tone: 'ember' },
      { id: 'db', label: 'Postgres', sub: 'SELECT … FOR UPDATE', x: 680, y: 100 },
      { id: 'rt', label: 'Supabase Realtime', sub: 'repli en polling', x: 900, y: 100, tone: 'signal' },
      { id: 'auth', label: 'OTP + JWT', sub: 'cookies HttpOnly', x: 680, y: 290 },
      { id: 'map', label: 'Mapbox GL', sub: 'repères chauffeurs', x: 900, y: 290 }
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
      title: 'Attribution sans conflit',
      body: 'Accepter une course verrouille la ligne (SELECT … FOR UPDATE), et un contrôle côté serveur de la prise en charge bloque les états impossibles.'
    },
    {
      title: 'Notifications durables d’abord',
      body: 'Chaque événement est d’abord écrit dans Postgres, poussé via Supabase Realtime, puis récupéré par polling en secours quand une socket tombe.'
    },
    {
      title: 'Sécurité',
      body: 'Codes à usage unique, JWT dans des cookies HttpOnly, middleware de clé d’API et un panneau admin pour valider, verrouiller ou bannir des chauffeurs.'
    },
    {
      title: 'Interface bilingue',
      body: 'Vue 3, Pinia et Tailwind avec environ 300 chaînes par langue et une bascule ES/EN à la volée ; Mapbox GL pour les cartes.'
    }
  ],
  decisions: [
    {
      title: 'La journée de préparation à 27 PR',
      body: 'Le jour de la préparation de la démo, j’ai livré 27 pull requests : corrections de synchronisation d’état en temps réel, déconnexion des sessions expirées, finalisation de course idempotente, et mises à jour de position passées de 4 allers-retours à 2. Les leçons sont devenues un guide de débogage en 11 patterns.'
    },
    {
      title: 'Échouer vite quand la base est indisponible',
      body: 'L’API répond 503 immédiatement. Une erreur claire vaut mieux qu’un spinner de 30 secondes sur le téléphone d’un chauffeur.'
    },
    {
      title: 'Terminer une course peut s’exécuter deux fois',
      body: 'Sur un mauvais réseau, ça arrivera. La finalisation est idempotente, donc le second appel est sans effet.'
    }
  ],
  reliability: [
    '241 fonctions de test réparties sur 27 fichiers',
    '11 patterns de débogage documentés à partir de vraies pannes',
    'Déconnexion des sessions expirées (« 401 zombie ») gérée'
  ],
  results: [
    { value: '36', label: 'pull requests fusionnées' },
    { value: '241', label: 'tests automatisés' },
    { value: '95 %', label: 'de chaque course pour le chauffeur', tone: 'signal' },
    { compare: { before: 4, after: 2 }, value: '4 → 2', label: 'allers-retours par mise à jour de position', tone: 'signal' },
    { value: '~300', label: 'chaînes par langue' }
  ],
  media: [
    {
      kind: 'video',
      src: '/media/conductores-demo.mp4',
      poster: 'cu-clean',
      caption: 'Apps passager et chauffeur côte à côte pendant une course (interface en espagnol).'
    },
    { kind: 'image', key: 'cu-map', alt: 'Écran carte de l’app passager demandant la destination', caption: 'App passager, version Taxini d’origine.' },
    { kind: 'image', key: 'cu-arch', alt: 'Schéma d’architecture de la plateforme Taxini', caption: 'Le schéma d’architecture d’origine.' }
  ],
  next: 'Règles de reversement et tarification dynamique définies par la coopérative elle-même, depuis le panneau admin.'
}

const tooling: CaseStudy = {
  slug: 'agent-tooling-mcp',
  kicker: 'Outillage IA',
  headline: 'Des agents IA pour toute une équipe, avec des garde-fous',
  context:
    'À la mi-2026, chacun chez eSteps utilisait Claude Code à sa manière, sans skills partagés et sans plafond sur les dépenses d’API payantes. J’ai construit une boîte à outils qui a fait des bons workflows la norme et rendu impossibles les erreurs coûteuses, puis des serveurs MCP qui connectent Claude aux outils que l’équipe utilise déjà au quotidien.',
  role: ['Conception et développement de la boîte à outils et des deux serveurs MCP', 'Formation de l’équipe et présentation interne de la boîte à outils'],
  constraints: [
    'Des API d’enrichissement payantes, facturées à l’appel',
    'Des non-ingénieurs qui lancent des agents',
    'Les secrets ne doivent jamais atteindre le modèle',
    'Installation en une seule commande'
  ],
  diagram: {
    title: 'Du prompt à l’outil',
    caption: 'Le routeur choisit la chaîne de skills ; ce sont les hooks, pas les prompts, qui imposent les limites.',
    width: 1000,
    height: 360,
    nodes: [
      { id: 'prompt', label: 'Prompt', sub: 'n’importe quel collègue', x: 100, y: 80 },
      { id: 'router', label: 'Routeur de skills', sub: 'choisit la chaîne', x: 300, y: 80 },
      { id: 'skills', label: '49 skills', sub: 'prospection · QA · recherche', x: 500, y: 80, tone: 'ember' },
      { id: 'guard', label: 'Plafond de dépenses', sub: 'hook pré-outil', x: 700, y: 80, tone: 'signal' },
      { id: 'apis', label: 'API payantes', sub: 'plafonnées par session', x: 900, y: 80 },
      { id: 'mcp', label: 'Serveurs MCP', sub: 'distants + locaux', x: 500, y: 270 },
      { id: 'discord', label: 'discord-mcp', sub: 'Workers · OAuth', x: 700, y: 270 },
      { id: 'tasks', label: 'sp-tasks-mcp', sub: 'tâches P1–P3', x: 900, y: 270 }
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
      title: 'Installateur et routeur de skills',
      body: 'Une commande installe la boîte à outils. Un routeur lit chaque prompt et charge la chaîne de skills correspondante : personne n’a à retenir 49 noms.'
    },
    { title: '49 skills', body: 'Prospection, constitution de listes, enrichissement, relecture des textes avec un pare-feu d’allégations, rapports et workflows de recherche.' },
    { title: 'Plafond de dépenses', body: 'Un hook pré-outil, testé, qui plafonne les dépenses sur les API payantes, pour qu’une boucle d’agent ne puisse pas épuiser les crédits.' },
    {
      title: 'discord-mcp',
      body: 'Un serveur MCP distant sur Cloudflare Workers : connexion via Discord, une liste d’autorisation revérifiée à chaque appel d’outil, et quatre outils : lister, lire, rechercher, envoyer.'
    },
    { title: 'sp-tasks-mcp', body: 'Permet à Claude d’ajouter et de gérer des tâches avec une catégorie et une priorité P1–P3, via l’API REST locale de l’app.' }
  ],
  decisions: [
    { title: 'Des garde-fous dans les hooks, pas dans les prompts', body: 'Un modèle peut ignorer une instruction. Il ne peut pas ignorer un hook qui bloque l’appel.' },
    {
      title: 'Vérifier les droits à chaque appel',
      body: 'La liste d’autorisation Discord est vérifiée à chaque appel d’outil, pas une seule fois à la connexion : révoquer un accès prend effet immédiatement.'
    }
  ],
  reliability: ['Tests sur le hook de plafond de dépenses', 'Liste d’autorisation appliquée côté serveur', 'Secrets conservés dans les secrets de la plateforme, hors des dépôts et des sorties d’outils'],
  results: [
    { value: '49', label: 'skills livrés à l’équipe' },
    { value: '1', label: 'commande pour installer', tone: 'signal' },
    { value: '4', label: 'outils Discord pour Claude', note: 'lister · lire · rechercher · envoyer' }
  ],
  media: [{ kind: 'image', key: 'tooling-cover', alt: 'Diapositive de titre affichant « Claude: the unfair advantage »', caption: 'Présentation interne de la boîte à outils.' }],
  next: 'Publier en open source les skills généralistes et discord-mcp une fois le contenu interne retiré.'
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
