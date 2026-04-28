import { MetadataRoute } from 'next'

const baseUrl = 'https://www.elinaimre.com'
const locales = ['en', 'tr', 'ru', 'uk']

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: locale === 'en' ? baseUrl : `${baseUrl}/${locale}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: locale === 'en' ? 1 : 0.8,
  }))
}
