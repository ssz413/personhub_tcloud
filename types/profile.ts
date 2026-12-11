export type BlockKey =
  | 'hero'
  | 'about'
  | 'experience'
  | 'works'
  | 'links'
  | 'interests'
  | 'contact'

export type FontKey =
  | 'sans'
  | 'serif'
  | 'mono'
  | 'round'
  | 'handwritten'
  | 'noto-sans'
  | 'noto-serif'
  | 'lxgw'
  | 'playfair'
  | 'inter'
  | 'space'
  | 'plex-mono'
  | 'cormorant'
  | 'custom'

export type Density = 'compact' | 'comfortable' | 'spacious'

export type TemplateKey =
  | 'editorial'
  | 'midnight'
  | 'ocean'
  | 'forest'
  | 'blush'
  | 'noir'
  | 'sunset'
  | 'mint'
  | 'mono'
  | 'lilac'
  | 'sand'
  | 'matrix'
  | 'candy'
  | 'ink'
  | 'clay'
  | 'cosmos'
  | 'paper'

export type LayoutKey = 'grid' | 'masonry' | 'list' | 'spotlight'

export type MotionPreset =
  | 'none'
  | 'subtle'
  | 'cinematic'
  | 'editorial'
  | 'neon'
  | 'aurora'
  | 'kinetic'
  | 'custom'

export interface MotionConfig {
  preset: MotionPreset
  heroParallax: boolean
  scrollReveal: boolean
  hoverLift: boolean
  textReveal: boolean
  introCurtain: boolean
  cursorFollow: boolean
  scrollStory: boolean
}

export type PlatformKey =
  | 'x'
  | 'instagram'
  | 'github'
  | 'linkedin'
  | 'wechat'
  | 'xiaohongshu'
  | 'bilibili'
  | 'douyin'
  | 'website'
  | 'email'
  | 'custom'

export interface SocialLink {
  id: string
  platform: PlatformKey
  label: string
  url: string
  color: string
}

export interface ShowcaseCard {
  id: string
  title: string
  subtitle: string
  description: string
  detail: string
  cover: string
  gradient: string
  link: string
  period: string
  tag: string
}

export interface InterestTag {
  id: string
  name: string
  color: string
  weight: number
}

export interface ContactInfo {
  email: string
  phone: string
  address: string
  wechat: string
  showEmail: boolean
  showPhone: boolean
  showAddress: boolean
  showWechat: boolean
}

export interface CustomFontConfig {
  name: string
  url: string
}

export interface ThemeConfig {
  template: TemplateKey
  primary: string
  accent: string
  text: string
  background: string
  font: FontKey
  density: Density
  radius: number
  layout?: LayoutKey
  customFont?: CustomFontConfig
  customCss?: string
}

export interface SeoConfig {
  title: string
  description: string
}

export interface Profile {
  username: string
  name: string
  tagline: string
  subtitle: string
  avatar: string
  avatarGradient: string
  cover: string
  coverStyle: 'gradient' | 'image'
  coverGradient: string
  overlay: number
  about: string
  experiences: ShowcaseCard[]
  works: ShowcaseCard[]
  links: SocialLink[]
  interests: InterestTag[]
  contact: ContactInfo
  theme: ThemeConfig
  seo: SeoConfig
  motion?: MotionConfig
  blockOrder: BlockKey[]
  hiddenBlocks: BlockKey[]
  removeBranding: boolean
  updatedAt: string
}

export interface BlockMeta {
  key: BlockKey
  icon: string
}
