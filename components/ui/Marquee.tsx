'use client'

import React from 'react'

export default function Marquee({
  children,
  speed = 32,
  gap = 20,
  pauseOnHover = false,
  className = '',
}: {
  children: React.ReactNode
  speed?: number
  gap?: number
  pauseOnHover?: boolean
  className?: string
}) {
  const durationSec = Math.max(12, Math.round(960 / Math.max(speed, 1)))

  return (
    <div className={`overflow-hidden w-full ${pauseOnHover ? 'group' : ''} ${className}`}>
      <div
        className={`animate-atlas-marquee ${
          pauseOnHover ? 'animate-atlas-marquee-pause' : ''
        }`}
        style={{ '--marquee-duration': `${durationSec}s` } as React.CSSProperties}
      >
        <div className="flex items-end shrink-0" style={{ gap, paddingRight: gap }}>
          {children}
        </div>
        <div
          className="flex items-end shrink-0"
          style={{ gap, paddingRight: gap }}
          aria-hidden="true"
        >
          {children}
        </div>
      </div>
    </div>
  )
}
