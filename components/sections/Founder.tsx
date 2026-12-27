'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import Marquee from '@/components/ui/Marquee'
import { LanyardIDCard } from '@/components/ui/LanyardIDCard'
import { EXPO_OUT } from '@/lib/motion'

const ROLE_PHRASES = ['a frontend developer', 'a motion engineer', 'Divyesh Soni']

const TECH_SVGS = [
  { name: 'Figma', src: '/assets/figma-icon.svg' },
  { name: 'React', src: '/assets/react-svgrepo-com.svg' },
  { name: 'Next.js', src: '/assets/next-js-svgrepo-com.svg' },
  { name: 'TypeScript', src: '/assets/typescript-svgrepo-com.svg' },
  { name: 'Tailwind CSS', src: '/assets/tailwind-css-svgrepo-com.svg' },
  { name: 'Framer Motion', src: '/assets/framer-black-icon.svg' },
  { name: 'Node.js', src: '/assets/node-js-icon.svg' },
  { name: 'Express.js', src: '/assets/express-js-icon.svg' },
  { name: 'PostgreSQL', src: '/assets/postgresql-logo-svgrepo-com.svg' },
  { name: 'Prisma', src: '/assets/prisma-icon.svg' },
  { name: 'MongoDB', src: '/assets/mongodb-icon.svg' },
  { name: 'Claude AI', src: '/assets/claude-ai-icon.svg' },
  { name: 'OpenAI', src: '/assets/openai-icon.svg' },
  { name: 'Docker', src: '/assets/docker-icon.svg' },
  { name: 'Vercel', src: '/assets/vercel-icon-svgrepo-com.svg' },
  { name: 'Git', src: '/assets/git-icon.svg' },
]

const SOCIALS = [
  {
    name: 'GitHub',
    url: 'https://github.com/Divyezh',
    path: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/divyesh-soni-60a5bb2a6/',
    path: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 4a2 2 0 100 0.01',
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/divyesh.gym/?hl=en',
    path: 'M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z M17.5 6.5h.01 M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5z',
  },
  {
    name: 'Email',
    url: 'mailto:sonidivyesh2004@gmail.com',
    path: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6',
  },
]

export interface FounderProps {
  badgeClipRef?: React.RefObject<HTMLDivElement | null>
  lanyardProgress?: number
  released?: boolean
  isMobile?: boolean
  reducedMotion?: boolean
}

