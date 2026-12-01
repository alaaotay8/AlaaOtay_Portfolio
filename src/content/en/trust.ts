import type { Client, TrustContent } from '../types'
import { LINKS } from '../links'

export const trust: TrustContent = {
  title: 'What you can count on',
  intro: 'Promises I put in writing, and links to check every claim on this page yourself.',
  items: [
    { id: 'price', icon: 'price', title: 'A fixed price, agreed before work starts', body: 'A written scope after a free 30-minute call: success metric, what is in and out, timeline. Paid in milestones, no hourly meter.' },
    { id: 'demo', icon: 'demo', title: 'A working demo every week', body: 'You see software on a staging link every week, not status reports.' },
    { id: 'ownership', icon: 'key', title: 'You own everything', body: 'Repositories, cloud, n8n, API keys, prompts and docs live in your accounts, or move there at handover.' },
    { id: 'hardening', icon: 'security', title: 'Tested and secured before launch', body: 'Tests on the failure paths, a security review, monitoring and alerts before real users touch it.' },
    { id: 'handover', icon: 'doc', title: 'A handover your team can run with', body: 'Runbooks, docs and a recorded walkthrough, so nothing depends on me staying.' },
    { id: 'reply', icon: 'clock', title: 'A reply within one working day', body: 'Monastir, UTC+1. Calls on weekday evenings and weekends; messages answered within one working day.' },
    { id: 'releases', icon: 'devops', title: 'Releases with an owner', body: 'At Mitus AI nothing reaches production without my sign-off: 81 release notes and rehearsed rollbacks.' },
    { id: 'alerts', icon: 'bell', title: 'Silence counts as a failure', body: 'Pipelines alert when data stops arriving, not only when something throws. Learned from a five-month silent outage I fixed.' },
    { id: 'security', icon: 'security', title: 'Security reviews as routine', body: 'RLS bypass and CSRF holes closed at Mitus AI; 3 holes closed and 4 credentials rotated at eSteps.' },
    { id: 'handbook', icon: 'doc', title: 'Written down, not in my head', body: 'I wrote the eSteps engineering handbook and keep architecture decisions next to the code.' },
    { id: 'reviews', icon: 'review', title: 'Reviewed code, small pull requests', body: '451 of 467 pull requests merged across the eSteps repositories; 374 merged pull requests at Mitus AI since May 2026.' },
    { id: 'tests', icon: 'check', title: 'Green tests before every deploy', body: '1,325 of 1,325 tests passing at deploy on the eSteps care platform; 241 tests on Conductores Unidos.' },
    { id: 'mentoring', icon: 'people', title: 'I grow the people around me', body: 'Supervised an intern, ran the intern hiring pipeline and built a toolkit of 49 skills for the whole team.' }
  ],
  verifyTitle: 'Check my work yourself',
  verify: [
    { label: 'Mitus AI, live product', meta: 'mitus.ai', href: 'https://mitus.ai' },
    { label: 'Mitus AI demos on YouTube', meta: 'youtube / @MitusAi-c7v', href: LINKS.mitusYoutube },
    { label: 'Conductores Unidos, live demo', meta: 'taxini-app.vercel.app', href: 'https://taxini-app.vercel.app' },
    { label: 'Ride-hailing app, public code', meta: 'github / taxini-app-public', href: 'https://github.com/alaaotay8/taxini-app-public' },
    { label: 'AI ops dashboard, source', meta: 'github / eSteps-Operations-dashboard', href: 'https://github.com/alaaotay-estepshealth/eSteps-Operations-dashboard' },
    { label: 'eSteps Studio website', meta: 'esteps.studio', href: 'https://esteps.studio' },
    { label: 'LinkedIn profile', meta: 'linkedin / alaa-otay8', href: LINKS.linkedin },
    { label: 'GitHub', meta: 'github / alaaotay8', href: LINKS.github }
  ],
  verifyNote: 'Want to see how I code? I will walk you through my own repositories or do a live technical session.'
}

export const clients: Client[] = [
  { name: 'Mitus AI', place: 'Sports & rehab AI' },
  { name: 'eSteps Health', place: 'Medical wearables' },
  { name: 'Novalize', place: 'Switzerland' },
  { name: '5DS', place: 'France' },
  { name: 'Solar installer', place: 'United States' },
  { name: 'Hospital research lab', place: 'Qatar' },
  { name: 'Study-abroad agency', place: 'Italy' }
]
