'use client'

import { useTranslations, useLocale } from 'next-intl'
import Link from 'next/link'

const year = new Date().getFullYear()

export default function Footer() {
  const t = useTranslations('footer')
  const locale = useLocale()
  const prefix = locale === 'en' ? '' : `/${locale}`

  const navLinks = [
    { label: t('links.0'), href: `${prefix}/#about` },
    { label: t('links.1'), href: `${prefix}/#expertise` },
    { label: t('links.2'), href: `${prefix}/#work` },
    { label: t('links.3'), href: `${prefix}/#contact` },
  ]

  return (
    <footer className="bg-ink py-14">
      <div className="site-container">
        {/* Top row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-white/10">
          {/* Brand */}
          <div>
            <Link
              href={locale === 'en' ? '/' : `/${locale}`}
              className="font-display text-2xl font-semibold text-linen hover:text-coral transition-colors"
            >
              Elina Imre
            </Link>
            <p className="font-sans text-xs text-linen/30 mt-1">{t('tagline')}</p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap gap-6">
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="font-sans text-sm text-linen/40 hover:text-linen transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Social */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com/in/elinataranenko/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-coral/20 transition-colors"
              aria-label="LinkedIn"
            >
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                <rect x="1" y="1" width="13" height="13" rx="2" stroke="#e6ebe0" strokeWidth="1.1" />
                <path d="M4.5 6v5.5M4.5 4v.5" stroke="#e6ebe0" strokeWidth="1.1" strokeLinecap="round" />
                <path d="M7.5 11.5V9.25a2 2 0 014 0v2.25M7.5 6v5.5" stroke="#e6ebe0" strokeWidth="1.1" strokeLinecap="round" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/elinaimre"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-coral/20 transition-colors"
              aria-label="Instagram"
            >
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                <rect x="2" y="2" width="11" height="11" rx="3" stroke="#e6ebe0" strokeWidth="1.1" />
                <circle cx="7.5" cy="7.5" r="2.5" stroke="#e6ebe0" strokeWidth="1.1" />
                <circle cx="11" cy="4" r="0.75" fill="#e6ebe0" />
              </svg>
            </a>
            <a
              href="mailto:elinaimreart@outlook.com"
              className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-coral/20 transition-colors"
              aria-label="Email"
            >
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                <rect x="1.5" y="3.5" width="12" height="8.5" rx="1.5" stroke="#e6ebe0" strokeWidth="1.1" />
                <path d="M1.5 5.5l6 4 6-4" stroke="#e6ebe0" strokeWidth="1.1" strokeLinecap="round" />
              </svg>
            </a>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-8">
          <p className="font-sans text-xs text-linen/25">
            © {year} Elina Imre. {t('rights')}
          </p>
          <p className="font-sans text-xs text-linen/25">{t('madeWith')}</p>
        </div>
      </div>
    </footer>
  )
}
