import type { About, Education, Faq, Job, Story } from '../types'

export const about: About = {
  name: 'Alaa Otay',
  role: 'Ingénieur full-stack & IA · CTO, Mitus AI',
  location: 'Monastir, Tunisie',
  timezone: 'UTC+1',
  availability: 'Ouvert au freelance et aux postes à temps plein',
  availabilityWithoutRoles: 'Ouvert aux missions freelance et aux projets de startups',
  bio: [
    'Je construis un logiciel comme s’il était le mien : décider quoi construire, le concevoir, l’écrire, le livrer, le surveiller en production et le réparer quand il casse.',
    'En 2026, cela voulait dire diriger l’ingénierie chez Mitus AI, être tech lead d’une plateforme médicale connectée et faire tourner 140 automatisations pour une entreprise de health-tech, tout en terminant un diplôme d’ingénieur en génie logiciel avec un projet de fin d’études mesuré en production.'
  ],
  portraitAlt: 'Portrait d’Alaa Otay',
  intro: 'Vous travaillez directement avec moi, du premier appel à la livraison. Pas de chef de projet intermédiaire, pas de sous-traitance à des juniors.',
  facts: [
    { value: 'CTO', label: 'chez Mitus AI depuis 2026' },
    { value: '7', label: 'pays pour lesquels j’ai livré' },
    { value: '3', label: 'langues de travail : arabe, français, anglais' },
    { value: '2026', label: 'diplôme d’ingénieur en génie logiciel, ISIMM' }
  ],
  languages: [
    { name: 'Arabe', level: 'Langue maternelle' },
    { name: 'Anglais', level: 'Courant' },
    { name: 'Français', level: 'Courant' }
  ],
  certifications: [
    { title: 'Parcours IA générative', issuer: 'Google Cloud', date: '2025-02' },
    { title: 'Vue.js', issuer: 'Autoformation', date: '2024-09' },
    { title: 'Laravel', issuer: 'Brightcoding', date: '2024-01' }
  ]
}

export const story: Story = {
  kicker: 'Récit de production',
  title: 'Le pipeline de données mort depuis cinq mois',
  lede: 'En juin 2026, seul sur le sujet, j’ai découvert que le collecteur de données capteurs d’eSteps s’était arrêté des mois plus tôt, sans la moindre alerte. Les semelles continuaient d’enregistrer. Le cloud avait cessé d’écouter.',
  timeline: [
    { at: 'Détecter', text: 'J’ai repéré l’écart entre ce que les téléphones enregistraient et ce que le cloud stockait.' },
    { at: 'Tracer', text: 'J’ai suivi la panne à travers le broker MQTT, le collecteur Python et Parse.' },
    { at: 'Corriger', text: '11 pull requests sur 6 dépôts : collecteur, ingestion relançable sans risque, alertes.' },
    { at: 'Sécuriser', text: 'J’ai fermé 3 failles de sécurité et renouvelé 4 identifiants trouvés en chemin.' },
    { at: 'Récupérer', text: 'J’ai rattrapé 156 comptes avec un script de migration encadré : exécution à blanc, lots, journal d’audit.' }
  ],
  results: [
    { value: '11', label: 'pull requests sur 6 dépôts' },
    { value: '156', label: 'comptes rattrapés' },
    { value: '0', label: 'perte de données', tone: 'signal' }
  ],
  lesson: 'Depuis, chaque pipeline que je construis alerte quand les données cessent d’arriver, pas seulement quand quelque chose plante.'
}

