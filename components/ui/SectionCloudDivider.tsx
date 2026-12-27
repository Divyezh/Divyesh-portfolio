'use client'

import React from 'react'

export type CloudDividerVariant =
  | 'hero-to-work'
  | 'green-to-teal'
  | 'teal-to-green'
  | 'wordmark-to-footer'

interface SectionCloudDividerProps {
  variant?: CloudDividerVariant
}

export function SectionCloudDivider({ variant = 'green-to-teal' }: SectionCloudDividerProps) {
  if (variant === 'hero-to-work') {
    // Hero ends in luminous #ecffb6 and Work is #ecffb6 -> gentle chartreuse/teal mist wisps bridging the seam
    return (
      <div aria-hidden="true" className="relative z-20 h-0 w-full pointer-events-none select-none">
        <div className="absolute -top-24 sm:-top-28 inset-x-0 h-44 sm:h-52 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(236,255,182,0) 0%, rgba(236,255,182,0.85) 48%, rgba(236,255,182,1) 60%, rgba(236,255,182,0) 100%)',
            }}
          />
          <div
            className="absolute -left-[6%] top-[20%] w-[46%] h-[68%]"
            style={{
              background:
                'radial-gradient(ellipse at 50% 50%, rgba(214,251,0,0.22) 0%, rgba(236,255,182,0.35) 45%, rgba(236,255,182,0) 75%)',
            }}
          />
          <div
            className="absolute left-[26%] top-[24%] w-[48%] h-[66%]"
            style={{
              background:
                'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.45) 0%, rgba(236,255,182,0.25) 48%, rgba(236,255,182,0) 76%)',
            }}
          />
          <div
            className="absolute -right-[6%] top-[18%] w-[46%] h-[68%]"
            style={{
              background:
                'radial-gradient(ellipse at 50% 50%, rgba(214,251,0,0.2) 0%, rgba(236,255,182,0.35) 45%, rgba(236,255,182,0) 75%)',
            }}
          />
        </div>
      </div>
    )
  }

  if (variant === 'green-to-teal') {
    // Upper section #ecffb6 -> cloud seam -> lower section #00545f
    return (
      <div aria-hidden="true" className="relative z-20 h-0 w-full pointer-events-none select-none">
        <div className="absolute -top-28 sm:-top-32 inset-x-0 h-52 sm:h-60 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(236,255,182,0) 0%, rgba(214,251,0,0.12) 18%, rgba(0,84,95,0.62) 40%, #00545f 56%, rgba(0,84,95,0.82) 74%, rgba(0,84,95,0) 100%)',
            }}
          />
          <div
            className="absolute -left-[8%] top-[14%] w-[52%] h-[68%]"
            style={{
              background:
                'radial-gradient(ellipse at 50% 48%, rgba(236,255,182,0.34) 0%, rgba(214,251,0,0.14) 38%, rgba(0,84,95,0) 70%)',
            }}
          />
          <div
            className="absolute left-[16%] top-[24%] w-[48%] h-[66%]"
            style={{
              background:
                'radial-gradient(ellipse at 50% 50%, rgba(0,62,70,0.92) 0%, rgba(0,84,95,0.5) 48%, rgba(0,84,95,0) 76%)',
            }}
          />
          <div
            className="absolute -right-[6%] top-[14%] w-[48%] h-[68%]"
            style={{
              background:
                'radial-gradient(ellipse at 50% 48%, rgba(236,255,182,0.32) 0%, rgba(214,251,0,0.12) 40%, rgba(0,84,95,0) 72%)',
            }}
          />
          <div
            className="absolute left-[44%] top-[34%] w-[44%] h-[60%]"
            style={{
              background:
                'radial-gradient(ellipse at 50% 50%, rgba(0,84,95,0.95) 0%, rgba(0,59,67,0.52) 48%, rgba(0,84,95,0) 78%)',
            }}
          />
        </div>
      </div>
    )
  }

  if (variant === 'wordmark-to-footer') {
    // Wordmark (#ecffb6) bottom edge feathering over Deep Teal Footer curtain
    return (
      <div aria-hidden="true" className="relative z-20 h-0 w-full pointer-events-none select-none">
        <div className="absolute -top-24 sm:-top-32 inset-x-0 h-28 sm:h-36 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(236,255,182,0) 0%, rgba(214,251,0,0.16) 55%, rgba(0,84,95,0.45) 100%)',
            }}
          />
          <div
            className="absolute left-[10%] top-[28%] w-[44%] h-[85%]"
            style={{
              background:
                'radial-gradient(ellipse at 50% 80%, rgba(214,251,0,0.22) 0%, rgba(236,255,182,0.2) 50%, rgba(236,255,182,0) 78%)',
            }}
          />
          <div
            className="absolute right-[8%] top-[26%] w-[46%] h-[85%]"
            style={{
              background:
                'radial-gradient(ellipse at 50% 80%, rgba(0,84,95,0.25) 0%, rgba(236,255,182,0.2) 50%, rgba(236,255,182,0) 78%)',
            }}
          />
        </div>
      </div>
    )
  }

  // 'teal-to-green': Upper section #00545f -> cloud seam -> lower section #ecffb6
  return (
    <div aria-hidden="true" className="relative z-20 h-0 w-full pointer-events-none select-none">
      <div className="absolute -top-28 sm:-top-32 inset-x-0 h-52 sm:h-60 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,84,95,0) 0%, rgba(0,84,95,0.45) 18%, rgba(214,251,0,0.22) 38%, #ecffb6 56%, rgba(236,255,182,0.82) 74%, rgba(236,255,182,0) 100%)',
          }}
        />
        <div
          className="absolute -left-[8%] top-[16%] w-[52%] h-[66%]"
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(0,84,95,0.68) 0%, rgba(214,251,0,0.22) 44%, rgba(236,255,182,0) 74%)',
          }}
        />
        <div
          className="absolute left-[18%] top-[22%] w-[48%] h-[68%]"
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(236,255,182,0.92) 0%, rgba(214,251,0,0.24) 48%, rgba(236,255,182,0) 76%)',
          }}
        />
        <div
          className="absolute -right-[6%] top-[16%] w-[48%] h-[66%]"
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(0,84,95,0.64) 0%, rgba(214,251,0,0.2) 44%, rgba(236,255,182,0) 74%)',
          }}
        />
        <div
          className="absolute left-[44%] top-[34%] w-[44%] h-[60%]"
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(236,255,182,0.95) 0%, rgba(214,251,0,0.25) 48%, rgba(236,255,182,0) 78%)',
          }}
        />
      </div>
    </div>
  )
}
