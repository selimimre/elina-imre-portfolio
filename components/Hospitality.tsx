'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useRef } from 'react'

export default function Hospitality() {
  const t = useTranslations('hospitality')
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

  const pillars = [0, 1, 2, 3, 4, 5].map((i) => t(`pillars.${i}`))

  return (
    <section className="bg-dark section-spacing relative overflow-hidden" ref={ref}>
      {/* Background decorative elements */}
      <div
        className="absolute top-[-15%] right-[-10%] w-[50vw] aspect-square rounded-full bg-teal/10 pointer-events-none"
        aria-hidden
      />
      <div
        className="absolute bottom-[-20%] left-[-5%] w-[35vw] aspect-square rounded-full bg-coral/5 pointer-events-none"
        aria-hidden
      />

      <div className="site-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left */}
          <div>
            <p className="reveal font-sans text-xs font-semibold tracking-[0.2em] uppercase text-coral mb-4">
              {t('label')}
            </p>
            <h2 className="reveal section-title-light mb-8">
              {t('title')}
            </h2>
            <p className="reveal font-sans text-base text-linen/70 leading-relaxed mb-6">
              {t('body')}
            </p>
            <div className="reveal flex items-start gap-3 bg-white/5 rounded-xl p-4">
              <div className="w-5 h-5 flex-shrink-0 mt-0.5">
                <svg viewBox="0 0 20 20" fill="none">
                  <path d="M10 2a8 8 0 100 16A8 8 0 0010 2zm0 7V6m0 5.5v.5" stroke="#ed6a5a" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <p className="font-sans text-sm text-linen/50 italic leading-relaxed">
                {t('disclaimer')}
              </p>
            </div>
          </div>

          {/* Right: pillar list */}
          <div>
            <div className="grid grid-cols-1 gap-3 mt-2">
              {pillars.map((pillar, i) => (
                <div
                  key={i}
                  className="reveal flex items-center gap-4 group"
                >
                  <div className="w-8 h-8 rounded-full border border-coral/30 flex items-center justify-center flex-shrink-0 group-hover:bg-coral/10 transition-colors">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6l3 3 5-5" stroke="#ed6a5a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <p className="font-sans text-base text-linen/80">{pillar}</p>
                </div>
              ))}
            </div>

            {/* Decorative counter */}
            <div className="reveal mt-12 pt-10 border-t border-white/10 grid grid-cols-2 gap-8">
              <div>
                <div className="font-display text-5xl font-bold text-coral leading-none mb-1">10+</div>
                <div className="font-sans text-xs text-linen/40 tracking-wide uppercase">Years in hospitality</div>
              </div>
              <div>
                <div className="font-display text-5xl font-bold text-teal leading-none mb-1">4×</div>
                <div className="font-sans text-xs text-linen/40 tracking-wide uppercase">Language markets</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
