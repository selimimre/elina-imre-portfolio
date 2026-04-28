'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useRef } from 'react'

export default function Services() {
  const t = useTranslations('services')
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.reveal').forEach((child, i) => {
            setTimeout(() => child.classList.add('visible'), i * 70)
          })
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const items = [0, 1, 2, 3, 4, 5, 6].map((i) => t(`items.${i}`))

  return (
    <section className="bg-white section-spacing" ref={ref}>
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left */}
          <div>
            <p className="reveal section-label mb-4">{t('label')}</p>
            <h2 className="reveal section-title mb-6">{t('title')}</h2>
            <p className="reveal body-text mb-8">{t('body')}</p>
            <p className="reveal font-sans text-sm text-coral font-medium italic">
              {t('note')}
            </p>

            <div className="reveal mt-10">
              <a href="#contact" className="btn-primary">
                Start a conversation
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right: service list */}
          <div className="space-y-3">
            {items.map((item, i) => (
              <div
                key={i}
                className="reveal group flex items-center gap-4 p-4 rounded-xl hover:bg-linen transition-colors cursor-default"
              >
                <div className="w-2 h-2 rounded-full bg-coral flex-shrink-0 group-hover:scale-125 transition-transform" />
                <span className="font-sans text-base text-ink/80 font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
