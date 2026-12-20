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

export default function Brands() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="bg-[--bg] border-y border-white/[0.06] pt-10 pb-14 px-5 sm:px-8 md:px-16">
      <div className="max-w-7xl mx-auto">
        <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[--mid] mb-8">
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
              className="group flex items-center justify-center sm:justify-start gap-2.5 opacity-55 hover:opacity-100 transition-all duration-300 cursor-default"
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
                  className="fill-[#1E1E24] group-hover:fill-[#FACC15] transition-colors duration-300"
                />
                <circle cx="22" cy="8" r="3" className="fill-[#FACC15] group-hover:fill-[#070709]" />
                <text
                  x="13"
                  y="17"
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="fill-white group-hover:fill-[#070709] transition-colors"
                  fontSize="9"
                  fontWeight="800"
                  fontFamily="monospace"
                >
                  {client.code.slice(0, 2)}
                </text>
              </svg>
              <span className="font-display font-bold text-[15px] tracking-tight text-zinc-400 group-hover:text-white transition-colors whitespace-nowrap">
                {client.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
