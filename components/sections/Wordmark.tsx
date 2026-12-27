'use client'

import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { EXPO_OUT } from '@/lib/motion'

export default function Wordmark() {
  const shouldReduceMotion = useReducedMotion()

  const scrollToContact = () => {
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="bg-[#ecffb6] text-[#003b43] min-h-[100dvh] flex flex-col justify-center overflow-hidden py-16 sm:py-24 px-5 sm:px-8">
      {/* Giant wordmark */}
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <h2
          aria-label="Divyesh Soni"
          className="font-display font-black text-[clamp(36px,9.2vw,140px)] leading-none tracking-[0.03em] text-[#003b43]
                     flex flex-wrap justify-center select-none"
        >
          {'DIVYESH SONI'.split('').map((ch, i) => (
            <motion.span
              key={i}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { y: 80, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                delay: shouldReduceMotion ? 0 : i * 0.025,
                duration: 0.65,
                ease: EXPO_OUT,
              }}
              className="inline-block"
            >
              {ch === ' ' ? '\u00A0' : ch}
            </motion.span>
          ))}
        </h2>

        {/* Mono labels either side of thin rule */}
        <div className="mt-5 w-full max-w-4xl flex items-center gap-4">
          <span className="font-mono text-[10px] sm:text-[11px] text-[#004f59] tracking-widest uppercase shrink-0">
            Frontend Developer
          </span>
          <div className="flex-1 h-px bg-[#00545f]/25" />
          <span className="font-mono text-[10px] sm:text-[11px] text-[#003b43] font-semibold tracking-widest uppercase shrink-0">
            From Idea to Launch
          </span>
        </div>
      </div>

      {/* Deep teal panel — scroll-scales in */}
      <motion.div
        initial={
          shouldReduceMotion ? { opacity: 1 } : { scaleX: 0.78, scaleY: 0.85, opacity: 0 }
        }
        whileInView={{ scaleX: 1, scaleY: 1, opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.9, ease: EXPO_OUT }}
        className="mt-10 mx-auto max-w-5xl rounded-3xl bg-[#003b43] border border-[#ecffb6]/15 p-8 sm:p-14 relative overflow-hidden shadow-2xl"
        style={{
          backgroundImage:
            'linear-gradient(rgba(214,251,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(214,251,0,0.06) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      >
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-2 rounded-full bg-[#d6fb00] animate-pulse" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#d6fb00]">
            Available for Q1 / Q2 Projects
          </span>
        </div>

        <h3 className="text-[#ecffb6] font-display font-black text-[clamp(28px,4.4vw,56px)] leading-[1.02] max-w-xl">
          Ready to build something that <span className="text-[#d6fb00]">stops the scroll?</span>
        </h3>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button variant="accent" onClick={scrollToContact}>
            Start a project
          </Button>
          <a
            href="mailto:sonidivyesh2004@gmail.com"
            className="font-mono text-xs text-[#ecffb6]/75 hover:text-[#d6fb00] transition-colors"
          >
            sonidivyesh2004@gmail.com
          </a>
        </div>
      </motion.div>
    </section>
  )
}
