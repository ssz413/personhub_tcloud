import type { BlockMeta, Density, FontKey, LayoutKey, TemplateKey, ThemeConfig } from '~/types/profile'

export interface FontMeta {
  stack: string
  /** 精选字体需要加载的样式表地址 */
  source?: string
}

/** 品牌字体统一使用固定字族名，避免用户输入进入 CSS */
export const BRAND_FONT_FAMILY = 'PersonHub Brand'

export const FONTS: Record<FontKey, FontMeta> = {
  sans: {
    stack:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif'
  },
  serif: {
    stack: '"Songti SC", "STSong", "SimSun", Georgia, "Times New Roman", serif'
  },
  round: {
    stack: '"Yuanti SC", "Hiragino Maru Gothic ProN", "PingFang SC", "Microsoft YaHei", sans-serif'
  },
  mono: {
    stack: '"SF Mono", "Menlo", "Consolas", "PingFang SC", monospace'
  },
  handwritten: {
    stack: '"Kaiti SC", "KaiTi", "STKaiti", "Bradley Hand", cursive'
  },
  'noto-sans': {
    stack: '"Noto Sans SC", -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif',
    source: 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&display=swap'
  },
  'noto-serif': {
    stack: '"Noto Serif SC", "Songti SC", Georgia, serif',
    source: 'https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;500;700&display=swap'
  },
  lxgw: {
    stack: '"LXGW WenKai", "Kaiti SC", "STKaiti", serif',
    source: 'https://fonts.googleapis.com/css2?family=LXGW+WenKai&display=swap'
  },
  playfair: {
    stack: '"Playfair Display", "Songti SC", Georgia, serif',
    source: 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&display=swap'
  },
  inter: {
    stack: '"Inter", -apple-system, "PingFang SC", sans-serif',
    source: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'
  },
  space: {
    stack: '"Space Grotesk", -apple-system, "PingFang SC", sans-serif',
    source: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&display=swap'
  },
  'plex-mono': {
    stack: '"IBM Plex Mono", "SF Mono", Menlo, monospace',
    source: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap'
  },
  cormorant: {
    stack: '"Cormorant Garamond", "Songti SC", Georgia, serif',
    source: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&display=swap'
  },
  custom: {
    stack: `"${BRAND_FONT_FAMILY}", -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif`
  }
}

export const CURATED_FONT_KEYS = (Object.keys(FONTS) as FontKey[]).filter(
  (key) => Boolean(FONTS[key].source)
)

export const DENSITIES: Record<
  Density,
  { gap: string; section: string; radiusScale: number }
> = {
  compact: { gap: '14px', section: 'clamp(48px, 7vw, 72px)', radiusScale: 0.8 },
  comfortable: { gap: '20px', section: 'clamp(64px, 9vw, 104px)', radiusScale: 1 },
  spacious: { gap: '30px', section: 'clamp(84px, 12vw, 144px)', radiusScale: 1.15 }
}

export type TemplateTier = 'basic' | 'premium'

export interface TemplateMeta {
  key: TemplateKey
  tier: TemplateTier
  theme: ThemeConfig
}

