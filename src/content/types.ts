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
  | 'about'
  | 'trust'
  | 'contact'

export type Tone = 'signal' | 'ember' | 'plain'

/** Before/after values on the same unit, drawn as two bars. */
export interface MetricCompare {
  before: number
  after: number
}

export interface Metric {
  value: string
  label: string
  /** Baseline or source, e.g. "61.6 min → 32 s". */
  note?: string
  tone?: Tone
  compare?: MetricCompare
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
  /** Short line under the CTAs: price, timing, reply time. */
  note: string
  workTitle: string
  workIntro: string
  servicesTitle: string
  servicesIntro: string
  contactTitle: string
  contactIntro: string
  seoTitle: string
  seoDescription: string
  /** Replacements used when the hiring page is off, so the page never mentions full-time roles. */
  withoutRoles?: Partial<Omit<ProfileCopy, 'withoutRoles' | 'name' | 'hint'>>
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
  /** Trust promise ids shown in the trust section, most important first. */
  trust: string[]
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

export type ProjectVisual = 'browser' | 'phone' | 'terminal'

export interface TerminalLine {
  kind: 'cmd' | 'ok' | 'out'
  text: string
}

export interface Project {
  slug: string
  title: string
  /** Plain-language result a non-technical client understands. */
  outcome: string
  /** The problem before the work, in one sentence. */
  challenge?: string
  /** Lines for a terminal-framed visual. */
  terminal?: TerminalLine[]
  /** Silent looping product demo shown in the frame instead of the cover. */
  demo?: { src: string; poster: string; fit?: 'cover' | 'contain' }
  /** Who it was for, public-safe. */
  client: string
  role: string
  period: string
  summary: string
  kinds: ProjectKind[]
  stack: string[]
  metric?: Metric
  cover?: MediaImage
  /** How the cover is framed; defaults to a browser window. */
  visual?: ProjectVisual
  /** Label shown in the frame's address bar. */
  frameLabel?: string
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
  /** Optional thumbnail image key. */
  image?: string
}

export interface ProcessStep {
  index: string
  when: string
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
  /** Project slugs shipped in this role, shown as links. */
  projects?: string[]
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

export interface Fact {
  value: string
  label: string
}

export interface About {
  name: string
  role: string
  location: string
  timezone: string
  availability: string
  /** Availability line used when the hiring page is off. */
  availabilityWithoutRoles: string
  bio: string[]
  portraitAlt: string
  intro: string
  facts: Fact[]
  languages: Language[]
  certifications: Certification[]
}

/** A promise on how I work, backed by something checkable. */
export interface TrustItem {
  id: string
  /** StageIcon name. */
  icon: string
  title: string
  body: string
}

export interface VerifyLink {
  label: string
  /** Short host or path shown in mono. */
  meta: string
  href: string
}

export interface TrustContent {
  title: string
  intro: string
  items: TrustItem[]
  verifyTitle: string
  verify: VerifyLink[]
  verifyNote: string
}

export interface Client {
  name: string
  place: string
}

/** The narrated intro film shown after the hero (landscape on wide screens, portrait on phones). */
export interface IntroVideo {
  eyebrow: string
  title: string
  lede: string
  /** Accessible name of the play button; "{length}" is replaced with the running time. */
  play: string
  /** Short visible label on the play button. */
  playShort: string
  /** Sound pill while the film plays muted (the browser blocked sound): unmutes from the top. */
  soundOn: string
  /** Sound pill while the film plays with sound. */
  mute: string
  pause: string
  fullscreen: string
  /** Accessible name of the seek slider. */
  seek: string
  transcriptLabel: string
  /** The narration, one spoken line per entry. */
  transcript: string[]
  /** Shown under the player when the film's language differs from the page's. */
  languageNote?: string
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
  trust: TrustContent
  clients: Client[]
  intro: IntroVideo
}
