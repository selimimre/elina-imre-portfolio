import createMiddleware from 'next-intl/middleware'

export default createMiddleware({
  locales: ['en', 'tr', 'ru', 'uk'],
  defaultLocale: 'en',
  localePrefix: 'as-needed', // /en → /, /tr → /tr, /ru → /ru, /uk → /uk
})

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
