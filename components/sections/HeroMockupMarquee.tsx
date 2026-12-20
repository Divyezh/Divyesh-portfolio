'use client'

import React, { useEffect, useRef, useState } from 'react'
import { BrandMark } from '@/components/ui/BrandMark'

interface GalleryCard {
  id: string
  title: string
  subtitle: string
  url: string
  type: 'image' | 'graphic'
  image?: string
  bg: string
  fg?: string
  accent?: string
  label?: string
  code?: string
  contain?: boolean
}

const GALLERY_CARDS: GalleryCard[] = [
  {
    id: 'bloom-mark',
    title: 'Brand Identity',
    subtitle: 'Motion & Systems',
    url: '#work',
    type: 'graphic',
    bg: '#FACC15',
    fg: '#070709',
    label: 'Divyesh',
    code: 'brandmark',
  },
  {
    id: 'ojas-web',
    title: 'Ojas Hospital',
    subtitle: 'Medical Portal · Next.js',
    url: 'https://www.ojashospitalmultispecility.com/',
    type: 'image',
    image: '/projects/ojas-hospital.webp',
    bg: '#16161B',
  },
  {
    id: 'red-type',
    title: 'UI Systems',
    subtitle: 'Design Tokens',
    url: '#services',
    type: 'graphic',
    bg: '#18181D',
    fg: '#FAFAFA',
    accent: '#FACC15',
    label: '01',
    code: 'grid',
  },
  {
    id: 'viva-web',
    title: 'Viva Meeting',
    subtitle: 'WebRTC Video SaaS',
    url: 'https://viva-meeting-app.vercel.app/',
    type: 'image',
    image: '/projects/viva-meeting.webp',
    bg: '#0E0C1D',
  },
  {
    id: 'mobile-hand',
    title: 'Contact UI',
    subtitle: 'Cinematic Mobile',
    url: '#contact',
    type: 'image',
    image: '/assets/mobile.png',
    bg: '#19102B',
    contain: true,
  },
  {
    id: 'velvet-ai',
    title: 'VELVET.AI',
    subtitle: 'AI Website Builder',
    url: 'https://github.com/Divyezh',
    type: 'image',
    image: '/projects/velvet-ai.webp',
    bg: '#12101A',
  },
  {
    id: 'dark-monogram',
    title: 'Interactive Web',
    subtitle: 'GSAP & Lenis',
    url: '#process-section',
    type: 'graphic',
    bg: '#111115',
    fg: '#FFFFFF',
    accent: '#FACC15',
    label: 'DS',
    code: 'monogram',
  },
  {
    id: 'divyesh-portrait',
    title: 'Divyesh Soni',
    subtitle: 'Frontend Engineer',
    url: '#about',
    type: 'image',
    image: '/assets/Divyesh.webp',
    bg: '#141418',
    contain: true,
  },
  {
    id: 'arijit-web',
    title: 'Arijit World',
    subtitle: 'Audio Visual Experience',
    url: 'https://arijit-world.vercel.app/',
    type: 'image',
    image: '/projects/arijit-world.webp',
    bg: '#0A0B12',
  },
  {
    id: 'blue-specimen',
    title: 'Typography',
    subtitle: 'Editorial Scale',
    url: '#services',
    type: 'graphic',
    bg: '#FACC15',
    fg: '#070709',
    accent: '#070709',
    label: 'Aa',
    code: 'type',
  },
  {
    id: 'mobile-ojas',
    title: 'Ojas Mobile',
    subtitle: 'Responsive App',
    url: 'https://www.ojashospitalmultispecility.com/',
    type: 'image',
    image: '/assets/mobile-ojas.jpeg',
    bg: '#18181D',
  },
  {
    id: 'mint-index',
    title: 'Architecture',
    subtitle: 'Full-Stack Builds',
    url: '#work',
    type: 'graphic',
    bg: '#18181D',
    fg: '#FAFAFA',
    accent: '#FACC15',
    label: '03',
    code: 'index',
  },
  {
    id: 'portfolio-web',
    title: 'Portfolio v2',
    subtitle: 'Next.js 16 · Turbopack',
    url: 'https://divyesh-portfolio-phi.vercel.app',
    type: 'image',
    image: '/projects/portfolio.webp',
    bg: '#141418',
  },
  {
    id: 'mobile-viva',
    title: 'Viva Mobile',
    subtitle: 'Peer-to-Peer UI',
    url: 'https://viva-meeting-app.vercel.app/',
    type: 'image',
    image: '/assets/mobile-viva.jpeg',
    bg: '#11121A',
  },
  {
    id: 'react-tech',
    title: 'Tech Stack',
    subtitle: 'React 19 · Next.js',
    url: '#about',
    type: 'graphic',
    bg: '#0D0D10',
    fg: '#FACC15',
    accent: '#FACC15',
    label: '16',
    code: 'tech',
  },
  {
    id: 'next-tech',
    title: 'Launch Ready',
    subtitle: 'SEO & Speed 99',
    url: '#contact',
    type: 'graphic',
    bg: '#FAFAFA',
    fg: '#070709',
    accent: '#FACC15',
    label: '↗',
    code: 'launch',
  },
]

