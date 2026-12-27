'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { BOUNCY, SNAP } from '@/lib/motion'

export default function ChatBtn() {
  const [open, setOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={SNAP}
            className="w-[min(18rem,calc(100vw-2rem))] rounded-2xl bg-[#003b43] text-[#ecffb6] p-4 shadow-2xl border border-[#ecffb6]/20"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#d6fb00] animate-pulse" />
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#ecffb6]/75">
                  Direct Connect
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close quick contact"
                className="text-[#ecffb6]/60 hover:text-[#ecffb6] text-xs font-mono cursor-pointer"
              >
                ESC
              </button>
            </div>
            <p className="text-[13px] text-[#ecffb6]/85 leading-relaxed mb-3">
              Need a fast, motion-rich site or React/Next.js product? Reach out directly.
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="mailto:sonidivyesh2004@gmail.com"
                className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#00545f] hover:bg-[#006875] text-[#ecffb6] text-[12px] font-mono transition-colors"
              >
                <span>sonidivyesh2004@gmail.com</span>
                <span>↗</span>
              </a>
              <a
                href="tel:+917383502350"
                className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#d6fb00] text-[#003b43] font-bold text-[12px] font-mono hover:bg-[#ecffb6] transition-colors"
              >
                <span>+91 73835 02350</span>
                <span>CALL →</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open quick contact chat"
        initial={shouldReduceMotion ? { opacity: 1 } : { scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: shouldReduceMotion ? 0 : 1.2, ...BOUNCY }}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="w-12 h-12 rounded-full bg-[#d6fb00] text-[#003b43] shadow-[0_8px_28px_rgba(214,251,0,0.3)] flex items-center justify-center
                   border border-[#003b43]/20 hover:bg-[#ecffb6] transition-colors cursor-pointer"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
        </svg>
      </motion.button>
    </div>
  )
}
