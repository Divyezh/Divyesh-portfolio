'use client'

import React, { useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { EXPO_OUT } from '@/lib/motion'
import HeroMockupMarquee from './HeroMockupMarquee'
import HeroShaderBg from './HeroShaderBg'

const TYPED_WORDS = ['Launch.', 'Interfaces.', 'Products.']

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0)
  const [displayed, setDisplayed] = useState('Launch.')
  const [typing, setTyping] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayed('Launch.')
      return
    }

    const target = TYPED_WORDS[wordIdx]
    if (typing) {
      if (displayed.length < target.length) {
        const t = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 85)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setTyping(false), 2000)
        return () => clearTimeout(t)
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45)
        return () => clearTimeout(t)
      } else {
        setWordIdx((i) => (i + 1) % TYPED_WORDS.length)
        setTyping(true)
      }
    }
  }, [displayed, typing, wordIdx, shouldReduceMotion])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="top"
      className="relative min-h-[100dvh] flex flex-col justify-between pt-20 sm:pt-28 pb-12 sm:pb-24 overflow-x-hidden bg-[#001e24]"
    >
      {/* Interactive WebGL GLSL Atmospheric Shader (#001e24 -> #00545f -> #d6fb00 -> #ecffb6) */}
      <HeroShaderBg />

      {/* Subtle large background brand watermark matching inspiration atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-[44%] -translate-y-1/2 flex justify-center z-[1] overflow-hidden"
      >
        <span className="font-display font-black text-[22vw] leading-none tracking-[-0.06em] text-[#ecffb6]/[0.05] lowercase">
          divyesh
        </span>
      </div>

      <div className="relative z-10">
        {/* Centered Giant Headline */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: EXPO_OUT }}
          className="px-5 sm:px-8 text-center max-w-5xl mx-auto shrink-0"
        >
          <h1 className="font-display font-bold text-[clamp(38px,6.4vw,86px)] leading-[1.06] tracking-[0.01em] text-[--ink]">
            From Idea
            <br />
            <span className="inline-flex items-baseline justify-center gap-3 sm:gap-5">
              <span>to</span>
              <span className="relative inline-block">
                <span
                  className="absolute inset-x-0 bottom-1 top-1 sm:top-2 -mx-2 sm:-mx-3 rounded-sm"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(214,251,0,0.24) 0%, rgba(236,255,182,0.08) 100%)',
                  }}
                />
                <span className="relative text-[#d6fb00] font-extrabold">
                  {displayed || '\u00A0'}
                </span>
                {!shouldReduceMotion && (
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
                    className="inline-block align-baseline ml-1 w-[3px] h-[0.78em] bg-[#d6fb00]"
                    aria-hidden="true"
                  />
                )}
              </span>
            </span>
          </h1>
        </motion.div>

        {/* Subtext + Primary Actions directly above the 3D Curved Gallery */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: EXPO_OUT }}
          className="relative z-10 mt-4 sm:mt-5 px-5 sm:px-8 text-center max-w-2xl mx-auto flex flex-col items-center shrink-0"
        >
          <p className="text-[--mid] text-[14px] sm:text-[17px] font-normal leading-relaxed max-w-xl">
            I design and build websites, apps, SaaS and AI products, from idea to launch. Built to
            perform fast and bring real results.
          </p>

          <div className="mt-5 sm:mt-6 flex items-center justify-center gap-4 sm:gap-6 flex-wrap">
            <Button variant="accent" size="md" onClick={() => scrollTo('contact')}>
              Book a free call
            </Button>

            <Button
              variant="text-link"
              onClick={() => scrollTo('work')}
              className="text-[#ecffb6] after:bg-[#d6fb00] font-semibold"
            >
              View my work →
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Full-width 3D Curved Project Showcase */}
      <div className="relative z-10 mt-4 sm:mt-6 shrink-0">
        <HeroMockupMarquee />
      </div>
    </section>
  )
}
