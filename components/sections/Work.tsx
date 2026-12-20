'use client'

import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FolderCard, FolderCardProps } from '@/components/ui/FolderCard'
import { BrandMark } from '@/components/ui/BrandMark'
import { Button } from '@/components/ui/Button'
import { EXPO_OUT } from '@/lib/motion'

const PROJECTS: FolderCardProps[] = [
  {
    title: 'Ojas Hospital',
    subtitle: 'Digital healthcare & booking portal',
    year: '2025',
    tags: ['Next.js', 'TypeScript', 'REST API'],
    url: 'https://www.ojashospitalmultispecility.com/',
    images: [
      '/assets/mobile-ojas.jpeg',
      '/projects/ojas-hospital.webp',
      '/projects/portfolio.webp',
    ],
    accentBg: 'rgba(18, 18, 22, 0.92)',
  },
  {
    title: 'Viva Meeting',
    subtitle: 'Peer-to-peer WebRTC video platform',
    year: '2025',
    tags: ['React 19', 'WebRTC', 'Socket.io'],
    url: 'https://viva-meeting-app.vercel.app/',
    images: [
      '/assets/mobile-viva.jpeg',
      '/projects/viva-meeting.webp',
      '/projects/velvet-ai.webp',
    ],
    accentBg: 'rgba(20, 20, 25, 0.92)',
  },
  {
    title: 'VELVET.AI',
    subtitle: 'AI prompt-to-app SaaS builder',
    year: '2024',
    tags: ['Next.js', 'Claude API', 'SSE'],
    url: 'https://github.com/Divyezh',
    images: [
      '/projects/portfolio.webp',
      '/projects/velvet-ai.webp',
      '/projects/viva-meeting.webp',
    ],
    accentBg: 'rgba(18, 18, 22, 0.92)',
  },
  {
    title: 'Arijit World',
    subtitle: 'Interactive audio-visual discography',
    year: '2024',
    tags: ['Next.js', 'Web Audio', 'Motion'],
    url: 'https://arijit-world.vercel.app/',
    images: [
      '/projects/velvet-ai.webp',
      '/projects/arijit-world.webp',
      '/projects/ojas-hospital.webp',
    ],
    accentBg: 'rgba(20, 20, 25, 0.92)',
  },
]

export default function Work() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="work" className="bg-[--bg] py-16 sm:py-24 px-5 sm:px-8 md:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <BrandMark size={16} color="#FACC15" />
              <span className="font-mono text-[11px] uppercase tracking-widest text-[--mid]">
                Selected Work
              </span>
            </div>
            <h2 className="font-display font-bold text-[clamp(38px,5.2vw,66px)] leading-[0.98] tracking-[-0.03em] text-white">
              Real products
              <br />
              for real clients.
            </h2>
          </div>

          <div className="max-w-sm">
            <p className="text-[--mid] text-[15px] sm:text-[16px] leading-relaxed font-normal mb-4">
              Production web systems and interactive apps built with precision. Every card opens a
              live experience.
            </p>
            <Button
              variant="text-link"
              onClick={() => window.open('https://github.com/Divyezh', '_blank', 'noopener,noreferrer')}
              className="text-[#FACC15] after:bg-[#FACC15] font-semibold"
            >
              View all projects →
            </Button>
          </div>
        </div>

        {/* 2-col FolderCard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: idx * 0.08, ease: EXPO_OUT }}
            >
              <FolderCard {...project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
