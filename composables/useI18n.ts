import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  LOCALE_META,
  LOCALES,
  SUPPORTED_LOCALES,
  type Locale
} from '~/i18n/config'
import type { Messages } from '~/i18n/locales/zh'

/**
 * 自动收集 i18n/locales 下的所有语言文件。
 * 新增语言时只需添加一个同名 .ts 文件，并在 i18n/config.ts 注册即可。
 */
const modules = import.meta.glob<{ default: Messages }>('../i18n/locales/*.ts', { eager: true })

const MESSAGES: Partial<Record<Locale, Messages>> = Object.fromEntries(
  Object.entries(modules).map(([path, mod]) => {
    const code = path.match(/([^/]+)\.ts$/)?.[1] ?? ''
    return [code, mod.default]
  })
)

function resolve(tree: unknown, key: string): unknown {
  return key.split('.').reduce<unknown>((acc, part) => {
    if (!acc || typeof acc !== 'object') return undefined
    return (acc as Record<string, unknown>)[part]
  }, tree)
}

function interpolate(value: string, params?: Record<string, string | number>): string {
  if (!params) return value
  return Object.entries(params).reduce(
    (text, [name, replacement]) => text.split(`{${name}}`).join(String(replacement)),
    value
  )
}

export function useI18n() {
  const locale = useState<Locale>('personhub.locale', () => DEFAULT_LOCALE)
  const cookie = useCookie<Locale>(LOCALE_COOKIE, {
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
    path: '/'
  })

  /** 翻译指定 key，支持 {name} 形式的占位符 */
  function t(key: string, params?: Record<string, string | number>): string {
    const current = resolve(MESSAGES[locale.value] ?? MESSAGES[DEFAULT_LOCALE], key)
    const fallback = resolve(MESSAGES[DEFAULT_LOCALE], key)
    const value = typeof current === 'string' ? current : typeof fallback === 'string' ? fallback : key
    return interpolate(value, params)
  }

  /** 获取结构化文案（数组 / 对象），用于列表类内容 */
  function tm<T = unknown>(key: string): T {
    const current = resolve(MESSAGES[locale.value] ?? MESSAGES[DEFAULT_LOCALE], key)
    const fallback = resolve(MESSAGES[DEFAULT_LOCALE], key)
    return (current ?? fallback) as T
  }

  function setLocale(next: Locale): void {
    if (!SUPPORTED_LOCALES.includes(next)) return
    locale.value = next
    cookie.value = next
    if (import.meta.client) {
      document.documentElement.lang = LOCALE_META[next].htmlLang
    }
  }

  const localeMeta = computed(() => LOCALE_META[locale.value] ?? LOCALE_META[DEFAULT_LOCALE])

  return {
    locale,
    localeMeta,
    locales: LOCALES,
    t,
    tm,
    setLocale
  }
}
