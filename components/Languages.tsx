'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useRef } from 'react'

export default function Languages() {
  const t = useTranslations('languages')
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

  const items = [0, 1, 2, 3].map((i) => ({
    lang: t(`items.${i}.lang`),
    native: t(`items.${i}.native`),
    flag: t(`items.${i}.flag`),
  }))

  const titleParts = t('title').split('\n')

  return (
    <section className="bg-white section-spacing" ref={ref}>
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: big typographic statement */}
          <div>
            <p className="reveal section-label mb-4">{t('label')}</p>
            <h2
              className="reveal font-display font-bold text-ink leading-none mb-6"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 6rem)' }}
            >
              {titleParts.map((part, i) => (
                <span key={i} className="block">
                  {i === 0 ? part : (
                    <>
                      {part}
                      <span className="text-coral">.</span>
                    </>
                  )}
                </span>
              ))}
            </h2>
            <p className="reveal body-text max-w-md mb-8">{t('body')}</p>
            <p className="reveal font-sans text-sm text-teal font-medium leading-relaxed max-w-md">
              {t('cta')}
            </p>
          </div>

          {/* Right: language cards */}
          <div className="grid grid-cols-2 gap-4">
            {items.map((item, i) => (
              <div
                key={i}
                className={`reveal rounded-2xl p-6 flex flex-col gap-3 transition-all duration-200 hover:-translate-y-1 ${
                  i % 2 === 0 ? 'bg-linen' : 'bg-linen'
                }`}
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                {/* Flag + number */}
                <div className="flex items-center justify-between">
                  <span className="text-3xl leading-none">{item.flag}</span>
                  <span className="font-display text-4xl font-bold text-ink/10 leading-none">
                    0{i + 1}
                  </span>
                </div>

                {/* Native name — the hero element */}
                <div className="font-display text-2xl md:text-3xl font-semibold text-ink leading-tight">
                  {item.native}
                </div>

                {/* English label */}
                <div className="font-sans text-xs text-ink/40 tracking-wide uppercase">
                  {item.lang}
                </div>

                {/* Native fluency indicator */}
                <div className="flex items-center gap-1.5 mt-auto">
                  {[1, 2, 3, 4, 5].map((dot) => (
                    <div
                      key={dot}
                      className={`h-1 rounded-full flex-1 ${
                        dot <= 5 ? 'bg-coral' : 'bg-ink/10'
                      }`}
                    />
                  ))}
                  <span className="font-sans text-xs text-ink/30 ml-1">Native</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