export const experience: Job[] = [
  {
    company: 'Mitus AI',
    place: 'À distance',
    role: 'CTO',
    start: '2026-05',
    end: null,
    summary: 'Responsable de l’ingénierie et des mises en production d’une plateforme de vision par ordinateur pour le sport et la rééducation, utilisée par des clubs et des cabinets de kinésithérapie.',
    highlights: [
      'Mise en production de Rehab « Record once », de l’assistant vocal Ask MITUS basé sur Claude et d’un moteur de vision par ordinateur sur GPU',
      'Scans joueurs 115× plus rapides (61,6 min → 32 s) ; JavaScript au premier chargement −36 %',
      '1 750 commits et 374 pull requests fusionnées depuis mai 2026 ; aucune mise en production sans ma validation',
      'Failles RLS et CSRF corrigées ; rollbacks testés et secrets renouvelés',
      'Encadrement d’un stagiaire et pilotage du recrutement des stagiaires'
    ],
    stack: ['TypeScript', 'React 19', 'Node', 'Postgres', 'FastAPI', 'PyTorch', 'YOLOv11', 'Azure', 'Claude API'],
    projects: ['mitus-ai']
  },
  {
    company: 'eSteps Health',
    place: 'À distance',
    role: 'Tech lead, plateforme de soins eSteps',
    start: '2026-06',
    end: null,
    summary: 'Tech lead d’une plateforme d’analyse de la marche par semelles connectées pour les cliniciens (backend, tableau de bord médecin, versions mobiles, pipeline de données), ainsi que de l’automatisation et des outils IA de l’entreprise.',
    highlights: [
      '1 325 tests sur 1 325 au vert au déploiement ; versions mobiles 1.0.47 → 1.0.61 ; rédaction du guide d’ingénierie',
      'Remise en route d’un pipeline de données capteurs silencieux depuis cinq mois : 11 pull requests dans 6 dépôts, 156 comptes rattrapés, 0 donnée perdue',
      '140 workflows n8n sur 17 systèmes : prospection avec classement IA des réponses, chatbot RAG sur le web et WhatsApp, recrutement et alertes ops',
      'Une boîte à outils Claude Code de 49 skills avec garde-fou de dépenses, et des serveurs MCP pour Discord et le gestionnaire de tâches',
      'Refonte d’esteps.studio en 5 langues et migration du site produit vers un thème Shopify',
      '451 pull requests fusionnées sur 467 dans les dépôts eSteps ; 3 failles corrigées, 4 secrets renouvelés'
    ],
    stack: ['Parse Server', 'Vue 3', 'React Native', 'Python', 'MQTT', 'InfluxDB', 'AWS', 'n8n', 'Claude Code'],
    projects: ['esteps-care-platform', 'automation-gtm-engines', 'agent-tooling-mcp', 'esteps-websites']
  },
  {
    company: 'Freelance et projets clients',
    place: 'À distance',
    role: 'Ingénieur full-stack et automatisation',
    start: '2025-09',
    end: null,
    summary: 'Automatisations, IA et applications full-stack pour des clients aux États-Unis, en Italie et au Qatar, plus mon propre produit de VTC.',
    highlights: [
      'Agent commercial e-mail et SMS pour un installateur solaire américain : 6 workflows n8n, 71 nœuds, règles CAN-SPAM et TCPA intégrées',
      'Système de prospection pour une agence marketing : 5 workflows, 124 nœuds, gestion des réponses, WhatsApp via Twilio et RAG',
      'Agent de partenariats de marque pour une créatrice de contenu : 5 workflows, 83 nœuds, 181 marques chargées',
      'Tableau de bord opérateur pour une medtech italienne : Vue 3, mises à jour en direct, italien et anglais, rapports PDF, Django REST, 61 tests',
      'Tabaq, prototype de suivi nutritionnel par photo pour un laboratoire hospitalier au Qatar : 8 156 aliments, arabe de droite à gauche',
      'Conductores Unidos, ma propre plateforme de VTC : 36 pull requests, 241 tests, démo en ligne'
    ],
    stack: ['n8n', 'Supabase', 'Twilio', 'Vue 3', 'Django REST', 'FastAPI', 'Next.js', 'Vision LLM'],
    projects: ['conductores-unidos', 'solar-outbound', 'tabaq', 'la-visione']
  },
  {
    company: 'eSteps Health',
    place: 'Monastir · à distance',
    role: 'Ingénieur logiciel, projet de fin d’études (ES-OPS-09)',
    start: '2026-02',
    end: '2026-07',
    summary: 'Conception et développement d’un plan de contrôle des opérations IA pour cinq pipelines n8n, mesuré lors d’un essai de 4 semaines en production.',
    highlights: [
      'Traitement des leads −52 %, revue des logs −76 %, réponse aux incidents critiques 4–8 h → 47 min',
      '14 h de temps ops gagné par semaine ; 1 042 appels IA pour 0,24 $',
      '847 callbacks en production, 0 doublon ; 9 des 10 risques OWASP API testés'
    ],
    stack: ['FastAPI', 'PostgreSQL', 'pgvector', 'n8n', 'Gemini', 'Vue 3', 'Docker'],
    projects: ['ai-ops-control-plane']
  },
  {
    company: 'Novalize (Nexilan Agency)',
    place: 'Suisse · à distance',
    role: 'Stagiaire ingénieur backend',
    start: '2025-07',
    end: '2025-09',
    summary: 'Fonctionnalités backend pour les applications clientes d’une agence digitale suisse.',
    highlights: [
      'Services FastAPI avec Supabase (Postgres, Auth, Storage)',
      'Recherche de chauffeurs à proximité, suivi de position par WebSocket et notifications chauffeurs pour le backend d’une app de VTC'
    ],
    stack: ['FastAPI', 'Supabase', 'WebSockets']
  },
  {
    company: '5DS',
    place: 'France · à distance',
    role: 'Stagiaire ingénieur backend',
    start: '2025-06',
    end: '2025-08',
    summary: 'Microservices backend pour ComptaHub, un SaaS de comptabilité.',
    highlights: [
      'Service d’authentification avec JWT, OAuth2 (Google, LinkedIn) et RBAC',
      'Tableaux de bord temps réel sur PostgreSQL LISTEN/NOTIFY ; export Excel asynchrone avec progression en direct',
      'Docker, GitLab CI, SonarQube et contrôles OWASP au sein d’une équipe Agile Scrum'
    ],
    stack: ['FastAPI', 'PostgreSQL', 'Docker', 'GitLab CI']
  },
  {
    company: 'Yes2Dev',
    place: 'Médenine, Tunisie',
    role: 'Stagiaire développeur web',
    start: '2024-07',
    end: '2024-08',
    summary: 'Un système complet de gestion de restaurant.',
    highlights: ['Commandes, réservations et tableau de bord d’administration avec RBAC et analyse des ventes'],
    stack: ['Laravel', 'MySQL', 'Bootstrap']
  }
]

