import type { ProfileCopy, ProfileId } from '../types'
import { LINKS, bookingHref, mailto } from '../links'

export const profiles: Record<ProfileId, ProfileCopy> = {
  default: {
    name: 'Everyone',
    hint: 'The full picture',
    eyebrow: 'Full-stack & AI engineer · CTO at Mitus AI',
    headline: 'One engineer, from the first diagram to production.',
    accent: 'to production.',
    lede: 'I design, build and run software end to end: product UI, APIs, data pipelines, AI agents, computer vision, n8n automation, security and deploys. In 2026 I led engineering at Mitus AI and signed off every release.',
    ctas: [
      { label: 'See the work', href: '#work', kind: 'primary' },
      { label: 'Download CV', href: LINKS.cv.en, kind: 'ghost', download: true }
    ],
    note: 'Freelance projects · Full-time roles · Reply within one working day',
    workTitle: 'Selected work',
    workIntro:
      'Six systems I designed, built and ran in production. Numbers come from release notes, test reports and a 4-week production trial.',
    servicesTitle: 'Ways to work with me',
    servicesIntro: 'Freelance builds, a fractional CTO, or a full-time founding engineer.',
    contactTitle: 'Have something to build?',
    contactIntro: 'A few lines are enough. I reply within one working day.',
    seoTitle: 'Alaa Otay · Full-stack & AI engineer, CTO at Mitus AI',
    seoDescription:
      'Full-stack and AI engineer who takes products from architecture to production: frontend, backend, AI agents, computer vision, n8n automation, security and DevOps. CTO at Mitus AI.',
    withoutRoles: {
      note: 'Freelance projects · Startup partnerships · Reply within one working day',
      servicesIntro: 'Freelance builds, a product built in phases, or a fractional CTO.'
    }
  },
  freelance: {
    name: 'Client',
    hint: 'You need something built',
    eyebrow: 'Freelance · architecture to deploy',
    headline: 'You bring the problem. I ship the whole system.',
    accent: 'the whole system.',
    lede: 'One engineer for the full build: scoping, design, frontend, backend, AI agents, n8n automations, security and deployment. Fixed scope, a demo every week, and you own every account, workflow and line of code at handover.',
    ctas: [
      { label: 'Start with a free call', href: bookingHref(), kind: 'primary' },
      { label: 'See packages', href: '#services', kind: 'ghost' }
    ],
    note: 'Fixed price agreed upfront · 1 week to several months · You own everything at handover',
    workTitle: 'Systems I have built for teams like yours',
    workIntro:
      'Automation, AI and full-stack builds with measured results. Client names stay private; the numbers are real.',
    servicesTitle: 'Packages',
    servicesIntro:
      'Fixed scope, fixed timeline. Every package ends with docs, a recorded walkthrough and full ownership on your side.',
    contactTitle: 'Tell me what is slowing you down.',
    contactIntro:
      'Describe the process or product in a few lines. I reply within one working day with questions or a first scope.',
    seoTitle: 'Alaa Otay · Freelance full-stack, AI & automation engineer',
    seoDescription:
      'Hire one engineer for the whole build: n8n automations, AI agents and chatbots, MVPs, production rescue and GTM engineering. Fixed scope, weekly demos, full ownership.'
  },
  startups: {
    name: 'Startup',
    hint: 'You need an owner',
    eyebrow: 'Founding engineer · fractional CTO',
    headline: 'I own the product from commit to production.',
    accent: 'commit to production.',
    lede: 'At Mitus AI I lead engineering and sign off every production release: 1,750 commits and 374 merged pull requests since May 2026, a GPU computer-vision engine and a Claude voice assistant shipped to clinics. I can do the same for your product.',
    ctas: [
      { label: 'Talk about a role', href: mailto('Founding / CTO role'), kind: 'primary' },
      { label: 'See what I shipped', href: '#work', kind: 'ghost' }
    ],
    note: 'Founding engineer, fractional CTO or a fixed MVP sprint · Remote, UTC+1',
    workTitle: 'Shipped and running',
    workIntro: 'Products I took from zero to production, and how I kept them up.',
    servicesTitle: 'Ways to work together',
    servicesIntro: 'Full-time founding engineer, fractional CTO, an MVP sprint, or GTM engineering.',
    contactTitle: 'Building something hard?',
    contactIntro: 'Send the deck or a few lines on the product. I answer every founder message.',
    seoTitle: 'Alaa Otay · Founding engineer & fractional CTO',
    seoDescription:
      'CTO at Mitus AI: 1,750 commits and 374 merged PRs since May 2026, GPU computer vision, Claude assistant, release ownership. Available as founding engineer or fractional CTO.',
    withoutRoles: {
      eyebrow: 'Fractional CTO · product engineering',
      ctas: [
        { label: 'Book a call', href: bookingHref(), kind: 'primary' },
        { label: 'See what I shipped', href: '#work', kind: 'ghost' }
      ],
      note: 'Fractional CTO, a phased product build or a fixed MVP sprint · Remote, UTC+1',
      servicesIntro: 'Fractional CTO, an MVP sprint, a product built in phases, or GTM engineering.',
      seoTitle: 'Alaa Otay · Fractional CTO & product engineer',
      seoDescription:
        'CTO at Mitus AI: 1,750 commits and 374 merged PRs since May 2026, GPU computer vision, Claude assistant, release ownership. Available as fractional CTO or for fixed-scope builds.'
    }
  },
  hire: {
    name: 'Hiring',
    hint: 'You are hiring',
    eyebrow: 'Full-stack & AI engineer · Tunisia, UTC+1 · remote or relocation',
    headline: 'Production systems with results you can check.',
    accent: 'you can check.',
    lede: 'Software engineering degree (ISIMM, 2026). CTO at Mitus AI and tech lead on the eSteps smart-insole platform. I own architecture, delivery, security reviews and releases for products used by clinics and sports clubs.',
    ctas: [
      { label: 'Download CV', href: LINKS.cv.en, kind: 'primary', download: true },
      { label: 'Read the case studies', href: '#work', kind: 'ghost' }
    ],
    note: 'Software engineering degree, 2026 · Remote (EU or Gulf hours) or relocation',
    workTitle: 'Case studies',
    workIntro:
      'Each one lists my role, the constraints, the architecture, the trade-offs and results against a baseline.',
    servicesTitle: 'Roles I fit',
    servicesIntro: 'Remote with EU or Gulf hours, or relocation.',
    contactTitle: 'Hiring for a role?',
    contactIntro:
      'Email works best. CV as PDF or as a page on this site; code walkthroughs of my own repositories on request.',
    seoTitle: 'Alaa Otay · Full-stack & AI engineer (CV, case studies)',
    seoDescription:
      'Software engineering degree (2026), CTO at Mitus AI, tech lead on a medical wearable platform. Case studies with architecture, trade-offs and measured results.'
  }
}
