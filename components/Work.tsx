'use client'

import { useTranslations, useMessages } from 'next-intl'
import { useEffect, useRef } from 'react'

const accentMap: Record<string, string> = {
  coral: 'bg-coral text-white',
  teal: 'bg-teal text-white',
  ash: 'bg-ash text-ink',
  chiffon: 'bg-chiffon text-ink',
}

const borderMap: Record<string, string> = {
  coral: 'border-l-coral',
  teal: 'border-l-teal',
  ash: 'border-l-ash',
  chiffon: 'border-l-chiffon',
}

const dotMap: Record<string, string> = {
  coral: 'bg-coral',
  teal: 'bg-teal',
  ash: 'bg-ash',
  chiffon: 'bg-[#f4f1bb]',
}

const accents = ['coral', 'teal', 'ash', 'chiffon']

type WorkMessages = {
  work: { items: Array<{ deliverables: string[] }> }
}

export default function Work() {
  const t = useTranslations('work')
  const messages = useMessages() as unknown as WorkMessages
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
    category: t(`items.${i}.category`),
    title: t(`items.${i}.title`),
    body: t(`items.${i}.body`),
    deliverables: (messages.work.items[i]?.deliverables ?? []) as string[],
    accent: accents[i],
  }))

  return (
    <section id="work" className="bg-linen section-spacing" ref={ref}>
      <div className="site-container">
        {/* Header */}
        <div className="max-w-2xl mb-14 md:mb-20">
          <p className="reveal section-label mb-4">{t('label')}</p>
          <h2 className="reveal section-title">{t('title')}</h2>
        </div>

        {/* Case study cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {items.map((item, i) => (
            <article
              key={i}
              className={`reveal bg-white rounded-2xl overflow-hidden border-l-4 ${borderMap[item.accent]} group hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}
            >
              {/* Color strip header */}
              <div className={`h-1.5 ${dotMap[item.accent]}`} />

              <div className="p-7 md:p-8">
                {/* Category + confidential badge */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className={`inline-flex items-center font-sans text-xs font-bold px-3 py-1.5 rounded-full ${accentMap[item.accent]}`}>
                    {item.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-sans text-xs text-ink/40 border border-ink/10 px-3 py-1.5 rounded-full">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <rect x="2" y="4" width="6" height="5" rx="1" stroke="currentColor" strokeWidth="1" />
                      <path d="M3.5 4V3a1.5 1.5 0 013 0v1" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                    </svg>
                    {t('confidentialBadge')}
                  </span>
                </div>

                <h3 className="font-display text-2xl md:text-3xl font-semibold text-ink mb-4 leading-tight">
                  {item.title}
                </h3>
                <p className="font-sans text-sm text-ink/60 leading-relaxed mb-6">
                  {item.body}
                </p>

                {/* Deliverables */}
                <div>
                  <p className="font-sans text-xs font-semibold text-ink/40 tracking-widest uppercase mb-3">
                    {t('deliverables')}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.deliverables.map((d) => (
                      <span
                        key={d}
                        className="font-sans text-xs text-ink/60 bg-linen px-3 py-1 rounded-full"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
