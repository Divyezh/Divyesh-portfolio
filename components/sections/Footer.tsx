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
        className="md:sticky md:bottom-0 w-full min-h-[100dvh] flex flex-col justify-between bg-[#002e35] text-[#ecffb6] overflow-hidden pt-20 sm:pt-24 pb-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(236,255,182,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(236,255,182,0.04) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      >
        <motion.div
          style={shouldReduceMotion ? undefined : { y: innerY, opacity: innerOpacity }}
          className="w-full flex-1 flex flex-col justify-between"
        >
          {/* Top 4-Column Grid */}
          <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 md:px-16">
            <div className="grid grid-cols-2 md:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-[#ecffb6]/15">
              {/* Col 1: Brand Mark + Identity */}
              <div className="col-span-2 md:col-span-4">
                <div className="text-[#ecffb6] mb-4">
                  <BrandMark size={28} color="#d6fb00" />
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#ecffb6]/90 font-semibold">
                  DIVYESH SONI · FRONTEND &amp; MOTION
                </p>
                <p
                  suppressHydrationWarning
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-[--mid] mt-1.5"
                >
                  ©{new Date().getFullYear()} · AHMEDABAD / WORLDWIDE
                </p>
              </div>

              {/* Col 2: Studio Links */}
              <div className="md:col-span-2">
                <span className="font-mono text-[10px] tracking-[0.18em] text-[--mid] uppercase mb-4 block">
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
                    className="block text-left text-[#ecffb6]/90 hover:text-[#d6fb00] font-medium text-[15px] mb-2.5 transition-all hover:translate-x-1 duration-200 cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Col 3: Connect Links */}
              <div className="md:col-span-3">
                <span className="font-mono text-[10px] tracking-[0.18em] text-[--mid] uppercase mb-4 block">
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
                    className="block text-[#ecffb6]/90 hover:text-[#d6fb00] font-medium text-[15px] mb-2.5 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              {/* Col 4: Contact + Neon-Lime Squircle CTA */}
              <div className="col-span-2 md:col-span-3">
                <span className="font-mono text-[10px] tracking-[0.18em] text-[--mid] uppercase mb-4 block">
                  Contact
                </span>
                <a
                  href="mailto:sonidivyesh2004@gmail.com"
                  className="block text-[#ecffb6] hover:text-[#d6fb00] font-semibold text-[15px] mb-1.5 transition-colors break-all"
                >
                  sonidivyesh2004@gmail.com
                </a>
                <a
                  href="tel:+917383502350"
                  className="block text-[--mid] hover:text-[#ecffb6] text-[15px] mb-6 transition-colors"
                >
                  +91 73835 02350
                </a>

                <a
                  href="mailto:sonidivyesh2004@gmail.com"
                  className="group/fcta inline-flex items-center gap-3.5 pl-5 pr-1.5 py-1.5 rounded-[14px] bg-[#d6fb00] hover:bg-[#c8eb00] text-[#003b43] font-bold text-[13px] shadow-[0_6px_24px_rgba(214,251,0,0.28)] transition-colors"
                >
                  <span>Book a free call</span>
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-[10px] bg-[#ecffb6] text-[#003b43] inline-flex items-center justify-center transition-transform duration-200 group-hover/fcta:scale-105"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-transform duration-200 group-hover/fcta:translate-x-0.5"
                    >
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                  </span>
                </a>
              </div>
            </div>

            {/* Bottom Utility Row */}
            <div className="flex items-center justify-between py-5 text-[--mid] text-[10.5px] font-mono tracking-[0.16em] uppercase">
              <div className="flex items-center gap-5">
                <span>Privacy</span>
                <span>Terms</span>
              </div>
              <button
                type="button"
                onClick={() => scrollTo('top')}
                className="text-[#ecffb6] font-semibold hover:text-[#d6fb00] transition-colors cursor-pointer"
              >
                BACK TO TOP ↑
              </button>
            </div>
          </div>

          {/* Massive Edge-to-Edge Interactive Dot Matrix Wordmark */}
          <div className="w-full mt-auto pt-2">
            <DotMatrixText text="divyesh" tone="dark" />
          </div>
        </motion.div>
      </footer>
    </div>
  )
}
