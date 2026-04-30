'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useRef } from 'react'
import Image from 'next/image'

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

          {/* Right: photo */}
          <div className="reveal relative">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-ash/20">
              <Image
                src="/elina-photo.jpg"
                alt="Elina Imre — Senior Graphic Designer"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />

              {/* Credential badge */}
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

            {/* Floating accents */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-coral/15 -z-10" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-teal/10 -z-10" />
          </div>
        </div>

        {/* Recognition strip */}
        <div className="reveal mt-16 md:mt-20">
          <p className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-ink/40 mb-6">
            Selected International Exhibitions
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {[
              {
                src: '/about/recognition/dubai-1.jpg',
                year: '2023',
                title: 'Exhibiting Artist',
                venue: 'Arts DAO Fest · Dubai',
                description: 'Selected to showcase digital illustrations at Dubai\'s first large-scale decentralised art festival. Brought digital-native work into a physical, high-profile gallery setting alongside the Arts DAO community.',
              },
              {
                src: '/about/recognition/ny-2025.jpg',
                year: '2025',
                title: 'International Artist Showcase',
                venue: 'New York City',
                description: 'Chosen through a competitive curatorial process to exhibit at one of the world\'s largest digital art gatherings in New York City — participating in the global Artist Showcase alongside international creators.',
              },
              {
                src: '/about/recognition/times-square-2026.jpg',
                year: '2026',
                title: 'Times Square Billboard Feature',
                venue: 'New York City',
                description: 'Selected from a global pool of creators to have digital artwork featured on the iconic Times Square billboards, reaching an audience of thousands in the heart of New York City.',
              },
            ].map((ev) => (
              <div key={ev.src} className="rounded-2xl overflow-hidden border border-ash/20 bg-linen/50">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={ev.src}
                    alt={`${ev.title} — ${ev.venue}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="font-sans text-[10px] font-bold tracking-widest uppercase bg-black/50 text-white/80 px-2 py-1 rounded-full">
                      {ev.year}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <p className="font-sans text-xs font-bold text-ink mb-0.5">{ev.title}</p>
                  <p className="font-sans text-[11px] text-coral font-medium mb-3">{ev.venue}</p>
                  <p className="font-sans text-xs text-ink/55 leading-relaxed">{ev.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
