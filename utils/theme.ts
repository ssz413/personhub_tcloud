import type { BlockMeta, Density, FontKey, TemplateKey, ThemeConfig } from '~/types/profile'

export const FONTS: Record<FontKey, { stack: string }> = {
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
  }
}

export const DENSITIES: Record<
  Density,
  { gap: string; section: string; radiusScale: number }
> = {
  compact: { gap: '14px', section: 'clamp(48px, 7vw, 72px)', radiusScale: 0.8 },
  comfortable: { gap: '20px', section: 'clamp(64px, 9vw, 104px)', radiusScale: 1 },
  spacious: { gap: '30px', section: 'clamp(84px, 12vw, 144px)', radiusScale: 1.15 }
}

export const TEMPLATES: { key: TemplateKey; theme: ThemeConfig }[] = [
  {
    key: 'editorial',
    theme: {
      template: 'editorial',
      primary: '#1b1712',
      accent: '#e4572e',
      text: '#1b1712',
      background: '#f7f3ea',
      font: 'serif',
      density: 'comfortable',
      radius: 18
    }
  },
  {
    key: 'midnight',
    theme: {
      template: 'midnight',
      primary: '#d9ff57',
      accent: '#5eead4',
      text: '#f2f0eb',
      background: '#101216',
      font: 'sans',
      density: 'comfortable',
      radius: 14
    }
  },
  {
    key: 'ocean',
    theme: {
      template: 'ocean',
      primary: '#1f5fbf',
      accent: '#0e9f9a',
      text: '#12293c',
      background: '#f1f7fb',
      font: 'sans',
      density: 'comfortable',
      radius: 16
    }
  },
  {
    key: 'forest',
    theme: {
      template: 'forest',
      primary: '#2f6b46',
      accent: '#c0702c',
      text: '#1d2a22',
      background: '#f4f2e9',
      font: 'round',
      density: 'spacious',
      radius: 20
    }
  },
  {
    key: 'blush',
    theme: {
      template: 'blush',
      primary: '#a83b52',
      accent: '#b98a5e',
      text: '#33201f',
      background: '#fdf4f2',
      font: 'serif',
      density: 'comfortable',
      radius: 22
    }
  }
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
  return {
    '--p-bg': theme.background,
    '--p-text': theme.text,
    '--p-primary': theme.primary,
    '--p-accent': theme.accent,
    '--p-font': FONTS[theme.font]?.stack ?? FONTS.sans.stack,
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
