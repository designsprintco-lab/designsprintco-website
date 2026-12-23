export interface SiteSettings {
  siteName: string
  tagline: string
  email: string
  location: string
  website: string
  linkedIn: string
  instagram: string
  copyright: string
}

export interface Stat {
  value: string
  label: string
}

export interface HomeContent {
  eyebrow: string
  h1Line1: string
  h1Line2: string
  h1Line3: string
  h1Line4: string
  subtitle: string
  ctaPrimary: string
  ctaSecondary: string
  heroImage: string
  heroImageAlt: string
  stats: Stat[]
  signsTitle: string
  signsIntro: string
  signs: PositioningCell[]
}

export interface PositioningCell {
  label: string
  text: string
}

export interface FrameworkPillar {
  num: string
  pillar: string
  subtitle: string
  description: string
  items: string[]
}

export interface TextBlock {
  title: string
  text: string
}

export interface FrameworkContent {
  why: TextBlock
  pillars: FrameworkPillar[]
  profile: TextBlock
  sessionImage: string
}

export interface ProgramsContent {
  programName: string
  intro: string
  ways: { title: string; subtitle: string; description: string; items: string[] }[]
  blueprint: TextBlock & { tag: string }
  phasesTitle: string
  phasesIntro: string
  phases: { num: string; title: string; subtitle: string; description: string }[]
}

export interface ValueItem {
  icon: string
  title: string
  description: string
}

export interface AboutContent {
  founderPhoto: string
  founderName: string
  founderRole: string
  chips: string[]
  sectionTag: string
  headline: string[]
  paragraphs: string[]
  values: ValueItem[]
  missionTitle: string
  mission: string
}

export interface ContactItem {
  icon: string
  label: string
  value: string
}

export interface ContactContent {
  sectionTag: string
  headline: string[]
  subtitle: string
  contactItems: ContactItem[]
  formTitle: string
  formSubtitle: string
  formNote: string
  interestOptions: string[]
  email: string
  web3formsKey: string
}

export interface Testimonial {
  slug: string
  stars: number
  quote: string
  authorName: string
  authorRole: string
  initials: string
  avatarColor: 'crimson' | 'amber' | 'gold'
  order: number
}

export interface PostFrontmatter {
  title: string
  slug: string
  category: string
  excerpt: string
  readTime: string
  emoji: string
  emojiBackground: string
  date: string
  published: boolean
}

export interface PostData extends PostFrontmatter {
  contentHtml: string
}
