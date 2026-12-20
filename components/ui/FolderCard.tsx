'use client'

import React from 'react'
import { motion, useAnimation, useReducedMotion } from 'framer-motion'
import { GENTLE, SNAP } from '@/lib/motion'

export interface FolderCardProps {
  title: string
  subtitle: string
  year: string
  tags: string[]
  url: string
  images: [string, string, string]
  accentBg?: string
}

export function FolderCard({
  title,
  subtitle,
  year,
  tags,
  url,
  images,
  accentBg = 'rgba(20, 20, 25, 0.92)',
}: FolderCardProps) {
  const controls = useAnimation()
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.a
      href={url}
      target={url.startsWith('http') ? '_blank' : undefined}
      rel={url.startsWith('http') ? 'noopener noreferrer' : undefined}
      onHoverStart={() => !shouldReduceMotion && controls.start('hover')}
      onHoverEnd={() => !shouldReduceMotion && controls.start('rest')}
      className="group relative block rounded-[28px] bg-[#111115] border border-white/[0.08]
                 hover:border-[#FACC15] transition-colors duration-300 overflow-hidden pt-8 sm:pt-10 shadow-xl"
    >
      {/* Top stage: 3 fanned real project screens peeking out */}
      <div className="relative h-[220px] sm:h-[260px] w-full flex items-end justify-center px-6">
        {/* Left tilted card */}
        <motion.div
          variants={{
            rest: { x: -78, y: 18, rotate: -8, scale: 0.94 },
            hover: { x: -94, y: 2, rotate: -12, scale: 0.97 },
          }}
          initial="rest"
          animate={controls}
          transition={GENTLE}
          className="absolute bottom-6 w-[140px] sm:w-[175px] h-[120px] sm:h-[145px] rounded-xl overflow-hidden shadow-2xl border border-white/15 bg-[#09090B] z-0"
        >
          <img
            src={images[0]}
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top"
          />
        </motion.div>

        {/* Right tilted card */}
        <motion.div
          variants={{
            rest: { x: 78, y: 18, rotate: 8, scale: 0.94 },
            hover: { x: 94, y: 2, rotate: 12, scale: 0.97 },
          }}
          initial="rest"
          animate={controls}
          transition={GENTLE}
          className="absolute bottom-6 w-[140px] sm:w-[175px] h-[120px] sm:h-[145px] rounded-xl overflow-hidden shadow-2xl border border-white/15 bg-[#09090B] z-0"
        >
          <img
            src={images[2]}
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top"
          />
        </motion.div>

        {/* Center main card */}
        <motion.div
          variants={{
            rest: { y: 4, scale: 1 },
            hover: { y: -14, scale: 1.03 },
          }}
          initial="rest"
          animate={controls}
          transition={GENTLE}
          className="relative w-[200px] sm:w-[250px] h-[155px] sm:h-[185px] rounded-xl overflow-hidden shadow-2xl border border-white/20 bg-[#09090B] z-10"
        >
          <img
            src={images[1]}
            alt={title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top"
          />
        </motion.div>
      </div>

      {/* Bottom Dark Glass Folder Front with signature Top-Left Tab Notch */}
      <div className="relative z-20 -mt-10">
        <div className="flex items-end">
          <div
            className="px-6 sm:px-7 pt-4 pb-2 rounded-tr-[24px] backdrop-blur-xl border-t border-r border-white/10"
            style={{ background: accentBg }}
          >
            <h3 className="font-display font-bold text-[19px] sm:text-[22px] text-white group-hover:text-[#FACC15] transition-colors leading-tight tracking-tight">
              {title}
            </h3>
            <p className="text-[12.5px] sm:text-[13px] text-[--mid] mt-0.5">{subtitle}</p>
          </div>
          <div
            className="flex-1 h-4 border-t border-white/10 backdrop-blur-xl"
            style={{ background: accentBg }}
          />
        </div>

        {/* Folder lower body */}
        <div
          className="px-6 sm:px-7 pb-6 pt-3 backdrop-blur-xl flex items-center justify-between gap-4"
          style={{ background: accentBg }}
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-white/80 font-mono text-[10.5px]"
              >
                {tag}
              </span>
            ))}
            <span className="font-mono text-[11px] text-[--mid] ml-1.5">{year}</span>
          </div>

          <motion.span
            variants={{ rest: { rotate: 0 }, hover: { rotate: -45 } }}
            initial="rest"
            animate={controls}
            transition={SNAP}
            className="w-10 h-10 rounded-full bg-white/10 border border-white/15 group-hover:bg-[#FACC15] group-hover:text-[#070709] group-hover:border-[#FACC15] text-white flex items-center justify-center text-base shrink-0 transition-colors"
          >
            →
          </motion.span>
        </div>
      </div>
    </motion.a>
  )
}
