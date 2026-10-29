'use client'
import React, { useEffect, useState } from "react"
import HeroContent from "../sub/hero-content"
import { motion, useReducedMotion } from "framer-motion"

const DESKTOP_PARTICLE_COUNT = 6

export default function Hero() {
  const [mounted, setMounted] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    setMounted(true)
    setIsMobile(
      window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768
    )
  }, [])

  const showParticles = mounted && !isMobile && !shouldReduceMotion

  return (
    <div
      className="relative flex flex-col w-full bg-[#050508] overflow-hidden pt-4 pb-4 sm:pb-6"
      id="about-me"
    >
      {/* ─── CINEMATIC STUDIO LIGHTING ATMOSPHERE ─── */}

      {/* 1. TOP-CENTER RESTRAINED VIOLET-BLUE STUDIO HALO (Framing the center portrait) */}
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-[700px] sm:w-[950px] lg:w-[1100px] h-[550px] sm:h-[650px] bg-[radial-gradient(ellipse_at_50%_30%,rgba(99,102,241,0.38)_0%,rgba(139,92,246,0.22)_38%,rgba(56,189,248,0.1)_60%,transparent_75%)] blur-[90px] pointer-events-none z-[0]" />

      {/* 2. TOP-LEFT SUBTLE INDIGO DIFFUSION (Soft ambient glow behind left screen) */}
      <div className="absolute top-12 -left-20 w-[420px] sm:w-[560px] h-[480px] bg-[radial-gradient(circle_at_30%_30%,rgba(99,102,241,0.2)_0%,rgba(79,70,229,0.08)_50%,transparent_75%)] blur-[80px] pointer-events-none z-[0]" />

      {/* 3. TOP-RIGHT SUBTLE CYAN-COBALT DIFFUSION (Soft ambient glow behind right screen) */}
      <div className="absolute top-12 -right-20 w-[420px] sm:w-[560px] h-[480px] bg-[radial-gradient(circle_at_70%_30%,rgba(56,189,248,0.18)_0%,rgba(99,102,241,0.08)_50%,transparent_75%)] blur-[80px] pointer-events-none z-[0]" />

      {/* 4. SUBTLE NOISE TEXTURE (Desktop only for subtle physical film texture) */}
      <div
        className="hidden md:block absolute inset-0 z-[1] opacity-[0.02] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
        }}
      />

      {/* 5. FLOATING PARTICLES — restrained and minimal */}
      {showParticles && (
        <div className="absolute inset-0 z-[1] pointer-events-none">
          {[...Array(DESKTOP_PARTICLE_COUNT)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white/40 rounded-full"
              initial={{
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
                scale: Math.random() * 0.4 + 0.6,
              }}
              animate={{
                y: [null, Math.random() * -80 - 30],
                opacity: [0.15, 0.45, 0.15],
              }}
              transition={{
                duration: Math.random() * 8 + 10,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
        </div>
      )}

      {/* 6. BOTTOM GRADIENT BLEND INTO NEXT SECTION */}
      <div
        className="absolute bottom-0 left-0 right-0 h-28 sm:h-36 z-[3] pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, rgba(5,5,8,0.7) 60%, #050508 100%)',
        }}
      />

      {/* 7. HERO CONTENT COMPONENT */}
      <div className="relative z-[10] w-full h-full flex flex-col justify-center">
        <HeroContent />
      </div>
    </div>
  )
}
