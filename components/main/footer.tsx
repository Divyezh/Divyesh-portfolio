'use client'


import React, { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUp, MapPin, Sun, Mail, Check, Copy, Sparkles, Phone, ArrowUpRight } from 'lucide-react'
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa6'

export default function Footer() {
  const [currentTime, setCurrentTime] = useState('')
  const [copied, setCopied] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const updateISTTime = () => {
      const now = new Date()
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }
      setCurrentTime(now.toLocaleTimeString('en-US', options))
    }

    updateISTTime()
    const interval = setInterval(updateISTTime, 1000)
    return () => clearInterval(interval)
  }, [])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end'],
  })

  const cardY = useTransform(scrollYProgress, [0, 1], [30, 0])
  const cardScale = useTransform(scrollYProgress, [0, 1], [0.98, 1])
  const cardOpacity = useTransform(scrollYProgress, [0, 0.5], [0.75, 1])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const email = 'sonidivyesh2004@gmail.com'

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault()
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  return (
    <footer
      id="footer"
      ref={containerRef}
      className="relative w-full text-white mt-0 sm:mt-2 md:mt-4 px-3 sm:px-6 md:px-10 pb-8 md:pb-12 overflow-hidden z-20 content-visibility-auto select-none"
    >
      {/* Background ambient lighting bloom (deep purple & cyan) */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[350px] bg-purple-600/15 blur-[160px] pointer-events-none -z-10" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[350px] bg-cyan-600/10 blur-[160px] pointer-events-none -z-10" />

      <motion.div
        style={{
          y: cardY,
          scale: cardScale,
          opacity: cardOpacity,
        }}
        className="max-w-[1400px] mx-auto bg-[#070512]/95 backdrop-blur-2xl rounded-[28px] sm:rounded-[44px] md:rounded-[50px] p-5 sm:p-10 md:p-14 pb-6 md:pb-8 relative overflow-hidden shadow-[0_25px_80px_rgba(0,0,0,0.95)] border border-white/[0.12]"
      >
        {/* Specular rim lighting */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-400/40 to-transparent pointer-events-none" />

        {/* ─── TOP SECTION: STATEMENT, AVAILABILITY & NAVIGATION ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 mb-8 sm:mb-10 relative z-20">
          {/* Col 1: Bio & Availability */}
          <div className="lg:col-span-5 flex flex-col justify-start">
            {/* Live Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-[11px] font-mono tracking-wider w-fit mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>AVAILABLE FOR NEW PROJECTS // Q1 2026</span>
            </div>

            <h3 className="text-2xl sm:text-3xl md:text-[32px] font-extrabold text-white leading-tight tracking-tight">
              Let&apos;s build digital experiences that matter.
            </h3>
            <p className="text-slate-300/80 text-xs sm:text-sm mt-3 max-w-[380px] leading-relaxed">
              Full-Stack Developer &amp; Creative Engineer crafting high-performance web systems, AI architectures, and interactive digital products.
            </p>

            {/* Direct Email Action Button */}
            <div className="flex flex-wrap items-center gap-2 mt-5">
              <a
                href={`mailto:${email}`}
                className="btn-pill-primary py-2 px-4 text-xs font-semibold flex items-center gap-2 shadow-[0_0_20px_rgba(99,102,241,0.4)]"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{email}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
              </a>

              <button
                onClick={handleCopyEmail}
                title="Copy email address"
                className="btn-pill-secondary py-2 px-3 text-xs flex items-center gap-1.5"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-300" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-2 flex flex-col">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-400 mb-3.5">
              Navigation
            </span>
            <ul className="space-y-2 text-sm font-medium text-slate-300">
              <li>
                <a href="#about-me" className="hover:text-purple-300 transition-colors inline-flex items-center gap-1.5 group">
                  <span>About Me</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-purple-400">↗</span>
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-purple-300 transition-colors inline-flex items-center gap-1.5 group">
                  <span>Skills &amp; Tech</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-purple-400">↗</span>
                </a>
              </li>
              <li>
                <a href="#collaborate" className="hover:text-purple-300 transition-colors inline-flex items-center gap-1.5 group">
                  <span>Collaborate</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-purple-400">↗</span>
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-purple-300 transition-colors inline-flex items-center gap-1.5 group">
                  <span>Featured Works</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-purple-400">↗</span>
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-purple-300 transition-colors inline-flex items-center gap-1.5 group">
                  <span>Contact</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-purple-400">↗</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Social & Communities */}
          <div className="lg:col-span-3 flex flex-col">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-400 mb-3.5">
              Connect
            </span>
            <div className="flex flex-col gap-2">
              <a
                href="https://github.com/Divyezh"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-secondary py-2 px-3.5 text-xs flex items-center justify-between group"
              >
                <div className="flex items-center gap-2">
                  <FaGithub className="w-3.5 h-3.5 text-white" />
                  <span>GitHub</span>
                </div>
                <span className="text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition-all text-xs">@Divyezh ↗</span>
              </a>

              <a
                href="https://www.linkedin.com/in/divyesh-soni-60a5bb2a6/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-secondary py-2 px-3.5 text-xs flex items-center justify-between group"
              >
                <div className="flex items-center gap-2">
                  <FaLinkedin className="w-3.5 h-3.5 text-[#0077b5]" />
                  <span>LinkedIn</span>
                </div>
                <span className="text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition-all text-xs">Divyesh Soni ↗</span>
              </a>

              <a
                href="https://www.instagram.com/divyesh.gym/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-secondary py-2 px-3.5 text-xs flex items-center justify-between group"
              >
                <div className="flex items-center gap-2">
                  <FaInstagram className="w-3.5 h-3.5 text-[#e1306c]" />
                  <span>Instagram</span>
                </div>
                <span className="text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition-all text-xs">@divyesh.gym ↗</span>
              </a>
            </div>
          </div>

          {/* Col 4: Direct Voice & Resume */}
          <div className="lg:col-span-2 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-400 mb-3.5 block">
                Direct Line
              </span>
              <a
                href="tel:+917383502350"
                className="group flex flex-col items-start cursor-pointer bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-purple-400/40 p-3 rounded-2xl transition-all"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-xs font-mono text-purple-300 flex items-center gap-1.5">
                    <Phone className="w-3 h-3" /> Call Divyesh
                  </span>
                  <span className="w-5 h-5 rounded-full bg-purple-600/80 text-white inline-flex items-center justify-center text-[10px] font-bold group-hover:rotate-45 transition-transform">
                    ↗
                  </span>
                </div>
                <span className="text-sm font-bold text-white mt-1 group-hover:text-purple-200 transition-colors">
                  +91 73835 02350
                </span>
              </a>
            </div>

            <a
              href="/Divyesh.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-secondary py-2 px-3.5 text-xs flex items-center justify-between group"
            >
              <span>Download CV / Resume</span>
              <span className="text-purple-400 text-xs">PDF ↗</span>
            </a>
          </div>
        </div>

        {/* ─── THE CINEMATIC PURPLE-BLUE NEON DUNES HORIZON BANNER ─── */}
        <div className="relative w-full h-[280px] sm:h-[380px] md:h-[460px] lg:h-[520px] rounded-[22px] sm:rounded-[36px] overflow-hidden my-6 border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.8)] group">
          {/* Layer 1: Base Dunes Landscape Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/assets/neon-dunes-footer.jpg"
              alt="Purple blue smooth neon sand dunes horizon"
              fill
              className="object-cover object-bottom"
              priority
              quality={90}
            />
          </div>

          {/* Layer 2: Monumental Watermark Typography (Sitting at Horizon, Half Hidden Behind Dunes) */}
          <div className="absolute inset-x-0 top-[37%] sm:top-[35%] -translate-y-1/2 flex items-center justify-center select-none pointer-events-none z-10 px-4">
            <span className="text-[13vw] sm:text-[12vw] md:text-[115px] lg:text-[145px] xl:text-[165px] font-black tracking-tighter leading-none uppercase text-transparent bg-clip-text bg-gradient-to-b from-white/75 via-white/45 to-white/15 drop-shadow-[0_4px_30px_rgba(0,0,0,0.95)] text-center whitespace-nowrap">
              DIVYESH SONI
            </span>
          </div>

          {/* Layer 3: Foreground Dunes Ridge (Clipped so it covers the bottom half of the typography) */}
          <div
            className="absolute inset-0 z-20 pointer-events-none"
            style={{
              clipPath:
                'polygon(0% 41%, 7% 38%, 15% 37%, 24% 42%, 34% 44%, 46% 41%, 56% 38%, 68% 36%, 79% 38%, 89% 40%, 100% 41%, 100% 100%, 0% 100%)',
            }}
          >
            <Image
              src="/assets/neon-dunes-footer.jpg"
              alt=""
              fill
              className="object-cover object-bottom"
              priority
              quality={90}
            />
          </div>

          {/* Top Vignette Gradient to blend seamlessly with the footer card */}
          <div className="absolute inset-x-0 top-0 h-20 sm:h-28 bg-gradient-to-b from-[#070512] via-[#070512]/60 to-transparent z-30 pointer-events-none" />

          {/* Bottom Vignette Gradient */}
          <div className="absolute inset-x-0 bottom-0 h-20 sm:h-28 bg-gradient-to-t from-[#070512] via-[#070512]/50 to-transparent z-30 pointer-events-none" />

          {/* Side vignettes */}
          <div className="absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-[#070512] to-transparent z-30 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-[#070512] to-transparent z-30 pointer-events-none" />

          {/* Ambient Radiant Glow Pulses (Purple and Cyan) */}
          <div className="absolute -bottom-10 left-10 w-72 h-44 bg-purple-600/30 blur-[75px] rounded-full z-30 pointer-events-none" />
          <div className="absolute -bottom-10 right-10 w-72 h-44 bg-cyan-500/25 blur-[75px] rounded-full z-30 pointer-events-none" />
        </div>

        {/* ─── BOTTOM UTILITY BAR: COPYRIGHT, LOCATION, TIME & SCROLL TO TOP ─── */}
        <div className="pt-6 sm:pt-8 mt-2 border-t border-white/[0.1] flex flex-col sm:flex-row justify-between items-center text-xs font-medium text-slate-400 gap-4 relative z-20">
          <div className="flex flex-wrap items-center gap-2 text-slate-400">
            <span className="text-white font-semibold">Divyesh Soni</span>
            <span suppressHydrationWarning>&copy; {new Date().getFullYear()}</span>
            <span>&bull;</span>
            <span className="text-slate-400">All rights reserved</span>
            <span className="hidden sm:inline">&bull;</span>
            <span className="text-slate-400 hidden sm:inline">Built with Next.js &amp; Tailwind CSS</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Live IST Clock & Weather Badge */}
            <div className="flex items-center gap-2 bg-white/[0.05] border border-white/[0.12] px-3.5 py-1.5 rounded-full text-[11px] font-mono text-slate-200 shadow-sm">
              <MapPin className="w-3.5 h-3.5 text-purple-400" />
              <span>Ahmedabad, IN</span>
              <span className="text-white/40">|</span>
              <span className="font-semibold text-white">{currentTime || 'IST'}</span>
              <span className="flex items-center gap-1 text-amber-400 font-sans">
                <Sun className="w-3 h-3 text-amber-400" /> 28&deg;C
              </span>
            </div>

            {/* Back to Top Button */}
            <button
              onClick={scrollToTop}
              title="Back to top"
              aria-label="Scroll back to top"
              className="p-2.5 rounded-full bg-white/[0.08] hover:bg-white hover:text-black border border-white/20 text-slate-200 transition-all duration-200 hover:scale-110 cursor-pointer shadow-md"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}
