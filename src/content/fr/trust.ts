import type { Client, TrustContent } from '../types'
import { LINKS } from '../links'

export const trust: TrustContent = {
  title: 'Ce sur quoi vous pouvez compter',
  intro: 'Des engagements écrits, et des liens pour vérifier vous-même chaque affirmation de cette page.',
  items: [
    { id: 'price', icon: 'price', title: 'Un prix fixe, convenu avant de commencer', body: 'Un périmètre écrit après un appel gratuit de 30 minutes : critère de succès, inclus et exclu, délais. Paiement par jalons, pas de compteur horaire.' },
    { id: 'demo', icon: 'demo', title: 'Une démo fonctionnelle chaque semaine', body: 'Vous voyez le logiciel sur un lien de préproduction chaque semaine, pas des rapports d’avancement.' },
    { id: 'ownership', icon: 'key', title: 'Tout vous appartient', body: 'Dépôts, cloud, n8n, clés d’API, prompts et documentation vivent sur vos comptes, ou y sont transférés à la livraison.' },
    { id: 'hardening', icon: 'security', title: 'Testé et sécurisé avant le lancement', body: 'Tests des cas d’échec, revue de sécurité, supervision et alertes avant l’arrivée des vrais utilisateurs.' },
    { id: 'handover', icon: 'doc', title: 'Une passation que votre équipe peut reprendre', body: 'Runbooks, documentation et vidéo de présentation, pour que rien ne dépende de ma présence.' },
    { id: 'reply', icon: 'clock', title: 'Une réponse sous un jour ouvré', body: 'Monastir, UTC+1 : plein recouvrement avec l’Europe, l’essentiel de la journée avec le Golfe.' },
    { id: 'releases', icon: 'devops', title: 'Des mises en production avec un responsable', body: 'Chez Mitus AI, rien n’arrive en production sans ma validation : 81 notes de version et des rollbacks testés.' },
    { id: 'alerts', icon: 'bell', title: 'Le silence est une panne', body: 'Les pipelines alertent quand les données n’arrivent plus, pas seulement en cas d’erreur. Leçon d’une panne silencieuse de cinq mois que j’ai réparée.' },
    { id: 'security', icon: 'security', title: 'La sécurité, une routine', body: 'Failles RLS et CSRF corrigées chez Mitus AI ; 3 failles corrigées et 4 secrets renouvelés chez eSteps.' },
    { id: 'handbook', icon: 'doc', title: 'Écrit, pas dans ma tête', body: 'J’ai rédigé le guide d’ingénierie d’eSteps et je garde les décisions d’architecture à côté du code.' },
    { id: 'reviews', icon: 'review', title: 'Code relu, petites pull requests', body: '451 pull requests fusionnées sur 467 dans les dépôts eSteps ; 374 pull requests fusionnées chez Mitus AI depuis mai 2026.' },
    { id: 'tests', icon: 'check', title: 'Tests au vert avant chaque déploiement', body: '1 325 tests sur 1 325 au vert au déploiement de la plateforme eSteps ; 241 tests sur Conductores Unidos.' },
    { id: 'mentoring', icon: 'people', title: 'Je fais grandir l’équipe', body: 'Encadrement d’un stagiaire, recrutement des stagiaires et une boîte à outils de 49 skills pour toute l’équipe.' }
  ],
  verifyTitle: 'Vérifiez par vous-même',
  verify: [
    { label: 'Mitus AI, produit en ligne', meta: 'mitus.ai', href: 'https://mitus.ai' },
    { label: 'Démos Mitus AI sur YouTube', meta: 'youtube / @MitusAi-c7v', href: LINKS.mitusYoutube },
    { label: 'Conductores Unidos, démo en ligne', meta: 'taxini-app.vercel.app', href: 'https://taxini-app.vercel.app' },
    { label: 'Application VTC, code public', meta: 'github / taxini-app-public', href: 'https://github.com/alaaotay8/taxini-app-public' },
    { label: 'Tableau de bord IA ops, code source', meta: 'github / eSteps-Operations-dashboard', href: 'https://github.com/alaaotay-estepshealth/eSteps-Operations-dashboard' },
    { label: 'Site eSteps Studio', meta: 'esteps.studio', href: 'https://esteps.studio' },
    { label: 'Profil LinkedIn', meta: 'linkedin / alaa-otay8', href: LINKS.linkedin },
    { label: 'GitHub', meta: 'github / alaaotay8', href: LINKS.github }
  ],
  verifyNote: 'Vous voulez voir comment je code ? Je vous présente mes propres dépôts ou je fais une session technique en direct.'
}

export const clients: Client[] = [
  { name: 'Mitus AI', place: 'IA sport et rééducation' },
  { name: 'eSteps Health', place: 'Dispositifs médicaux connectés' },
  { name: 'Novalize', place: 'Suisse' },
  { name: '5DS', place: 'France' },
  { name: 'Installateur solaire', place: 'États-Unis' },
  { name: 'Laboratoire hospitalier', place: 'Qatar' },
  { name: 'Agence d’études à l’étranger', place: 'Italie' }
]