export const education: Education[] = [
  {
    degree: 'Diplôme d’ingénieur en génie logiciel (Bac+5, niveau master)',
    school: 'ISIMM, Université de Monastir',
    place: 'Monastir, Tunisie',
    start: '2021-09',
    end: '2026-07',
    detail: 'Projet de fin d’études ES-OPS-09, un plan de contrôle des opérations IA, soutenu en juillet 2026.'
  },
  {
    degree: 'Baccalauréat Sciences techniques',
    school: 'Lycée technique',
    place: 'Médenine, Tunisie',
    start: '2017-09',
    end: '2021-07',
    detail: 'Mention très bien, 16,65 / 20.'
  }
]

export const faq: Faq[] = [
  {
    id: 'freelanceAvailability',
    q: 'Acceptez-vous des missions freelance en parallèle de votre poste ?',
    a: 'Oui. Mon poste principal (eSteps Health et Mitus AI) est à temps plein et à distance : les projets clients avancent en soirée (UTC+1) et le week-end, soit 15 à 20 heures par semaine, un projet à la fois. Vous avez quand même une démo chaque semaine et une réponse sous un jour ouvré, et je ne réutilise jamais le code d’un employeur ou d’un client.'
  },
  {
    id: 'pricing',
    q: 'Comment fixez-vous vos tarifs ?',
    a: 'Budgets habituels : automatisation ou agent IA 800 – 2 500 €, moteur GTM 1 200 – 3 000 €, première version d’un MVP 2 500 – 6 000 €, sauvetage de production 400 – 1 500 €, CTO à temps partagé 800 – 1 500 € par mois. Après un appel gratuit de 30 minutes, vous recevez un prix fixe, payé par jalons. Petites modifications après la livraison : 35 € de l’heure.'
  },
  {
    id: 'scope',
    q: 'Une seule personne peut-elle vraiment couvrir design, frontend, backend, IA et DevOps ?',
    a: 'Pour des produits du MVP aux débuts de la croissance, oui, et c’est souvent plus rapide parce que rien ne se perd entre deux équipes. C’est exactement ce que j’ai fait sur Mitus AI, la plateforme eSteps et Conductores Unidos. Si un projet demande un spécialiste (iOS natif, identité de marque complète), je le précise dans le périmètre.'
  },
  {
    id: 'ownership',
    q: 'À qui appartiennent le code et les comptes ?',
    a: 'À vous. Tout vit dans vos comptes ou vous est transféré à la passation : dépôts, cloud, n8n, clés d’API, prompts et documentation.'
  },
  {
    id: 'stack',
    q: 'Quelle stack utilisez-vous ?',
    a: 'Python (FastAPI) ou TypeScript (Node) sur Postgres ou Supabase, Vue ou React côté front, n8n pour l’automatisation, Claude, Gemini ou OpenAI pour l’IA, Docker sur Azure, AWS ou un VPS. Si vous avez déjà une stack, je travaille dans la vôtre.'
  },
  {
    id: 'timezone',
    q: 'Où êtes-vous, et quand êtes-vous joignable ?',
    a: 'À Monastir, en Tunisie, en UTC+1 toute l’année. Appels en semaine de 18 h à 21 h (UTC+1) et le week-end. Réponse aux messages sous un jour ouvré.'
  },
  {
    id: 'nda',
    q: 'Puis-je voir le code de vos projets pour employeurs et clients ?',
    a: 'Non. Ce code reste privé, et ce site ne montre que des résultats, de l’architecture et des éléments publics. Je présente volontiers mes propres dépôts ou je fais une session technique en direct.'
  },
  {
    id: 'startupRole',
    q: 'Rejoindriez-vous une startup à temps plein ?',
    a: 'Oui, comme ingénieur fondateur ou parmi les premiers ingénieurs, si le problème est réel et que l’équipe livre. À distance ou avec mobilité internationale.'
  },
  {
    id: 'relocation',
    q: 'Êtes-vous ouvert aux postes à temps plein et à la mobilité internationale ?',
    a: 'Oui. À distance aux horaires européens ou du Golfe, ou avec mobilité internationale. Mon CV est sur ce site en PDF et en page imprimable.'
  }
]
