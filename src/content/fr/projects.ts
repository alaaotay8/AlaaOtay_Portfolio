import type { Project } from '../types'

export const projects: Project[] = [
  {
    slug: 'mitus-ai',
    title: 'Mitus AI',
    client: 'Mitus AI · eSteps Health',
    role: 'CTO · tech lead et responsable des mises en production',
    period: '2026 → auj.',
    summary:
      'Analyse sportive et de rééducation à partir d’une seule vidéo filmée au téléphone : estimation de pose, signaux de risque de blessure, plans de retour au jeu et assistant pour les cliniciens. Je dirige l’ingénierie et je suis responsable de chaque mise en production.',
    kinds: ['ai', 'cv', 'fullstack', 'devops', 'product'],
    stack: ['TypeScript', 'React 19', 'Node', 'Postgres', 'FastAPI', 'YOLOv11', 'RF-DETR', 'DBOS', 'Azure', 'Claude API'],
    metric: { value: '115×', label: 'scans joueurs plus rapides', note: '61,6 min → 32 s', tone: 'signal' },
    cover: { kind: 'image', key: 'mitus-hero', alt: 'Visuel d’accueil de Mitus AI : un coureur représenté en squelette, avec les charges articulaires superposées' },
    caseStudy: true,
    links: [
      { label: 'mitus.ai', href: 'https://mitus.ai' },
      { label: 'app.mitus.ai', href: 'https://app.mitus.ai' }
    ]
  },
  {
    slug: 'ai-ops-control-plane',
    title: 'Plan de contrôle des opérations IA',
    client: 'eSteps Health · projet de fin d’études',
    role: 'Architecte et seul ingénieur',
    period: 'févr. → juil. 2026',
    summary:
      'Un plan de contrôle FastAPI qui signe, déduplique et audite les événements de cinq pipelines n8n pilotés par Gemini, avec un tableau de bord de supervision et une file de revue humaine pour les réponses IA à faible confiance.',
    kinds: ['ai', 'automation', 'fullstack', 'security'],
    stack: ['FastAPI', 'PostgreSQL', 'pgvector', 'n8n', 'Gemini', 'Vue 3', 'Docker', 'Locust'],
    metric: { value: '−52 %', label: 'temps de traitement des leads', note: '8 → 3,8 min', tone: 'signal' },
    cover: { kind: 'image', key: 'ops-overview', alt: 'Tableau de bord de supervision montrant la santé des pipelines, l’avancement des campagnes et le fil d’activité' },
    caseStudy: true,
    links: [{ label: 'Code source (GitHub)', href: 'https://github.com/alaaotay-estepshealth/eSteps-Operations-dashboard' }]
  },
  {
    slug: 'automation-gtm-engines',
    title: 'Moteurs d’automatisation et GTM',
    client: 'eSteps Health, Mitus AI et clients d’agence',
    role: 'Architecte automatisation',
    period: 'févr. → oct. 2026',
    summary:
      '140 workflows n8n répartis sur 17 systèmes : prospection multicanale avec un classifieur IA des réponses et des contrôles de consentement, ciblage sur données publiques, chatbot RAG sur le web et WhatsApp, pipelines de recrutement et alertes ops.',
    kinds: ['automation', 'ai', 'data'],
    stack: ['n8n', 'Supabase', 'pgvector', 'Gemini', 'OpenAI', 'Claude', 'Clay', 'Attio', 'Twilio'],
    metric: { value: '0', label: 'rebond sur 128 e-mails à froid', note: '306 contrôles au vert', tone: 'signal' },
    cover: { kind: 'image', key: 'n8n-outreach', alt: 'Canevas n8n du moteur de prospection, avec ses branches de scoring et de séquençage' },
    caseStudy: true
  },
  {
    slug: 'esteps-care-platform',
    title: 'Plateforme de soins eSteps',
    client: 'eSteps Health',
    role: 'Tech lead',
    period: 'juin → sept. 2026',
    summary:
      'Analyse de la marche par semelles connectées, en production : de la semelle au téléphone en Bluetooth, MQTT vers le cloud, puis un tableau de bord pour les médecins. J’ai mené les mises en production du backend, du tableau de bord et de l’app mobile, et rédigé le manuel d’ingénierie.',
    kinds: ['fullstack', 'mobile', 'data', 'devops'],
    stack: ['Parse Server', 'Vue 3', 'React Native', 'Python', 'MQTT', 'InfluxDB', 'AWS'],
    metric: { value: '1 325', label: 'sur 1 325 tests verts au déploiement', tone: 'signal' },
    cover: { kind: 'image', key: 'esteps-insole', alt: 'Une paire de semelles connectées eSteps sur un parquet' },
    caseStudy: true,
    links: [{ label: 'estepshealth.com', href: 'https://estepshealth.com' }]
  },
  {
    slug: 'conductores-unidos',
    title: 'Conductores Unidos',
    client: 'Produit personnel · présenté à une coopérative de chauffeurs au Mexique',
    role: 'Fondateur-ingénieur',
    period: 'déc. 2025 → juil. 2026',
    summary:
      'Une plateforme de VTC en temps réel avec apps passager, chauffeur et admin. Espagnol en priorité, prix en MXN, les chauffeurs gardent 95 % de chaque course. Acceptation des courses sans conflit, positions en direct, connexion par code à usage unique.',
    kinds: ['fullstack', 'product', 'security'],
    stack: ['FastAPI', 'SQLModel', 'Supabase Realtime', 'Vue 3', 'Pinia', 'Mapbox', 'Railway', 'Vercel'],
    metric: { value: '241', label: 'tests automatisés', note: '36 pull requests fusionnées', tone: 'plain' },
    cover: { kind: 'image', key: 'cu-demo', alt: 'Apps passager et chauffeur côte à côte sur une carte sombre pendant une course' },
    caseStudy: true,
    links: [
      { label: 'Démo en ligne (Taxini)', href: 'https://taxini-app.vercel.app' },
      { label: 'Dépôt public', href: 'https://github.com/alaaotay8/taxini-app-public' }
    ]
  },
  {
    slug: 'agent-tooling-mcp',
    title: 'Outillage d’agents et serveurs MCP',
    client: 'Équipe eSteps · candidats à l’open source',
    role: 'Concepteur-développeur',
    period: 'mai → oct. 2026',
    summary:
      'Une boîte à outils Claude Code qui a permis à toute une équipe d’utiliser des agents IA en sécurité (installateur, routeur de skills, 49 skills, plafond de dépenses sur les API payantes), plus des serveurs MCP qui connectent Claude à Discord et à un gestionnaire de tâches.',
    kinds: ['ai', 'devops', 'security'],
    stack: ['Claude Code', 'MCP', 'TypeScript', 'Cloudflare Workers', 'Node'],
    metric: { value: '49', label: 'skills livrés à l’équipe', tone: 'plain' },
    cover: { kind: 'image', key: 'tooling-cover', alt: 'Diapositive de titre de la présentation interne de la boîte à outils Claude' },
    caseStudy: true
  },
  {
    slug: 'esteps-websites',
    title: 'Sites eSteps Studio et eSteps Health',
    client: 'eSteps Health',
    role: 'Design et frontend',
    period: 'juil. → sept. 2026',
    summary:
      'Refonte complète et kit de marque pour esteps.studio (React + Express, 5 langues, données structurées pour le référencement), et migration du site Astro d’eSteps Health vers un thème Shopify avec panier natif et formulaires reliés à n8n.',
    kinds: ['product', 'fullstack'],
    stack: ['React', 'Express 5', 'Astro', 'GSAP', 'Shopify Liquid', 'n8n'],
    caseStudy: false,
    links: [{ label: 'esteps.studio', href: 'https://esteps.studio' }]
  },
  {
    slug: 'comptahub',
    title: 'ComptaHub',
    client: '5DS (France) · stage',
    role: 'Ingénieur backend',
    period: 'juin → août 2025',
    summary:
      'SaaS de comptabilité en microservices : service d’authentification avec JWT et OAuth2 (Google, LinkedIn), exports Excel asynchrones avec progression en direct, et statistiques en temps réel via WebSockets, alimentées par PostgreSQL LISTEN/NOTIFY.',
    kinds: ['fullstack', 'security'],
    stack: ['FastAPI', 'PostgreSQL', 'WebSockets', 'Docker', 'GitLab CI'],
    cover: { kind: 'image', key: 'comptahub', alt: 'Page d’accueil de ComptaHub avec les formules tarifaires' },
    caseStudy: false
  },
  {
    slug: 'tabaq',
    title: 'Tabaq : saisie nutritionnelle par photo de repas',
    client: 'Laboratoire de recherche hospitalier (Qatar) · prototype',
    role: 'Ingénieur',
    period: 'août 2026',
    summary:
      'Un modèle de vision ne renvoie que les aliments et leurs grammages ; les nutriments viennent de l’USDA et de tables alimentaires régionales (8 156 aliments), et un diététicien valide chaque résultat. Développé rapidement, avec prise en charge de l’arabe de droite à gauche.',
    kinds: ['ai', 'product'],
    stack: ['Next.js', 'TypeScript', 'Vision LLM'],
    caseStudy: false
  },
  {
    slug: 'solar-outbound',
    title: 'Agent de prospection solaire',
    client: 'Installateur solaire américain',
    role: 'Ingénieur automatisation',
    period: 'mars 2026',
    summary:
      'Six workflows n8n (71 nœuds) : import et segmentation des leads, séquences de nurturing, agent commercial par e-mail, agent SMS sur Twilio, récapitulatif quotidien et gestionnaire d’erreurs, avec les règles CAN-SPAM et TCPA intégrées.',
    kinds: ['automation', 'ai'],
    stack: ['n8n', 'Supabase', 'Twilio', 'SendGrid', 'LLM router'],
    caseStudy: false
  },
  {
    slug: 'la-visione',
    title: 'La Visione : site d’une agence d’études à l’étranger',
    client: 'Agence italienne d’études à l’étranger · freelance',
    role: 'Cahier des charges, design et développement',
    period: 'sept. 2025',
    summary:
      'Un cahier des charges en 23 sections, des diagrammes UML et de workflows, un jeu de logos et un site vitrine responsive pour une agence d’études à l’étranger.',
    kinds: ['product', 'fullstack'],
    stack: ['UML', 'HTML', 'CSS', 'Vite'],
    caseStudy: false
  },
  {
    slug: 'career-profile-generator',
    title: 'Career Profile Generator',
    client: 'ISIMM Coding Night',
    role: 'Projet solo',
    period: 'avr. 2025',
    summary:
      'Extrait des données structurées de CV avec l’OCR Tesseract (repli sur Hugging Face) et un LLM contraint par JSON Schema, avec validation et nouvelles tentatives.',
    kinds: ['ai'],
    stack: ['FastAPI', 'Tesseract', 'OpenAI', 'JSON Schema'],
    cover: { kind: 'image', key: 'legacy-career_profile_generator', alt: 'Écran d’import de Career Profile Generator' },
    caseStudy: false,
    links: [
      { label: 'En ligne', href: 'https://cv-insight-extractor.onrender.com' },
      { label: 'Code source', href: 'https://github.com/alaaotay8/cv-insight-extractor' }
    ]
  },
  {
    slug: 'student-performance',
    title: 'Student Performance Predictor',
    client: 'Projet ML personnel',
    role: 'Projet solo',
    period: '2025',
    summary:
      'Prédit les résultats scolaires avec des modèles d’ensemble (Random Forest, XGBoost) et SMOTE contre le déséquilibre des classes, servi par FastAPI derrière un formulaire interactif.',
    kinds: ['ai', 'data'],
    stack: ['scikit-learn', 'XGBoost', 'FastAPI'],
    cover: { kind: 'image', key: 'legacy-student_performance_predictor', alt: 'Formulaire de prédiction des résultats étudiants avec des curseurs' },
    caseStudy: false,
    links: [
      { label: 'En ligne', href: 'https://student-performance-predictor-ai-live.onrender.com' },
      { label: 'Code source', href: 'https://github.com/alaaotay8/student-performance-ai' }
    ]
  },
  {
    slug: 'restaurant-management',
    title: 'Système de gestion de restaurant',
    client: 'Yes2Dev · stage',
    role: 'Full-stack',
    period: 'juil. → août 2024',
    summary: 'Commandes, réservations et tableau de bord d’administration avec contrôle d’accès par rôle et analyse des ventes.',
    kinds: ['fullstack'],
    stack: ['Laravel', 'MySQL', 'Bootstrap'],
    cover: { kind: 'image', key: 'legacy-restaurant_management', alt: 'Tableau de bord d’administration du restaurant' },
    caseStudy: false,
    links: [{ label: 'Code source', href: 'https://github.com/alaaotay8/restaurant-management-system' }]
  }
]
