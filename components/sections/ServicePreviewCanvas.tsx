'use client'

import React, { useEffect, useRef } from 'react'
import { drawServicePreview } from '@/lib/assets'

export default function ServicePreviewCanvas({ index }: { index: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    drawServicePreview(canvas, index)
  }, [index])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block rounded-xl"
      aria-hidden="true"
    />
  )
}
