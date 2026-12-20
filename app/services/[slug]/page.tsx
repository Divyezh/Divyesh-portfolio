import Link from 'next/link'
import { BrandMark } from '@/components/ui/BrandMark'

interface ServiceDetail {
  n: string
  slug: string
  title: string
  subtitle: string
  description: string
  tags: string[]
}

const SERVICE_MAP: Record<string, ServiceDetail> = {
  'idea-strategy': {
    n: '01',
    slug: 'idea-strategy',
    title: 'Idea & Strategy',
    subtitle: 'Product Discovery & Roadmapping',
    description:
      'Deep-dive technical discovery, product scope planning, and MVP architecture case studies are currently being documented and will launch soon.',
    tags: ['Research', 'Roadmap', 'MVP Architecture', 'Conversion Audit'],
  },
  ux: {
    n: '02',
    slug: 'ux',
    title: 'UX',
    subtitle: 'User Experience & Information Flows',
    description:
      'Interactive wireframes, user journey breakdowns, and conversion-focused UX case studies are coming soon.',
    tags: ['User Flows', 'Wireframes', 'Prototyping', 'Usability'],
  },
  'ui-brand': {
    n: '03',
    slug: 'ui-brand',
    title: 'UI & Brand',
    subtitle: 'Visual Identity & Motion Systems',
    description:
      'Complete design token libraries, Figma component systems, and custom GSAP + Framer Motion showcases are coming soon.',
    tags: ['UI Design', 'Design Tokens', 'Brand Identity', 'Motion Systems'],
  },
  development: {
    n: '04',
    slug: 'development',
    title: 'Development',
    subtitle: 'Full-Stack Next.js, React & AI',
    description:
      'Full technical breakdowns covering Next.js 16 App Router builds, WebRTC architectures, and streaming AI pipelines are coming soon.',
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'AI Integration'],
  },
}

export function generateStaticParams() {
  return Object.keys(SERVICE_MAP).map((slug) => ({ slug }))
}

export default async function ServiceComingSoonPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = SERVICE_MAP[slug] ?? {
    n: '00',
    slug,
    title: slug
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' '),
    subtitle: 'Service Deep Dive',
    description:
      'This dedicated service breakdown and interactive case study page is currently in progress and launching soon.',
    tags: ['Strategy', 'Design', 'Engineering'],
  }

  return (
    <div
      className="min-h-[100dvh] bg-[#070709] text-white flex flex-col justify-between pt-28 sm:pt-36 pb-12 px-5 sm:px-8 md:px-16 relative overflow-hidden"
      style={{
        backgroundImage:
          'linear-gradient(rgba(250,204,21,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(250,204,21,0.04) 1px, transparent 1px)',
        backgroundSize: '56px 56px',
      }}
    >
      {/* Ambient yellow radial glow */}
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[360px] rounded-full bg-[#FACC15]/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto w-full my-auto">
        {/* Coming Soon Status Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#141418] border border-[#FACC15]/40 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#FACC15] animate-pulse" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FACC15]">
            Coming Soon // {service.n} · {service.subtitle}
          </span>
        </div>

        {/* Big Display Headline */}
        <h1 className="font-display font-bold text-[clamp(44px,8vw,96px)] leading-[0.98] tracking-[-0.035em] text-white">
          {service.title}
          <span className="text-[#FACC15]">.</span>
        </h1>

        <p className="mt-5 text-[16px] sm:text-[19px] text-[--mid] leading-relaxed max-w-2xl">
          {service.description}
        </p>

        {/* Scope Tags */}
        <div className="flex flex-wrap gap-2 mt-7">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="px-3.5 py-1.5 rounded-full bg-[#141418] border border-white/10 font-mono text-[11px] text-zinc-200"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-[13px] transition-colors"
          >
            <span>← Back to Portfolio</span>
          </Link>

          <a
            href="mailto:sonidivyesh2004@gmail.com"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FACC15] hover:bg-[#FDE047] text-[#070709] font-bold text-[13px] shadow-[0_6px_26px_rgba(250,204,21,0.28)] transition-colors"
          >
            <span>Book a free call</span>
            <span>→</span>
          </a>
        </div>
      </div>

      {/* Bottom Quick Switcher */}
      <div className="relative z-10 max-w-4xl mx-auto w-full pt-10 mt-12 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-zinc-400 font-mono text-[11px] uppercase tracking-widest">
          <BrandMark size={16} color="#FACC15" />
          <span>Explore other services</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {Object.values(SERVICE_MAP).map((item) => (
            <Link
              key={item.slug}
              href={`/services/${item.slug}`}
              className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] transition-colors ${
                item.slug === service.slug
                  ? 'bg-[#FACC15] text-[#070709] font-bold'
                  : 'bg-[#141418] text-zinc-300 border border-white/10 hover:border-[#FACC15]/60 hover:text-white'
              }`}
            >
              {item.n} {item.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
