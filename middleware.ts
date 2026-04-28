import createMiddleware from 'next-intl/middleware'

export default createMiddleware({
  locales: ['en', 'tr', 'ru', 'uk'],
  defaultLocale: 'en',
  localePrefix: 'as-needed', // /en → /, /tr → /tr, /ru → /ru, /uk → /uk
  localeDetection: false,    // URL is the source of truth; ignore Accept-Language header
})

export const config = {
  matcher: ['/((?!api|_next|_vercel|admin|.*\\..*).*)'],
}
