'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useRef } from 'react'

export default function About() {
  const t = useTranslations('about')
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.reveal').forEach((child, i) => {
            setTimeout(() => child.classList.add('visible'), i * 100)
          })
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const stats = [
    { value: t('stat1Value'), label: t('stat1Label') },
    { value: t('stat2Value'), label: t('stat2Label') },
    { value: t('stat3Value'), label: t('stat3Label') },
  ]

  return (
    <section id="about" className="bg-white section-spacing" ref={ref}>
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: text */}
          <div>
            <p className="reveal section-label mb-4">{t('label')}</p>
            <h2 className="reveal section-title mb-8">{t('title')}</h2>
            <div className="reveal space-y-4 mb-10">
              <p className="body-text">{t('body1')}</p>
              <p className="body-text">{t('body2')}</p>
              <p className="body-text">{t('body3')}</p>
            </div>

            {/* Stats */}
            <div className="reveal grid grid-cols-3 gap-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-4xl md:text-5xl font-bold text-coral leading-none mb-1">
                    {stat.value}
                  </div>
                  <div className="font-sans text-xs text-ink/50 leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: visual placeholder (swap with photo) */}
          <div className="reveal relative">
            {/* Photo slot — replace src with her actual photo */}
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-ash/30">
              {/* Decorative elements that look good without a photo */}
              <div className="absolute inset-0 flex flex-col">
                <div className="flex-1 bg-gradient-to-br from-chiffon to-ash/40" />
                <div className="h-1/3 bg-gradient-to-t from-dark/20 to-transparent" />
              </div>
              {/* Placeholder text overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center px-8">
                  <div className="font-display text-6xl font-bold text-teal/40 italic mb-2">EI</div>
                  <div className="font-sans text-xs text-ink/30 tracking-widest uppercase">Photo coming soon</div>
                </div>
              </div>

              {/* NDA-safe badge */}
              <div className="absolute bottom-5 left-5 right-5">
                <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-3 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-coral flex items-center justify-center flex-shrink-0">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M7 1L9 5.5H13.5L10 8.5L11.5 13L7 10.5L2.5 13L4 8.5L0.5 5.5H5L7 1Z" fill="white" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-sans text-xs font-bold text-ink">International Travel Group</div>
                    <div className="font-sans text-xs text-ink/50">10+ years · Multiple brands</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating accent */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-coral/15 -z-10" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-teal/10 -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
