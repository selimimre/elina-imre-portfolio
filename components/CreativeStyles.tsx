'use client'

import { useEffect, useRef } from 'react'

const styles = [
  {
    name: 'Monochrome Graphic / Ink',
    subtitle: 'Traditional Fine Art',
    description:
      '100% hand-drawn detailed linework on paper. A harmonious combination of realistic anatomy and graphic textures — stark, sophisticated contrast that captures the intensity of natural subjects.',
    usedFor: ['Nature & Wildlife Art', 'Brand Illustrations', 'Thematic Commissions'],
    accent: 'ash',
    image: null as string | null,
  },
  {
    name: 'Surreal Digital Graphite',
    subtitle: 'Hyper-Detailed / Metaphorical',
    description:
      'Hand-drawn using custom brushes simulating traditional graphite and pencil. Merges high-realism portraiture with detailed fantasy symbolism — balancing anatomical precision with atmospheric, smoky depth.',
    usedFor: ['Dark Art & Fantasy Portraits', 'Album Art & Book Covers', 'Concept Art & Character Design'],
    accent: 'teal',
    image: null as string | null,
  },
  {
    name: 'Urban Pop & Neo-Graffiti',
    subtitle: 'Digital / High-Energy',
    description:
      'Bold, maximalist digital work pulsing with the energy of modern street art. Combines vivid, electric colour palettes with the expressive textures of spray paint and digital brushes.',
    usedFor: ['Social Identity & Avatars', 'Apparel & Merchandise', 'Modern Branding Assets'],
    accent: 'coral',
    image: null as string | null,
  },
  {
    name: 'Vibrant Digital Realism',
    subtitle: 'Contemporary Portraiture',
    description:
      'Designed for premium physical production. Lifelike anatomical precision combined with rich, expressive brushwork and saturated colour palettes — crisp and vibrant from screen to print.',
    usedFor: ['Fine Art Canvas Prints', 'Personalized Milestone Gifts', 'Lifestyle & Personal Branding'],
    accent: 'chiffon',
    image: null as string | null,
  },
  {
    name: 'Stylized Vector Illustration',
    subtitle: 'Clean / Vibrant / Scalable',
    description:
      'Defined by mathematical curves and crisp lines — a modern, polished aesthetic that maintains perfect quality at any scale. Blends bold flat shapes with subtle shading and luminous highlights.',
    usedFor: ['Professional Branding & Marketing', 'Book Covers & Packaging', 'Character Art & Fan Illustration'],
    accent: 'teal',
    image: null as string | null,
  },
]

const accentBadge: Record<string, string> = {
  coral: 'bg-coral text-white',
  teal: 'bg-teal text-white',
  ash: 'bg-ash text-ink',
  chiffon: 'bg-chiffon text-ink',
}

const accentBorder: Record<string, string> = {
  coral: 'border-l-coral',
  teal: 'border-l-teal',
  ash: 'border-l-ash',
  chiffon: 'border-l-chiffon',
}

const accentBar: Record<string, string> = {
  coral: 'bg-coral',
  teal: 'bg-teal',
  ash: 'bg-ash',
  chiffon: 'bg-chiffon',
}

const accentPlaceholder: Record<string, string> = {
  coral: 'bg-coral/10',
  teal: 'bg-teal/10',
  ash: 'bg-ash/20',
  chiffon: 'bg-chiffon/40',
}

export default function CreativeStyles() {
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

  return (
    <section className="bg-white section-spacing" ref={ref}>
      <div className="site-container">
        {/* Header */}
        <div className="max-w-2xl mb-14 md:mb-20">
          <p className="reveal section-label mb-4">Creative Portfolio</p>
          <h2 className="reveal section-title">Commercial styles I work with.</h2>
          <p className="reveal body-text mt-6">
            Alongside my corporate design practice, I take commissions for illustration, portraiture, and bespoke visual assets — combining a decade of fine-art discipline with the tools of the digital canvas.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {styles.map((style) => (
            <article
              key={style.name}
              className={`reveal bg-white rounded-2xl overflow-hidden border border-ash/20 border-l-4 ${accentBorder[style.accent]} hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}
            >
              {/* Image or placeholder */}
              {style.image ? (
                <div className="relative aspect-square overflow-hidden">
                  {/* Image wired in when provided */}
                </div>
              ) : (
                <div className={`aspect-square ${accentPlaceholder[style.accent]} flex items-center justify-center`}>
                  <div className={`w-12 h-12 rounded-full ${accentBar[style.accent]} opacity-30`} />
                </div>
              )}

              <div className="p-7 md:p-8">
                {/* Style subtitle badge */}
                <div className="mb-5">
                  <span className={`inline-flex items-center font-sans text-xs font-bold px-3 py-1.5 rounded-full ${accentBadge[style.accent]}`}>
                    {style.subtitle}
                  </span>
                </div>

                <h3 className="font-display text-2xl md:text-3xl font-semibold text-ink mb-4 leading-tight">
                  {style.name}
                </h3>
                <p className="font-sans text-sm text-ink/60 leading-relaxed mb-6">
                  {style.description}
                </p>

                <div>
                  <p className="font-sans text-xs font-semibold text-ink/40 tracking-widest uppercase mb-3">
                    Used for
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {style.usedFor.map((use) => (
                      <span key={use} className="font-sans text-xs text-ink/60 bg-linen px-3 py-1 rounded-full">
                        {use}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Stats + CTA row */}
        <div className="reveal mt-14 md:mt-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pt-10 border-t border-ash/20">
          <div className="flex gap-10">
            {[
              { value: '10+', label: 'Years fine art' },
              { value: '7', label: 'Years freelance' },
              { value: '50+', label: 'Global commissions' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-3xl md:text-4xl font-bold text-coral leading-none mb-1">
                  {stat.value}
                </div>
                <div className="font-sans text-xs text-ink/50">{stat.label}</div>
              </div>
            ))}
          </div>
          <a href="#contact" className="btn-primary flex-shrink-0">
            Commission a piece
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
