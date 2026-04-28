'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const t = useTranslations('hero')
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.reveal').forEach((child, i) => {
            setTimeout(() => child.classList.add('visible'), i * 120)
          })
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const nameParts = t('name').split('\n')

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-linen flex flex-col justify-center overflow-hidden"
      ref={ref}
    >
      {/* Decorative coral circle */}
      <div
        className="absolute top-[-10%] right-[-8%] w-[45vw] md:w-[38vw] aspect-square rounded-full bg-coral/15 pointer-events-none"
        aria-hidden
      />
      {/* Decorative teal circle */}
      <div
        className="absolute bottom-[10%] left-[-6%] w-[25vw] md:w-[18vw] aspect-square rounded-full bg-teal/10 pointer-events-none"
        aria-hidden
      />

      <div className="site-container pt-28 md:pt-32 pb-16 relative z-10">
        <div className="max-w-5xl">
          {/* Role label */}
          <p className="reveal section-label mb-6 md:mb-8">
            {t('role')}
          </p>

          {/* Name — the hero element */}
          <h1 className="reveal font-display font-bold text-ink leading-none tracking-tight mb-6 md:mb-8"
            style={{ fontSize: 'clamp(3.5rem, 11vw, 10rem)' }}
          >
            {nameParts.map((part, i) => (
              <span key={i} className="block">
                {i === nameParts.length - 1 ? (
                  <>
                    {part.slice(0, -1)}
                    <span className="text-coral">.</span>
                  </>
                ) : (
                  part
                )}
              </span>
            ))}
          </h1>

          {/* Tagline */}
          <p className="reveal font-sans text-lg md:text-xl text-ink/60 max-w-xl leading-relaxed mb-10 md:mb-12">
            {t('tagline')}
          </p>

          {/* CTAs */}
          <div className="reveal flex flex-wrap items-center gap-4">
            <a href="#contact" className="btn-primary">
              {t('ctaPrimary')}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="#work" className="btn-outline">
              {t('ctaSecondary')}
            </a>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="reveal absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ink/30">
          <span className="font-sans text-xs tracking-widest uppercase">{t('scrollHint')}</span>
          <div className="w-px h-12 bg-ink/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1/2 bg-coral animate-scroll-line" />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll-line {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
        .animate-scroll-line {
          animation: scroll-line 1.8s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}
