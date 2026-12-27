'use client'

import React, { useEffect, useRef } from 'react'

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`

const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;

  // Classic 2D hash & value noise for smooth organic domain warping
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);

    // Subtle atmospheric warp moving silently horizontally & vertically
    float t = u_time * 0.14;
    vec2 warpUv = vec2(uv.x * aspect * 0.85, uv.y * 1.15);
    float q = fbm(warpUv + vec2(t * 0.35, -t * 0.22));
    float r = fbm(warpUv + 1.8 * vec2(q) + vec2(-t * 0.24, t * 0.18));

    // Gentle dome distortion mirroring the backlit radial glow in the inspiration
    vec2 center = vec2(0.5 + (u_mouse.x - 0.5) * 0.08, 0.26 + (u_mouse.y - 0.5) * 0.04);
    vec2 d = (uv - center) * vec2(aspect * 0.55, 1.0);
    float dome = exp(-dot(d, d) * 1.85);

    // Vertical horizon coordinate (uv.y = 1.0 is top, uv.y = 0.0 is bottom in WebGL)
    float horizon = 1.0 - uv.y;
    float wave = horizon + (r - 0.5) * 0.14 + dome * 0.16;

    // Color stops strictly derived from #00545f, #d6fb00, #ecffb6
    vec3 colAbyss = vec3(0.000, 0.118, 0.141); // #001e24 deep shadow top
    vec3 colTeal  = vec3(0.000, 0.329, 0.373); // #00545f core deep ocean teal
    vec3 colLime  = vec3(0.839, 0.984, 0.000); // #d6fb00 electric chartreuse mid-band
    vec3 colCream = vec3(0.925, 1.000, 0.714); // #ecffb6 soft mint-cream base highlight

    // Smooth atmospheric color ramp: Abyss -> Teal -> Lime Glow -> Soft Cream Horizon
    vec3 color = mix(colAbyss, colTeal, smoothstep(0.02, 0.42, wave));
    color = mix(color, colLime, smoothstep(0.40, 0.78, wave));
    color = mix(color, colCream, smoothstep(0.72, 1.04, wave));

    // Subtle organic caustic sheen across the mid-band
    float sheen = smoothstep(0.35, 0.85, q) * smoothstep(0.28, 0.76, horizon) * 0.12;
    color = mix(color, colCream, sheen);

    // Side dark edge feathering at upper corners matching inspiration vignette
    float edgeDark = smoothstep(0.35, 1.05, abs(uv.x - 0.5) * 1.65) * smoothstep(0.2, 0.9, uv.y);
    color = mix(color, colAbyss, edgeDark * 0.52);

    // Fine organic dithering grain to eliminate gradient banding & add tactile texture
    float grain = (hash(gl_FragCoord.xy + fract(u_time * 17.3) * 100.0) - 0.5) * 0.036;
    color = clamp(color + grain, 0.0, 1.0);

    gl_FragColor = vec4(color, 1.0);
  }
`

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

export default function HeroShaderBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || typeof window === 'undefined') return

    const gl =
      canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' }) ||
      (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null)

    if (!gl) return

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER)
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
    if (!vs || !fs) return

    const program = gl.createProgram()
    if (!program) return
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return

    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    )

    const posLoc = gl.getAttribLocation(program, 'a_position')
    gl.enableVertexAttribArray(posLoc)
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

    const timeLoc = gl.getUniformLocation(program, 'u_time')
    const resLoc = gl.getUniformLocation(program, 'u_resolution')
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse')

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let targetMouse = { x: 0.5, y: 0.35 }
    let currentMouse = { x: 0.5, y: 0.35 }

    const resize = () => {
      const parent = canvas.parentElement
      const w = parent?.clientWidth || window.innerWidth
      const h = parent?.clientHeight || window.innerHeight
      // Lighter pixel density on mobile (<768px) guarantees 60fps without GPU throttling
      const maxDpr = w < 768 ? 0.9 : 1.35
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr)
      canvas.width = Math.max(1, Math.round(w * dpr))
      canvas.height = Math.max(1, Math.round(h * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
    }

    resize()

    let rafId = 0
    let inView = true
    const start = performance.now()

    const render = (now: number) => {
      const elapsed = reduced ? 2.5 : (now - start) / 1000
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05

      gl.uniform1f(timeLoc, elapsed)
      gl.uniform2f(resLoc, canvas.width, canvas.height)
      gl.uniform2f(mouseLoc, currentMouse.x, currentMouse.y)
      gl.drawArrays(gl.TRIANGLES, 0, 6)

      if (!reduced && inView) {
        rafId = requestAnimationFrame(render)
      } else {
        rafId = 0
      }
    }

    rafId = requestAnimationFrame(render)

    // Pause WebGL shader loop when Hero is scrolled off-screen to preserve mobile battery & FPS
    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const visible = entries[0]?.isIntersecting ?? true
              inView = visible
              if (visible && !reduced && rafId === 0) {
                rafId = requestAnimationFrame(render)
              }
            },
            { rootMargin: '120px 0px' }
          )
        : null

    if (observer) observer.observe(canvas)

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      targetMouse = {
        x: (e.clientX - rect.left) / rect.width,
        y: 1.0 - (e.clientY - rect.top) / rect.height,
      }
    }

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('mousemove', onMove, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      observer?.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [])

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #001e24 0%, #00545f 44%, #d6fb00 79%, #ecffb6 100%)',
      }}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  )
}