export const TEMPLATES: TemplateMeta[] = [
  {
    key: 'editorial',
    tier: 'basic',
    theme: {
      template: 'editorial',
      primary: '#1b1712',
      accent: '#e4572e',
      text: '#1b1712',
      background: '#f7f3ea',
      font: 'serif',
      density: 'comfortable',
      radius: 18,
      layout: 'grid'
    }
  },
  {
    key: 'midnight',
    tier: 'basic',
    theme: {
      template: 'midnight',
      primary: '#d9ff57',
      accent: '#5eead4',
      text: '#f2f0eb',
      background: '#101216',
      font: 'sans',
      density: 'comfortable',
      radius: 14,
      layout: 'grid'
    }
  },
  {
    key: 'ocean',
    tier: 'basic',
    theme: {
      template: 'ocean',
      primary: '#1f5fbf',
      accent: '#0e9f9a',
      text: '#12293c',
      background: '#f1f7fb',
      font: 'sans',
      density: 'comfortable',
      radius: 16,
      layout: 'grid'
    }
  },
  {
    key: 'forest',
    tier: 'basic',
    theme: {
      template: 'forest',
      primary: '#2f6b46',
      accent: '#c0702c',
      text: '#1d2a22',
      background: '#f4f2e9',
      font: 'round',
      density: 'spacious',
      radius: 20,
      layout: 'grid'
    }
  },
  {
    key: 'blush',
    tier: 'basic',
    theme: {
      template: 'blush',
      primary: '#a83b52',
      accent: '#b98a5e',
      text: '#33201f',
      background: '#fdf4f2',
      font: 'serif',
      density: 'comfortable',
      radius: 22,
      layout: 'grid'
    }
  },
  {
    key: 'noir',
    tier: 'premium',
    theme: {
      template: 'noir',
      primary: '#141414',
      accent: '#c8a24a',
      text: '#141414',
      background: '#f5f4f0',
      font: 'sans',
      density: 'spacious',
      radius: 8,
      layout: 'grid'
    }
  },
  {
    key: 'sunset',
    tier: 'premium',
    theme: {
      template: 'sunset',
      primary: '#e2542f',
      accent: '#7b4bd1',
      text: '#3a1f2b',
      background: '#fff4ec',
      font: 'round',
      density: 'comfortable',
      radius: 20,
      layout: 'grid'
    }
  },
  {
    key: 'mint',
    tier: 'premium',
    theme: {
      template: 'mint',
      primary: '#0f8a6a',
      accent: '#f2a63b',
      text: '#12332b',
      background: '#eefaf5',
      font: 'sans',
      density: 'comfortable',
      radius: 18,
      layout: 'grid'
    }
  },
  {
    key: 'mono',
    tier: 'premium',
    theme: {
      template: 'mono',
      primary: '#3a3a3a',
      accent: '#8a8a8a',
      text: '#1a1a1a',
      background: '#f2f2f2',
      font: 'mono',
      density: 'compact',
      radius: 6,
      layout: 'grid'
    }
  },
  {
    key: 'lilac',
    tier: 'premium',
    theme: {
      template: 'lilac',
      primary: '#6f4bc4',
      accent: '#c56bbd',
      text: '#2c2143',
      background: '#f7f3ff',
      font: 'serif',
      density: 'comfortable',
      radius: 22,
      layout: 'grid'
    }
  },
  {
    key: 'sand',
    tier: 'premium',
    theme: {
      template: 'sand',
      primary: '#b1793f',
      accent: '#6d8b74',
      text: '#3a2c1e',
      background: '#f7f0e3',
      font: 'serif',
      density: 'spacious',
      radius: 16,
      layout: 'grid'
    }
  },
  {
    key: 'matrix',
    tier: 'premium',
    theme: {
      template: 'matrix',
      primary: '#37f28a',
      accent: '#0ea5a5',
      text: '#d7ffe9',
      background: '#07130d',
      font: 'mono',
      density: 'compact',
      radius: 10,
      layout: 'grid'
    }
  },
  {
    key: 'candy',
    tier: 'premium',
    theme: {
      template: 'candy',
      primary: '#e84a8a',
      accent: '#4aa8e8',
      text: '#3b2140',
      background: '#fff0f6',
      font: 'round',
      density: 'comfortable',
      radius: 24,
      layout: 'grid'
    }
  },
  {
    key: 'ink',
    tier: 'premium',
    theme: {
      template: 'ink',
      primary: '#1a1a1a',
      accent: '#b3261e',
      text: '#151515',
      background: '#f4f1ea',
      font: 'serif',
      density: 'spacious',
      radius: 4,
      layout: 'grid'
    }
  },
  {
    key: 'clay',
    tier: 'premium',
    theme: {
      template: 'clay',
      primary: '#b4552f',
      accent: '#7c8b5a',
      text: '#35231b',
      background: '#f6ece5',
      font: 'round',
      density: 'comfortable',
      radius: 20,
      layout: 'grid'
    }
  },
  {
    key: 'cosmos',
    tier: 'premium',
    theme: {
      template: 'cosmos',
      primary: '#7c8cff',
      accent: '#38e1c6',
      text: '#e8ecff',
      background: '#0b1024',
      font: 'sans',
      density: 'spacious',
      radius: 16,
      layout: 'grid'
    }
  },
  {
    key: 'paper',
    tier: 'premium',
    theme: {
      template: 'paper',
      primary: '#5b5347',
      accent: '#a8894f',
      text: '#232019',
      background: '#faf8f2',
      font: 'handwritten',
      density: 'comfortable',
      radius: 10,
      layout: 'grid'
    }
  }
]

