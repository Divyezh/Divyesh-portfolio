'use client'

import React, { useMemo, useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ScrollPath } from '@/components/ui/ScrollPath'
import { BrandMark } from '@/components/ui/BrandMark'

export interface TrimStep {
  n: string
  slug: string
  title: string
  desc: string
  t: number
  textSide: 'right' | 'left'
}

export const TRIM_STEPS: TrimStep[] = [
  {
    n: '01',
    slug: 'idea-strategy',
    title: 'Audit',
    desc: 'We review the product architecture, user flow, and performance bottlenecks before changing anything.',
    t: 0.16,
    textSide: 'right',
  },
  {
    n: '02',
    slug: 'ux',
    title: 'UX Flow',
    desc: 'We restructure navigation, information hierarchy, and conversion paths so every click feels effortless.',
    t: 0.34,
    textSide: 'right',
  },
  {
    n: '03',
    slug: 'ui-brand',
    title: 'UI & Motion',
    desc: 'Custom design tokens, bold typography, and GPU-smooth GSAP & Framer choreography tailored to your brand.',
    t: 0.65,
    textSide: 'left',
  },
  {
    n: '04',
    slug: 'development',
    title: 'Get Results',
    desc: 'Shipped on Next.js with Core Web Vitals tuning, technical SEO hardening, and steady measurable growth.',
    t: 0.84,
    textSide: 'left',
  },
]

function CoiledRibbonSvg({
  id,
  text,
  variant,
}: {
  id: string
  text: string
  variant: 'right' | 'left'
}) {
  const pathD =
    variant === 'right'
      ? 'M 280 20 C 170 5, 95 65, 115 115 C 135 160, 210 140, 195 95 C 180 55, 85 80, 65 150 C 45 220, 155 265, 290 295'
      : 'M 40 0 C 15 65, 10 120, 75 155 C 145 190, 185 245, 120 295 C 70 335, 15 335, -10 345'

  return (
    <svg
      width="290"
      height="340"
      viewBox="0 0 290 340"
      fill="none"
      className="pointer-events-none select-none drop-shadow-[0_18px_32px_rgba(0,0,0,0.75)]"
      aria-hidden="true"
    >
      <defs>
        <path id={id} d={pathD} />
      </defs>
      {/* Subtle 3D ribbon edge shadow */}
      <path
        d={pathD}
        stroke="#002b32"
        strokeWidth="30"
        strokeLinecap="round"
        transform="translate(0, 4)"
      />
      {/* Main neon-lime tape */}
      <path d={pathD} stroke="#d6fb00" strokeWidth="28" strokeLinecap="round" />
      <text
        fill="#003b43"
        fontSize="11.5"
        fontWeight="900"
        fontFamily="monospace"
        letterSpacing="1.6"
        dy="4"
      >
        <textPath href={`#${id}`} startOffset="2%">
          {text}
        </textPath>
      </text>
    </svg>
  )
}

export interface ProcessProps {
  sectionRef?: React.RefObject<HTMLElement | null>
  pathRef: React.RefObject<SVGPathElement | null>
  progress: number
  dims: { w: number; h: number }
  exitX: number
  isMobile: boolean
  reducedMotion: boolean
  totalLength: number
}

