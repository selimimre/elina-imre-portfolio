'use client'

import { useTranslations, useLocale } from 'next-intl'
import Link from 'next/link'
import Image from 'next/image'

import { useState, useEffect } from 'react'

// Locale switching must use a full-page navigation (plain <a>) so the
// next-intl middleware can intercept and rewrite the request correctly.
// Next.js client-side Link navigation bypasses the middleware for RSC fetches,
// causing the locale to not update when switching to the default (en) locale.
function LocaleLink({
  code,
  label,
  className,
  onClick,
}: {
  code: string
  label: string
  className: string
  onClick?: () => void
}) {
  const href = code === 'en' ? '/' : `/${code}`
  return (
    <a href={href} className={className} onClick={onClick}>
      {label}
    </a>
  )
}

const locales = [
  { code: 'en', label: 'EN' },
  { code: 'tr', label: 'TR' },
  { code: 'ru', label: 'RU' },
  { code: 'uk', label: 'UA' },
]

export default function Navigation() {
  const t = useTranslations('nav')
  const locale = useLocale()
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
            className="hover:opacity-70 transition-opacity"
            aria-label="Elina Imre — Home"
          >
            <Image
              src="/elina-logo.svg"
              alt="Elina Imre"
              width={72}
              height={72}
              priority
            />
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
            <div className="hidden md:flex items-center gap-1">
              {locales.map((l) => (
                <LocaleLink
                  key={l.code}
                  code={l.code}
                  label={l.label}

                  className={`font-sans text-xs font-semibold px-2 py-1 rounded transition-colors ${
                    locale === l.code
                      ? 'text-coral'
                      : 'text-ink/40 hover:text-ink/70'
                  }`}
                />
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
              <LocaleLink
                key={l.code}
                code={l.code}
                label={l.label}
                className={`font-sans text-sm font-semibold px-2 py-1 ${
                  locale === l.code ? 'text-coral' : 'text-ink/40'
                }`}
                onClick={() => setMenuOpen(false)}
              />
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
