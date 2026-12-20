'use client'

import { useState, useEffect, RefObject } from 'react'

export function usePathTip(
  pathRef: RefObject<SVGPathElement | null>,
  progress: number,
  fallback = { x: 500, y: 80 }
) {
  const [point, setPoint] = useState(fallback)

  useEffect(() => {
    const path = pathRef.current
    if (!path) return

    const updatePoint = () => {
      try {
        const len = path.getTotalLength()
        if (!len || !Number.isFinite(len)) return
        const pt = path.getPointAtLength(Math.max(0, Math.min(1, progress)) * len)
        setPoint({ x: pt.x, y: pt.y })
      } catch {
        // Ignore SVG path measurement errors before layout
      }
    }

    updatePoint()
  }, [pathRef, progress])

  return point
}
