'use client'

import React, { useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { BrandMark } from '@/components/ui/BrandMark'
import { ensureScrollTrigger } from '@/lib/scroll'

export interface LanyardIDCardProps {
  badgeClipRef?: React.RefObject<HTMLDivElement | null>
  lanyardProgress?: number
  released?: boolean
  isMobile?: boolean
  reducedMotion?: boolean
}

const REST_STRAP_HEIGHT = 96

export function LanyardIDCard({
  badgeClipRef,
  lanyardProgress = 1,
  released = true,
  isMobile = false,
  reducedMotion = false,
}: LanyardIDCardProps) {
  const cardWrapperRef = useRef<HTMLDivElement>(null)
  const hasSwungRef = useRef(false)
  const dragMovedRef = useRef(false)

  const [isFlipped, setIsFlipped] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [glarePos, setGlarePos] = useState({ x: 50, y: 35, active: false })

  // Elastic drag offsets — snaps smoothly back to (0, 0) on release
  const dragX = useMotionValue(0)
  const dragY = useMotionValue(0)

  // Dynamic 3D pointer hover tilt
  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const smoothTiltX = useSpring(tiltX, { stiffness: 120, damping: 18 })
  const smoothTiltY = useSpring(tiltY, { stiffness: 120, damping: 18 })

  // Lanyard strap physically stretches & pivots from top anchor to the dragged card clip
  const strapLength = useTransform([dragX, dragY], ([vx, vy]: number[]) =>
    Math.max(46, Math.hypot(vx, REST_STRAP_HEIGHT + vy))
  )
  const strapAngle = useTransform([dragX, dragY], ([vx, vy]: number[]) => {
    const dy = Math.max(24, REST_STRAP_HEIGHT + vy)
    return (Math.atan2(-vx, dy) * 180) / Math.PI
  })
  // Thins slightly as tension increases when pulled downward
  const strapScaleX = useTransform(dragY, [-20, 0, 140], [1.08, 1, 0.8])
  // Card counter-tilts slightly under gravity as pulled sideways
  const dragSwingRotate = useTransform(dragX, [-130, 0, 130], [14, 0, -14])

  // Initial pendulum release when Process ScrollTrigger hands off to Founder
  useEffect(() => {
    if (reducedMotion) return
    if (released && !hasSwungRef.current && cardWrapperRef.current) {
      hasSwungRef.current = true
      const { gsap } = ensureScrollTrigger()
      gsap.fromTo(
        cardWrapperRef.current,
        { rotation: -14 },
        {
          rotation: 0,
          duration: 1.5,
          ease: 'elastic.out(1, 0.42)',
        }
      )
    } else if (!released) {
      hasSwungRef.current = false
    }
  }, [released, reducedMotion])

  // Pointer 3D tilt when resting (desktop only)
  useEffect(() => {
    if (!released || isMobile || reducedMotion) return
    const move = (e: MouseEvent) => {
      if (!cardWrapperRef.current) return
      const rect = cardWrapperRef.current.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      tiltX.set(Math.max(-14, Math.min(14, -(e.clientY - cy) * 0.024)))
      tiltY.set(Math.max(-14, Math.min(14, (e.clientX - cx) * 0.024)))
    }
    const leave = () => {
      tiltX.set(0)
      tiltY.set(0)
    }
    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseleave', leave)
    }
  }, [released, isMobile, reducedMotion, tiltX, tiltY])

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || isMobile) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = ((e.clientX - rect.left) / rect.width) * 100
    const py = ((e.clientY - rect.top) / rect.height) * 100
    setGlarePos({ x: px, y: py, active: true })
  }

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText('sonidivyesh2004@gmail.com')
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      window.location.href = 'mailto:sonidivyesh2004@gmail.com'
    }
  }

  const effectiveLanyard = reducedMotion ? 1 : lanyardProgress

  return (
    <div className="relative flex flex-col items-center flex-shrink-0 w-full md:w-80 select-none">
      {/* Neon-lime trim continuation seamlessly connecting from Process */}
      <div
        className="w-6 h-8 bg-[#d6fb00] rounded-b-sm origin-top z-20"
        style={{ transform: `scaleY(${Math.max(0.25, effectiveLanyard)})` }}
      />

      {/* Elastic Stage Container anchored at top center of lanyard */}
      <div className="relative flex flex-col items-center w-full" style={{ minHeight: 455 }}>
        {/* Dynamically Stretching & Pivoting Woven Teal Lanyard Strap */}
        <motion.div
          style={{
            height: strapLength,
            rotate: strapAngle,
            scaleX: strapScaleX,
            scaleY: Math.max(0.25, effectiveLanyard),
            transformOrigin: 'top center',
          }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-8 bg-[#003b43] border-x border-[#ecffb6]/20 rounded-b-md flex flex-col items-center justify-end pb-3 shadow-md z-10 pointer-events-none"
        >
          {/* Subtle woven texture lines */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, rgba(236,255,182,0.2) 0px, rgba(236,255,182,0.2) 1px, transparent 1px, transparent 4px)',
            }}
          />
          <div className="relative z-10">
            <BrandMark size={16} color="#d6fb00" />
          </div>
        </motion.div>

        {/* Draggable Clip + Interactive 2-Sided ID Card Assembly */}
        <motion.div
          ref={cardWrapperRef}
          style={{
            x: dragX,
            y: dragY,
            rotate: reducedMotion ? 0 : dragSwingRotate,
            marginTop: REST_STRAP_HEIGHT - 4,
            perspective: 1100,
            transformOrigin: 'top center',
          }}
          drag={!reducedMotion}
          dragSnapToOrigin
          dragConstraints={
            isMobile
              ? { top: -8, bottom: 78, left: -56, right: 56 }
              : { top: -12, bottom: 110, left: -90, right: 90 }
          }
          dragElastic={0.45}
          dragTransition={{ bounceStiffness: 260, bounceDamping: 13 }}
          whileDrag={{ scale: 1.03 }}
          onDragStart={() => {
            dragMovedRef.current = false
          }}
          onDrag={(_, info) => {
            if (Math.hypot(info.offset.x, info.offset.y) > 8) {
              dragMovedRef.current = true
            }
          }}
          className="relative z-20 flex flex-col items-center cursor-grab active:cursor-grabbing touch-pan-y md:touch-none"
        >
          {/* Metallic silver clip anchor measured by ProcessFounder ScrollTrigger */}
          <div
            ref={badgeClipRef}
            id="badge-clip-anchor"
            className="relative z-30 flex flex-col items-center pointer-events-none"
          >
            <div className="w-6 h-4 rounded-sm bg-gradient-to-b from-zinc-200 to-zinc-500 border border-zinc-600 shadow-sm" />
            <div className="w-3.5 h-3.5 -mt-1 rounded-full border-2 border-zinc-300 bg-transparent" />
          </div>

          {/* 3D Tilt + Flip Container */}
          <motion.div
            onPointerMove={handleCardPointerMove}
            onPointerLeave={() => setGlarePos((p) => ({ ...p, active: false }))}
            onClick={() => {
              if (dragMovedRef.current) return
              setIsFlipped((f) => !f)
            }}
            style={
              isMobile || reducedMotion
                ? undefined
                : {
                    rotateX: smoothTiltX,
                    rotateY: smoothTiltY,
                    transformStyle: 'preserve-3d',
                  }
            }
            className="relative -mt-2 w-64 sm:w-72 h-[340px] sm:h-[372px]"
          >
            <motion.div
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 24 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative w-full h-full"
            >
              {/* ================= FRONT FACE ================= */}
              <div
                style={{ backfaceVisibility: 'hidden' }}
                className="absolute inset-0 rounded-[22px] overflow-hidden shadow-[0_26px_70px_rgba(0,22,26,0.82)] border border-[#ecffb6]/25 bg-[#002c32]"
              >
                {/* Punch slot */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-9 h-2 rounded-full bg-[#00545f] border border-[#ecffb6]/25 z-20" />

                {/* Flip / Pull affordance chip */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsFlipped(true)
                  }}
                  aria-label="Flip ID card to view details"
                  className="absolute top-3 right-3 z-30 px-2.5 py-1 rounded-[8px] bg-[#002429]/75 hover:bg-[#d6fb00] text-[#ecffb6] hover:text-[#003b43] border border-[#ecffb6]/20 font-mono text-[9px] tracking-wider uppercase backdrop-blur-sm transition-colors cursor-pointer"
                >
                  Flip ↻
                </button>

                {/* Chartreuse & Deep Teal studio aura matching palette */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 55% 42%, #ecffb6 0%, #d6fb00 28%, #00545f 78%)',
                  }}
                />

                {/* Holographic Specular Glare */}
                {glarePos.active && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 opacity-30 transition-opacity duration-200"
                    style={{
                      background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.65) 0%, rgba(214,251,0,0.18) 32%, transparent 65%)`,
                    }}
                  />
                )}

                {/* Portrait image */}
                <img
                  src="/assets/Divyesh.webp"
                  alt="Divyesh Soni Portrait"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="relative z-10 w-full h-full object-cover object-top scale-105 select-none pointer-events-none"
                />

                {/* Bottom overlay */}
                <div className="absolute inset-x-0 bottom-0 z-20 p-4 bg-gradient-to-t from-[#002227]/95 via-[#003b43]/65 to-transparent text-[#ecffb6] flex items-end justify-between gap-2">
                  <div>
                    <p className="font-display font-bold text-base leading-tight">Divyesh Soni</p>
                    <p className="font-mono text-[10px] text-[#d6fb00] uppercase tracking-wider mt-0.5">
                      Frontend &amp; Motion · IN
                    </p>
                  </div>
                  <span className="font-mono text-[8.5px] uppercase tracking-widest text-[#ecffb6]/75 bg-[#002227]/70 px-2 py-0.5 rounded-[6px] border border-[#ecffb6]/15">
                    Pull ↓
                  </span>
                </div>
              </div>

              {/* ================= BACK FACE (FUNCTIONAL) ================= */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
                className="absolute inset-0 rounded-[22px] overflow-hidden shadow-[0_26px_70px_rgba(0,22,26,0.82)] border border-[#d6fb00]/45 bg-[#002328] p-5 flex flex-col justify-between text-[#ecffb6]"
              >
                {/* Punch slot */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-9 h-2 rounded-full bg-[#00545f] border border-[#ecffb6]/25" />

                {/* Top Meta Row */}
                <div className="flex items-center justify-between pt-3">
                  <div className="flex items-center gap-2">
                    <BrandMark size={16} color="#d6fb00" />
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#d6fb00] font-bold">
                      ID // DS-26
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      setIsFlipped(false)
                    }}
                    className="px-2.5 py-1 rounded-[8px] bg-[#003b43] hover:bg-[#d6fb00] text-[#ecffb6] hover:text-[#003b43] border border-[#ecffb6]/20 font-mono text-[9px] uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Front ↻
                  </button>
                </div>

                {/* Role & Location Info */}
                <div className="my-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] bg-[#003b43] border border-[#d6fb00]/30 mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d6fb00] animate-pulse" />
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#d6fb00]">
                      Available for hire
                    </span>
                  </div>
                  <p className="font-display font-bold text-lg leading-tight text-[#ecffb6]">
                    Divyesh Soni
                  </p>
                  <p className="text-[11px] text-[#a6ccd0] mt-1 leading-relaxed">
                    M.Sc. IT Engineer · Next.js 16, React 19, GSAP &amp; AI interfaces.
                  </p>
                </div>

                {/* Functional Direct Action Buttons */}
                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-[10px] bg-[#003b43] hover:bg-[#004a54] border border-[#ecffb6]/15 text-[10.5px] font-mono transition-colors cursor-pointer"
                  >
                    <span className="truncate">
                      {copiedEmail ? 'Email copied!' : 'sonidivyesh2004@gmail.com'}
                    </span>
                    <span className="text-[#d6fb00] font-bold shrink-0 ml-2">
                      {copiedEmail ? '✓' : 'COPY'}
                    </span>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href="tel:+917383502350"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center justify-center gap-1.5 py-2 rounded-[10px] bg-[#d6fb00] hover:bg-[#c8eb00] text-[#003b43] font-bold font-mono text-[10.5px] transition-colors"
                    >
                      <span>Call</span>
                      <span>↗</span>
                    </a>
                    <a
                      href="/Divyesh.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center justify-center gap-1.5 py-2 rounded-[10px] bg-[#003b43] hover:bg-[#004a54] border border-[#ecffb6]/20 text-[#ecffb6] font-semibold font-mono text-[10.5px] transition-colors"
                    >
                      <span>Resume</span>
                      <span>↗</span>
                    </a>
                  </div>
                </div>

                {/* Mini Decorative Barcode Footer */}
                <div className="flex items-center justify-between pt-2 border-t border-[#ecffb6]/10">
                  <div className="flex gap-[2px] opacity-70" aria-hidden="true">
                    {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 2].map((w, idx) => (
                      <div
                        key={idx}
                        className="h-3.5 bg-[#ecffb6]"
                        style={{ width: `${w}px` }}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[9px] text-[#a6ccd0]">AHM · IN</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
