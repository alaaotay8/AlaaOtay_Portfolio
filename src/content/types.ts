export type Locale = 'en' | 'fr'

export type ProfileId = 'default' | 'freelance' | 'startups' | 'hire'

/** Home sections after the hero, rendered in a per-profile order. */
export type SectionId =
  | 'work'
  | 'cycle'
  | 'services'
  | 'process'
  | 'story'
  | 'experience'
  | 'faq'
  | 'contact'

export type Tone = 'signal' | 'ember' | 'plain'

export interface Metric {
  value: string
  label: string
  /** Baseline or source, e.g. "61.6 min → 32 s". */
  note?: string
  tone?: Tone
}

export interface Cta {
  label: string
  /** Internal path, #anchor, mailto:, or absolute URL. */
  href: string
  kind: 'primary' | 'ghost'
  download?: boolean
}

export interface ProfileCopy {
  /** Short name used in the switcher. */
  name: string
  /** One-line hint under the switcher option. */
  hint: string
  eyebrow: string
  headline: string
  /** Part of the headline rendered in the accent colour (must appear in headline). */
  accent: string
  lede: string
  ctas: Cta[]
  workTitle: string
  workIntro: string
  servicesTitle: string
  servicesIntro: string
  contactTitle: string
  contactIntro: string
  seoTitle: string
  seoDescription: string
}

export interface ProfileConfig {
  id: ProfileId
  path: string
  sections: SectionId[]
  /** Project slugs, most relevant first. */
  ranking: string[]
  /** Metric ids shown in the hero proof strip. */
  metrics: string[]
  /** Service ids shown in the services section. */
  services: string[]
  /** FAQ ids shown. */
  faq: string[]
}

export interface MediaImage {
  kind: 'image'
  key: string
  alt: string
  caption?: string
}

export interface MediaVideo {
  kind: 'video'
  src: string
  poster: string
  caption: string
}

export type Media = MediaImage | MediaVideo

export type ProjectKind =
  | 'ai'
  | 'cv'
  | 'automation'
  | 'fullstack'
  | 'mobile'
  | 'devops'
  | 'security'
  | 'product'
  | 'data'

export interface LinkRef {
  label: string
  href: string
}

export interface Project {
  slug: string
  title: string
  /** Who it was for, public-safe. */
  client: string
  role: string
  period: string
  summary: string
  kinds: ProjectKind[]
  stack: string[]
  metric?: Metric
  cover?: MediaImage
  caseStudy: boolean
  links?: LinkRef[]
}

export interface DiagramNode {
  id: string
  label: string
  sub?: string
  x: number
  y: number
  tone?: Tone
}

export interface DiagramEdge {
  from: string
  to: string
  label?: string
}

export interface Diagram {
  title: string
  caption: string
  width: number
  height: number
  nodes: DiagramNode[]
  edges: DiagramEdge[]
}

export interface Decision {
  title: string
  body: string
}

export interface CaseStudy {
  slug: string
  kicker: string
  headline: string
  context: string
  role: string[]
  constraints: string[]
  diagram: Diagram
  build: Decision[]
  decisions: Decision[]
  reliability: string[]
  results: Metric[]
  media: Media[]
  next: string
}

export interface CapabilityStage {
  id: string
  index: string
  title: string
  body: string
  tools: string[]
  proof: LinkRef
}

export interface Service {
  id: string
  name: string
  forWho: string
  outcome: string
  includes: string[]
  timeline: string
  /** Empty → "fixed quote after a free scoping call". */
  price: string
  proof: string
}

export interface ProcessStep {
  index: string
  title: string
  body: string
  artifact: string
}

export interface Story {
  kicker: string
  title: string
  lede: string
  timeline: { at: string; text: string }[]
  results: Metric[]
  lesson: string
}

export interface Job {
  company: string
  place: string
  role: string
  start: string
  end: string | null
  summary: string
  highlights: string[]
  stack: string[]
}

export interface Education {
  degree: string
  school: string
  place: string
  start: string
  end: string
  detail: string
}

export interface Faq {
  id: string
  q: string
  a: string
}

export interface Certification {
  title: string
  issuer: string
  date: string
}

export interface Language {
  name: string
  level: string
}

export interface About {
  name: string
  role: string
  location: string
  timezone: string
  availability: string
  bio: string[]
  portraitAlt: string
  languages: Language[]
  certifications: Certification[]
}

export interface ContentBundle {
  about: About
  profiles: Record<ProfileId, ProfileCopy>
  metrics: Record<string, Metric>
  projects: Project[]
  caseStudies: Record<string, CaseStudy>
  capabilities: CapabilityStage[]
  services: Service[]
  process: ProcessStep[]
  story: Story
  experience: Job[]
  education: Education[]
  faq: Faq[]
}