export default function Process({
  sectionRef,
  pathRef,
  progress,
  dims,
  exitX,
  isMobile,
  reducedMotion,
  totalLength,
}: ProcessProps) {
  const pathProgress = reducedMotion ? 1 : Math.min(1, progress / 0.90)

  const pathD = useMemo(() => {
    const w = Math.max(dims.w, 320)
    const h = Math.max(dims.h, isMobile ? 1450 : 1850)
    const safeExitX = isMobile
      ? Math.max(80, Math.min(w - 80, exitX || w * 0.5))
      : Math.max(160, Math.min(w - 140, exitX || w * 0.76))

    // Same sweeping ribbon curve + loop-the-loop across desktop & mobile
    const p0x = -18
    const p0y = h * (isMobile ? 0.21 : 0.20)

    const peakX = w * (isMobile ? 0.20 : 0.24)
    const peakY = h * (isMobile ? 0.16 : 0.14)

    const p2x = w * (isMobile ? 0.27 : 0.46)
    const p2y = h * 0.37

    const loopBottomX = w * (isMobile ? 0.48 : 0.33)
    const loopBottomY = h * 0.50

    const loopTopX = w * (isMobile ? 0.56 : 0.28)
    const loopTopY = h * 0.41

    const loopOutX = w * (isMobile ? 0.42 : 0.44)
    const loopOutY = h * 0.49

    const rightSweepX = w * (isMobile ? 0.78 : 0.67)
    const rightSweepY = h * 0.64

    const lowerRightX = w * (isMobile ? 0.74 : 0.60)
    const lowerRightY = h * 0.80

    const bowlX = w * (isMobile ? 0.64 : 0.76)
    const bowlY = h * 0.92

    return [
      `M ${p0x} ${p0y}`,
      `C ${w * 0.06} ${h * 0.14}, ${peakX - w * 0.08} ${peakY}, ${peakX} ${peakY}`,
      `C ${w * 0.38} ${peakY}, ${p2x} ${h * 0.25}, ${p2x} ${p2y}`,
      `C ${p2x} ${h * 0.45}, ${loopBottomX + w * 0.06} ${loopBottomY}, ${loopBottomX} ${loopBottomY}`,
      `C ${loopTopX - w * 0.05} ${loopBottomY}, ${loopTopX - w * 0.04} ${loopTopY}, ${loopTopX + w * 0.05} ${loopTopY}`,
      `C ${loopTopX + w * 0.14} ${loopTopY}, ${loopOutX - w * 0.02} ${h * 0.45}, ${loopOutX} ${loopOutY}`,
      `C ${w * 0.56} ${h * 0.54}, ${rightSweepX + w * 0.09} ${h * 0.56}, ${rightSweepX} ${rightSweepY}`,
      `C ${w * 0.66} ${h * 0.71}, ${lowerRightX - w * 0.03} ${h * 0.75}, ${lowerRightX} ${lowerRightY}`,
      `C ${w * 0.68} ${h * 0.89}, ${bowlX} ${bowlY}, ${safeExitX} ${h}`,
    ].join(' ')
  }, [dims.w, dims.h, exitX, isMobile])

  // Compute exact (x, y) on the SVG path for each milestone node
  const [nodeCoords, setNodeCoords] = useState<Array<{ x: number; y: number }>>([])

  useEffect(() => {
    const path = pathRef.current
    if (!path) return
    const frame = requestAnimationFrame(() => {
      try {
        const len = path.getTotalLength()
        if (!len || !Number.isFinite(len)) return
        const pts = TRIM_STEPS.map((s) => path.getPointAtLength(s.t * len))
        setNodeCoords(pts.map((p) => ({ x: p.x, y: p.y })))
      } catch {
        // Ignore unready path measurement
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [pathD, totalLength, pathRef])

  return (
    <section
      id="process-section"
      ref={sectionRef}
      className="relative w-full min-h-[1450px] md:min-h-[1850px] bg-[#ecffb6] text-[#003b43] overflow-hidden"
    >
      {/* Subtle architectural grid on lemonade green background */}
      <div
        className="absolute inset-0 opacity-[0.1] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,84,95,0.28) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,84,95,0.28) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
        aria-hidden="true"
      />

      {/* Top Editorial Header */}
      <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 md:px-16 pt-16 sm:pt-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <BrandMark size={16} color="#003b43" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#00545f] font-semibold">
              Process
            </span>
          </div>
          <h2 className="font-display font-bold text-[clamp(34px,4.8vw,64px)] leading-[1.06] tracking-[0.01em] text-[#003b43]">
            Four steps, then
            <br />
            <span className="inline-block bg-[#d6fb00] px-2.5 rounded-md text-[#003b43]">
              steady growth
            </span>
          </h2>
        </div>

        <p className="text-[#004f59] text-[14px] sm:text-[15.5px] leading-relaxed max-w-xs">
          We build every product around the flows, speed, and polish that actually convert.
        </p>
      </div>

      {/* Coiled Yellow Ribbon Decals */}
      <div className="block absolute -right-12 md:right-0 top-[21%] z-10 pointer-events-none scale-[0.55] sm:scale-75 lg:scale-100 origin-right">
        <CoiledRibbonSvg
          id="ribbon-right"
          variant="right"
          text="/// FRONTEND · MOTION · NEXT.JS 16 /// DESIGN & BUILD /// "
        />
      </div>

      <div className="block absolute -left-12 md:left-0 top-[57%] z-10 pointer-events-none scale-[0.55] sm:scale-75 lg:scale-100 origin-left">
        <CoiledRibbonSvg
          id="ribbon-left"
          variant="left"
          text="/// CRAFT · SPEED · SEO /// DIVYESH SONI /// "
        />
      </div>

      {/* Bottom Cloudy Mist Bridge into Founder (#00545f) BELOW the trim path z-10 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 sm:h-56 z-[5]"
        style={{
          background:
            'linear-gradient(180deg, rgba(236,255,182,0) 0%, rgba(214,251,0,0.16) 28%, rgba(0,84,95,0.68) 70%, #00545f 100%)',
        }}
      >
        <div
          className="absolute -left-[6%] bottom-0 w-[52%] h-[78%]"
          style={{
            background:
              'radial-gradient(ellipse at 50% 85%, rgba(0,84,95,0.92) 0%, rgba(0,84,95,0.45) 48%, rgba(0,84,95,0) 76%)',
          }}
        />
        <div
          className="absolute -right-[6%] bottom-0 w-[52%] h-[78%]"
          style={{
            background:
              'radial-gradient(ellipse at 50% 85%, rgba(0,84,95,0.92) 0%, rgba(0,84,95,0.45) 48%, rgba(0,84,95,0) 76%)',
          }}
        />
      </div>

      {/* Thick Sweeping SVG Trim Path */}
      <svg
        className="absolute inset-0 z-10 w-full h-full pointer-events-none"
        viewBox={`0 0 ${Math.max(dims.w, 320)} ${Math.max(dims.h, isMobile ? 1450 : 1850)}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Subtle Teal Ghost Path */}
        <path
          d={pathD}
          stroke="rgba(0,84,95,0.14)"
          strokeWidth={isMobile ? 16 : 26}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Deep Teal Outer Stroke Backing so Chartreuse Ribbon Pops on Lemonade Green */}
        <ScrollPath
          d={pathD}
          progress={pathProgress}
          totalLength={totalLength}
          color="#003b43"
          width={isMobile ? 18 : 30}
          reducedMotion={reducedMotion}
        />

        {/* Active Neon-Lime Trim Path Drawn on Scroll */}
        <ScrollPath
          ref={pathRef}
          d={pathD}
          progress={pathProgress}
          totalLength={totalLength}
          color="#d6fb00"
          width={isMobile ? 12 : 22}
          reducedMotion={reducedMotion}
        />
      </svg>

      {/* Numbered Circular Milestone Nodes Placed Right On The Trim Path */}
      {TRIM_STEPS.map((step, i) => {
        const pt = nodeCoords[i]
        const reached = reducedMotion || pathProgress >= step.t - 0.015
        const fallbackTopPct = isMobile ? 22 + i * 19 : 21 + i * 19
        const fallbackLeftPct = step.textSide === 'right' ? 32 : 66

        const style: React.CSSProperties = pt
          ? { left: `${pt.x}px`, top: `${pt.y}px` }
          : { left: `${fallbackLeftPct}%`, top: `${fallbackTopPct}%` }

        return (
          <Link
            key={step.n}
            href={`/services/${step.slug}`}
            className="absolute z-20 -translate-x-1/2 -translate-y-1/2 group/step cursor-pointer"
            style={style}
          >
            {/* Circular Milestone Pill */}
            <div
              className={`w-10 h-10 sm:w-14 sm:h-14 rounded-full flex items-center justify-center font-mono text-xs sm:text-base font-bold transition-all duration-500 group-hover/step:scale-110 ${
                reached
                  ? 'bg-[#003b43] text-[#d6fb00] border-2 border-[#d6fb00] shadow-[0_8px_24px_rgba(0,59,67,0.35)] scale-105'
                  : 'bg-[#ecffb6] text-[#00545f]/60 border-2 border-[#00545f]/30 scale-95'
              }`}
            >
              {step.n}
            </div>

            {/* Editorial Copy Positioned Next To Milestone */}
            <motion.div
              animate={{
                opacity: reached ? 1 : 0.48,
                y: reached ? 0 : 6,
              }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className={`absolute top-1/2 -translate-y-1/2 w-[min(176px,47vw)] sm:w-[270px] ${
                step.textSide === 'right'
                  ? 'left-11 sm:left-20 text-left'
                  : 'right-11 sm:right-20 text-right'
              }`}
            >
              <h3 className="font-display font-bold text-[19px] sm:text-[34px] text-[#003b43] group-hover/step:text-[#00545f] transition-colors leading-tight tracking-tight">
                {step.title}
              </h3>
              <p className="mt-1 sm:mt-1.5 text-[11.5px] sm:text-[14.5px] text-[#004f59] leading-snug sm:leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          </Link>
        )
      })}
    </section>
  )
}
