'use client'

import React, { useEffect, forwardRef } from 'react'

export interface ScrollPathProps {
  d: string
  progress: number
  totalLength: number
  color?: string
  width?: number
  reducedMotion?: boolean
}

export const ScrollPath = forwardRef<SVGPathElement, ScrollPathProps>(
  ({ d, progress, totalLength, color = '#FACC15', width = 4, reducedMotion = false }, ref) => {
    const dashOffset = reducedMotion ? 0 : Math.max(0, totalLength * (1 - progress))

    useEffect(() => {
      const node = typeof ref === 'object' ? ref?.current : null
      if (!node) return
      node.style.strokeDasharray = `${totalLength}`
      node.style.strokeDashoffset = `${dashOffset}`
    }, [ref, totalLength, dashOffset])

    return (
      <path
        ref={ref}
        d={d}
        stroke={color}
        strokeWidth={width}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: totalLength,
          strokeDashoffset: dashOffset,
        }}
      />
    )
  }
)

ScrollPath.displayName = 'ScrollPath'
