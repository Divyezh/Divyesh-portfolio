export type MockupKind =
  | 'Portfolio v2'
  | 'Ojas Hospital'
  | 'Viva Meeting'
  | 'VELVET.AI'
  | 'Dairyworld Expo'
  | string

function setupHiDPI(canvas: HTMLCanvasElement, fallbackW = 220, fallbackH = 190) {
  const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1
  const w = Math.max(canvas.clientWidth || fallbackW, 120)
  const h = Math.max(canvas.clientHeight || fallbackH, 90)
  canvas.width = Math.round(w * dpr)
  canvas.height = Math.round(h * dpr)
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  return { ctx, w, h }
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const safeW = Math.max(0, w)
  const safeH = Math.max(0, h)
  if (safeW <= 0 || safeH <= 0) {
    ctx.beginPath()
    return
  }
  const radius = Math.max(0, Math.min(r, safeW / 2, safeH / 2))
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + safeW, y, x + safeW, y + safeH, radius)
  ctx.arcTo(x + safeW, y + safeH, x, y + safeH, radius)
  ctx.arcTo(x, y + safeH, x, y, radius)
  ctx.arcTo(x, y, x + safeW, y, radius)
  ctx.closePath()
}

export function drawProjectMockup(canvas: HTMLCanvasElement, title: MockupKind) {
  const setup = setupHiDPI(canvas)
  if (!setup) return
  const { ctx, w, h } = setup

  ctx.clearRect(0, 0, w, h)

  // Base surface
  ctx.fillStyle = '#FFFDFD'
  roundRect(ctx, 8, 2, w - 16, h - 10, 10)
  ctx.fill()
  ctx.strokeStyle = 'rgba(0,0,0,0.08)'
  ctx.lineWidth = 1
  ctx.stroke()

  const pad = 16
  const innerW = w - pad * 2

  if (title.includes('Ojas')) {
    // Medical portal UI
    ctx.fillStyle = '#1129D3'
    roundRect(ctx, pad, 12, innerW, 24, 6)
    ctx.fill()

    ctx.fillStyle = '#BBF714'
    roundRect(ctx, pad + 6, 18, 34, 12, 6)
    ctx.fill()

    ctx.fillStyle = 'rgba(255,255,255,0.8)'
    roundRect(ctx, pad + innerW - 44, 19, 36, 10, 5)
    ctx.fill()

    // Cards grid
    const cardW = (innerW - 8) / 2
    for (let i = 0; i < 2; i++) {
      const cx = pad + i * (cardW + 8)
      ctx.fillStyle = '#DEE7E0'
      roundRect(ctx, cx, 44, cardW, 48, 8)
      ctx.fill()
      ctx.fillStyle = i === 0 ? '#1129D3' : '#000000'
      roundRect(ctx, cx + 8, 52, 22, 6, 3)
      ctx.fill()
      ctx.fillStyle = 'rgba(0,0,0,0.22)'
      roundRect(ctx, cx + 8, 64, cardW - 16, 6, 3)
      ctx.fill()
      roundRect(ctx, cx + 8, 74, cardW - 28, 5, 2.5)
      ctx.fill()
    }

    // Pulse / appointment chart
    ctx.fillStyle = '#F3F6F4'
    roundRect(ctx, pad, 100, innerW, Math.max(h - 118, 42), 8)
    ctx.fill()

    ctx.strokeStyle = '#1129D3'
    ctx.lineWidth = 2
    ctx.beginPath()
    const baseY = 128
    ctx.moveTo(pad + 10, baseY)
    ctx.lineTo(pad + innerW * 0.25, baseY)
    ctx.lineTo(pad + innerW * 0.34, baseY - 16)
    ctx.lineTo(pad + innerW * 0.42, baseY + 12)
    ctx.lineTo(pad + innerW * 0.5, baseY - 20)
    ctx.lineTo(pad + innerW * 0.58, baseY + 6)
    ctx.lineTo(pad + innerW * 0.68, baseY)
    ctx.lineTo(pad + innerW - 10, baseY)
    ctx.stroke()
    return
  }

  if (title.includes('Viva')) {
    // Video conference dark interface
    ctx.fillStyle = '#09090B'
    roundRect(ctx, pad - 2, 10, innerW + 4, h - 22, 8)
    ctx.fill()

    const tileW = (innerW - 10) / 2
    const tileH = Math.max((h - 68) / 2, 34)
    const tiles = [
      { x: pad + 3, y: 16, color: '#1129D3', active: true },
      { x: pad + tileW + 9, y: 16, color: '#27272A', active: false },
      { x: pad + 3, y: 22 + tileH, color: '#1F2937', active: false },
      { x: pad + tileW + 9, y: 22 + tileH, color: '#2E3A32', active: false },
    ]
    tiles.forEach((tile) => {
      ctx.fillStyle = tile.color
      roundRect(ctx, tile.x, tile.y, tileW, tileH, 6)
      ctx.fill()
      if (tile.active) {
        ctx.strokeStyle = '#BBF714'
        ctx.lineWidth = 1.5
        ctx.stroke()
      }
      // Avatar circle
      ctx.fillStyle = 'rgba(255,255,255,0.22)'
      ctx.beginPath()
      ctx.arc(tile.x + tileW / 2, tile.y + tileH / 2, 9, 0, Math.PI * 2)
      ctx.fill()
    })

    // Control dock
    ctx.fillStyle = 'rgba(255,255,255,0.12)'
    roundRect(ctx, pad + innerW / 2 - 42, h - 32, 84, 14, 7)
    ctx.fill()
    ctx.fillStyle = '#BBF714'
    ctx.beginPath()
    ctx.arc(pad + innerW / 2 - 18, h - 25, 3.5, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#EF4444'
    ctx.beginPath()
    ctx.arc(pad + innerW / 2 + 18, h - 25, 3.5, 0, Math.PI * 2)
    ctx.fill()
    return
  }

  if (title.includes('VELVET')) {
    // AI Builder split interface
    ctx.fillStyle = '#0B0B10'
    roundRect(ctx, pad - 2, 10, innerW + 4, h - 22, 8)
    ctx.fill()

    // Prompt bar
    ctx.fillStyle = 'rgba(187,247,20,0.14)'
    roundRect(ctx, pad + 6, 18, innerW - 12, 22, 6)
    ctx.fill()
    ctx.strokeStyle = '#BBF714'
    ctx.lineWidth = 1
    ctx.stroke()

    ctx.fillStyle = '#BBF714'
    roundRect(ctx, pad + 12, 26, 48, 6, 3)
    ctx.fill()

    // Code lines left + Preview right
    const leftW = innerW * 0.36
    ctx.fillStyle = 'rgba(255,255,255,0.06)'
    roundRect(ctx, pad + 6, 48, leftW, h - 70, 6)
    ctx.fill()
    for (let r = 0; r < 5; r++) {
      ctx.fillStyle = r % 2 === 0 ? '#1129D3' : 'rgba(255,255,255,0.3)'
      roundRect(ctx, pad + 12, 58 + r * 14, leftW - 16 - (r % 3) * 8, 5, 2.5)
      ctx.fill()
    }

    const rightX = pad + leftW + 12
    const rightW = innerW - leftW - 18
    ctx.fillStyle = '#DEE7E0'
    roundRect(ctx, rightX, 48, rightW, h - 70, 6)
    ctx.fill()
    ctx.fillStyle = '#1129D3'
    roundRect(ctx, rightX + 8, 56, rightW - 16, 20, 4)
    ctx.fill()
    ctx.fillStyle = '#000000'
    roundRect(ctx, rightX + 8, 82, rightW - 24, 8, 3)
    ctx.fill()
    ctx.fillStyle = '#BBF714'
    roundRect(ctx, rightX + 8, 96, 36, 12, 6)
    ctx.fill()
    return
  }

  // Portfolio v2 / Dairyworld / Default editorial layout
  ctx.fillStyle = '#000000'
  roundRect(ctx, pad, 12, 46, 12, 6)
  ctx.fill()
  ctx.fillStyle = '#BBF714'
  roundRect(ctx, pad + innerW - 32, 12, 32, 12, 6)
  ctx.fill()

  // Hero block
  ctx.fillStyle = '#000000'
  roundRect(ctx, pad, 34, innerW * 0.78, 14, 4)
  ctx.fill()
  ctx.fillStyle = '#1129D3'
  roundRect(ctx, pad, 54, innerW * 0.56, 14, 4)
  ctx.fill()

  // Accent bar
  ctx.fillStyle = 'rgba(187, 247, 20, 0.45)'
  roundRect(ctx, pad, 52, innerW * 0.58, 18, 4)
  ctx.fill()

  // Bottom cards
  const bY = 82
  const bH = Math.max(h - 100, 48)
  ctx.fillStyle = '#DEE7E0'
  roundRect(ctx, pad, bY, innerW * 0.62, bH, 8)
  ctx.fill()
  ctx.fillStyle = '#1129D3'
  roundRect(ctx, pad + innerW * 0.66, bY, innerW * 0.34, bH, 8)
  ctx.fill()
}

export function drawBadgePortrait(canvas: HTMLCanvasElement) {
  const setup = setupHiDPI(canvas, 184, 128)
  if (!setup) return
  const { ctx, w, h } = setup

  ctx.clearRect(0, 0, w, h)

  // Background mint cream + subtle architectural grid
  ctx.fillStyle = '#DEE7E0'
  ctx.fillRect(0, 0, w, h)

  ctx.strokeStyle = 'rgba(17,41,211,0.08)'
  ctx.lineWidth = 1
  for (let x = 16; x < w; x += 16) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, h)
    ctx.stroke()
  }
  for (let y = 16; y < h; y += 16) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(w, y)
    ctx.stroke()
  }

  // Lime ambient orb behind silhouette
  ctx.fillStyle = '#BBF714'
  ctx.beginPath()
  ctx.arc(w / 2, h * 0.48, Math.min(w, h) * 0.34, 0, Math.PI * 2)
  ctx.fill()

  // Shoulders / Persian Blue jacket
  ctx.fillStyle = '#1129D3'
  ctx.beginPath()
  ctx.moveTo(w * 0.16, h)
  ctx.quadraticCurveTo(w * 0.22, h * 0.68, w * 0.5, h * 0.68)
  ctx.quadraticCurveTo(w * 0.78, h * 0.68, w * 0.84, h)
  ctx.closePath()
  ctx.fill()

  // Collar / crisp tee
  ctx.fillStyle = '#FFFDFD'
  ctx.beginPath()
  ctx.moveTo(w * 0.4, h * 0.69)
  ctx.lineTo(w * 0.5, h * 0.84)
  ctx.lineTo(w * 0.6, h * 0.69)
  ctx.closePath()
  ctx.fill()

  // Neck
  ctx.fillStyle = '#E0AC84'
  roundRect(ctx, w * 0.44, h * 0.52, w * 0.12, h * 0.2, 6)
  ctx.fill()

  // Head
  ctx.fillStyle = '#EAC09E'
  ctx.beginPath()
  ctx.ellipse(w / 2, h * 0.42, 20, 24, 0, 0, Math.PI * 2)
  ctx.fill()

  // Stylized hair
  ctx.fillStyle = '#09090B'
  ctx.beginPath()
  ctx.moveTo(w / 2 - 21, h * 0.39)
  ctx.quadraticCurveTo(w / 2 - 22, h * 0.17, w / 2, h * 0.17)
  ctx.quadraticCurveTo(w / 2 + 23, h * 0.17, w / 2 + 21, h * 0.38)
  ctx.quadraticCurveTo(w / 2 + 12, h * 0.26, w / 2 - 6, h * 0.29)
  ctx.quadraticCurveTo(w / 2 - 16, h * 0.31, w / 2 - 21, h * 0.39)
  ctx.fill()

  // Minimalist glasses
  ctx.strokeStyle = '#000000'
  ctx.lineWidth = 1.8
  roundRect(ctx, w / 2 - 15, h * 0.38, 12, 8, 3)
  ctx.stroke()
  roundRect(ctx, w / 2 + 3, h * 0.38, 12, 8, 3)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(w / 2 - 3, h * 0.42)
  ctx.lineTo(w / 2 + 3, h * 0.42)
  ctx.stroke()

  // Confident subtle smile
  ctx.strokeStyle = '#7C4A33'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.arc(w / 2, h * 0.49, 6, 0.15 * Math.PI, 0.85 * Math.PI)
  ctx.stroke()

  // Lime pin on lapel
  ctx.fillStyle = '#BBF714'
  ctx.beginPath()
  ctx.arc(w * 0.65, h * 0.83, 4, 0, Math.PI * 2)
  ctx.fill()
}

