'use client'

import React from 'react'
import { Accordion, FAQItem } from '@/components/ui/Accordion'
import { BrandMark } from '@/components/ui/BrandMark'
import { Button } from '@/components/ui/Button'

const FAQS: FAQItem[] = [
  {
    n: '01',
    tag: 'PRICING',
    q: 'How much does a project cost?',
    a: 'Pricing depends on scope and complexity. Landing pages and marketing sites start lean, while full Next.js web apps and SaaS platforms are scoped transparently after a discovery call.',
  },
  {
    n: '02',
    tag: 'TIMELINE',
    q: 'How long does it take?',
    a: 'A focused portfolio or marketing site takes 2–3 weeks. A full multi-page product with custom motion, APIs, and CMS typically ships in 4–8 weeks.',
  },
  {
    n: '03',
    tag: 'GLOBAL',
    q: 'Do you work with international clients?',
    a: "Yes — fully remote and async-friendly across time zones. I've delivered production web apps and interfaces for clients in India, the UK, US, and UAE.",
  },
  {
    n: '04',
    tag: 'AI & MOTION',
    q: 'Do you integrate AI & motion into websites?',
    a: 'Yes. From streaming AI assistants (Claude / OpenAI SSE pipelines) to smooth GSAP ScrollTrigger & Lenis motion systems, every build feels responsive and modern.',
  },
  {
    n: '05',
    tag: 'SUPPORT',
    q: 'Do you offer support after launch?',
    a: 'Every project includes a 30-day post-launch support window, plus optional ongoing care for performance tuning, updates, and new features.',
  },
]

export default function FAQ() {
  const scrollToContact = () => {
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="faq"
      className="relative bg-[#00545f] text-[#ecffb6] min-h-[100dvh] flex flex-col justify-center py-20 sm:py-28 px-5 sm:px-8 md:px-16 overflow-hidden"
    >
      {/* Subtle Blueprint Grid + Ambient Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(214,251,0,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(214,251,0,0.45) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full opacity-15 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(214,251,0,0.45) 0%, rgba(0,84,95,0) 72%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Sticky HUD Header + CTA */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-[10px] bg-[#002f36] border border-[#d6fb00]/35 mb-6">
            <BrandMark size={15} color="#d6fb00" />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#d6fb00] font-semibold">
              SYS.FAQ // Knowledge Base
            </span>
          </div>

          <h2 className="font-display font-bold text-[clamp(32px,4.2vw,52px)] leading-[1.08] tracking-[0.01em] text-[#ecffb6]">
            Questions
            <br />
            <span className="text-[#d6fb00]">founders ask.</span>
          </h2>

          <p className="mt-4 text-[--mid] text-[14.5px] sm:text-[15.5px] leading-relaxed font-normal max-w-sm">
            Clear answers on scope, timelines, AI pipelines, and post-launch support. Have a
            specific question?
          </p>

          {/* Direct Contact Card */}
          <div className="mt-7 p-4 sm:p-5 rounded-[18px] bg-[#002f36]/90 border border-[#ecffb6]/15 max-w-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#d6fb00]">
                Direct Line
              </span>
              <span className="w-2 h-2 rounded-full bg-[#d6fb00] animate-pulse" />
            </div>
            <a
              href="mailto:sonidivyesh2004@gmail.com"
              className="block font-mono text-[12.5px] text-[#ecffb6] hover:text-[#d6fb00] transition-colors mb-4 break-all"
            >
              sonidivyesh2004@gmail.com
            </a>
            <Button variant="accent" size="sm" onClick={scrollToContact}>
              Ask a question
            </Button>
          </div>
        </div>

        {/* Right: Futuristic HUD Accordion Cards */}
        <div className="lg:col-span-7">
          <Accordion items={FAQS} />
        </div>
      </div>
    </section>
  )
}
