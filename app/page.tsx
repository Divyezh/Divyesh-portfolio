import Hero from '@/components/sections/Hero'
import Brands from '@/components/sections/Brands'
import Work from '@/components/sections/Work'
import Services from '@/components/sections/Services'
import ProcessFounderDynamic from '@/components/sections/ProcessFounderDynamic'
import StatementDynamic from '@/components/sections/StatementDynamic'
import Care from '@/components/sections/Care'
import FAQ from '@/components/sections/FAQ'
import Wordmark from '@/components/sections/Wordmark'
import Footer from '@/components/sections/Footer'

export default function Home() {
  return (
    <>
      <div className="relative z-10 bg-[#070709] shadow-[0_32px_90px_rgba(0,0,0,0.9)]">
        <Hero />
        <Brands />
        <Work />
        <Services />
        <ProcessFounderDynamic />
        <StatementDynamic />
        <Care />
        <FAQ />
        <Wordmark />
      </div>
      <Footer />
    </>
  )
}
