export type Locale = 'zh' | 'en'

export interface LocaleMeta {
  code: Locale
  label: string
  short: string
  htmlLang: string
}

export const DEFAULT_LOCALE: Locale = 'zh'

export const LOCALE_COOKIE = 'personhub_locale'

export const SUPPORTED_LOCALES: Locale[] = ['zh', 'en']

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  zh: { code: 'zh', label: '中文', short: '中', htmlLang: 'zh-CN' },
  en: { code: 'en', label: 'English', short: 'EN', htmlLang: 'en' }
}

export const LOCALES: LocaleMeta[] = SUPPORTED_LOCALES.map((code) => LOCALE_META[code])

/** 将 Accept-Language / navigator.language 等值归一化为受支持的语言 */
export function normalizeLocale(value?: string | null): Locale | null {
  if (!value) return null
  const lower = value.toLowerCase()
  if (lower === 'zh' || lower.startsWith('zh-')) return 'zh'
  if (lower === 'en' || lower.startsWith('en-')) return 'en'
  return SUPPORTED_LOCALES.includes(lower as Locale) ? (lower as Locale) : null
}

/** 从 Accept-Language 头中挑选第一个受支持的语言 */
export function detectLocaleFromHeader(header?: string | null): Locale | null {
  if (!header) return null
  for (const part of header.split(',')) {
    const code = part.split(';')[0]?.trim()
    const matched = normalizeLocale(code)
    if (matched) return matched
  }
  return null
}
