'use client'

import React from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'

export default function ScrollBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0%' }}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-[--accent] z-[100] pointer-events-none"
    />
  )
}