function wrapAngle(angle: number): number {
  const twoPi = Math.PI * 2
  let a = ((angle + Math.PI) % twoPi + twoPi) % twoPi - Math.PI
  if (a > Math.PI) a -= twoPi
  return a
}

export default function HeroMockupMarquee() {
  const stageRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const offsetRef = useRef<number>(0)
  const velocityRef = useRef<number>(0)
  const isDraggingRef = useRef<boolean>(false)
  const isHoveredRef = useRef<boolean>(false)
  const lastXRef = useRef<number>(0)
  const movedDistRef = useRef<number>(0)
  const [draggingUI, setDraggingUI] = useState(false)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage || typeof window === 'undefined') return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const total = GALLERY_CARDS.length
    const step = (Math.PI * 2) / total
    const visibleArc = 1.24 // radians each side (~71 deg)

    let rafId = 0
    let lastTime = performance.now()

    const updateCards = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      const w = stage.clientWidth || window.innerWidth
      const isMobile = w < 640

      // Continuous left -> right motion (+angle moves cards from negative left to positive right)
      if (!reduced && !isDraggingRef.current) {
        const autoSpeed = isHoveredRef.current ? 0.075 : 0.165
        offsetRef.current += (autoSpeed + velocityRef.current) * dt
        velocityRef.current *= 0.92
      }

      const radiusX = isMobile ? w * 0.72 : Math.min(w * 0.54, 780)
      const depthZ = isMobile ? 220 : 390
      const baseW = isMobile ? 132 : w < 1024 ? 172 : 210
      const baseH = isMobile ? 156 : w < 1024 ? 204 : 244

      for (let i = 0; i < total; i++) {
        const el = cardRefs.current[i]
        if (!el) continue

        const theta = wrapAngle(i * step + offsetRef.current)
        const absTheta = Math.abs(theta)

        if (absTheta > visibleArc + 0.18) {
          el.style.opacity = '0'
          el.style.pointerEvents = 'none'
          el.style.transform = 'translate3d(-9999px, 0, 0)'
          continue
        }

        const norm = Math.min(absTheta / visibleArc, 1) // 0 at center, 1 at outer edge
        // Concave cylindrical distribution: smooth lateral spacing + pronounced perspective fan
        const tx = (Math.sin(theta) * 0.68 + theta * 0.32) * radiusX
        // Center dips slightly lower/smaller; edges lift & scale up to form the sweeping curved tunnel
        const tz = (1 - Math.cos(theta * 1.18)) * depthZ - depthZ * 0.52
        const ry = -(theta * (180 / Math.PI)) * 0.78
        const scale = 0.52 + Math.pow(norm, 1.55) * 0.72
        const ty = -Math.pow(norm, 1.6) * (isMobile ? 4 : 8)

        // Smooth edge fade only at very outer boundary
        const fadeStart = 0.86
        const opacity =
          norm > fadeStart ? Math.max(0, 1 - (norm - fadeStart) / (1.12 - fadeStart)) : 1

        el.style.width = `${baseW}px`
        el.style.height = `${baseH}px`
        el.style.opacity = opacity.toFixed(3)
        el.style.pointerEvents = opacity > 0.15 ? 'auto' : 'none'
        el.style.zIndex = String(Math.round(norm * 100))
        el.style.transform = `translate3d(-50%, -50%, 0) translate3d(${tx.toFixed(
          2
        )}px, ${ty.toFixed(2)}px, ${tz.toFixed(2)}px) rotateY(${ry.toFixed(
          2
        )}deg) scale(${scale.toFixed(3)})`
      }

      if (!reduced) {
        rafId = requestAnimationFrame(updateCards)
      }
    }

    rafId = requestAnimationFrame(updateCards)

    const onResize = () => {
      if (reduced) {
        requestAnimationFrame(updateCards)
      }
    }
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true
    setDraggingUI(true)
    lastXRef.current = e.clientX
    movedDistRef.current = 0
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return
    const dx = e.clientX - lastXRef.current
    lastXRef.current = e.clientX
    movedDistRef.current += Math.abs(dx)
    const deltaAngle = dx * 0.0028
    offsetRef.current += deltaAngle
    velocityRef.current = deltaAngle * 14
  }

  const onPointerUp = () => {
    isDraggingRef.current = false
    setDraggingUI(false)
  }

  return (
    <div className="w-full relative select-none">
      {/* 3D Perspective Stage */}
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={() => {
          onPointerUp()
          isHoveredRef.current = false
        }}
        onPointerEnter={() => {
          isHoveredRef.current = true
        }}
        className={`relative w-full h-[250px] sm:h-[310px] md:h-[350px] overflow-hidden touch-pan-y ${
          draggingUI ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{
          perspective: '920px',
          perspectiveOrigin: '50% 50%',
        }}
      >
        {/* Left & Right Atmospheric Edge Fades */}
        <div className="absolute inset-y-0 left-0 w-10 sm:w-24 z-[120] bg-gradient-to-r from-[--bg] via-[--bg]/40 to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-10 sm:w-24 z-[120] bg-gradient-to-l from-[--bg] via-[--bg]/40 to-transparent pointer-events-none" />

        {/* 3D Cylindrical Ring Cards */}
        <div
          className="absolute inset-0"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {GALLERY_CARDS.map((card, i) => (
            <a
              key={card.id}
              ref={(el) => {
                cardRefs.current[i] = el
              }}
              href={card.url}
              target={card.url.startsWith('http') ? '_blank' : undefined}
              rel={card.url.startsWith('http') ? 'noopener noreferrer' : undefined}
              onClick={(e) => {
                if (movedDistRef.current > 8) {
                  e.preventDefault()
                }
              }}
              className="absolute top-1/2 left-1/2 overflow-hidden shadow-[0_18px_42px_rgba(0,0,0,0.45)] border border-white/10 group/card will-change-transform"
              style={{
                backgroundColor: card.bg,
                backfaceVisibility: 'hidden',
              }}
            >
              {card.type === 'image' && card.image ? (
                <img
                  src={card.image}
                  alt={card.title}
                  draggable={false}
                  loading={i < 6 ? 'eager' : 'lazy'}
                  decoding="async"
                  className={`w-full h-full ${
                    card.contain ? 'object-contain p-2' : 'object-cover object-top'
                  }`}
                />
              ) : (
                <GraphicTile card={card} />
              )}

              {/* Subtle Hover Caption */}
              <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity pointer-events-none">
                <p className="text-white font-display font-bold text-[12px] leading-tight">
                  {card.title}
                </p>
                <p className="text-[--accent] font-mono text-[9px]">{card.subtitle}</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Bottom Corner Hints Matching Reference */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-16 mt-2 flex items-center justify-between font-mono text-[11px] text-[--mid]">
        <span>Drag to explore</span>
        <span>{GALLERY_CARDS.length} showcases</span>
      </div>
    </div>
  )
}

function GraphicTile({ card }: { card: GalleryCard }) {
  if (card.code === 'brandmark') {
    return (
      <div className="w-full h-full p-4 flex flex-col justify-between" style={{ color: card.fg }}>
        <span className="font-mono text-[9px] uppercase tracking-widest opacity-65">
          Studio System
        </span>
        <div className="flex items-center justify-center">
          <BrandMark size={64} color="#000000" />
        </div>
        <span className="font-display font-black text-xl tracking-tight">{card.label}</span>
      </div>
    )
  }

  if (card.code === 'index') {
    return (
      <div className="w-full h-full p-4 flex flex-col justify-between" style={{ color: card.fg }}>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] uppercase opacity-60">Grid</span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#FACC15]" />
        </div>
        <div className="flex items-start gap-2">
          <span className="font-display font-bold text-6xl leading-none tracking-tighter">
            {card.label}
          </span>
          <div className="flex flex-col gap-1.5 pt-1">
            <span className="w-3 h-3 rounded-full bg-[#FACC15]" />
            <span className="w-3 h-3 rounded-full bg-[#FACC15]" />
          </div>
        </div>
        <span className="font-mono text-[9px] uppercase tracking-wider opacity-60">
          {card.subtitle}
        </span>
      </div>
    )
  }

  if (card.code === 'type') {
    return (
      <div className="w-full h-full p-4 flex flex-col justify-between" style={{ color: card.fg }}>
        <span className="font-mono text-[9px] uppercase tracking-widest opacity-70">
          Inter · Mono
        </span>
        <span className="font-display font-black text-6xl leading-none tracking-tight">
          {card.label}
        </span>
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span>04</span>
          <span className="font-bold">Scale</span>
        </div>
      </div>
    )
  }

  if (card.code === 'tech') {
    return (
      <div className="w-full h-full p-4 flex flex-col justify-between" style={{ color: card.fg }}>
        <span className="font-mono text-[9px] uppercase tracking-widest text-white/60">
          Next.js
        </span>
        <div className="flex items-center justify-center gap-3">
          <img src="/assets/react-svgrepo-com.svg" alt="" className="w-10 h-10 object-contain" />
          <img
            src="/assets/next-js-svgrepo-com.svg"
            alt=""
            className="w-10 h-10 object-contain"
          />
        </div>
        <span className="font-mono text-[10px] text-[--accent]">v{card.label}.5 · React 19</span>
      </div>
    )
  }

  return (
    <div className="w-full h-full p-4 flex flex-col justify-between" style={{ color: card.fg }}>
      <span className="font-mono text-[9px] uppercase tracking-widest opacity-60">
        {card.title}
      </span>
      <span className="font-display font-black text-5xl leading-none tracking-tight">
        {card.label}
      </span>
      <span className="font-mono text-[10px] opacity-75">{card.subtitle}</span>
    </div>
  )
}
