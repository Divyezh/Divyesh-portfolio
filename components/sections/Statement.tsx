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
    <section className="bg-[#070709] py-24 sm:py-32 px-5 sm:px-8 md:px-20">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-2 mb-6">
          <span className="w-2 h-2 rounded-full bg-[#FACC15]" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-[--mid]">
            Philosophy
          </span>
        </div>

        <div
          ref={containerRef}
          className="text-[clamp(28px,4.2vw,54px)] font-bold leading-[1.12] tracking-[-0.03em]"
        >
          {splitWords.map((word, i) => {
            const isHighlight = word === 'after' || word === 'launch,'
            return (
              <span
                key={`${word}-${i}`}
                className={`statement-word inline-block mr-[0.26em] opacity-20 ${
                  isHighlight ? 'text-[#FACC15]' : 'text-white'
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
