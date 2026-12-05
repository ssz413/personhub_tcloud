import type { InterestTag, PlatformKey, Profile, ShowcaseCard, SocialLink } from '~/types/profile'
import { DEFAULT_MOTION } from '~/utils/motion'
import { TEMPLATES, TEMPLATE_HERO } from '~/utils/theme'

export const GRADIENTS = [
  'linear-gradient(135deg, #e8b27a 0%, #d97a4c 48%, #8f3d2c 100%)',
  'linear-gradient(135deg, #9ad5ca 0%, #3f8f83 55%, #1f4f49 100%)',
  'linear-gradient(135deg, #a9c5e8 0%, #4f7fbe 55%, #223f66 100%)',
  'linear-gradient(135deg, #e7c7d8 0%, #b77697 55%, #6b3550 100%)',
  'linear-gradient(135deg, #d9cba5 0%, #a58a52 55%, #5c4722 100%)',
  'linear-gradient(135deg, #c9c3b6 0%, #7d7466 55%, #3e3a33 100%)'
]

export const PLATFORMS: Record<PlatformKey, { label: string; glyph: string; color: string }> = {
  x: { label: 'X / Twitter', glyph: 'X', color: '#111111' },
  instagram: { label: 'Instagram', glyph: 'Ig', color: '#c13584' },
  github: { label: 'GitHub', glyph: 'Gh', color: '#24292f' },
  linkedin: { label: 'LinkedIn', glyph: 'in', color: '#0a66c2' },
  wechat: { label: '微信', glyph: '微', color: '#07c160' },
  xiaohongshu: { label: '小红书', glyph: '红', color: '#ff2442' },
  bilibili: { label: '哔哩哔哩', glyph: 'B', color: '#00a1d6' },
  douyin: { label: '抖音', glyph: '抖', color: '#161823' },
  website: { label: '个人网站', glyph: '↗', color: '#e4572e' },
  email: { label: '邮件', glyph: '@', color: '#2f6f5e' },
  custom: { label: '自定义链接', glyph: '＋', color: '#6b7280' }
}

export function uid(prefix = 'id'): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`
}

export function deepClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function inline(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(
      /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
    )
}

/** 极简富文本：支持 **粗体**、*斜体*、`代码`、[链接](url) 与无序列表 */
export function renderRichText(input: string): string {
  if (!input) return ''
  return escapeHtml(input)
    .split(/\n{2,}/)
    .map((block) => {
      const lines = block.split('\n')
      if (lines.length && lines.every((line) => /^\s*[-•]\s+/.test(line))) {
        const items = lines
          .map((line) => `<li>${inline(line.replace(/^\s*[-•]\s+/, ''))}</li>`)
          .join('')
        return `<ul>${items}</ul>`
      }
      return `<p>${lines.map(inline).join('<br>')}</p>`
    })
    .join('')
}

export function initials(name: string): string {
  const clean = (name || '').trim()
  if (!clean) return 'P'
  return [...clean].slice(0, 2).join('')
}

export function platformMeta(platform: PlatformKey) {
  return PLATFORMS[platform] ?? PLATFORMS.custom
}

export function shortUrl(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '')
}

export function saveClock(): string {
  return new Date().toLocaleTimeString('zh-CN', { hour12: false })
}

export function createCard(partial: Partial<ShowcaseCard> = {}): ShowcaseCard {
  return {
    id: uid('card'),
    title: '新的展示卡片',
    subtitle: '',
    description: '用一句话说清它是什么、为谁解决了什么问题。',
    detail: '在这里补充项目背景、你的角色、关键过程与最终成果。',
    cover: '',
    gradient: GRADIENTS[Math.floor(Math.random() * GRADIENTS.length)],
    link: '',
    period: '',
    tag: '',
    ...partial
  }
}

export function createLink(partial: Partial<SocialLink> = {}): SocialLink {
  return {
    id: uid('link'),
    platform: 'custom',
    label: '新的链接',
    url: 'https://',
    color: PLATFORMS.custom.color,
    ...partial
  }
}

export function createInterest(partial: Partial<InterestTag> = {}): InterestTag {
  return {
    id: uid('tag'),
    name: '新标签',
    color: '#e4572e',
    weight: 3,
    ...partial
  }
}

const ALL_BLOCKS = ['hero', 'about', 'experience', 'works', 'links', 'interests', 'contact'] as const

/** 新账号或重置时使用的空白主页 */
export function createBlankProfile(username: string, name: string): Profile {
  const theme = TEMPLATES.find((item) => item.key === 'editorial')!.theme
  return {
    username,
    name: name || username,
    tagline: '',
    subtitle: '',
    avatar: '',
    avatarGradient: GRADIENTS[3],
    cover: '',
    coverStyle: 'gradient',
    coverGradient: TEMPLATE_HERO.editorial.cover,
    overlay: 0.18,
    about: '',
    experiences: [],
    works: [],
    links: [],
    interests: [],
    contact: {
      email: '',
      phone: '',
      address: '',
      wechat: '',
      showEmail: false,
      showPhone: false,
      showAddress: false,
      showWechat: false
    },
    theme: { ...theme },
    seo: { title: '', description: '' },
    motion: { ...DEFAULT_MOTION },
    blockOrder: [...ALL_BLOCKS],
    hiddenBlocks: [],
    removeBranding: false,
    updatedAt: new Date().toISOString()
  }
}
