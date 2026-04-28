'use client'

import { useTranslations, useLocale } from 'next-intl'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'

const locales = [
  { code: 'en', label: 'EN' },
  { code: 'tr', label: 'TR' },
  { code: 'ru', label: 'RU' },
  { code: 'uk', label: 'UK' },
]

export default function Navigation() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { key: 'about', href: '#about' },
    { key: 'expertise', href: '#expertise' },
    { key: 'work', href: '#work' },
    { key: 'contact', href: '#contact' },
  ]

  // Build locale-switched path
  const getLocalePath = (targetLocale: string) => {
    const segments = pathname.split('/').filter(Boolean)
    const isLocaleSegment = locales.some((l) => l.code === segments[0])
    if (isLocaleSegment) segments[0] = targetLocale
    else segments.unshift(targetLocale)
    const path = '/' + segments.join('/')
    // Default locale (en) has no prefix
    return targetLocale === 'en' ? path.replace(/^\/en/, '') || '/' : path
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-linen/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="site-container">
        <nav className="flex items-center justify-between h-16 md:h-20">
          {/* Logo / Name */}
          <Link
            href={locale === 'en' ? '/' : `/${locale}`}
            className="font-display text-xl font-semibold text-ink tracking-tight hover:text-coral transition-colors"
          >
            Elina Imre
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(({ key, href }) => (
              <a
                key={key}
                href={href}
                className="font-sans text-sm font-medium text-ink/60 hover:text-ink transition-colors"
              >
                {t(key as 'about' | 'expertise' | 'work' | 'contact')}
              </a>
            ))}
          </div>

          {/* Right side: locale switcher + availability + mobile hamburger */}
          <div className="flex items-center gap-4">
            {/* Locale switcher */}
            <div className="hidden sm:flex items-center gap-1">
              {locales.map((l) => (
                <Link
                  key={l.code}
                  href={getLocalePath(l.code)}
                  className={`font-sans text-xs font-semibold px-2 py-1 rounded transition-colors ${
                    locale === l.code
                      ? 'text-coral'
                      : 'text-ink/40 hover:text-ink/70'
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </div>

            {/* Available badge */}
            <a
              href="#contact"
              className="hidden lg:flex items-center gap-2 bg-coral/10 text-coral font-sans text-xs font-semibold px-3 py-1.5 rounded-full hover:bg-coral hover:text-white transition-all"
            >
              <span className="w-1.5 h-1.5 bg-coral rounded-full animate-pulse" />
              {t('available')}
            </a>

            {/* Mobile hamburger */}
            <button
              className="md:hidden flex flex-col gap-1.5 p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span
                className={`w-5 h-0.5 bg-ink transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
              />
              <span
                className={`w-5 h-0.5 bg-ink transition-all ${menuOpen ? 'opacity-0' : ''}`}
              />
              <span
                className={`w-5 h-0.5 bg-ink transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
              />
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-96' : 'max-h-0'
        } bg-linen/98 backdrop-blur-md border-t border-ink/5`}
      >
        <div className="site-container py-6 flex flex-col gap-5">
          {navLinks.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              className="font-display text-2xl text-ink/80 hover:text-coral transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {t(key as 'about' | 'expertise' | 'work' | 'contact')}
            </a>
          ))}
          <div className="flex items-center gap-3 pt-2 border-t border-ink/10">
            {locales.map((l) => (
              <Link
                key={l.code}
                href={getLocalePath(l.code)}
                className={`font-sans text-sm font-semibold px-2 py-1 ${
                  locale === l.code ? 'text-coral' : 'text-ink/40'
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
