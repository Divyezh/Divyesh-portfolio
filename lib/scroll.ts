'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

let registered = false

export function ensureScrollTrigger() {
  if (typeof window === 'undefined') return { gsap, ScrollTrigger }
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger)
    registered = true
  }
  return { gsap, ScrollTrigger }
}

export function refreshScrollTrigger() {
  if (typeof window === 'undefined') return
  ensureScrollTrigger()
  ScrollTrigger.refresh()
}
