'use client'

import React from 'react'
import { Accordion, FAQItem } from '@/components/ui/Accordion'
import { BrandMark } from '@/components/ui/BrandMark'

const FAQS: FAQItem[] = [
  {
    n: '01',
    q: 'How much does a project cost?',
    a: 'Pricing depends on scope and complexity. Landing pages and marketing sites start lean, while full Next.js web apps and SaaS platforms are scoped transparently after a discovery call.',
  },
  {
    n: '02',
    q: 'How long does it take?',
    a: 'A focused portfolio or marketing site takes 2–3 weeks. A full multi-page product with custom motion, APIs, and CMS typically ships in 4–8 weeks.',
  },
  {
    n: '03',
    q: 'Do you work with international clients?',
    a: "Yes — fully remote and async-friendly across time zones. I've delivered production web apps and interfaces for clients in India, the UK, US, and UAE.",
  },
  {
    n: '04',
    q: 'Do you integrate AI & motion into websites?',
    a: 'Yes. From streaming AI assistants (Claude / OpenAI SSE pipelines) to smooth GSAP ScrollTrigger & Lenis motion systems, every build feels responsive and modern.',
  },
  {
    n: '05',
    q: 'Do you offer support after launch?',
    a: 'Every project includes a 30-day post-launch support window, plus optional ongoing care for performance tuning, updates, and new features.',
  },
]

export default function FAQ() {
  return (
    <section className="bg-[--bg] py-20 sm:py-28 px-5 sm:px-8 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Sticky label + big headline */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="flex items-center gap-2 mb-4">
            <BrandMark size={16} color="#FACC15" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-[--mid]">
              FAQ
            </span>
          </div>
          <h2 className="font-display font-bold text-[clamp(36px,4.8vw,60px)] leading-[1.02] tracking-[-0.03em] text-white">
            Questions
            <br />
            founders ask.
          </h2>
          <p className="mt-4 text-[--mid] text-[15px] leading-relaxed font-normal max-w-sm">
            Still have a question? Email{' '}
            <a
              href="mailto:sonidivyesh2004@gmail.com"
              className="text-[#FACC15] underline underline-offset-4"
            >
              sonidivyesh2004@gmail.com
            </a>{' '}
            or use the chat button below.
          </p>
        </div>

        {/* Right: Notched Dark-Tray + White Card Accordion */}
        <div className="lg:col-span-7">
          <Accordion items={FAQS} />
        </div>
      </div>
    </section>
  )
}
