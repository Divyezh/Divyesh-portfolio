'use client'

import React, { useRef, useEffect } from 'react'

interface DotParticle {
  ox: number
  oy: number
  x: number
  y: number
  vx: number
  vy: number
}

export function DotMatrixText({
  text,
  tone = 'dark',
}: {
  text: string
  tone?: 'dark' | 'light'
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || typeof window === 'undefined') return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let animationId = 0
    let mouse = { x: -9999, y: -9999 }

    let W = 0
    let H = 340
    let dots: DotParticle[] = []

    const buildDots = () => {
      const parentW = canvas.parentElement?.clientWidth || window.innerWidth
      W = Math.max(parentW, 300)
      H = W < 640 ? 150 : Math.max(260, Math.min(410, Math.round(window.innerHeight * 0.44)))
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      canvas.style.height = `${H}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const gap = W < 640 ? 6 : W < 1024 ? 9 : 11
      const cols = Math.floor(W / gap)
      const rows = Math.floor(H / gap)

      const off = document.createElement('canvas')
      off.width = W
      off.height = H
      const oc = off.getContext('2d')
      if (!oc) return

      oc.fillStyle = '#fff'
      const displayFamily =
        getComputedStyle(document.documentElement).getPropertyValue('--font-display').trim() ||
        'Orbitron, Inter, system-ui, sans-serif'
      // Auto-fit bold display wordmark across full viewport width
      let fontSize = Math.round(H * 0.92)
      oc.font = `900 ${fontSize}px ${displayFamily}, Inter, system-ui, sans-serif`
      const measured = oc.measureText(text).width
      if (measured > W * 0.94) {
        fontSize = Math.floor(fontSize * ((W * 0.94) / measured))
      }
      oc.font = `900 ${fontSize}px ${displayFamily}, Inter, system-ui, sans-serif`
      oc.textAlign = 'center'
      oc.textBaseline = 'middle'
      oc.fillText(text, W / 2, H / 2 + fontSize * 0.04)

      const imgData = oc.getImageData(0, 0, W, H).data
      const nextDots: DotParticle[] = []

      for (let col = 0; col < cols; col++) {
        for (let row = 0; row < rows; row++) {
          const px = col * gap + gap / 2
          const py = row * gap + gap / 2
          const idx = (Math.round(py) * W + Math.round(px)) * 4
          if (imgData[idx + 3] > 120) {
            nextDots.push({ ox: px, oy: py, x: px, y: py, vx: 0, vy: 0 })
          }
        }
      }
      dots = nextDots
    }

    buildDots()

    let inView = false
    const isFinePointer = window.matchMedia('(pointer: fine)').matches

    const renderFrame = () => {
      const baseDot = W < 640 ? 2.1 : W < 1024 ? 3.2 : 4.1
      const influenceRadius = W < 640 ? 70 : 120
      ctx.clearRect(0, 0, W, H)

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i]
        const dx = d.x - mouse.x
        const dy = d.y - mouse.y
        const dist = reduced || !isFinePointer ? 9999 : Math.hypot(dx, dy)
        const ripple = Math.max(0, 1 - dist / influenceRadius)

        if (!reduced && isFinePointer) {
          if (dist < influenceRadius && dist > 0.01) {
            const force = ((influenceRadius - dist) / influenceRadius) * 2.4
            d.vx += (dx / dist) * force
            d.vy += (dy / dist) * force
          }
          // Spring back to origin
          d.vx += (d.ox - d.x) * 0.09
          d.vy += (d.oy - d.y) * 0.09
          d.vx *= 0.82
          d.vy *= 0.82
          d.x += d.vx
          d.y += d.vy
        }

        const r = baseDot + ripple * baseDot * 0.35
        ctx.beginPath()
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2)

        if (ripple > 0.08) {
          const yMix = Math.min(1, ripple * 1.35)
          if (tone === 'light') {
            // Deep teal (#003b43) rippling to vibrant cyan-teal (#007d8c)
            const rCol = 0
            const gCol = Math.round(59 + (125 - 59) * yMix)
            const bCol = Math.round(67 + (140 - 67) * yMix)
            ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${0.88 + ripple * 0.12})`
          } else {
            // Soft mint-cream (#ecffb6) rippling to electric neon-lime (#d6fb00)
            const rCol = Math.round(236 - (236 - 214) * yMix)
            const gCol = Math.round(255 - (255 - 251) * yMix)
            const bCol = Math.round(182 - (182 - 0) * yMix)
            ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${0.86 + ripple * 0.14})`
          }
        } else {
          ctx.fillStyle =
            tone === 'light' ? 'rgba(0, 59, 67, 0.92)' : 'rgba(236, 255, 182, 0.88)'
        }
        ctx.fill()
      }

      if (!reduced && isFinePointer && inView) {
        animationId = requestAnimationFrame(renderFrame)
      } else {
        animationId = 0
      }
    }

    renderFrame()

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              inView = entries[0]?.isIntersecting ?? false
              if (inView && !reduced && isFinePointer && animationId === 0) {
                animationId = requestAnimationFrame(renderFrame)
              }
            },
            { rootMargin: '150px 0px' }
          )
        : null

    if (observer) observer.observe(canvas)

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }

    const onLeave = () => {
      mouse = { x: -9999, y: -9999 }
    }

    const onResize = () => {
      buildDots()
      renderFrame()
    }

    canvas.addEventListener('mousemove', onMove, { passive: true })
    canvas.addEventListener('mouseleave', onLeave)
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      cancelAnimationFrame(animationId)
      observer?.disconnect()
      canvas.removeEventListener('mousemove', onMove)
      canvas.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('resize', onResize)
    }
  }, [text, tone])

  return (
    <canvas
      ref={canvasRef}
      className="w-full block cursor-crosshair"
      style={{ height: 340 }}
      aria-hidden="true"
    />
  )
}