export default function Founder({
  badgeClipRef,
  lanyardProgress = 1,
  released = true,
  isMobile = false,
  reducedMotion = false,
}: FounderProps) {
  const [roleIdx, setRoleIdx] = useState(0)
  const [roleText, setRoleText] = useState(ROLE_PHRASES[0])
  const [isTyping, setIsTyping] = useState(false)

  useEffect(() => {
    if (reducedMotion) {
      setRoleText(ROLE_PHRASES[0])
      return
    }
    const target = ROLE_PHRASES[roleIdx]
    if (isTyping) {
      if (roleText.length < target.length) {
        const t = setTimeout(() => setRoleText(target.slice(0, roleText.length + 1)), 75)
        return () => clearTimeout(t)
      }
      const t = setTimeout(() => setIsTyping(false), 2100)
      return () => clearTimeout(t)
    }
    if (roleText.length > 0) {
      const t = setTimeout(() => setRoleText(roleText.slice(0, -1)), 40)
      return () => clearTimeout(t)
    }
    setRoleIdx((i) => (i + 1) % ROLE_PHRASES.length)
    setIsTyping(true)
  }, [roleText, isTyping, roleIdx, reducedMotion])

  return (
    <section
      id="about"
      className="relative bg-[--bg] min-h-[100dvh] flex flex-col justify-between pt-0 pb-16 sm:pb-20 px-5 sm:px-8 md:px-16 overflow-x-clip overflow-y-visible"
    >
      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col justify-between">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-12 md:gap-16">
          {/* LEFT — About Content */}
          <div className="flex-1 max-w-2xl w-full pt-14 md:pt-24">
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.8, ease: EXPO_OUT }}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#003b43] border border-[#ecffb6]/20 shadow-sm mb-7">
                <span className="w-2 h-2 rounded-full bg-[#d6fb00] animate-pulse" />
                <span className="text-[12px] font-medium text-[#ecffb6]">
                  Available for new projects
                </span>
              </div>

              <h2 className="font-display font-bold text-[clamp(32px,4.4vw,54px)] text-[#ecffb6] leading-[1.1] tracking-[0.01em]">
                Hello,
                <br />
                I&apos;m{' '}
                <span className="text-[#d6fb00] inline-flex items-baseline">
                  <span>{roleText || '\u00A0'}</span>
                  {!reducedMotion && (
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
                      className="inline-block ml-1 w-[2.5px] h-[0.82em] bg-[#d6fb00]"
                      aria-hidden="true"
                    />
                  )}
                </span>
              </h2>

              <p className="mt-3 text-[18px] sm:text-[21px] font-medium text-[#ecffb6]/90">
                Frontend Developer &amp; M.Sc. IT Engineer in Ahmedabad
              </p>

              <p className="mt-4 text-[--mid] text-[15px] sm:text-[16px] leading-relaxed max-w-lg">
                Building digital products for healthcare, SaaS, e-commerce and AI. You work directly
                with me, from the first call to launch day.
              </p>

              {/* CTA Row */}
              <div className="flex items-center gap-4 mt-7 flex-wrap">
                <Button
                  variant="accent"
                  onClick={() => {
                    const el = document.getElementById('contact')
                    if (el) el.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Book a free call
                </Button>

                <Button
                  variant="text-link"
                  onClick={() => window.open('/Divyesh.pdf', '_blank', 'noopener,noreferrer')}
                  className="text-[#ecffb6] after:bg-[#d6fb00] font-semibold"
                >
                  View full résumé →
                </Button>
              </div>

              {/* Circular Social Links */}
              <div className="flex items-center gap-2.5 mt-7">
                {SOCIALS.map((s) => (
                  <motion.a
                    key={s.name}
                    href={s.url}
                    target={s.url.startsWith('http') ? '_blank' : undefined}
                    rel={s.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={s.name}
                    whileHover={reducedMotion ? undefined : { y: -2 }}
                    className="w-10 h-10 rounded-full bg-[#003b43] border border-[#ecffb6]/15 flex items-center justify-center
                               text-[#ecffb6]/90 hover:bg-[#d6fb00] hover:text-[#003b43] hover:border-[#d6fb00] transition-colors shadow-sm"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d={s.path} />
                    </svg>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT — Stretchable Interactive Lanyard ID Card */}
          <LanyardIDCard
            badgeClipRef={badgeClipRef}
            lanyardProgress={lanyardProgress}
            released={released}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
          />
        </div>

        {/* TOOLS I USE — User's Technology SVGs Marquee */}
        <div className="mt-16 sm:mt-20">
          <span className="block font-mono text-[11px] tracking-[0.18em] text-[--mid] uppercase mb-5">
            Tools &amp; Technologies I Use
          </span>

          <div className="relative overflow-hidden">
            <div className="absolute inset-y-0 left-0 w-12 sm:w-20 bg-gradient-to-r from-[--bg] to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-12 sm:w-20 bg-gradient-to-l from-[--bg] to-transparent z-10 pointer-events-none" />

            <Marquee speed={24} gap={14} pauseOnHover>
              {TECH_SVGS.map((tech) => (
                <div
                  key={tech.name}
                  title={tech.name}
                  className="group/tech w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#003b43] hover:bg-[#004953] border border-[#ecffb6]/15 hover:border-[#d6fb00] flex flex-col items-center justify-center gap-2 flex-shrink-0 transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.04] hover:shadow-[0_12px_30px_rgba(214,251,0,0.22)] cursor-default"
                >
                  <img
                    src={tech.src}
                    alt={tech.name}
                    width={32}
                    height={32}
                    loading="lazy"
                    decoding="async"
                    className="w-8 h-8 sm:w-9 sm:h-9 object-contain opacity-95 group-hover/tech:opacity-100 group-hover/tech:scale-110 transition-all duration-300"
                  />
                  <span className="font-mono text-[9.5px] text-[#ecffb6]/80 group-hover/tech:text-[#d6fb00] transition-colors truncate max-w-[88%]">
                    {tech.name}
                  </span>
                </div>
              ))}
            </Marquee>
          </div>
        </div>
      </div>
    </section>
  )
}
