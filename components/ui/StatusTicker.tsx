'use client'

import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const ROWS = [
  { label: 'Security scan', status: 'Running', active: false },
  { label: 'Backup', status: 'Scheduled', active: true },
  { label: 'Hosting', status: 'Live', active: true },
  { label: 'Updates', status: 'Installed', active: true },
  { label: 'Performance', status: 'Optimised', active: true },
  { label: 'SSL', status: 'Active', active: true },
]

export function StatusTicker() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div
      className="relative h-52 overflow-hidden select-none"
      style={{
        maskImage: 'linear-gradient(to bottom, transparent, black 22%, black 78%, transparent)',
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent, black 22%, black 78%, transparent)',
      }}
    >
      <motion.div
        animate={shouldReduceMotion ? { y: 0 } : { y: [0, -ROWS.length * 46] }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 9, repeat: Infinity, ease: 'linear' }
        }
        className="flex flex-col gap-1.5"
      >
        {[...ROWS, ...ROWS].map((row, i) => (
          <div
            key={`${row.label}-${i}`}
            className="flex items-center justify-between h-10 px-3.5 rounded-xl bg-[#003b43] border border-[#ecffb6]/10 text-[13px]"
          >
            <span className="text-[--mid] font-mono text-[12px]">{row.label}</span>
            <div className="flex items-center gap-2">
              {row.active ? (
                <span className="w-4 h-4 rounded-full bg-[#d6fb00] flex items-center justify-center text-[9px] font-bold text-[#003b43]">
                  ✓
                </span>
              ) : (
                <span className="w-4 h-4 rounded-full bg-[#ecffb6]/15 flex items-center justify-center text-[9px] text-[#ecffb6]">
                  ◷
                </span>
              )}
              <span className="font-mono text-[11px] text-[#ecffb6]">{row.status}</span>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Grainy neon-lime scanner band at center */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-11 opacity-25 mix-blend-overlay
                   bg-gradient-to-r from-[#d6fb00]/40 via-[#d6fb00] to-[#d6fb00]/40 rounded-lg"
        style={{ filter: 'url(#care-grain)' }}
        aria-hidden="true"
      />

      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <filter id="care-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
      </svg>
    </div>
  )
}
