'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState } from 'react'

type FormState = 'idle' | 'sending' | 'success' | 'error'

export default function Contact() {
  const t = useTranslations('contact')
  const ref = useRef<HTMLElement>(null)
  const [formState, setFormState] = useState<FormState>('idle')
  const [form, setForm] = useState({
    name: '',
    email: '',
    type: '',
    message: '',
  })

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

  const types = [0, 1, 2, 3, 4].map((i) => t(`types.${i}`))

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setFormState('success')
        setForm({ name: '', email: '', type: '', message: '' })
      } else {
        setFormState('error')
      }
    } catch {
      setFormState('error')
    }
  }

  const inputClass =
    'w-full bg-white/5 border border-linen/15 text-linen placeholder-linen/30 font-sans text-sm rounded-xl px-4 py-3.5 focus:outline-none focus:border-coral transition-colors'

  return (
    <section id="contact" className="bg-dark section-spacing relative overflow-hidden" ref={ref}>
      {/* Decorative */}
      <div className="absolute top-[-10%] right-[-8%] w-[40vw] aspect-square rounded-full bg-teal/10 pointer-events-none" aria-hidden />

      <div className="site-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: info */}
          <div>
            <p className="reveal font-sans text-xs font-semibold tracking-[0.2em] uppercase text-coral mb-4">
              {t('label')}
            </p>
            <h2 className="reveal section-title-light mb-6">{t('title')}</h2>
            <p className="reveal font-sans text-base text-linen/60 leading-relaxed mb-10">
              {t('body')}
            </p>

            {/* Contact details */}
            <div className="reveal space-y-4 mb-10">
              <a
                href="mailto:elinaimreart@outlook.com"
                className="flex items-center gap-3 group"
              >
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-coral/20 transition-colors">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <rect x="2" y="4" width="12" height="9" rx="1.5" stroke="#e6ebe0" strokeWidth="1.2" />
                    <path d="M2 6l6 4 6-4" stroke="#e6ebe0" strokeWidth="1.2" strokeLinecap="round" />
                  </svg>
                </div>
                <span className="font-sans text-sm text-linen/60 group-hover:text-linen transition-colors">
                  elinaimreart@outlook.com
                </span>
              </a>
              <a
                href="https://www.instagram.com/elinaimre"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-coral/20 transition-colors">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <rect x="2" y="2" width="12" height="12" rx="3" stroke="#e6ebe0" strokeWidth="1.2" />
                    <circle cx="8" cy="8" r="3" stroke="#e6ebe0" strokeWidth="1.2" />
                    <circle cx="11.5" cy="4.5" r="0.75" fill="#e6ebe0" />
                  </svg>
                </div>
                <span className="font-sans text-sm text-linen/60 group-hover:text-linen transition-colors">
                  @elinaimre
                </span>
              </a>
              <a
                href="https://www.linkedin.com/in/elinataranenko/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-coral/20 transition-colors">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <rect x="1.5" y="1.5" width="13" height="13" rx="2" stroke="#e6ebe0" strokeWidth="1.2" />
                    <path d="M5 6.5v5M5 4.5v.5" stroke="#e6ebe0" strokeWidth="1.2" strokeLinecap="round" />
                    <path d="M8 11.5V9a1.5 1.5 0 013 0v2.5M8 6.5v5" stroke="#e6ebe0" strokeWidth="1.2" strokeLinecap="round" />
                  </svg>
                </div>
                <span className="font-sans text-sm text-linen/60 group-hover:text-linen transition-colors">
                  {t('linkedin')}
                </span>
              </a>
            </div>

            {/* Availability note */}
            <div className="reveal flex items-center gap-2 bg-white/5 rounded-xl px-4 py-3">
              <span className="w-2 h-2 bg-coral rounded-full animate-pulse flex-shrink-0" />
              <span className="font-sans text-xs text-linen/50">Currently open to part-time projects</span>
            </div>
          </div>

          {/* Right: form */}
          <div className="reveal">
            {formState === 'success' ? (
              <div className="h-full flex flex-col items-start justify-center gap-4">
                <div className="w-14 h-14 rounded-full bg-coral/20 flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12l5 5 9-9" stroke="#ed6a5a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="font-display text-3xl font-semibold text-linen">{t('successTitle')}</h3>
                <p className="font-sans text-base text-linen/60">{t('successBody')}</p>
                <button
                  onClick={() => setFormState('idle')}
                  className="btn-outline-light mt-4"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder={t('namePlaceholder')}
                    value={form.name}
                    onChange={handleChange}
                    className={inputClass}
                  />
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder={t('emailPlaceholder')}
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  className={`${inputClass} ${!form.type ? 'text-linen/30' : 'text-linen'}`}
                >
                  <option value="" disabled>
                    {t('typePlaceholder')}
                  </option>
                  {types.map((type) => (
                    <option key={type} value={type} className="text-ink bg-white">
                      {type}
                    </option>
                  ))}
                </select>
                <textarea
                  name="message"
                  required
                  placeholder={t('messagePlaceholder')}
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  className={`${inputClass} resize-none`}
                />
                {formState === 'error' && (
                  <p className="font-sans text-xs text-coral">{t('errorBody')}</p>
                )}
                <button
                  type="submit"
                  disabled={formState === 'sending'}
                  className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {formState === 'sending' ? t('sending') : t('submit')}
                  {formState !== 'sending' && (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
