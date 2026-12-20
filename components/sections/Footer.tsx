'use client'

import React, { useRef } from 'react'
import dynamic from 'next/dynamic'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { BrandMark } from '@/components/ui/BrandMark'

const DotMatrixText = dynamic(
  () => import('@/components/ui/DotMatrixText').then((m) => m.DotMatrixText),
  {
    ssr: false,
    loading: () => <div className="w-full h-[150px] sm:h-[340px]" />,
  }
)

export default function Footer() {
  const trackRef = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start end', 'end end'],
  })

  const innerY = useTransform(scrollYProgress, [0, 1], [-55, 0])
  const innerOpacity = useTransform(scrollYProgress, [0, 0.55, 1], [0.45, 0.88, 1])

  const scrollTo = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const targetId = id === 'process' ? 'process-section' : id
    const el = document.getElementById(targetId)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div
      id="contact"
      ref={trackRef}
      className="relative z-0 min-h-[100dvh]"
      style={{ clipPath: 'polygon(0% 0, 100% 0%, 100% 100%, 0 100%)' }}
    >
      <footer
        className="md:sticky md:bottom-0 w-full min-h-[100dvh] flex flex-col justify-between bg-[#141416] text-white overflow-hidden pt-20 sm:pt-24 pb-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      >
        <motion.div
          style={shouldReduceMotion ? undefined : { y: innerY, opacity: innerOpacity }}
          className="w-full flex-1 flex flex-col justify-between"
        >
          {/* Top 4-Column Grid */}
          <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 md:px-16">
            <div className="grid grid-cols-2 md:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-white/10">
              {/* Col 1: Brand Mark + Identity */}
              <div className="col-span-2 md:col-span-4">
                <div className="text-white mb-4">
                  <BrandMark size={28} color="#FACC15" />
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-300">
                  DIVYESH SONI · FRONTEND &amp; MOTION
                </p>
                <p
                  suppressHydrationWarning
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500 mt-1.5"
                >
                  ©{new Date().getFullYear()} · AHMEDABAD / WORLDWIDE
                </p>
              </div>

              {/* Col 2: Studio Links */}
              <div className="md:col-span-2">
                <span className="font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase mb-4 block">
                  Studio
                </span>
                {[
                  { label: 'Work', id: 'work' },
                  { label: 'Services', id: 'services' },
                  { label: 'Process', id: 'process' },
                  { label: 'About', id: 'about' },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className="block text-left text-zinc-200 hover:text-[#FACC15] text-[15px] mb-2.5 transition-all hover:translate-x-1 duration-200 cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Col 3: Connect Links */}
              <div className="md:col-span-3">
                <span className="font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase mb-4 block">
                  Connect
                </span>
                {[
                  { label: 'GitHub ↗', url: 'https://github.com/Divyezh' },
                  {
                    label: 'LinkedIn ↗',
                    url: 'https://www.linkedin.com/in/divyesh-soni-60a5bb2a6/',
                  },
                  {
                    label: 'Instagram ↗',
                    url: 'https://www.instagram.com/divyesh.gym/?hl=en',
                  },
                  { label: 'Resume PDF ↗', url: '/Divyesh.pdf' },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-zinc-200 hover:text-[#FACC15] text-[15px] mb-2.5 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              {/* Col 4: Contact + Yellow CTA Pill + Arrow Circle */}
              <div className="col-span-2 md:col-span-3">
                <span className="font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase mb-4 block">
                  Contact
                </span>
                <a
                  href="mailto:sonidivyesh2004@gmail.com"
                  className="block text-white hover:text-[#FACC15] text-[15px] mb-1.5 transition-colors break-all"
                >
                  sonidivyesh2004@gmail.com
                </a>
                <a
                  href="tel:+917383502350"
                  className="block text-zinc-300 hover:text-[#FACC15] text-[15px] mb-6 transition-colors"
                >
                  +91 73835 02350
                </a>

                <div className="flex items-center gap-1.5">
                  <a
                    href="mailto:sonidivyesh2004@gmail.com"
                    className="h-10 px-5 rounded-full bg-[#FACC15] hover:bg-[#FDE047] text-[#070709] font-bold text-[13px] inline-flex items-center justify-center transition-colors"
                  >
                    Book a free call
                  </a>
                  <a
                    href="tel:+917383502350"
                    aria-label="Call Divyesh Soni"
                    className="w-10 h-10 rounded-full bg-[#FACC15] hover:bg-[#FDE047] text-[#070709] inline-flex items-center justify-center font-bold text-sm transition-transform hover:scale-105"
                  >
                    →
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Utility Row */}
            <div className="flex items-center justify-between py-5 text-zinc-500 text-[10.5px] font-mono tracking-[0.16em] uppercase">
              <div className="flex items-center gap-5">
                <span>Privacy</span>
                <span>Terms</span>
              </div>
              <button
                type="button"
                onClick={() => scrollTo('top')}
                className="text-zinc-300 hover:text-[#FACC15] transition-colors cursor-pointer"
              >
                BACK TO TOP ↑
              </button>
            </div>
          </div>

          {/* Massive Edge-to-Edge Interactive Dot Matrix Wordmark */}
          <div className="w-full mt-auto pt-2">
            <DotMatrixText text="divyesh" />
          </div>
        </motion.div>
      </footer>
    </div>
  )
}
