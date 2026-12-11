import type { CustomFontConfig } from '~/types/profile'

const MAX_CSS_LENGTH = 6000
const MAX_RULES = 40

/** 仅允许排版、配色、边框与间距类属性，避免覆盖布局或屏蔽交互 */
const ALLOWED_PROPERTIES = new Set([
  'color',
  'background',
  'background-color',
  'background-image',
  'background-size',
  'background-position',
  'background-repeat',
  'border',
  'border-top',
  'border-right',
  'border-bottom',
  'border-left',
  'border-color',
  'border-style',
  'border-width',
  'border-radius',
  'box-shadow',
  'text-shadow',
  'outline',
  'outline-color',
  'outline-offset',
  'font-family',
  'font-size',
  'font-weight',
  'font-style',
  'line-height',
  'letter-spacing',
  'word-spacing',
  'text-align',
  'text-transform',
  'text-decoration',
  'text-decoration-color',
  'text-underline-offset',
  'white-space',
  'opacity',
  'padding',
  'padding-top',
  'padding-right',
  'padding-bottom',
  'padding-left',
  'margin',
  'margin-top',
  'margin-right',
  'margin-bottom',
  'margin-left',
  'gap',
  'row-gap',
  'column-gap',
  'width',
  'max-width',
  'min-width',
  'height',
  'max-height',
  'min-height',
  'filter',
  'transform',
  'transition'
])

function safeValue(value: string): boolean {
  if (!value || value.length > 200) return false
  if (/[<>\\]/.test(value)) return false
  const lower = value.toLowerCase()
  if (
    lower.includes('url(') ||
    lower.includes('image-set') ||
    lower.includes('expression') ||
    lower.includes('javascript') ||
    lower.includes('@import')
  ) {
    return false
  }
  return /^[\w\s#%,.()\-+/:'"*!]+$/.test(value)
}

/** 选择器只允许普通 CSS 语法，并自动限制在 .profile-root 作用域内 */
function safeSelector(selector: string): string {
  const value = selector.trim().replace(/\s+/g, ' ')
  if (!value || value.length > 120) return ''
  if (/[<@\\]/.test(value)) return ''
  if (!/^[a-zA-Z0-9\s.,#:_\-\[\]="'()*+~>]+$/.test(value)) return ''
  if (
    value === '.profile-root' ||
    value.startsWith('.profile-root ') ||
    value.startsWith('.profile-root:') ||
    value.startsWith('.profile-root.') ||
    value.startsWith('.profile-root[')
  ) {
    return value
  }
  if (value.startsWith(':')) return `.profile-root${value}`
  return `.profile-root ${value}`
}

/**
 * 受控自定义 CSS：逐条解析并重建规则，丢弃 @规则、危险取值与白名单外属性。
 * 输出不含 `<`，因此无法闭合 style 标签；`>` 只允许作为选择器组合器。
 */
export function sanitizeCustomCss(value: unknown): string {
  if (typeof value !== 'string' || !value.trim()) return ''
  const source = value.slice(0, MAX_CSS_LENGTH).replace(/\/\*[\s\S]*?\*\//g, '')
  const rules: string[] = []

  for (const chunk of source.split('}')) {
    if (rules.length >= MAX_RULES) break
    const brace = chunk.indexOf('{')
    if (brace === -1) continue
    const selectorText = chunk.slice(0, brace).trim()
    const body = chunk.slice(brace + 1)
    if (!selectorText || selectorText.includes('@')) continue

    const selectors = selectorText
      .split(',')
      .map((selector) => safeSelector(selector))
      .filter(Boolean)
    if (!selectors.length) continue

    const declarations: string[] = []
    for (const line of body.split(';')) {
      const colon = line.indexOf(':')
      if (colon === -1) continue
      const property = line.slice(0, colon).trim().toLowerCase()
      const val = line.slice(colon + 1).trim()
      if (!ALLOWED_PROPERTIES.has(property) && !property.startsWith('--p-')) continue
      if (!safeValue(val)) continue
      declarations.push(`${property}: ${val}`)
    }
    if (!declarations.length) continue
    rules.push(`${selectors.join(', ')} { ${declarations.join('; ')} }`)
  }

  return rules.join('\n')
}

export const CUSTOM_FONT_URL_PATTERN =
  /^\/api\/uploads\/fonts\/[a-z0-9-]{1,24}\/\d{4}\/\d{2}\/[a-f0-9-]{36}\.woff2$/

export function sanitizeCustomFont(value: unknown): CustomFontConfig | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined
  const raw = value as Record<string, unknown>
  const url = typeof raw.url === 'string' ? raw.url : ''
  if (!CUSTOM_FONT_URL_PATTERN.test(url)) return undefined
  const name = typeof raw.name === 'string' ? raw.name.trim().slice(0, 80) : ''
  return { name: name || 'Brand font', url }
}
