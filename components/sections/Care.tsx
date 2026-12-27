'use client'

import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { StatusTicker } from '@/components/ui/StatusTicker'
import { EXPO_OUT } from '@/lib/motion'

export default function Care() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="bg-[#00545f] min-h-[100dvh] flex flex-col justify-center py-20 sm:py-28 px-5 sm:px-8 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-2 rounded-full bg-[#d6fb00]" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-[--mid]">
            Care &amp; Growth
          </span>
        </div>

        <h2 className="font-display font-bold text-[clamp(30px,4.2vw,52px)] leading-[1.08] tracking-[0.01em] text-[#ecffb6] mb-12 max-w-2xl">
          Built to stay fast, <span className="text-[#d6fb00]">long after launch.</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* LEFT Care Card: Status Ticker */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, ease: EXPO_OUT }}
            className="rounded-3xl bg-[#002f36] border border-[#ecffb6]/15 p-6 sm:p-8 shadow-xl flex flex-col justify-between gap-6"
          >
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#00545f] border border-[#ecffb6]/15 font-mono text-[10px] uppercase tracking-widest text-[#d6fb00] mb-4">
                Ongoing Care
              </span>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#ecffb6] leading-tight">
                Always monitored &amp; optimised.
              </h3>
              <p className="text-[--mid] text-[14px] mt-2 leading-relaxed font-normal">
                Zero-downtime deploys, Core Web Vitals tuning, SSL hardening, and dependency updates
                handled proactively.
              </p>
            </div>

            <StatusTicker />
          </motion.div>

          {/* RIGHT Strategy Card: Funnel Animation */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, delay: 0.12, ease: EXPO_OUT }}
            className="rounded-3xl bg-[#002f36] text-[#ecffb6] border border-[#ecffb6]/15 p-6 sm:p-8 shadow-xl flex flex-col justify-between gap-6 overflow-hidden"
          >
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#d6fb00]/15 border border-[#d6fb00]/30 font-mono text-[10px] uppercase tracking-widest text-[#d6fb00] mb-4">
                Conversion Strategy
              </span>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#ecffb6] leading-tight">
                Visitors turned into real leads.
              </h3>
              <p className="text-[--mid] text-[14px] mt-2 leading-relaxed font-normal">
                Clear visual hierarchy, fast interactions, and deliberate CTAs engineered to convert
                attention into action.
              </p>
            </div>

            {/* Funnel visual */}
            <div className="relative h-52 rounded-2xl bg-[#002328] border border-[#ecffb6]/15 p-4 flex items-center justify-between overflow-hidden">
              {/* Left: incoming visitor dots */}
              <div className="flex flex-col gap-2.5 z-10">
                {['UX', 'UI', 'SEO', 'ADS'].map((tag, i) => (
                  <motion.div
                    key={tag}
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : { x: [0, 6, 0], opacity: [0.65, 1, 0.65] }
                    }
                    transition={{
                      duration: 2.6,
                      delay: i * 0.35,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-[#ecffb6]/10 border border-[#ecffb6]/15"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#d6fb00]" />
                    <span className="font-mono text-[10px] text-[#ecffb6]/90">{tag}</span>
                  </motion.div>
                ))}
              </div>

              {/* Center: connecting lines + DS logo orb */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
                viewBox="0 0 400 200"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M 70 35 Q 150 95, 200 100" stroke="#d6fb00" strokeWidth="1.5" fill="none" />
                <path d="M 70 78 Q 150 98, 200 100" stroke="#d6fb00" strokeWidth="1.5" fill="none" />
                <path d="M 70 122 Q 150 102, 200 100" stroke="#d6fb00" strokeWidth="1.5" fill="none" />
                <path d="M 70 165 Q 150 105, 200 100" stroke="#d6fb00" strokeWidth="1.5" fill="none" />
                <path d="M 200 100 Q 260 80, 330 62" stroke="#d6fb00" strokeWidth="2" fill="none" />
                <path d="M 200 100 L 330 100" stroke="#ecffb6" strokeWidth="1.5" fill="none" />
                <path d="M 200 100 Q 260 120, 330 138" stroke="#d6fb00" strokeWidth="2" fill="none" />
              </svg>

              <motion.div
                animate={shouldReduceMotion ? undefined : { scale: [1, 1.06, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 w-14 h-14 rounded-full bg-[#003b43] border-2 border-[#d6fb00] flex items-center justify-center shadow-[0_0_30px_rgba(214,251,0,0.35)]"
              >
                <span className="font-mono font-bold text-xs text-[#d6fb00]">DS</span>
              </motion.div>

              {/* Right: New lead pills */}
              <div className="flex flex-col gap-3 z-10">
                {['New lead · +1', 'Booked call', 'Shipped ↗'].map((lead, i) => (
                  <motion.div
                    key={lead}
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : { x: [0, -4, 0], opacity: [0.85, 1, 0.85] }
                    }
                    transition={{
                      duration: 2.4,
                      delay: i * 0.45,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="px-3 py-1.5 rounded-full bg-[#d6fb00] text-[#003b43] font-mono font-bold text-[10px] whitespace-nowrap shadow-md"
                  >
                    {lead}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
