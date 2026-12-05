import { getRequestHeader } from 'h3'
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  LOCALE_META,
  detectLocaleFromHeader,
  normalizeLocale,
  type Locale
} from '~/i18n/config'

export default defineNuxtPlugin(() => {
  const locale = useState<Locale>('personhub.locale', () => DEFAULT_LOCALE)
  const cookie = useCookie<Locale | null>(LOCALE_COOKIE)
  const route = useRoute()
  const { t } = useI18n()

  const fromQuery = normalizeLocale(route.query.lang as string | undefined)
  const fromCookie = normalizeLocale(cookie.value)
  let detected: Locale | null = fromQuery ?? fromCookie

  if (!detected && import.meta.server) {
    const event = useRequestEvent()
    detected = detectLocaleFromHeader(event ? getRequestHeader(event, 'accept-language') : null)
  }
  if (!detected && import.meta.client) {
    detected = normalizeLocale(navigator.language)
  }

  const initial = detected ?? DEFAULT_LOCALE
  locale.value = initial
  if (cookie.value !== initial) cookie.value = initial

  useHead(() => ({
    htmlAttrs: { lang: LOCALE_META[locale.value].htmlLang },
    title: t('meta.title'),
    meta: [
      { name: 'description', content: t('meta.description') },
      { property: 'og:title', content: t('meta.title') },
      { property: 'og:description', content: t('meta.ogDescription') }
    ]
  }))

  watch(locale, (value) => {
    if (!import.meta.client) return
    document.documentElement.lang = LOCALE_META[value].htmlLang
  })
})
