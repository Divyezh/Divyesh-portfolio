import Hero from '@/components/sections/Hero'
import Work from '@/components/sections/Work'
import Services from '@/components/sections/Services'
import ProcessFounderDynamic from '@/components/sections/ProcessFounderDynamic'
import StatementDynamic from '@/components/sections/StatementDynamic'
import Care from '@/components/sections/Care'
import Testimonials from '@/components/sections/Testimonials'
import FAQ from '@/components/sections/FAQ'
import Wordmark from '@/components/sections/Wordmark'
import Footer from '@/components/sections/Footer'
import { SectionCloudDivider } from '@/components/ui/SectionCloudDivider'

export default function Home() {
  return (
    <>
      <div className="relative z-10 bg-[#00545f] shadow-[0_32px_90px_rgba(0,22,26,0.9)]">
        {/* 1. Hero — Deep Teal (#00545f) */}
        <Hero />
        <SectionCloudDivider variant="hero-to-work" />
        {/* 2. Work — Lemonade Green (#ecffb6) */}
        <Work />
        <SectionCloudDivider variant="green-to-teal" />
        {/* 3. Services — Deep Teal (#00545f) */}
        <Services />
        <SectionCloudDivider variant="teal-to-green" />
        {/* 4. Process (#ecffb6 Lemonade Green) -> 5. Founder (#00545f Deep Teal) */}
        <ProcessFounderDynamic />
        <SectionCloudDivider variant="teal-to-green" />
        {/* 6. Statement — Lemonade Green (#ecffb6) */}
        <StatementDynamic />
        <SectionCloudDivider variant="green-to-teal" />
        {/* 7. Care — Deep Teal (#00545f) */}
        <Care />
        <SectionCloudDivider variant="teal-to-green" />
        {/* 8. Testimonials — Lemonade Green (#ecffb6) outer canvas with scroll-opening dark card */}
        <Testimonials />
        <SectionCloudDivider variant="green-to-teal" />
        {/* 9. FAQ — Deep Teal (#00545f) */}
        <FAQ />
        <SectionCloudDivider variant="teal-to-green" />
        {/* 10. Wordmark — Lemonade Green (#ecffb6) */}
        <Wordmark />
        <SectionCloudDivider variant="wordmark-to-footer" />
      </div>
      {/* 11. Footer Curtain — Deep Teal (#002e35) */}
      <Footer />
    </>
  )
}
