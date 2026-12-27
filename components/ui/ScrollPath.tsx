'use client'

import React, { useEffect, useRef, forwardRef, useImperativeHandle } from 'react'

export interface ScrollPathProps {
  d: string
  progress: number
  totalLength?: number
  color?: string
  width?: number
  reducedMotion?: boolean
}

export const ScrollPath = forwardRef<SVGPathElement, ScrollPathProps>(
  ({ d, progress, totalLength = 3000, color = '#d6fb00', width = 20, reducedMotion = false }, ref) => {
    const innerRef = useRef<SVGPathElement>(null)
    const measuredLenRef = useRef<number>(totalLength)

    useImperativeHandle(ref, () => innerRef.current as SVGPathElement)

    // Measure actual SVG path length whenever geometry `d` changes
    useEffect(() => {
      const node = innerRef.current
      if (!node) return
      try {
        const len = node.getTotalLength()
        if (len > 0 && Number.isFinite(len)) {
          measuredLenRef.current = len
          node.style.strokeDasharray = `${len}`
          const p = reducedMotion ? 1 : Math.max(0, Math.min(1, progress))
          node.style.strokeDashoffset = `${Math.max(0, len * (1 - p))}`
        }
      } catch {
        // Ignore unready path
      }
    }, [d, progress, reducedMotion])

    const len = measuredLenRef.current || totalLength
    const p = reducedMotion ? 1 : Math.max(0, Math.min(1, progress))
    const dashOffset = Math.max(0, len * (1 - p))

    return (
      <path
        ref={innerRef}
        d={d}
        stroke={color}
        strokeWidth={width}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: len,
          strokeDashoffset: dashOffset,
        }}
      />
    )
  }
)

ScrollPath.displayName = 'ScrollPath'
