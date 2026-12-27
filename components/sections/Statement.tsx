'use client'

import React, { useEffect, useRef } from 'react'
import { ensureScrollTrigger } from '@/lib/scroll'

const TEXT =
  "Every interface I build starts with a question: does this feel inevitable? Good frontend isn't about code — it's about the moment after launch, when a user does something you didn't plan for, and it still works."

export default function Statement() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof window === 'undefined') return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const words = el.querySelectorAll<HTMLElement>('.statement-word')

    if (reduced) {
      words.forEach((w) => {
        w.style.opacity = '1'
      })
      return
    }

    const { gsap, ScrollTrigger } = ensureScrollTrigger()

    const anim = gsap.fromTo(
      words,
      { opacity: 0.16 },
      {
        opacity: 1,
        stagger: { each: 0.04, from: 'start' },
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top 78%',
          end: 'bottom 58%',
          scrub: 1,
        },
      }
    )

    return () => {
      anim.kill()
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === el) st.kill()
      })
    }
  }, [])

  const splitWords = TEXT.split(' ')

  return (
    <section className="bg-[#ecffb6] text-[#003b43] min-h-[100dvh] flex flex-col justify-center py-24 sm:py-32 px-5 sm:px-8 md:px-20">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-2 mb-6">
          <span className="w-2 h-2 rounded-full bg-[#00545f]" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#004f59]">
            Philosophy
          </span>
        </div>

        <div
          ref={containerRef}
          className="font-display text-[clamp(24px,3.6vw,46px)] font-bold leading-[1.18] tracking-[0.01em]"
        >
          {splitWords.map((word, i) => {
            const isHighlight = word === 'after' || word === 'launch,'
            return (
              <span
                key={`${word}-${i}`}
                className={`statement-word inline-block mr-[0.26em] opacity-20 ${
                  isHighlight
                    ? 'bg-[#d6fb00] text-[#003b43] px-2 rounded-md'
                    : 'text-[#003b43]'
                }`}
              >
                {word}
              </span>
            )
          })}
        </div>
      </div>
    </section>
  )
}