export const BASIC_TEMPLATES = TEMPLATES.filter((template) => template.tier === 'basic')
export const PREMIUM_TEMPLATES = TEMPLATES.filter((template) => template.tier === 'premium')

export const LAYOUTS: { key: LayoutKey }[] = [
  { key: 'grid' },
  { key: 'masonry' },
  { key: 'list' },
  { key: 'spotlight' }
]

export const TEMPLATE_HERO: Record<TemplateKey, { cover: string; avatar: string }> = {
  editorial: {
    cover: 'linear-gradient(140deg, #f0c9a6 0%, #df9a6d 42%, #9c4c38 100%)',
    avatar: 'linear-gradient(135deg, #e7c7d8 0%, #b77697 55%, #6b3550 100%)'
  },
  midnight: {
    cover: 'linear-gradient(145deg, #1c2a3a 0%, #10202c 55%, #0a1218 100%)',
    avatar: 'linear-gradient(135deg, #5eead4 0%, #2f8f83 55%, #164a45 100%)'
  },
  ocean: {
    cover: 'linear-gradient(145deg, #b8d4ea 0%, #5b8fbd 48%, #1f3f5e 100%)',
    avatar: 'linear-gradient(135deg, #a9c5e8 0%, #4f7fbe 55%, #223f66 100%)'
  },
  forest: {
    cover: 'linear-gradient(145deg, #d8e0c8 0%, #7c9a6e 48%, #34503c 100%)',
    avatar: 'linear-gradient(135deg, #d9cba5 0%, #a58a52 55%, #5c4722 100%)'
  },
  blush: {
    cover: 'linear-gradient(150deg, #e9c9c0 0%, #b97b74 48%, #5d3a3d 100%)',
    avatar: 'linear-gradient(135deg, #e7c7d8 0%, #b77697 55%, #6b3550 100%)'
  },
  noir: {
    cover: 'linear-gradient(150deg, #d9d6cf 0%, #8d8a82 45%, #1d1c1a 100%)',
    avatar: 'linear-gradient(135deg, #e4e1da 0%, #9b968c 55%, #2a2825 100%)'
  },
  sunset: {
    cover: 'linear-gradient(145deg, #ffd9a8 0%, #f27a4a 45%, #6b2d6b 100%)',
    avatar: 'linear-gradient(135deg, #ffc48a 0%, #e2542f 55%, #5c2e6b 100%)'
  },
  mint: {
    cover: 'linear-gradient(150deg, #d9f7ec 0%, #7fd3b8 48%, #1f5f4f 100%)',
    avatar: 'linear-gradient(135deg, #c9f2e2 0%, #0f8a6a 55%, #0b3f31 100%)'
  },
  mono: {
    cover: 'linear-gradient(150deg, #e6e6e6 0%, #a9a9a9 48%, #4a4a4a 100%)',
    avatar: 'linear-gradient(135deg, #dcdcdc 0%, #8a8a8a 55%, #3a3a3a 100%)'
  },
  lilac: {
    cover: 'linear-gradient(145deg, #e5dbff 0%, #a98bf0 48%, #4a2f86 100%)',
    avatar: 'linear-gradient(135deg, #e0d4ff 0%, #6f4bc4 55%, #3a2170 100%)'
  },
  sand: {
    cover: 'linear-gradient(150deg, #eddfc8 0%, #c9a06c 48%, #6f4a2a 100%)',
    avatar: 'linear-gradient(135deg, #e8d3ae 0%, #b1793f 55%, #5a3a1e 100%)'
  },
  matrix: {
    cover: 'linear-gradient(145deg, #0a2418 0%, #0b3a24 48%, #04140d 100%)',
    avatar: 'linear-gradient(135deg, #37f28a 0%, #0e7d5a 55%, #04140d 100%)'
  },
  candy: {
    cover: 'linear-gradient(145deg, #ffd6e6 0%, #f58ab5 48%, #6b3a6e 100%)',
    avatar: 'linear-gradient(135deg, #ffc2dd 0%, #e84a8a 55%, #5b2f64 100%)'
  },
  ink: {
    cover: 'linear-gradient(150deg, #eeeae2 0%, #b8b0a4 48%, #23211d 100%)',
    avatar: 'linear-gradient(135deg, #e8e2d8 0%, #8f887c 55%, #1a1a1a 100%)'
  },
  clay: {
    cover: 'linear-gradient(150deg, #ecd7c8 0%, #c0805c 48%, #5c3424 100%)',
    avatar: 'linear-gradient(135deg, #e9cdb9 0%, #b4552f 55%, #4a2a1b 100%)'
  },
  cosmos: {
    cover: 'linear-gradient(150deg, #1a2450 0%, #0d1230 50%, #05060f 100%)',
    avatar: 'linear-gradient(135deg, #7c8cff 0%, #3a46a8 55%, #101637 100%)'
  },
  paper: {
    cover: 'linear-gradient(150deg, #f3ead6 0%, #d8c7a4 48%, #8a7550 100%)',
    avatar: 'linear-gradient(135deg, #efe4cc 0%, #a8894f 55%, #5b4a2c 100%)'
  }
}

