import type { ProfileCopy, ProfileId } from '../types'
import { LINKS, bookingHref, mailto } from '../links'

export const profiles: Record<ProfileId, ProfileCopy> = {
  default: {
    name: 'Tous',
    hint: 'Vue d’ensemble',
    eyebrow: 'Ingénieur full-stack & IA · CTO chez Mitus AI',
    headline: 'Un seul ingénieur, du premier schéma à la production.',
    accent: 'à la production.',
    lede: 'Je conçois, développe et exploite des logiciels de bout en bout : interfaces produit, API, pipelines de données, agents IA, vision par ordinateur, automatisation n8n, sécurité et déploiements. En 2026, j’ai dirigé l’ingénierie chez Mitus AI et validé chaque mise en production.',
    ctas: [
      { label: 'Voir les projets', href: '#work', kind: 'primary' },
      { label: 'Télécharger le CV', href: LINKS.cv.fr, kind: 'ghost', download: true }
    ],
    note: 'Freelance à partir de 1 200 € · Postes à temps plein · Réponse sous un jour ouvré',
    workTitle: 'Projets choisis',
    workIntro:
      'Six systèmes que j’ai conçus, développés et exploités en production. Les chiffres viennent des notes de version, des rapports de tests et d’un essai de 4 semaines en production.',
    servicesTitle: 'Travailler avec moi',
    servicesIntro: 'Missions freelance, CTO à temps partagé, ou ingénieur fondateur à temps plein.',
    contactTitle: 'Un projet à construire ?',
    contactIntro: 'Quelques lignes suffisent. Je réponds sous un jour ouvré.',
    seoTitle: 'Alaa Otay · Ingénieur full-stack & IA, CTO chez Mitus AI',
    seoDescription:
      'Ingénieur full-stack et IA qui mène les produits de l’architecture à la production : frontend, backend, agents IA, vision par ordinateur, automatisation n8n, sécurité et DevOps. CTO chez Mitus AI.'
  },
  freelance: {
    name: 'Client',
    hint: 'Vous avez un projet à réaliser',
    eyebrow: 'Freelance · de l’architecture au déploiement',
    headline: 'Vous apportez le problème. Je livre tout le système.',
    accent: 'tout le système.',
    lede: 'Un seul ingénieur pour tout le projet : cadrage, conception, frontend, backend, agents IA, automatisations n8n, sécurité et déploiement. Périmètre fixe, une démo chaque semaine, et à la livraison, chaque compte, chaque workflow et chaque ligne de code vous appartiennent.',
    ctas: [
      { label: 'Commencer par un appel gratuit', href: bookingHref(), kind: 'primary' },
      { label: 'Voir les offres', href: '#services', kind: 'ghost' }
    ],
    note: 'Prix fixe à partir de 1 200 € · 1 à 6 semaines · Tout vous appartient à la livraison',
    workTitle: 'Des systèmes construits pour des équipes comme la vôtre',
    workIntro:
      'Automatisation, IA et full-stack, avec des résultats mesurés. Les noms des clients restent confidentiels ; les chiffres sont réels.',
    servicesTitle: 'Offres',
    servicesIntro:
      'Périmètre fixe, délai fixe. Chaque offre se termine par la documentation, une démonstration vidéo enregistrée et un transfert complet : tout vous appartient.',
    contactTitle: 'Dites-moi ce qui vous ralentit.',
    contactIntro:
      'Décrivez le processus ou le produit en quelques lignes. Je réponds sous un jour ouvré avec mes questions ou un premier périmètre.',
    seoTitle: 'Alaa Otay · Ingénieur freelance full-stack, IA et automatisation',
    seoDescription:
      'Un seul ingénieur pour tout le projet : automatisations n8n, agents IA et chatbots, MVP, sauvetage de production et GTM engineering. Périmètre fixe, démos hebdomadaires, propriété totale.'
  },
  startups: {
    name: 'Startup',
    hint: 'Il vous faut un responsable technique',
    eyebrow: 'Ingénieur fondateur · CTO à temps partagé',
    headline: 'Je prends en charge le produit, du commit à la production.',
    accent: 'du commit à la production.',
    lede: 'Chez Mitus AI, je dirige l’ingénierie et je valide chaque mise en production : 1 745 commits et 387 pull requests en douze mois, un moteur de vision par ordinateur sur GPU, un assistant vocal basé sur Claude et un pipeline de rééducation livré aux cliniques. Je peux faire la même chose pour votre produit, et construire l’automatisation go-to-market autour.',
    ctas: [
      { label: 'Parler d’un poste', href: mailto('Poste fondateur / CTO'), kind: 'primary' },
      { label: 'Voir ce que j’ai livré', href: '#work', kind: 'ghost' }
    ],
    note: 'Ingénieur fondateur, CTO à temps partagé ou sprint MVP au forfait · À distance, UTC+1',
    workTitle: 'Livré et en production',
    workIntro: 'Des produits que j’ai menés de zéro à la production, et comment je les ai gardés en service.',
    servicesTitle: 'Travailler ensemble',
    servicesIntro: 'Ingénieur fondateur à temps plein, CTO à temps partagé, sprint MVP ou GTM engineering.',
    contactTitle: 'Vous construisez quelque chose de difficile ?',
    contactIntro: 'Envoyez le deck ou quelques lignes sur le produit. Je réponds à chaque message de fondateur.',
    seoTitle: 'Alaa Otay · Ingénieur fondateur et CTO à temps partagé',
    seoDescription:
      'CTO chez Mitus AI : 1 745 commits et 387 PR en un an, vision par ordinateur sur GPU, assistant Claude, responsabilité des mises en production. Disponible comme ingénieur fondateur ou CTO à temps partagé.'
  },
  hire: {
    name: 'Entreprise',
    hint: 'Vous recrutez',
    eyebrow: 'Ingénieur full-stack & IA · Tunisie, UTC+1 · à distance ou relocalisation',
    headline: 'Des systèmes en production, des résultats mesurés, tout est vérifiable.',
    accent: 'tout est vérifiable.',
    lede: 'Diplôme d’ingénieur en génie logiciel (ISIMM, 2026). CTO chez Mitus AI, auparavant tech lead de la plateforme de semelles connectées eSteps. Je suis responsable de l’architecture, de la livraison, des revues de sécurité et des mises en production de produits utilisés par des cliniques et des clubs sportifs.',
    ctas: [
      { label: 'Télécharger le CV', href: LINKS.cv.fr, kind: 'primary', download: true },
      { label: 'Lire les études de cas', href: '#work', kind: 'ghost' }
    ],
    note: 'Diplôme d’ingénieur en génie logiciel, 2026 · À distance (horaires UE ou Golfe) ou relocalisation',
    workTitle: 'Études de cas',
    workIntro:
      'Chacune détaille mon rôle, les contraintes, l’architecture, les compromis et les résultats mesurés face à une référence.',
    servicesTitle: 'Les postes qui me correspondent',
    servicesIntro: 'À distance, aux horaires européens ou du Golfe, ou avec relocalisation.',
    contactTitle: 'Vous recrutez pour un poste ?',
    contactIntro:
      'L’e-mail reste le plus simple. CV en PDF ou en page sur ce site ; présentation du code de mes propres dépôts sur demande.',
    seoTitle: 'Alaa Otay · Ingénieur full-stack & IA (CV, études de cas)',
    seoDescription:
      'Diplôme d’ingénieur en génie logiciel (2026), CTO chez Mitus AI, tech lead d’une plateforme médicale connectée. Études de cas avec architecture, compromis et résultats mesurés.'
  }
}
