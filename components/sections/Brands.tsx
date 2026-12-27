'use client'

import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { EXPO_OUT } from '@/lib/motion'

const CLIENTS = [
  { code: 'OJAS', label: 'Ojas Hospital' },
  { code: 'VIVA', label: 'Viva Meeting' },
  { code: 'VELVET', label: 'VELVET.AI' },
  { code: 'ARIJIT', label: 'Arijit World' },
  { code: 'SPARK', label: 'Spark Media' },
  { code: 'DIVYESH', label: 'Divyesh Studio' },
]

export default function Brands({
  embedded = false,
  tone = 'dark',
}: {
  embedded?: boolean
  tone?: 'dark' | 'light'
}) {
  const shouldReduceMotion = useReducedMotion()
  const isLight = tone === 'light'

  const content = (
    <div className={embedded ? 'w-full' : 'max-w-7xl mx-auto'}>
      <span
        className={`block font-mono text-[11px] uppercase tracking-[0.2em] mb-6 sm:mb-7 ${
          isLight ? 'text-[#004f59]' : 'text-[--mid]'
        }`}
      >
        Brands &amp; products built for
      </span>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 items-center">
        {CLIENTS.map((client, idx) => (
          <motion.div
            key={client.code}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: idx * 0.06, ease: EXPO_OUT }}
            className="group flex items-center justify-center sm:justify-start gap-2.5 opacity-80 hover:opacity-100 transition-all duration-300 cursor-default"
          >
            <svg
              width="30"
              height="30"
              viewBox="0 0 30 30"
              className="shrink-0"
              aria-hidden="true"
            >
              <rect
                width="30"
                height="30"
                rx="8"
                className="fill-[#003b43] group-hover:fill-[#d6fb00] transition-colors duration-300"
              />
              <circle cx="22" cy="8" r="3" className="fill-[#d6fb00] group-hover:fill-[#003b43]" />
              <text
                x="13"
                y="17"
                textAnchor="middle"
                dominantBaseline="central"
                className="fill-[#ecffb6] group-hover:fill-[#003b43] transition-colors"
                fontSize="9"
                fontWeight="800"
                fontFamily="monospace"
              >
                {client.code.slice(0, 2)}
              </text>
            </svg>
            <span
              className={`font-display font-bold text-[15px] tracking-tight transition-colors whitespace-nowrap ${
                isLight
                  ? 'text-[#003b43]/85 group-hover:text-[#003b43]'
                  : 'text-[#ecffb6]/80 group-hover:text-[#ecffb6]'
              }`}
            >
              {client.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  )

  if (embedded) return content

  return (
    <section className="bg-[--bg] border-y border-[#ecffb6]/10 pt-10 pb-14 px-5 sm:px-8 md:px-16">
      {content}
    </section>
  )
}
