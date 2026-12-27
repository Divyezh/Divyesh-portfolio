'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { GENTLE, SNAP } from '@/lib/motion'
import { BrandMark } from '@/components/ui/BrandMark'

export interface FAQItem {
  n: string
  tag?: string
  q: string
  a: string
}

export function Accordion({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<string | null>(items[0]?.n ?? null)
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className="flex flex-col gap-4">
      {items.map((item) => {
        const isOpen = open === item.n
        return (
          <motion.div
            key={item.n}
            layout
            className={`group/faq relative rounded-[20px] transition-all duration-300 overflow-hidden backdrop-blur-md ${
              isOpen
                ? 'bg-[#00242a] border border-[#d6fb00] shadow-[0_18px_48px_rgba(214,251,0,0.16)]'
                : 'bg-[#002f36]/85 border border-[#ecffb6]/15 hover:border-[#d6fb00]/55 hover:bg-[#00363e]'
            }`}
          >
            {/* Top Neon Accent Scan Line */}
            <div
              aria-hidden="true"
              className={`h-[2px] w-full transition-opacity duration-300 ${
                isOpen ? 'opacity-100' : 'opacity-0 group-hover/faq:opacity-50'
              }`}
              style={{
                background:
                  'linear-gradient(90deg, rgba(214,251,0,0) 0%, #d6fb00 35%, #ecffb6 65%, rgba(214,251,0,0) 100%)',
              }}
            />

            {/* Subtle Corner HUD Brackets */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t-2 border-l-2 rounded-tl-[4px] transition-colors duration-300 ${
                isOpen ? 'border-[#d6fb00]' : 'border-[#ecffb6]/20 group-hover/faq:border-[#d6fb00]/60'
              }`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b-2 border-r-2 rounded-br-[4px] transition-colors duration-300 ${
                isOpen ? 'border-[#d6fb00]' : 'border-[#ecffb6]/20 group-hover/faq:border-[#d6fb00]/60'
              }`}
            />

            {/* Question Header */}
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : item.n)}
              aria-expanded={isOpen}
              className="relative z-10 w-full flex items-center justify-between gap-4 px-5 sm:px-7 py-5 sm:py-6 text-left cursor-pointer"
            >
              <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                {/* Squircle Index Chip matching site button geometry */}
                <div
                  className={`w-10 h-10 sm:w-11 sm:h-11 rounded-[11px] flex items-center justify-center font-display font-bold text-[13px] sm:text-[14px] shrink-0 transition-all duration-300 ${
                    isOpen
                      ? 'bg-[#d6fb00] text-[#003b43] shadow-[0_0_20px_rgba(214,251,0,0.38)]'
                      : 'bg-[#003b43] text-[#d6fb00] border border-[#d6fb00]/30 group-hover/faq:border-[#d6fb00]'
                  }`}
                >
                  {item.n}
                </div>

                <div className="min-w-0">
                  {item.tag && (
                    <span
                      className={`block font-mono text-[9.5px] uppercase tracking-[0.22em] mb-1 transition-colors ${
                        isOpen ? 'text-[#d6fb00]' : 'text-[--mid]'
                      }`}
                    >
                      // {item.tag}
                    </span>
                  )}
                  <span className="block font-display font-semibold text-[#ecffb6] text-[14px] sm:text-[17px] leading-snug tracking-[0.01em]">
                    {item.q}
                  </span>
                </div>
              </div>

              {/* Squircle Toggle Box */}
              <motion.span
                animate={{
                  backgroundColor: isOpen ? '#d6fb00' : '#003b43',
                  color: isOpen ? '#003b43' : '#ecffb6',
                  rotate: isOpen ? 45 : 0,
                }}
                transition={SNAP}
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-[10px] border flex items-center justify-center flex-shrink-0 font-bold text-[18px] transition-colors ${
                  isOpen ? 'border-[#d6fb00]' : 'border-[#ecffb6]/20 group-hover/faq:border-[#d6fb00]/60'
                }`}
              >
                +
              </motion.span>
            </button>

            {/* Futuristic Terminal Response Drawer */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={GENTLE}
                  className="overflow-hidden"
                >
                  <div className="px-5 sm:px-7 pb-5 sm:pb-6">
                    <div
                      className="relative p-4 sm:p-5 rounded-[14px] bg-[#001d22]/90 border border-[#d6fb00]/35 overflow-hidden"
                      style={{
                        backgroundImage:
                          'linear-gradient(rgba(214,251,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(214,251,0,0.04) 1px, transparent 1px)',
                        backgroundSize: '24px 24px',
                      }}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2.5 pb-2 border-b border-[#ecffb6]/10">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-[7px] bg-[#d6fb00] flex items-center justify-center text-[#003b43]">
                            <BrandMark size={13} />
                          </div>
                          <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] font-semibold text-[#d6fb00]">
                            Divyesh // Direct Answer
                          </span>
                        </div>
                        <span className="flex items-center gap-1.5 font-mono text-[9.5px] text-[#a6ccd0]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#d6fb00] animate-pulse" />
                          VERIFIED
                        </span>
                      </div>

                      <p className="text-[#ecffb6]/90 text-[13.5px] sm:text-[14.5px] leading-relaxed font-normal">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )
      })}
    </div>
  )
}
