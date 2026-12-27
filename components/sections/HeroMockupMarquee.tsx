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

const BASE_CARDS: GalleryCard[] = [
  {
    id: 'bloom-mark',
    title: 'Brand Identity',
    subtitle: 'Motion & Systems',
    url: '#work',
    type: 'graphic',
    bg: '#d6fb00',
    fg: '#003b43',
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
    bg: '#003b43',
  },
  {
    id: 'yellow-01',
    title: 'UI Systems',
    subtitle: 'Design Tokens',
    url: '#services',
    type: 'graphic',
    bg: '#003b43',
    fg: '#ecffb6',
    accent: '#d6fb00',
    label: '01',
    code: 'index',
  },
  {
    id: 'viva-web',
    title: 'Viva Meeting',
    subtitle: 'WebRTC Video SaaS',
    url: 'https://viva-meeting-app.vercel.app/',
    type: 'image',
    image: '/projects/viva-meeting.webp',
    bg: '#002c32',
  },
  {
    id: 'mobile-hand',
    title: 'Contact UI',
    subtitle: 'Cinematic Mobile',
    url: '#contact',
    type: 'image',
    image: '/assets/mobile.png',
    bg: '#003b43',
    contain: true,
  },
  {
    id: 'velvet-ai',
    title: 'VELVET.AI',
    subtitle: 'AI Website Builder',
    url: 'https://github.com/Divyezh',
    type: 'image',
    image: '/projects/velvet-ai.webp',
    bg: '#002c32',
  },
  {
    id: 'dark-monogram',
    title: 'Interactive Web',
    subtitle: 'GSAP & Lenis',
    url: '#process-section',
    type: 'graphic',
    bg: '#002c32',
    fg: '#ecffb6',
    accent: '#d6fb00',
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
    bg: '#003b43',
    contain: true,
  },
  {
    id: 'arijit-web',
    title: 'Arijit World',
    subtitle: 'Audio Visual Experience',
    url: 'https://arijit-world.vercel.app/',
    type: 'image',
    image: '/projects/arijit-world.webp',
    bg: '#002c32',
  },
  {
    id: 'yellow-type',
    title: 'Typography',
    subtitle: 'Editorial Scale',
    url: '#services',
    type: 'graphic',
    bg: '#d6fb00',
    fg: '#003b43',
    accent: '#003b43',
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
    bg: '#003b43',
  },
  {
    id: 'cream-03',
    title: 'Architecture',
    subtitle: 'Full-Stack Builds',
    url: '#work',
    type: 'graphic',
    bg: '#ecffb6',
    fg: '#003b43',
    accent: '#00545f',
    label: '03',
    code: 'creamIndex',
  },
  {
    id: 'portfolio-web',
    title: 'Portfolio v2',
    subtitle: 'Next.js 16 · Turbopack',
    url: 'https://divyesh-portfolio-phi.vercel.app',
    type: 'image',
    image: '/projects/portfolio.webp',
    bg: '#003b43',
  },
  {
    id: 'mobile-viva',
    title: 'Viva Mobile',
    subtitle: 'Peer-to-Peer UI',
    url: 'https://viva-meeting-app.vercel.app/',
    type: 'image',
    image: '/assets/mobile-viva.jpeg',
    bg: '#002c32',
  },
  {
    id: 'react-tech',
    title: 'Tech Stack',
    subtitle: 'React 19 · Next.js',
    url: '#about',
    type: 'graphic',
    bg: '#002c32',
    fg: '#d6fb00',
    accent: '#d6fb00',
    label: '16',
    code: 'tech',
  },
  {
    id: 'next-launch',
    title: 'Launch Ready',
    subtitle: 'SEO & Speed 99',
    url: '#contact',
    type: 'graphic',
    bg: '#003b43',
    fg: '#d6fb00',
    accent: '#d6fb00',
    label: '↗',
    code: 'monogram',
  },
]

// 28 cards evenly around the 360-degree cylinder for dense seamless tunnel spacing
const GALLERY_CARDS: GalleryCard[] = [
  ...BASE_CARDS,
  ...BASE_CARDS.slice(0, 12).map((c, idx) => ({ ...c, id: `${c.id}-loop-${idx}` })),
]

