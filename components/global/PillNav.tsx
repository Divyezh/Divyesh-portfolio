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
        fill="#003b43"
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
            'drop-shadow(1px 0 0 #d6fb00) drop-shadow(-1px 0 0 #d6fb00) drop-shadow(0 1px 0 #d6fb00) drop-shadow(0 -1px 0 #d6fb00) drop-shadow(0 12px 28px rgba(0,22,26,0.68))',
        }}
      >
        {/* 1. Left Emblem Circle */}
        <button
          type="button"
          onClick={() => scrollToSection('top')}
          aria-label="Divyesh Soni Home"
          className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#003b43] text-[#d6fb00] flex items-center justify-center shrink-0 hover:bg-[#004a54] transition-colors cursor-pointer"
        >
          <BrandMark size={18} />
        </button>

        <PinchedBridge className="hidden sm:block" />

        {/* 2. Center Nav Pill */}
        <div className="flex items-center gap-0.5 sm:gap-1 bg-[#003b43] rounded-full h-9 sm:h-12 px-1 sm:px-2 mx-1 sm:mx-0">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = active === item.id
            return (
              <React.Fragment key={item.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="relative flex items-center gap-1.5 px-2.5 sm:px-4 h-7 sm:h-9 rounded-full text-[10.5px] sm:text-[13.5px] transition-colors cursor-pointer whitespace-nowrap"
                  style={{ color: isActive ? '#003b43' : 'rgba(236,255,182,0.88)' }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-[#d6fb00] rounded-full shadow-sm"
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
                      className="relative z-10 shrink-0 hidden sm:inline-block"
                      aria-hidden="true"
                    >
                      <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" />
                    </svg>
                  )}
                  <span className="relative z-10 font-semibold">{item.label}</span>
                </button>
                {idx < NAV_ITEMS.length - 1 && !isActive && active !== NAV_ITEMS[idx + 1]?.id && (
                  <span className="hidden md:block w-px h-4 bg-[#ecffb6]/15" aria-hidden="true" />
                )}
              </React.Fragment>
            )
          })}
        </div>

        {/* Mobile Compact Quick Call Button */}
        <button
          type="button"
          onClick={() => scrollToSection('contact')}
          aria-label="Contact Divyesh"
          className="md:hidden w-9 h-9 rounded-[12px] bg-[#d6fb00] text-[#003b43] flex items-center justify-center shrink-0 font-bold text-xs cursor-pointer"
        >
          ↗
        </button>

        <PinchedBridge className="hidden lg:block" />

        {/* 3. Utility Segment */}
        <a
          href="/Divyesh.pdf"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Resume PDF"
          className="hidden lg:flex items-center gap-1.5 bg-[#003b43] text-[#ecffb6]/90 hover:text-[#d6fb00] rounded-full h-12 px-4 text-[13px] font-medium transition-colors shrink-0"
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

        {/* 4. Right CTA Capsule: Unified Squircle + Arrow Square */}
        <div className="hidden md:flex items-center bg-[#003b43] rounded-[18px] h-12 p-1.5 shrink-0">
          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className="group/navcta h-9 pl-4 pr-1 rounded-[12px] bg-[#d6fb00] hover:bg-[#c8eb00] text-[#003b43] font-bold text-[13px] flex items-center gap-2.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Book a free call</span>
            <span
              aria-hidden="true"
              className="w-7 h-7 rounded-[9px] bg-[#ecffb6] text-[#003b43] flex items-center justify-center transition-transform duration-200 group-hover/navcta:scale-105"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-200 group-hover/navcta:translate-x-0.5"
              >
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </span>
          </button>
        </div>
      </nav>
    </header>
  )
}
