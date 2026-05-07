import { HeroSection } from '@/components/HeroSection'
import { MarqueeBar } from '@/components/MarqueeBar'
import { AboutSection } from '@/components/AboutSection'
import { ServicesSection } from '@/components/ServicesSection'
import { LookbookSection } from '@/components/LookbookSection'
import { SomosFadaSection } from '@/components/SomosFadaSection'
import { ReviewsSection } from '@/components/ReviewsSection'
import { CtaSection } from '@/components/CtaSection'

export default function Home() {
  return (
    <>
      <HeroSection />
      <MarqueeBar />
      <AboutSection />
      <ServicesSection />
      <SomosFadaSection />
      <LookbookSection />
      <ReviewsSection />
      <CtaSection />
    </>
  )
}
