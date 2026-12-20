'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GENTLE, SNAP } from '@/lib/motion'
import { BrandMark } from '@/components/ui/BrandMark'

export interface FAQItem {
  n: string
  q: string
  a: string
}

export function Accordion({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<string | null>(items[3]?.n ?? items[0]?.n ?? null)

  return (
    <div className="flex flex-col gap-3.5">
      {items.map((item) => {
        const isOpen = open === item.n
        return (
          <motion.div
            key={item.n}
            layout
            className={`rounded-[22px] bg-[#0B0B0E] p-[3px] pt-3 relative transition-all duration-300 ${
              isOpen
                ? 'ring-2 ring-[#FACC15] shadow-[0_12px_36px_rgba(250,204,21,0.12)]'
                : 'border border-white/10'
            }`}
          >
            <div className="bg-[#141418] rounded-[18px] overflow-hidden">
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={GENTLE}
                    className="overflow-hidden"
                  >
                    <div className="p-3 sm:p-4 pb-1">
                      <div className="p-4 sm:p-5 rounded-2xl bg-[#09090B] border border-[#FACC15]/60">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-6 h-6 rounded-full bg-[#FACC15] flex items-center justify-center text-[#070709]">
                            <BrandMark size={13} />
                          </div>
                          <span className="font-mono text-[12px] font-semibold text-[#FACC15]">
                            Divyesh
                          </span>
                        </div>
                        <p className="text-zinc-200 text-[14px] sm:text-[15px] leading-relaxed">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : item.n)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer"
              >
                <div className="flex items-center gap-4 sm:gap-5">
                  <span className="font-mono text-[16px] sm:text-[18px] text-[#FACC15] font-medium">
                    {item.n}
                  </span>
                  <span className="font-semibold text-white text-[15px] sm:text-[18px] leading-snug">
                    {item.q}
                  </span>
                </div>

                <motion.span
                  animate={{
                    backgroundColor: isOpen ? '#FACC15' : '#1E1E24',
                    color: isOpen ? '#070709' : '#FFFFFF',
                    rotate: isOpen ? 45 : 0,
                  }}
                  transition={SNAP}
                  className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-[18px]"
                >
                  +
                </motion.span>
              </button>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
