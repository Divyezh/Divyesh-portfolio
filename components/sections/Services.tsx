'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { CursorBubble } from '@/components/ui/CursorBubble'
import { BrandMark } from '@/components/ui/BrandMark'
import { Button } from '@/components/ui/Button'
import { EXPO_OUT } from '@/lib/motion'

const ServicePreviewCanvas = dynamic(() => import('./ServicePreviewCanvas'), {
  ssr: false,
  loading: () => <div className="w-full h-full rounded-xl bg-[#003b43]" />,
})

const SERVICES = [
  {
    n: '01',
    slug: 'idea-strategy',
    title: 'Idea & Strategy',
    sub: 'Product discovery',
    desc: 'We turn your idea into a clear plan before anything is built.',
    tags: [
      { label: 'Research', highlight: false },
      { label: 'Roadmap', highlight: false },
      { label: 'MVP', highlight: false },
    ],
  },
  {
    n: '02',
    slug: 'ux',
    title: 'UX',
    sub: 'User experience',
    desc: 'I structure your flows so your product feels effortless from the first click.',
    tags: [
      { label: 'User flows', highlight: false },
      { label: 'Wireframes', highlight: false },
      { label: 'Prototype', highlight: false },
    ],
  },
  {
    n: '03',
    slug: 'ui-brand',
    title: 'UI & Brand',
    sub: 'User interface & identity',
    desc: 'A modern interface with a clear identity, so your product builds trust from day one.',
    tags: [
      { label: 'UI design', highlight: false },
      { label: 'Design system', highlight: false },
      { label: 'Motion', highlight: false },
    ],
  },
  {
    n: '04',
    slug: 'development',
    title: 'Development',
    sub: 'Frontend · Backend · API',
    desc: 'I build your product fast, reliable, SEO-ready and engineered to scale.',
    tags: [
      { label: 'Next.js 16', highlight: false },
      { label: 'React 19', highlight: false },
      { label: 'TypeScript', highlight: false },
      { label: 'AI integration', highlight: true },
    ],
  },
]

export default function Services() {
  const [activeIdx, setActiveIdx] = useState<number>(1)
  const [hoveringRow, setHoveringRow] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  const scrollToProcess = () => {
    const el = document.getElementById('process-section')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="services"
      className="relative bg-[--bg] min-h-[100dvh] flex flex-col justify-center py-20 sm:py-28 px-5 sm:px-8 md:px-16"
    >
      <CursorBubble label="View" active={hoveringRow} />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <BrandMark size={16} color="#d6fb00" />
              <span className="font-mono text-[11px] uppercase tracking-widest text-[--mid]">
                Services
              </span>
            </div>
            <h2 className="font-display font-bold text-[clamp(32px,4.4vw,54px)] leading-[1.08] tracking-[0.01em] text-[#ecffb6]">
              One developer. One process.
              <br />
              From idea to launch.
            </h2>
          </div>

          <div className="max-w-sm">
            <p className="text-[--mid] text-[15px] leading-relaxed mb-3">
              Design, engineering and performance under one roof — built to bring results, not just
              look good.
            </p>
            <Button
              variant="text-link"
              onClick={scrollToProcess}
              className="text-[#d6fb00] after:bg-[#d6fb00] font-semibold"
            >
              Explore process →
            </Button>
          </div>
        </div>

        {/* Rows */}
        <div
          className="relative divide-y divide-[#ecffb6]/12 border-y border-[#ecffb6]/12"
          onMouseEnter={() => setHoveringRow(true)}
          onMouseLeave={() => setHoveringRow(false)}
        >
          {SERVICES.map((service, idx) => {
            const isActive = activeIdx === idx
            return (
              <Link
                key={service.n}
                href={`/services/${service.slug}`}
                onMouseEnter={() => setActiveIdx(idx)}
                className="relative py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 cursor-pointer group"
              >
                {/* Left: Number + Giant Title */}
                <div className="lg:col-span-5 flex items-start gap-6 sm:gap-10">
                  <span
                    className={`font-mono text-xs pt-2 transition-colors duration-300 ${
                      isActive ? 'text-[#d6fb00] font-bold' : 'text-[#ecffb6]/40'
                    }`}
                  >
                    {service.n}
                  </span>

                  <div>
                    <h3
                      className={`font-display font-bold text-[clamp(26px,3.6vw,44px)] leading-[1.1] tracking-[0.01em] transition-colors duration-300 ${
                        isActive ? 'text-[#ecffb6]' : 'text-[#ecffb6]/45 group-hover:text-[#ecffb6]'
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p className="text-[--mid] text-[13px] mt-1.5 font-normal">{service.sub}</p>
                  </div>
                </div>

                {/* Center: Tilted Floating Dark Preview Card on active row */}
                <div className="hidden lg:flex lg:col-span-3 justify-center">
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={
                          shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: 0, scale: 0.9, rotate: -6, y: 10 }
                        }
                        animate={{ opacity: 1, scale: 1, rotate: -3, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 8 }}
                        transition={{ duration: 0.35, ease: EXPO_OUT }}
                        className="w-52 h-32 rounded-2xl overflow-hidden shadow-2xl border border-[#ecffb6]/20 bg-[#003b43]"
                      >
                        <ServicePreviewCanvas index={idx} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Right: Description + Tags + Circle Arrow */}
                <div className="lg:col-span-4 flex items-center justify-between gap-4 pl-8 sm:pl-14 lg:pl-0">
                  <div className="flex-1">
                    <p className="text-[--mid] text-[14px] leading-relaxed mb-3">
                      {service.desc}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {service.tags.map((tag) => (
                        <span
                          key={tag.label}
                          className={`px-3 py-1 rounded-full text-[11px] font-medium ${
                            tag.highlight
                              ? 'bg-[#d6fb00] text-[#003b43] font-bold'
                              : 'bg-[#003b43] border border-[#ecffb6]/15 text-[#ecffb6]/90'
                          }`}
                        >
                          {tag.label}
                        </span>
                      ))}
                    </div>
                  </div>

                  <span
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-base font-bold transition-all duration-300 shrink-0 ${
                      isActive
                        ? 'bg-[#d6fb00] text-[#003b43] -rotate-45 shadow-[0_0_24px_rgba(214,251,0,0.3)]'
                        : 'bg-transparent border border-[#ecffb6]/20 text-[#ecffb6]'
                    }`}
                  >
                    →
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