function wrapAngle(angle: number): number {
  const twoPi = Math.PI * 2
  let a = (((angle + Math.PI) % twoPi) + twoPi) % twoPi - Math.PI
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
    const visibleArc = 1.44 // ~82.5 deg each side -> ~13-15 cards visible simultaneously

    let rafId = 0
    let inView = true
    let lastTime = performance.now()

    const renderTunnel = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      const w = stage.clientWidth || window.innerWidth
      const isMobile = w < 640

      // Smooth continuous left-to-right drift (+theta moves cards left -> center -> right)
      if (!isDraggingRef.current) {
        const baseSpeed = reduced ? 0.055 : 0.22
        const autoSpeed = isHoveredRef.current ? baseSpeed * 0.42 : baseSpeed
        offsetRef.current += (autoSpeed + velocityRef.current) * dt
        velocityRef.current *= 0.92
      } else {
        velocityRef.current *= 0.85
      }

      // True concave cylinder geometry scaled smoothly to viewport width
      const s = isMobile ? Math.max(w / 420, 0.78) : Math.max(Math.min(w / 1440, 1.25), 0.65)
      const perspective = Math.round(520 * s)
      const radius = Math.round((isMobile ? 420 : 880) * s)
      const backDepth = Math.round((isMobile ? 320 : 680) * s)
      const cardSize = Math.round((isMobile ? 116 : 172) * s)

      stage.style.perspective = `${perspective}px`

      for (let i = 0; i < total; i++) {
        const el = cardRefs.current[i]
        if (!el) continue

        const theta = wrapAngle(i * step + offsetRef.current)
        const absTheta = Math.abs(theta)

        el.style.width = `${cardSize}px`
        el.style.height = `${cardSize}px`
        el.style.marginLeft = `${-(cardSize / 2)}px`
        el.style.marginTop = `${-(cardSize / 2)}px`

        if (absTheta > visibleArc) {
          el.style.opacity = '0'
          el.style.pointerEvents = 'none'
          el.style.transform = 'translate3d(-9999px, -9999px, -2000px)'
          continue
        }

        const norm = absTheta / visibleArc
        // True concave cylindrical coordinates (camera at z=0 looking down -Z)
        const tx = radius * Math.sin(theta)
        const tz = radius - backDepth - radius * Math.cos(theta)
        const ry = -(theta * (180 / Math.PI)) * 0.68
        const scaleBoost = 1 + Math.pow(norm, 1.75) * 0.28

        const fadeStart = 0.84
        const opacity =
          norm > fadeStart ? Math.max(0, 1 - (norm - fadeStart) / (1.0 - fadeStart)) : 1

        el.style.opacity = opacity.toFixed(3)
        el.style.pointerEvents = opacity > 0.15 ? 'auto' : 'none'
        el.style.zIndex = String(Math.round(1000 + tz))
        el.style.transform = `translate3d(${tx.toFixed(2)}px, 0px, ${tz.toFixed(
          2
        )}px) rotateY(${ry.toFixed(2)}deg) scale(${scaleBoost.toFixed(3)})`
      }

      if (inView) {
        rafId = requestAnimationFrame(renderTunnel)
      } else {
        rafId = 0
      }
    }

    rafId = requestAnimationFrame(renderTunnel)

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              inView = entries[0]?.isIntersecting ?? true
              if (inView && rafId === 0) {
                lastTime = performance.now()
                rafId = requestAnimationFrame(renderTunnel)
              }
            },
            { rootMargin: '140px 0px' }
          )
        : null

    if (observer) observer.observe(stage)

    return () => {
      cancelAnimationFrame(rafId)
      observer?.disconnect()
    }
  }, [GALLERY_CARDS.length])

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
    const deltaAngle = dx * 0.0024
    offsetRef.current += deltaAngle
    velocityRef.current = deltaAngle * 14
  }

  const onPointerUp = () => {
    isDraggingRef.current = false
    setDraggingUI(false)
  }

  return (
    <div className="w-full relative select-none">
      {/* 3D Concave Cylindrical Perspective Stage */}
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
        className={`relative w-full h-[270px] sm:h-[340px] md:h-[390px] overflow-x-clip overflow-y-visible touch-pan-y ${
          draggingUI ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{
          perspective: '540px',
          perspectiveOrigin: '50% 50%',
          maskImage: 'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
        }}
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
            className="block absolute top-1/2 left-1/2 w-[116px] h-[116px] sm:w-[172px] sm:h-[172px] opacity-0 rounded-[10px] overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.45)] border border-white/10 group/card will-change-transform"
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
                loading={i < 8 ? 'eager' : 'lazy'}
                decoding="async"
                className={`w-full h-full ${
                  card.contain ? 'object-contain p-2' : 'object-cover object-top'
                }`}
              />
            ) : (
              <GraphicTile card={card} />
            )}

            {/* Hover Caption */}
            <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-[#00282e]/90 via-[#00282e]/45 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity pointer-events-none">
              <p className="text-[#ecffb6] font-display font-bold text-[12px] leading-tight">
                {card.title}
              </p>
              <p className="text-[#d6fb00] font-mono text-[9px]">{card.subtitle}</p>
            </div>
          </a>
        ))}
      </div>

      {/* Bottom Corner Labels Matching Luminous Shader Horizon */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-16 mt-2 flex items-center justify-between font-mono text-[11px] font-semibold text-[#002c32]/85">
        <span>Drag to explore</span>
        <span>{GALLERY_CARDS.length} showcases</span>
      </div>
    </div>
  )
}

function GraphicTile({ card }: { card: GalleryCard }) {
  if (card.code === 'brandmark') {
    return (
      <div className="w-full h-full p-2.5 sm:p-4 flex flex-col justify-between" style={{ color: card.fg }}>
        <span className="font-mono text-[7px] sm:text-[9px] uppercase tracking-widest opacity-65">
          Studio System
        </span>
        <div className="flex items-center justify-center">
          <BrandMark size={44} color="#003b43" />
        </div>
        <span className="font-display font-black text-sm sm:text-xl tracking-tight">{card.label}</span>
      </div>
    )
  }

  if (card.code === 'index' || card.code === 'creamIndex') {
    const dotColor = card.code === 'creamIndex' ? '#00545f' : '#d6fb00'
    return (
      <div className="w-full h-full p-2.5 sm:p-4 flex flex-col justify-between" style={{ color: card.fg }}>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[7px] sm:text-[9px] uppercase opacity-60">Grid</span>
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full" style={{ backgroundColor: dotColor }} />
        </div>
        <div className="flex items-start gap-1.5 sm:gap-2">
          <span className="font-display font-bold text-3xl sm:text-5xl leading-none tracking-tighter">
            {card.label}
          </span>
          <div className="flex flex-col gap-1 sm:gap-1.5 pt-1">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full" style={{ backgroundColor: dotColor }} />
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full" style={{ backgroundColor: dotColor }} />
          </div>
        </div>
        <span className="font-mono text-[7px] sm:text-[9px] uppercase tracking-wider opacity-60 truncate">
          {card.subtitle}
        </span>
      </div>
    )
  }

  if (card.code === 'type') {
    return (
      <div className="w-full h-full p-2.5 sm:p-4 flex flex-col justify-between" style={{ color: card.fg }}>
        <span className="font-mono text-[7px] sm:text-[9px] uppercase tracking-widest opacity-70">
          Inter · Mono
        </span>
        <span className="font-display font-black text-3xl sm:text-5xl leading-none tracking-tight">
          {card.label}
        </span>
        <div className="flex items-center justify-between font-mono text-[8px] sm:text-[10px]">
          <span>04</span>
          <span className="font-bold">Scale</span>
        </div>
      </div>
    )
  }

  if (card.code === 'tech') {
    return (
      <div className="w-full h-full p-2.5 sm:p-4 flex flex-col justify-between" style={{ color: card.fg }}>
        <span className="font-mono text-[7px] sm:text-[9px] uppercase tracking-widest text-[#ecffb6]/70">
          Next.js
        </span>
        <div className="flex items-center justify-center gap-2 sm:gap-3">
          <img src="/assets/react-svgrepo-com.svg" alt="" className="w-7 h-7 sm:w-9 sm:h-9 object-contain" />
          <img src="/assets/next-js-svgrepo-com.svg" alt="" className="w-7 h-7 sm:w-9 sm:h-9 object-contain" />
        </div>
        <span className="font-mono text-[8px] sm:text-[10px] text-[#d6fb00]">v{card.label}.5 · React 19</span>
      </div>
    )
  }

  return (
    <div className="w-full h-full p-2.5 sm:p-4 flex flex-col justify-between" style={{ color: card.fg }}>
      <span className="font-mono text-[7px] sm:text-[9px] uppercase tracking-widest opacity-60 truncate">
        {card.title}
      </span>
      <span className="font-display font-black text-3xl sm:text-5xl leading-none tracking-tight">
        {card.label}
      </span>
      <span className="font-mono text-[8px] sm:text-[10px] opacity-75 truncate">{card.subtitle}</span>
    </div>
  )
}
