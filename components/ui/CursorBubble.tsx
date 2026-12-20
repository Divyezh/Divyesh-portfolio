'use client'

import React, { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { GENTLE } from '@/lib/motion'

export function CursorBubble({ label, active }: { label: string; active: boolean }) {
  const [enabled, setEnabled] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const mx = useMotionValue(-120)
  const my = useMotionValue(-120)
  const x = useSpring(mx, { stiffness: 200, damping: 22 })
  const y = useSpring(my, { stiffness: 200, damping: 22 })

  useEffect(() => {
    if (typeof window === 'undefined') return
    const isFine = window.matchMedia('(pointer: fine)').matches
    if (!isFine || shouldReduceMotion) return
    setEnabled(true)

    const move = (e: MouseEvent) => {
      mx.set(e.clientX - 32)
      my.set(e.clientY - 32)
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => window.removeEventListener('mousemove', move)
  }, [mx, my, shouldReduceMotion])

  if (!enabled) return null

  return (
    <motion.div
      style={{ x, y }}
      animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.6 }}
      transition={GENTLE}
      aria-hidden="true"
      className="fixed top-0 left-0 z-50 w-16 h-16 rounded-full bg-[#FACC15]
                 hidden md:flex items-center justify-center font-bold text-[#070709] text-[13px]
                 pointer-events-none shadow-lg"
    >
      {label}
    </motion.div>
  )
}