export const BLOCKS: BlockMeta[] = [
  { key: 'hero', icon: '◒' },
  { key: 'about', icon: '¶' },
  { key: 'experience', icon: '▤' },
  { key: 'works', icon: '▦' },
  { key: 'links', icon: '↗' },
  { key: 'interests', icon: '#' },
  { key: 'contact', icon: '✉' }
]

export function defaultTheme(): ThemeConfig {
  return { ...TEMPLATES[0].theme }
}

function hexToRgb(hex: string): [number, number, number] {
  let value = hex.replace('#', '').trim()
  if (value.length === 3) {
    value = value
      .split('')
      .map((c) => c + c)
      .join('')
  }
  const num = Number.parseInt(value || '000000', 16)
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

function rgba(hex: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hex)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

function mix(hexA: string, hexB: string, ratio: number): string {
  const a = hexToRgb(hexA)
  const b = hexToRgb(hexB)
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * ratio))
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`
}

export function isDarkColor(hex: string): boolean {
  const [r, g, b] = hexToRgb(hex)
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return luminance < 0.45
}

export function themeStyle(theme: ThemeConfig): Record<string, string> {
  const dark = isDarkColor(theme.background)
  const density = DENSITIES[theme.density] ?? DENSITIES.comfortable
  const fontStack =
    theme.font === 'custom' && !theme.customFont?.url
      ? FONTS.sans.stack
      : FONTS[theme.font]?.stack ?? FONTS.sans.stack
  return {
    '--p-bg': theme.background,
    '--p-text': theme.text,
    '--p-primary': theme.primary,
    '--p-accent': theme.accent,
    '--p-font': fontStack,
    '--p-muted': rgba(theme.text, 0.66),
    '--p-faint': rgba(theme.text, 0.45),
    '--p-border': rgba(theme.text, dark ? 0.18 : 0.14),
    '--p-surface': dark ? mix(theme.background, '#ffffff', 0.07) : mix(theme.background, '#ffffff', 0.6),
    '--p-surface-strong': dark ? mix(theme.background, '#ffffff', 0.11) : mix(theme.background, '#ffffff', 0.85),
    '--p-soft': dark ? rgba(theme.primary, 0.16) : rgba(theme.primary, 0.1),
    '--p-radius': `${theme.radius}px`,
    '--p-radius-sm': `${Math.max(6, Math.round(theme.radius * 0.55))}px`,
    '--p-gap': density.gap,
    '--p-section': density.section,
    '--p-nav': rgba(theme.background, 0.86),
    '--p-shadow': dark
      ? '0 24px 60px -30px rgba(0, 0, 0, 0.9)'
      : '0 24px 60px -34px rgba(27, 23, 18, 0.35)'
  }
}
