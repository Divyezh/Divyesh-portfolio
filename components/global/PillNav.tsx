'use client'

import React, { useState, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { SNAP } from '@/lib/motion'
import { BrandMark } from '@/components/ui/BrandMark'

const NAV_ITEMS = [
  { id: 'top', label: 'Home', hasHomeIcon: true },
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

function PinchedBridge({ className = 'hidden sm:block' }: { className?: string }) {
  return (
    <svg
      width="20"
      height="34"
      viewBox="0 0 20 34"
      fill="none"
      className={`-mx-2 shrink-0 pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M0 0 C6 6, 14 6, 20 0 L20 34 C14 28, 6 28, 0 34 Z"
        fill="#141418"
      />
    </svg>
  )
}

export default function PillNav() {
  const [active, setActive] = useState('top')
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    if (pathname !== '/') {
      setActive(pathname.startsWith('/services') ? 'services' : 'top')
      return
    }
    if (typeof window === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      { rootMargin: '-28% 0px -58% 0px' }
    )

    const ids = ['top', 'work', 'services', 'about', 'contact']
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [pathname])

  const scrollToSection = (id: string) => {
    setActive(id)
    if (pathname !== '/') {
      router.push(id === 'top' ? '/' : `/#${id}`)
      return
    }
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="fixed top-4 sm:top-5 left-1/2 -translate-x-1/2 z-50 w-max max-w-[calc(100vw-20px)]">
      <nav
        aria-label="Primary Navigation"
        className="flex items-center"
        style={{
          filter:
            'drop-shadow(1px 0 0 #FACC15) drop-shadow(-1px 0 0 #FACC15) drop-shadow(0 1px 0 #FACC15) drop-shadow(0 -1px 0 #FACC15) drop-shadow(0 12px 28px rgba(0,0,0,0.68))',
        }}
      >
        {/* 1. Left Emblem Circle */}
        <button
          type="button"
          onClick={() => scrollToSection('top')}
          aria-label="Divyesh Soni Home"
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#141418] text-[#FACC15] flex items-center justify-center shrink-0 hover:bg-[#1E1E24] transition-colors cursor-pointer"
        >
          <BrandMark size={20} />
        </button>

        <PinchedBridge className="hidden sm:block" />

        {/* 2. Center Nav Pill */}
        <div className="flex items-center gap-0.5 sm:gap-1 bg-[#141418] rounded-full h-10 sm:h-12 px-1.5 sm:px-2 mx-1 sm:mx-0 overflow-x-auto no-scrollbar">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = active === item.id
            return (
              <React.Fragment key={item.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="relative flex items-center gap-1.5 px-3 sm:px-4 h-7 sm:h-9 rounded-full text-[12px] sm:text-[13.5px] transition-colors cursor-pointer whitespace-nowrap"
                  style={{ color: isActive ? '#070709' : 'rgba(255,255,255,0.82)' }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-[#FACC15] rounded-full shadow-sm"
                      transition={SNAP}
                    />
                  )}
                  {item.hasHomeIcon && (
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="relative z-10 shrink-0 hidden xs:inline-block"
                      aria-hidden="true"
                    >
                      <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" />
                    </svg>
                  )}
                  <span className="relative z-10 font-semibold">{item.label}</span>
                </button>
                {idx < NAV_ITEMS.length - 1 && !isActive && active !== NAV_ITEMS[idx + 1]?.id && (
                  <span className="hidden md:block w-px h-4 bg-white/10" aria-hidden="true" />
                )}
              </React.Fragment>
            )
          })}
        </div>

        <PinchedBridge className="hidden lg:block" />

        {/* 3. Utility Segment */}
        <a
          href="/Divyesh.pdf"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Resume PDF"
          className="hidden lg:flex items-center gap-1.5 bg-[#141418] text-white/90 hover:text-[#FACC15] rounded-full h-12 px-4 text-[13px] font-medium transition-colors shrink-0"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
          </svg>
          <span>CV</span>
        </a>

        <PinchedBridge className="hidden md:block" />

        {/* 4. Right CTA Capsule: Yellow Pill + Separate Yellow Circle Arrow */}
        <div className="hidden md:flex items-center gap-1.5 bg-[#141418] rounded-full h-12 p-1.5 shrink-0">
          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className="h-9 px-4 rounded-full bg-[#FACC15] hover:bg-[#FDE047] text-[#070709] font-bold text-[13px] transition-colors cursor-pointer whitespace-nowrap"
          >
            Book a free call
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            aria-label="Go to contact"
            className="w-9 h-9 rounded-full bg-[#FACC15] hover:bg-[#FDE047] text-[#070709] flex items-center justify-center font-bold text-sm transition-transform hover:scale-105 cursor-pointer"
          >
            →
          </button>
        </div>
      </nav>
    </header>
  )
}