export function drawServicePreview(canvas: HTMLCanvasElement, index: number) {
  const setup = setupHiDPI(canvas, 208, 128)
  if (!setup) return
  const { ctx, w, h } = setup

  ctx.clearRect(0, 0, w, h)
  ctx.fillStyle = '#00282e'
  roundRect(ctx, 0, 0, w, h, 14)
  ctx.fill()

  const pad = 14
  const innerW = w - pad * 2

  if (index === 0) {
    // UI / UX Design System — Teal, Lime & Mint-Cream swatches + wireframe
    const gap = 8
    const swatchH = Math.max(28, h * 0.28)
    const w1 = innerW * 0.42
    const w2 = innerW * 0.30
    const w3 = Math.max(16, innerW - w1 - w2 - gap * 2)

    ctx.fillStyle = '#d6fb00'
    roundRect(ctx, pad, pad, w1, swatchH, 6)
    ctx.fill()

    ctx.fillStyle = '#00545f'
    roundRect(ctx, pad + w1 + gap, pad, w2, swatchH, 6)
    ctx.fill()

    ctx.fillStyle = '#ecffb6'
    roundRect(ctx, pad + w1 + w2 + gap * 2, pad, w3, swatchH, 6)
    ctx.fill()

    // Wireframe panel
    const wireY = pad + swatchH + 10
    const wireH = Math.max(24, h - wireY - pad)
    ctx.strokeStyle = 'rgba(236,255,182,0.28)'
    ctx.lineWidth = 1
    roundRect(ctx, pad, wireY, innerW, wireH, 8)
    ctx.stroke()

    ctx.fillStyle = '#ecffb6'
    roundRect(ctx, pad + 10, wireY + 10, innerW * 0.55, 8, 4)
    ctx.fill()

    ctx.fillStyle = 'rgba(236,255,182,0.4)'
    roundRect(ctx, pad + 10, wireY + 24, innerW * 0.78, 6, 3)
    ctx.fill()

    ctx.fillStyle = '#d6fb00'
    roundRect(ctx, pad + 10, wireY + 36, Math.min(62, innerW * 0.38), 12, 6)
    ctx.fill()
    return
  }

  if (index === 1) {
    // Frontend Dev — Code + Lighthouse 99
    const rows = 5
    const rowGap = (h - pad * 2) / rows
    for (let i = 0; i < rows; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#d6fb00' : '#8cbec4'
      roundRect(
        ctx,
        pad + (i % 2) * 10,
        pad + 4 + i * rowGap,
        Math.min(innerW * 0.45, 58 + (i % 3) * 16),
        6,
        3
      )
      ctx.fill()
    }
    const cx = w - pad - 28
    const cy = h / 2
    const rad = Math.min(26, h * 0.24)
    ctx.strokeStyle = 'rgba(236,255,182,0.16)'
    ctx.lineWidth = 6
    ctx.beginPath()
    ctx.arc(cx, cy, rad, 0, Math.PI * 2)
    ctx.stroke()
    ctx.strokeStyle = '#d6fb00'
    ctx.beginPath()
    ctx.arc(cx, cy, rad, -Math.PI / 2, Math.PI * 1.42)
    ctx.stroke()
    ctx.fillStyle = '#ecffb6'
    ctx.font = 'bold 14px Orbitron, Inter, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('99', cx, cy)
    return
  }

  if (index === 2) {
    // Motion & Interaction — Bezier easing curve
    ctx.strokeStyle = 'rgba(236,255,182,0.16)'
    ctx.lineWidth = 1
    for (let x = pad + 8; x <= w - pad - 8; x += 28) {
      ctx.beginPath()
      ctx.moveTo(x, pad)
      ctx.lineTo(x, h - pad)
      ctx.stroke()
    }
    ctx.strokeStyle = '#d6fb00'
    ctx.lineWidth = 2.8
    ctx.beginPath()
    ctx.moveTo(pad + 8, h - pad - 10)
    ctx.bezierCurveTo(w * 0.35, h - pad - 10, w * 0.45, pad + 10, w - pad - 8, pad + 10)
    ctx.stroke()

    ctx.fillStyle = '#ecffb6'
    ctx.beginPath()
    ctx.arc(w * 0.44, h * 0.56, 6, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#d6fb00'
    ctx.beginPath()
    ctx.arc(w - pad - 8, pad + 10, 5, 0, Math.PI * 2)
    ctx.fill()
    return
  }

  // Full-Stack Web Apps — Architecture nodes
  const nodes = [
    { x: pad + 26, y: h / 2, color: '#d6fb00', label: 'UI' },
    { x: w / 2, y: h / 2, color: '#00545f', label: 'API' },
    { x: w - pad - 26, y: h / 2, color: '#ecffb6', label: 'DB' },
  ]
  ctx.strokeStyle = 'rgba(214,251,0,0.65)'
  ctx.lineWidth = 2
  ctx.setLineDash([4, 4])
  ctx.beginPath()
  ctx.moveTo(nodes[0].x, nodes[0].y)
  ctx.lineTo(nodes[2].x, nodes[2].y)
  ctx.stroke()
  ctx.setLineDash([])

  nodes.forEach((node) => {
    ctx.fillStyle = node.color
    ctx.beginPath()
    ctx.arc(node.x, node.y, 20, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = node.color === '#00545f' ? '#d6fb00' : '#003b43'
    ctx.font = 'bold 10px monospace'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(node.label, node.x, node.y)
  })
}
