'use client'

import { useEffect, useRef } from 'react'

const reviews = [
  {
    name: 'Devendra V.',
    text: "Elina was very fast and professional. I definitely recommend her and I'll also be returning to her for future work.",
  },
  {
    name: 'Kyke J.',
    text: "Elina was a fantastic freelancer to work with, and brought extra flair to my project that I couldn't envision on my own. Highly recommend!",
  },
  {
    name: 'Laurent L.',
    text: "I gave Elina some examples of what I was looking for and some guidelines. Then I gave her the freedom to design what she wanted. She is very creative and intelligent. Many different logo concepts and designs were submitted. The board said let's throw out all of these and just look at the last page. The last page was all Elina's design. I highly recommend Elina if you are looking for great communication, excellent use of color and continuous creativity.",
  },
]

function StarRow() {
  return (
    <div className="flex gap-1 mb-4" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="#ed6a5a" aria-hidden>
          <path d="M8 1l1.854 3.756L14 5.528l-3 2.923.708 4.131L8 10.527l-3.708 2.055L5 8.451 2 5.528l4.146-.772z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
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

  return (
    <section className="bg-linen section-spacing" ref={ref}>
      <div className="site-container">
        <p className="reveal section-label mb-4">Client Reviews</p>
        <h2 className="reveal section-title mb-12">What clients say.</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="reveal bg-white rounded-2xl p-7 flex flex-col border border-ash/20"
            >
              <StarRow />
              <p className="font-sans text-sm text-ink/70 leading-relaxed flex-1 mb-6">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-ash/20">
                <div className="w-8 h-8 rounded-full bg-coral/15 flex items-center justify-center flex-shrink-0">
                  <span className="font-sans text-xs font-bold text-coral">
                    {review.name[0]}
                  </span>
                </div>
                <span className="font-sans text-sm font-semibold text-ink">{review.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
