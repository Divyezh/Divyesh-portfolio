'use client'

import React, { useRef, useState, useEffect, useCallback } from 'react'
import Process from './Process'
import Founder from './Founder'
import { ensureScrollTrigger } from '@/lib/scroll'

export default function ProcessFounder() {
  const processRef = useRef<HTMLElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const badgeClipRef = useRef<HTMLDivElement>(null)

  const [progress, setProgress] = useState(0)
  const [dims, setDims] = useState({ w: 1200, h: 1850 })
  const [exitX, setExitX] = useState(920)
  const [totalLength, setTotalLength] = useState(3200)
  const [isMobile, setIsMobile] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  const measureGeometry = useCallback(() => {
    if (typeof window === 'undefined') return
    const mobile = window.innerWidth < 768
    setIsMobile(mobile)

    const procEl = processRef.current
    const clipEl = badgeClipRef.current
    if (procEl) {
      const procRect = procEl.getBoundingClientRect()
      setDims({
        w: Math.max(Math.round(procRect.width), 320),
        h: Math.max(Math.round(procRect.height), mobile ? 1450 : 1850),
      })

      if (clipEl) {
        const clipRect = clipEl.getBoundingClientRect()
        const relX = clipRect.left + clipRect.width / 2 - procRect.left
        setExitX(Math.round(relX))
      }
    }

    requestAnimationFrame(() => {
      if (pathRef.current) {
        try {
          const len = pathRef.current.getTotalLength()
          if (len > 0 && Number.isFinite(len)) {
            setTotalLength(len)
          }
        } catch {
          // Ignore unmounted measurement
        }
      }
    })
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setReducedMotion(reduced)
    measureGeometry()

    const { ScrollTrigger } = ensureScrollTrigger()

    // ONE continuous ScrollTrigger across Process + Founder
    const trigger = ScrollTrigger.create({
      trigger: '#process-section',
      start: 'top 78%',
      end: 'bottom 52%',
      scrub: 0.65,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        setProgress(self.progress)
      },
      onRefresh: () => {
        measureGeometry()
      },
    })

    // Refresh once dynamic sections & images settle
    const settleTimer = window.setTimeout(() => {
      measureGeometry()
      ScrollTrigger.refresh()
    }, 350)

    const onLoad = () => {
      measureGeometry()
      ScrollTrigger.refresh()
    }

    let lastW = window.innerWidth
    const onResize = () => {
      const nextW = window.innerWidth
      // Ignore vertical mobile address-bar height changes to prevent ScrollTrigger scroll jank
      if (Math.abs(nextW - lastW) < 4) return
      lastW = nextW
      measureGeometry()
      ScrollTrigger.refresh()
    }

    let resizeRaf = 0
    const procObserver =
      typeof ResizeObserver !== 'undefined' && processRef.current
        ? new ResizeObserver(() => {
            cancelAnimationFrame(resizeRaf)
            resizeRaf = requestAnimationFrame(() => {
              measureGeometry()
              ScrollTrigger.refresh()
            })
          })
        : null

    if (procObserver && processRef.current) {
      procObserver.observe(processRef.current)
    }

    window.addEventListener('load', onLoad)
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      window.clearTimeout(settleTimer)
      cancelAnimationFrame(resizeRaf)
      procObserver?.disconnect()
      window.removeEventListener('load', onLoad)
      window.removeEventListener('resize', onResize)
      trigger.kill()
    }
  }, [measureGeometry])

  const lanyardProgress = reducedMotion
    ? 1
    : Math.max(0, Math.min(1, (progress - 0.88) / 0.10))
  const released = reducedMotion || progress >= 0.96

  return (
    <div id="process-founder-track" className="relative w-full">
      <Process
        sectionRef={processRef}
        pathRef={pathRef}
        progress={progress}
        dims={dims}
        exitX={exitX}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        totalLength={totalLength}
      />
      <Founder
        badgeClipRef={badgeClipRef}
        lanyardProgress={lanyardProgress}
        released={released}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />
    </div>
  )
}
