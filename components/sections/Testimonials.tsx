'use client'

import React, { useRef, useState } from 'react'
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'framer-motion'
import { BrandMark } from '@/components/ui/BrandMark'
import { EXPO_OUT } from '@/lib/motion'

interface TestimonialItem {
  id: string
  code: string
  name: string
  role: string
  quote: string
  projectUrl: string
  projectLabel: string
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'ojas',
    code: 'OJ',
    name: 'Ojas Hospital',
    role: 'OJAS MULTISPECIALITY · HEALTHCARE PORTAL',
    quote:
      "Clear process, fast delivery and a design that speaks to patients. Divyesh turned our idea into a website we're proud to send to every new visitor.",
    projectUrl: 'https://www.ojashospitalmultispecility.com/',
    projectLabel: 'View project',
  },
  {
    id: 'viva',
    code: 'VV',
    name: 'Viva Meeting',
    role: 'VIVA TEAM · WEBRTC VIDEO PLATFORM',
    quote:
      'From initial wireframes to live peer-to-peer calls, the entire interface feels instant, intuitive, and engineered with obsessive visual polish.',
    projectUrl: 'https://viva-meeting-app.vercel.app/',
    projectLabel: 'View project',
  },
  {
    id: 'arijit',
    code: 'AW',
    name: 'Arijit World',
    role: 'ARIJIT WORLD · AUDIO-VISUAL EXPERIENCE',
    quote:
      'Bold motion choreography paired with rock-solid mobile performance. Every transition elevates the music without ever getting in the way.',
    projectUrl: 'https://arijit-world.vercel.app/',
    projectLabel: 'View project',
  },
]

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeIdx, setActiveIdx] = useState(0)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 96%', 'center 68%'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  })

  // Unfold / open smoothly on scroll instead of snapping open immediately
  const cardScaleX = useTransform(smoothProgress, [0, 1], [0.76, 1])
  const cardScaleY = useTransform(smoothProgress, [0, 1], [0.58, 1])
  const cardY = useTransform(smoothProgress, [0, 1], [72, 0])
  const cardOpacity = useTransform(smoothProgress, [0, 0.35, 1], [0.15, 0.78, 1])
  const cardRadius = useTransform(smoothProgress, [0, 1], [56, 32])
  const innerOpacity = useTransform(smoothProgress, [0.32, 0.88], [0, 1])
  const innerY = useTransform(smoothProgress, [0.32, 0.88], [26, 0])

  const active = TESTIMONIALS[activeIdx]

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="bg-[#ecffb6] text-[#003b43] min-h-[100dvh] flex flex-col justify-center py-20 sm:py-28 px-4 sm:px-8 md:px-14 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          style={
            shouldReduceMotion
              ? { borderRadius: 32 }
              : {
                  scaleX: cardScaleX,
                  scaleY: cardScaleY,
                  y: cardY,
                  opacity: cardOpacity,
                  borderRadius: cardRadius,
                  transformOrigin: 'center center',
                }
          }
          className="relative w-full bg-[#00262c] text-[#ecffb6] border border-[#00545f]/50 shadow-[0_32px_90px_rgba(0,44,50,0.28)] overflow-hidden px-5 sm:px-12 md:px-20 py-12 sm:py-24"
        >
          {/* Subtle architectural grid matching uploaded reference */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(rgba(236,255,182,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(236,255,182,0.045) 1px, transparent 1px)',
              backgroundSize: '84px 84px',
            }}
          />

          {/* Soft backlit deep teal/lime center aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[300px] rounded-full opacity-20 blur-[120px]"
            style={{
              background:
                'radial-gradient(circle, rgba(214,251,0,0.45) 0%, rgba(0,84,95,0.6) 55%, rgba(0,38,44,0) 85%)',
            }}
          />

          <motion.div
            style={shouldReduceMotion ? undefined : { opacity: innerOpacity, y: innerY }}
            className="relative z-10 max-w-4xl mx-auto text-center"
          >
            {/* Top Centered Badge */}
            <div className="inline-flex items-center justify-center gap-2 mb-8 sm:mb-10">
              <BrandMark size={16} color="#d6fb00" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#d6fb00] font-semibold">
                Testimonials
              </span>
            </div>

            {/* Quote Area with Oversized Subtle Quotation Marks */}
            <div className="relative px-2 sm:px-10">
              <span
                aria-hidden="true"
                className="hidden sm:block absolute -top-5 left-0 font-display text-5xl text-[#ecffb6]/15 select-none leading-none"
              >
                &ldquo;
              </span>
              <span
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-6 right-0 font-display text-5xl text-[#ecffb6]/15 select-none leading-none"
              >
                &rdquo;
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: EXPO_OUT }}
                >
                  <blockquote className="font-display font-medium text-[clamp(19px,2.5vw,32px)] leading-[1.45] tracking-[0.01em] text-[#ecffb6]">
                    {active.quote}
                  </blockquote>

                  <p className="mt-7 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.24em] text-[#a6ccd0]">
                    {active.role}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Client Switcher Row (Expanded Active Pill + Circular Inactive Tabs) */}
            <div className="mt-8 sm:mt-9 flex items-center justify-center gap-3 flex-wrap">
              {TESTIMONIALS.map((item, idx) => {
                const isActive = idx === activeIdx
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Read testimonial from ${item.name}`}
                    aria-pressed={isActive}
                    className={`group/tab inline-flex items-center rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-[#ecffb6] text-[#003b43] pl-1.5 pr-5 py-1.5 gap-3 shadow-[0_10px_28px_rgba(214,251,0,0.2)]'
                        : 'bg-[#003b43] text-[#ecffb6] border border-[#ecffb6]/20 hover:border-[#d6fb00] p-1.5 hover:scale-105'
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center font-mono text-[11px] font-bold transition-colors ${
                        isActive
                          ? 'bg-[#00262c] text-[#d6fb00]'
                          : 'bg-[#00262c] text-[#ecffb6]/80 group-hover/tab:text-[#d6fb00]'
                      }`}
                    >
                      {item.code}
                    </span>
                    {isActive && (
                      <span className="text-[13px] font-bold tracking-[0.01em] whitespace-nowrap">
                        {item.name}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>

            {/* View Project Action */}
            <div className="mt-7">
              <a
                href={active.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#d6fb00] hover:text-[#ecffb6] transition-colors group/view"
              >
                <span>{active.projectLabel}</span>
                <span className="transition-transform duration-200 group-hover/view:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
