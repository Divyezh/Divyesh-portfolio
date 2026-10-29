'use client'

import React, { useRef } from 'react'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { Phone, Mail, ArrowRight, Sparkles } from 'lucide-react'

// Contact Details (configured in project)
const PHONE_NUMBER = '+91 73835 02350'
const PHONE_HREF = 'tel:+917383502350'
const EMAIL_ADDRESS = 'sonidivyesh2004@gmail.com'
const EMAIL_HREF = 'mailto:sonidivyesh2004@gmail.com'

export default function ContactSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative w-full bg-[#08060F] text-white flex items-end justify-center overflow-hidden pt-12 sm:pt-16 md:pt-20 lg:pt-24 pb-0 px-4 sm:px-8 md:px-12 lg:px-16 selection:bg-purple-500/30 selection:text-white select-none content-visibility-auto"
    >
      {/* ─── 1. AMBIENT BACKGROUND & PURPLE LIGHTING BLOOMS ─── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Top & Bottom seamless gradient blending with existing dark portfolio */}
        <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[#050508] to-transparent pointer-events-none" />
        <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#050508] to-transparent pointer-events-none" />

        {/* Large Cinematic Violet Radial Bloom behind the phone (Right Column) */}
        <div className="absolute bottom-10 right-[5%] sm:right-[10%] lg:right-[15%] w-[420px] sm:w-[580px] lg:w-[680px] h-[420px] sm:h-[580px] lg:h-[680px] rounded-full bg-gradient-to-br from-[#7C3AED]/30 via-[#30105C]/45 to-transparent blur-[110px] sm:blur-[140px] pointer-events-none" />

        {/* Supporting subtle lavender glow behind Left Column */}
        <div className="absolute top-1/2 left-[-5%] lg:left-[5%] -translate-y-1/2 w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] rounded-full bg-[#7C3AED]/12 blur-[120px] pointer-events-none" />

        {/* Subtle grid accent overlay for high-tech cinematic texture */}
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(192, 132, 252, 0.4) 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* ─── 2. TWO-COLUMN MAIN WRAPPER ─── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center lg:items-end justify-between gap-10 lg:gap-8 xl:gap-14">
        
        {/* ─── LEFT COLUMN: BADGE, HEADLINE, DESCRIPTION & CTA BUTTONS ─── */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:w-[52%] flex flex-col items-start text-left z-20 pb-8 sm:pb-12 lg:pb-16 pt-2"
        >
          {/* Outlined Badge with Glowing Purple Dot */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-purple-500/35 bg-[#120B24]/80 backdrop-blur-md shadow-[0_0_20px_rgba(124,58,237,0.22)] mb-6 sm:mb-8 group">
            <span className="relative flex h-2.5 w-2.5 items-center justify-center">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C084FC] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#A855F7] shadow-[0_0_10px_#C084FC]" />
            </span>
            <span className="text-xs font-mono font-semibold tracking-[0.2em] uppercase text-purple-200">
              LET&apos;S CONNECT
            </span>
          </div>

          {/* Large Headline broken across ~3 lines */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-[62px] xl:text-[72px] font-black tracking-tight leading-[1.08] text-white">
            Let&apos;s Build <br className="hidden sm:inline" />
            Something <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A855F7] via-[#C084FC] to-[#DDD6FE] drop-shadow-[0_4px_30px_rgba(168,85,247,0.45)]">
              Great Together.
            </span>
          </h2>

          {/* Supporting Description */}
          <p className="mt-5 sm:mt-7 text-base sm:text-lg md:text-xl text-[#D1D0E0] leading-relaxed max-w-xl font-normal font-sans">
            Have a website idea, a business to grow, or a digital product to build? Let&apos;s turn your vision into reality.
          </p>

          {/* Two Functional CTA Buttons */}
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-5 w-full sm:w-auto">
            {/* Call Me Button */}
            <a
              href={PHONE_HREF}
              aria-label={`Call Divyesh at ${PHONE_NUMBER}`}
              className="group relative inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full text-sm sm:text-base font-bold text-white bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#A855F7] hover:from-[#8B5CF6] hover:via-[#9333EA] hover:to-[#C084FC] border border-purple-300/30 shadow-[0_0_28px_rgba(124,58,237,0.5),inset_0_1px_1px_rgba(255,255,255,0.45)] hover:shadow-[0_0_42px_rgba(168,85,247,0.75)] transition-all duration-300 hover:scale-[1.03] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
            >
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 transition-transform">
                <Phone className="w-4 h-4 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
              </div>
              <span className="tracking-wide drop-shadow-[0_0_12px_rgba(192,132,252,0.6)]">
                Call Me
              </span>
              <ArrowRight className="w-4 h-4 text-white/90 group-hover:translate-x-1.5 transition-transform duration-300" />
            </a>

            {/* Email Me Button */}
            <a
              href={EMAIL_HREF}
              aria-label={`Email Divyesh at ${EMAIL_ADDRESS}`}
              className="group relative inline-flex items-center justify-center gap-3 px-7 py-4 rounded-full text-sm sm:text-base font-bold text-white bg-[#120D22]/85 hover:bg-[#1D1438]/95 backdrop-blur-md border border-purple-500/40 hover:border-[#C084FC]/80 shadow-[0_4px_24px_rgba(0,0,0,0.55)] hover:shadow-[0_0_32px_rgba(192,132,252,0.35)] transition-all duration-300 hover:scale-[1.03] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
            >
              <div className="w-8 h-8 rounded-full bg-purple-500/15 border border-purple-400/25 flex items-center justify-center shrink-0 group-hover:bg-purple-500/25 transition-colors">
                <Mail className="w-4 h-4 text-[#C084FC] group-hover:text-white transition-colors" />
              </div>
              <span className="tracking-wide group-hover:text-purple-100 group-hover:drop-shadow-[0_0_10px_rgba(192,132,252,0.5)] transition-all">
                Email Me
              </span>
              <ArrowRight className="w-4 h-4 text-purple-300 group-hover:text-white group-hover:translate-x-1.5 transition-all duration-300" />
            </a>
          </div>

          {/* Direct contact hint for instant clarity */}
          <div className="mt-5 flex items-center gap-3 text-xs font-mono text-[#D1D0E0]/60">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Direct Response: Typically within a few hours</span>
          </div>
        </motion.div>

        {/* ─── RIGHT COLUMN: REALISTIC HAND HOLDING SMARTPHONE WITH DEPTH STAGING ─── */}
        <div className="w-full lg:w-[48%] flex items-end justify-center lg:justify-end relative mt-4 lg:mt-0 self-end">
          
          {/* Depth Layer 1: Tilted Rounded Violet Gradient Backing Panel */}
          <div
            className="absolute bottom-4 w-[300px] sm:w-[380px] md:w-[440px] lg:w-[460px] h-[420px] sm:h-[500px] md:h-[540px] lg:h-[560px] rounded-[48px] sm:rounded-[56px] bg-gradient-to-br from-[#7C3AED]/20 via-[#30105C]/25 to-transparent border border-purple-500/20 backdrop-blur-[2px] shadow-[0_20px_70px_rgba(124,58,237,0.15)] -rotate-6 pointer-events-none transform -translate-x-4"
            aria-hidden="true"
          />

          {/* Depth Layer 2: Secondary Concentric Glowing Outline */}
          <div
            className="absolute bottom-2 w-[260px] sm:w-[330px] md:w-[390px] lg:w-[410px] h-[380px] sm:h-[450px] md:h-[490px] lg:h-[510px] rounded-[42px] sm:rounded-[50px] border border-[#C084FC]/15 -rotate-3 pointer-events-none transform translate-x-2"
            aria-hidden="true"
          />

          {/* Decorative subtle hand-drawn / curved vector accent */}
          <div className="absolute top-2 -left-6 sm:top-4 sm:-left-8 w-24 h-24 pointer-events-none text-purple-400/40 select-none hidden sm:block">
            <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
              <path
                d="M15 75 Q 35 15, 80 25"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeDasharray="4 4"
                strokeLinecap="round"
              />
              <path
                d="M72 17 L 82 25 L 75 35"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Hand & Phone Image Container with Subtle Float & Upward Reveal */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex items-end justify-center w-full max-w-[360px] sm:max-w-[440px] md:max-w-[490px] lg:max-w-[530px] xl:max-w-[570px]"
          >
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      y: [0, -8, 0],
                    }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative w-full flex items-end justify-center will-change-transform"
            >
              {/* Hand & Phone Transparent PNG */}
              <Image
                src="/assets/mobile.png"
                alt="Realistic hand holding smartphone displaying Divyesh Soni contact interface with Call Me, Email Me, and Social links"
                width={1132}
                height={1390}
                priority
                quality={92}
                sizes="(max-width: 640px) 340px, (max-width: 1024px) 480px, 580px"
                className="w-full h-auto object-contain object-bottom drop-shadow-[0_20px_50px_rgba(124,58,237,0.38)] select-none pointer-events-none transform lg:translate-x-4 translate-y-1"
              />

              {/* Gentle Specular Bottom Rim Light */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-gradient-to-t from-[#7C3AED]/20 to-transparent blur-lg pointer-events-none" />
            </motion.div>
          </motion.div>
        </div>

      </div>
    </section>
  )
}

