'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useRef } from 'react'

const icons = [
  // Brand Identity
  <svg key="0" width="28" height="28" viewBox="0 0 28 28" fill="none">
    <circle cx="14" cy="14" r="9" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="14" cy="14" r="4" fill="currentColor" opacity="0.3" />
    <path d="M14 5v4M14 19v4M5 14h4M19 14h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>,
  // Print
  <svg key="1" width="28" height="28" viewBox="0 0 28 28" fill="none">
    <rect x="6" y="4" width="16" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" />
    <path d="M9 20h10M9 24h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M6 14h16v8H6z" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="19" cy="18" r="1" fill="currentColor" />
  </svg>,
  // Digital
  <svg key="2" width="28" height="28" viewBox="0 0 28 28" fill="none">
    <rect x="3" y="6" width="22" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M10 24h8M14 20v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M8 13l3 3 3-4 3 3 3-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  // Social Media
  <svg key="3" width="28" height="28" viewBox="0 0 28 28" fill="none">
    <circle cx="8" cy="14" r="3" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="20" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="20" cy="20" r="3" stroke="currentColor" strokeWidth="1.5" />
    <path d="M11 13l6-3M11 15l6 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>,
]

export default function Expertise() {
  const t = useTranslations('expertise')
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.reveal').forEach((child, i) => {
            setTimeout(() => child.classList.add('visible'), i * 80)
          })
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const items = [0, 1, 2, 3].map((i) => ({
    number: t(`items.${i}.number`),
    title: t(`items.${i}.title`),
    body: t(`items.${i}.body`),
  }))

  const accentColors = ['text-coral', 'text-teal', 'text-coral', 'text-teal']
  const bgColors = ['bg-coral/5 hover:bg-coral/10', 'bg-teal/5 hover:bg-teal/10', 'bg-coral/5 hover:bg-coral/10', 'bg-teal/5 hover:bg-teal/10']

  return (
    <section id="expertise" className="bg-linen section-spacing" ref={ref}>
      <div className="site-container">
        {/* Header */}
        <div className="max-w-2xl mb-14 md:mb-20">
          <p className="reveal section-label mb-4">{t('label')}</p>
          <h2 className="reveal section-title">{t('title')}</h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {items.map((item, i) => (
            <div
              key={i}
              className={`reveal group rounded-2xl p-7 transition-all duration-300 cursor-default ${bgColors[i]}`}
            >
              {/* Number + icon row */}
              <div className="flex items-start justify-between mb-6">
                <span className={`font-display text-5xl font-bold ${accentColors[i]} opacity-20 leading-none`}>
                  {item.number}
                </span>
                <div className={`${accentColors[i]} opacity-60 group-hover:opacity-100 transition-opacity`}>
                  {icons[i]}
                </div>
              </div>

              <h3 className="font-display text-2xl font-semibold text-ink mb-3 leading-tight">
                {item.title}
              </h3>
              <p className="font-sans text-sm text-ink/60 leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
