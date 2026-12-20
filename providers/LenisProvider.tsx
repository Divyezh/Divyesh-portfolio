'use client'

import React, { useEffect } from 'react'
import Lenis from 'lenis'
import { ensureScrollTrigger } from '@/lib/scroll'

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof window === 'undefined') return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const { gsap, ScrollTrigger } = ensureScrollTrigger()

    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    })

    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)

    const rafTick = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(rafTick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.off('scroll', onScroll)
      gsap.ticker.remove(rafTick)
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}
