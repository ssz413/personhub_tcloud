import type { BlockKey, MotionConfig, MotionPreset, Profile, ThemeConfig } from '~/types/profile'
import { mockProfiles, recommendedUsernames } from '~/data/mockProfiles'
import { DEFAULT_MOTION } from '~/utils/motion'
import { FONTS } from '~/utils/theme'
import { sanitizeCustomCss, sanitizeCustomFont } from '~/utils/customCss'

const USERNAME_PATTERN = /^[a-z0-9-]{1,24}$/
const BLOCK_KEYS: BlockKey[] = ['hero', 'about', 'experience', 'works', 'links', 'interests', 'contact']
const LIMITS = {
  name: 40,
  tagline: 80,
  subtitle: 80,
  about: 5000,
  stories: 50,
  links: 50,
  interests: 30,
  url: 2048,
  gradient: 512
}

export function normalizeUsername(value: unknown): string {
  if (typeof value !== 'string') return ''
  const name = value.trim().toLowerCase()
  return USERNAME_PATTERN.test(name) ? name : ''
}

function profileKey(username: string): string {
  return `profile:${username}`
}

/** 兼容旧数据：缺少动效配置时补全默认值 */
function withDefaults(profile: Profile): Profile {
  return { ...profile, motion: { ...DEFAULT_MOTION, ...(profile.motion ?? {}) } }
}

export async function readProfile(username: string): Promise<Profile | null> {
  const storage = useStorage('profiles')
  const stored = await storage.getItem<Profile>(profileKey(username))
  if (stored && typeof stored === 'object') return withDefaults(stored)
  const mock = mockProfiles[username]
  return mock ? withDefaults(mock) : null
}

export async function writeProfile(profile: Profile): Promise<Profile> {
  const storage = useStorage('profiles')
  const next: Profile = { ...profile, updatedAt: new Date().toISOString() }
  await storage.setItem(profileKey(next.username), next)
  return next
}

export async function deleteProfile(username: string): Promise<void> {
  const storage = useStorage('profiles')
  await storage.removeItem(profileKey(username))
}

export async function readRecommendedProfiles(): Promise<Profile[]> {
  const list = await Promise.all(recommendedUsernames.map((username) => readProfile(username)))
  return list.filter((profile): profile is Profile => Boolean(profile))
}

function text(value: unknown, max: number, fallback = ''): string {
  return typeof value === 'string' ? value.slice(0, max) : fallback
}

const MOTION_PRESET_KEYS: MotionPreset[] = [
  'none',
  'subtle',
  'cinematic',
  'editorial',
  'neon',
  'aurora',
  'kinetic',
  'custom'
]

function sanitizeMotion(value: unknown): MotionConfig {
  const raw = (value && typeof value === 'object' ? value : {}) as Record<string, unknown>
  const preset = MOTION_PRESET_KEYS.includes(raw.preset as MotionPreset)
    ? (raw.preset as MotionPreset)
    : 'none'
  return {
    preset,
    heroParallax: Boolean(raw.heroParallax),
    scrollReveal: Boolean(raw.scrollReveal),
    hoverLift: Boolean(raw.hoverLift),
    textReveal: Boolean(raw.textReveal),
    introCurtain: Boolean(raw.introCurtain),
    cursorFollow: Boolean(raw.cursorFollow),
    scrollStory: Boolean(raw.scrollStory)
  }
}

function sanitizeTheme(value: unknown): ThemeConfig {
  const raw = (value && typeof value === 'object' ? value : {}) as ThemeConfig
  const theme = { ...raw }
  if (!Object.prototype.hasOwnProperty.call(FONTS, theme.font)) theme.font = 'sans'
  const customFont = sanitizeCustomFont(theme.customFont)
  const customCss = sanitizeCustomCss(theme.customCss)
  if (customFont) theme.customFont = customFont
  else delete theme.customFont
  if (customCss) theme.customCss = customCss
  else delete theme.customCss
  return theme
}

export function sanitizeProfile(input: unknown): Profile | null {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null
  const raw = input as Record<string, unknown>

  const username = normalizeUsername(raw.username)
  if (!username) return null
  if (typeof raw.name !== 'string' || !raw.name.trim()) return null
  if (!Array.isArray(raw.experiences) || !Array.isArray(raw.works)) return null
  if (!Array.isArray(raw.links) || !Array.isArray(raw.interests)) return null
  if (!raw.theme || typeof raw.theme !== 'object') return null
  if (!raw.contact || typeof raw.contact !== 'object') return null

  const profile = raw as unknown as Profile
  const seo = (raw.seo && typeof raw.seo === 'object' ? raw.seo : {}) as Record<string, unknown>
  const hidden = Array.isArray(raw.hiddenBlocks) ? raw.hiddenBlocks : []

  return {
    username,
    name: text(profile.name, LIMITS.name, '未命名'),
    tagline: text(profile.tagline, LIMITS.tagline),
    subtitle: text(profile.subtitle, LIMITS.subtitle),
    avatar: text(profile.avatar, LIMITS.url),
    avatarGradient: text(profile.avatarGradient, LIMITS.gradient),
    cover: text(profile.cover, LIMITS.url),
    coverStyle: profile.coverStyle === 'image' ? 'image' : 'gradient',
    coverGradient: text(profile.coverGradient, LIMITS.gradient),
    overlay:
      typeof profile.overlay === 'number' ? Math.min(Math.max(profile.overlay, 0), 0.8) : 0.2,
    about: text(profile.about, LIMITS.about),
    experiences: profile.experiences.slice(0, LIMITS.stories),
    works: profile.works.slice(0, LIMITS.stories),
    links: profile.links.slice(0, LIMITS.links),
    interests: profile.interests.slice(0, LIMITS.interests),
    theme: sanitizeTheme(raw.theme),
    contact: profile.contact,
    seo: {
      title: text(seo.title, 80),
      description: text(seo.description, 200)
    },
    motion: sanitizeMotion(raw.motion),
    blockOrder: BLOCK_KEYS.filter((key) => profile.blockOrder?.includes(key)),
    hiddenBlocks: BLOCK_KEYS.filter((key) => hidden.includes(key)),
    removeBranding: Boolean(raw.removeBranding),
    updatedAt: new Date().toISOString()
  }
}
