'use client'

import { useTranslations, useMessages } from 'next-intl'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import type { PortfolioProject } from '@/types/portfolio'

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

const fallbackAccents = ['coral', 'teal', 'ash', 'chiffon']

type WorkMessages = {
  work: { items: Array<{ deliverables: string[] }> }
}

export default function Work({ portfolioProjects = [] }: { portfolioProjects?: PortfolioProject[] }) {
  const t = useTranslations('work')
  const messages = useMessages() as unknown as WorkMessages
  const ref = useRef<HTMLElement>(null)
  const useRealProjects = portfolioProjects.length > 0
  const [imageIndices, setImageIndices] = useState<Record<string, number>>({})

  const getIdx = (key: string) => imageIndices[key] ?? 0
  const prevImg = (key: string, total: number, e: React.MouseEvent) => {
    e.stopPropagation()
    setImageIndices(p => ({ ...p, [key]: ((p[key] ?? 0) - 1 + total) % total }))
  }
  const nextImg = (key: string, total: number, e: React.MouseEvent) => {
    e.stopPropagation()
    setImageIndices(p => ({ ...p, [key]: ((p[key] ?? 0) + 1) % total }))
  }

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

  // Placeholder items from translations (shown when no real projects yet)
  const placeholderItems = [0, 1, 2, 3].map((i) => ({
    key: String(i),
    category: t(`items.${i}.category`),
    title: t(`items.${i}.title`),
    body: t(`items.${i}.body`),
    deliverables: (messages.work.items[i]?.deliverables ?? []) as string[],
    accent: fallbackAccents[i],
    confidential: true,
    images: [] as string[],
  }))

  const displayItems = useRealProjects
    ? portfolioProjects.map((p) => ({
        key: p.id,
        category: p.category,
        title: p.title,
        body: p.brief,
        deliverables: p.deliverables,
        accent: p.accent,
        confidential: p.confidential,
        images: p.images,
      }))
    : placeholderItems

  return (
    <section id="work" className="bg-linen section-spacing" ref={ref}>
      <div className="site-container">
        {/* Header */}
        <div className="max-w-2xl mb-14 md:mb-20">
          <p className="reveal section-label mb-4">{t('label')}</p>
          <h2 className="reveal section-title">{t('title')}</h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {displayItems.map((item) => (
            <article
              key={item.key}
              className={`reveal bg-white rounded-2xl overflow-hidden border-l-4 ${borderMap[item.accent]} group hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}
            >
              {/* Image carousel (if available) */}
              {item.images.length > 0 ? (
                <div className="relative h-[290px] overflow-hidden">
                  <Image
                    src={item.images[getIdx(item.key)]}
                    alt={`${item.title} — image ${getIdx(item.key) + 1}`}
                    fill
                    className="object-cover transition-opacity duration-300"
                  />
                  {item.images.length > 1 && (
                    <>
                      <button
                        onClick={(e) => prevImg(item.key, item.images.length, e)}
                        className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors"
                        aria-label="Previous image"
                      >
                        ‹
                      </button>
                      <button
                        onClick={(e) => nextImg(item.key, item.images.length, e)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors"
                        aria-label="Next image"
                      >
                        ›
                      </button>
                      <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5">
                        {item.images.map((_, i) => (
                          <span
                            key={i}
                            className={`block w-1.5 h-1.5 rounded-full transition-colors ${i === getIdx(item.key) ? 'bg-white' : 'bg-white/40'}`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className={`h-1.5 ${dotMap[item.accent]}`} />
              )}

              <div className="p-7 md:p-8">
                {/* Category + confidential badge */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className={`inline-flex items-center font-sans text-xs font-bold px-3 py-1.5 rounded-full ${accentMap[item.accent]}`}>
                    {item.category}
                  </span>
                  {item.confidential && (
                    <span className="inline-flex items-center gap-1.5 font-sans text-xs text-ink/40 border border-ink/10 px-3 py-1.5 rounded-full">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <rect x="2" y="4" width="6" height="5" rx="1" stroke="currentColor" strokeWidth="1" />
                        <path d="M3.5 4V3a1.5 1.5 0 013 0v1" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                      </svg>
                      {t('confidentialBadge')}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl md:text-3xl font-semibold text-ink mb-4 leading-tight">
                  {item.title}
                </h3>
                <p className="font-sans text-sm text-ink/60 leading-relaxed mb-6">
                  {item.body}
                </p>

                {item.deliverables.length > 0 && (
                  <div>
                    <p className="font-sans text-xs font-semibold text-ink/40 tracking-widest uppercase mb-3">
                      {t('deliverables')}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.deliverables.map((d) => (
                        <span key={d} className="font-sans text-xs text-ink/60 bg-linen px-3 py-1 rounded-full">
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
