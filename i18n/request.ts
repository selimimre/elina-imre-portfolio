import { getRequestConfig } from 'next-intl/server'

const locales = ['en', 'tr', 'ru', 'uk']

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = (await requestLocale) ?? 'en'
  const safeLocale = locales.includes(locale) ? locale : 'en'

  return {
    locale: safeLocale,
    messages: (await import(`../messages/${safeLocale}.json`)).default,
  }
})
