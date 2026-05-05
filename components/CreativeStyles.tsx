'use client'

import { useEffect, useRef } from 'react'

const styles = [
  {
    name: 'Monochrome Graphic / Ink',
    subtitle: 'Traditional Fine Art',
    description:
      '100% hand-drawn detailed linework on paper. A harmonious combination of realistic anatomy and graphic textures — with stark, sophisticated contrast that captures the intensity of natural subjects. Ideal for nature & wildlife art, collectible visual assets, and thematic commissions.',
    usedFor: ['Detailed Nature & Wildlife Art', 'Distinctive Brand Illustrations', 'Thematic Commissions'],
    accent: 'ink',
  },
  {
    name: 'Surreal Digital Graphite',
    subtitle: 'Hyper-Detailed / Metaphorical',
    description:
      'Hand-drawn using custom brushes that simulate the texture and grain of traditional graphite and pencil. Merges high-realism portraiture with detailed fantasy symbolism. A visual language for exploring narrative depth — balancing anatomical precision with atmospheric, smoky richness.',
    usedFor: ['Dark Art & Fantasy Portraits', 'Album Art & Book Covers', 'Concept Art & Character Design'],
    accent: 'teal',
  },
  {
    name: 'Urban Pop & Neo-Graffiti',
    subtitle: 'Digital / High-Energy',
    description:
      'Bold, maximalist digital work pulsing with the energy of modern street art. Combines vivid, electric color palettes with expressive spray-paint and marker textures. Every piece is a loud, unapologetic statement — from stylized portraiture to layered typographic backgrounds.',
    usedFor: ['Social Identity & Avatar Design', 'Apparel & Merchandise Visuals', 'Modern Branding Assets'],
    accent: 'coral',
  },
  {
    name: 'Vibrant Digital Realism',
    subtitle: 'Contemporary Portraiture',
    description:
      'Designed for premium physical production. Lifelike anatomical precision combined with rich, expressive brushwork and saturated colour palettes — so every detail, from skin tones to hair texture, remains crisp and vibrant when printed.',
    usedFor: ['Fine Art Canvas Prints', 'Personalized Milestone Gifts', 'Lifestyle & Personal Branding'],
    accent: 'ash',
  },
  {
    name: 'Stylized Vector Illustration',
    subtitle: 'Clean / Vibrant / Scalable',
    description:
      'Defined by mathematical curves and crisp lines — a modern, polished aesthetic that maintains perfect quality at any scale. Blends bold flat shapes with subtle shading and luminous highlights. Versatile: from high-fashion celebrity portraits to imaginative fantasy characters.',
    usedFor: ['Professional Branding & Marketing', 'Book Covers & Merchandise Packaging', 'Character Art & Fan Illustration'],
    accent: 'teal',
  },
]

const accentMap: Record<string, string> = {
  coral: 'text-coral border-coral/20 bg-coral/5',
  teal: 'text-teal border-teal/20 bg-teal/5',
  ash: 'text-ash border-ash/30 bg-ash/10',
  ink: 'text-ink/60 border-ink/10 bg-ink/5',
}

const dotMap: Record<string, string> = {
  coral: 'bg-coral',
  teal: 'bg-teal',
  ash: 'bg-ash',
  ink: 'bg-ink/40',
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
    <section className="bg-dark section-spacing" ref={ref}>
      <div className="site-container">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <p className="reveal section-label mb-4" style={{ color: '#9bc1bc' }}>Creative Portfolio</p>
          <h2 className="reveal font-display font-bold text-white leading-tight mb-6"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            Commercial styles<br />
            <span className="text-coral">I work with.</span>
          </h2>
          <p className="reveal font-sans text-base text-white/55 leading-relaxed">
            Alongside my corporate design practice, I take commissions for illustration, portraiture, and bespoke visual assets — combining a decade of fine-art discipline with the tools of the digital canvas.
          </p>
        </div>

        {/* Stats row */}
        <div className="reveal grid grid-cols-3 gap-6 mb-14 max-w-lg">
          {[
            { value: '10+', label: 'Years fine art & painting' },
            { value: '7', label: 'Years freelance design' },
            { value: '50+', label: 'Global commissions' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-4xl md:text-5xl font-bold text-coral leading-none mb-1">
                {stat.value}
              </div>
              <div className="font-sans text-xs text-white/40 leading-tight">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Style cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {styles.map((style, i) => {
            const accentClass = accentMap[style.accent]
            const dotClass = dotMap[style.accent]
            return (
              <div
                key={style.name}
                className={`reveal rounded-2xl border p-6 flex flex-col ${accentClass}`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <p className="font-sans text-[10px] font-bold tracking-[0.2em] uppercase mb-3 opacity-60">
                  {style.subtitle}
                </p>
                <h3 className="font-display text-xl font-bold text-white mb-3 leading-tight">
                  {style.name}
                </h3>
                <p className="font-sans text-xs text-white/55 leading-relaxed mb-5 flex-1">
                  {style.description}
                </p>
                <ul className="space-y-1.5">
                  {style.usedFor.map((use) => (
                    <li key={use} className="flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dotClass}`} />
                      <span className="font-sans text-xs text-white/60">{use}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="reveal mt-12">
          <a href="#contact" className="btn-primary">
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
