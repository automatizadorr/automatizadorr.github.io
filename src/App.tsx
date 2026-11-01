import { SmoothScroll } from "@/components/providers/smooth-scroll"
import { ContactSection } from "@/components/site/contact-section"
import { Footer } from "@/components/site/footer"
import { GlobalScrub } from "@/components/site/global-scrub"
import { Hero } from "@/components/site/hero"
import { Navbar } from "@/components/site/navbar"
import { PropertiesSection } from "@/components/site/properties-section"
import { ServicesSection } from "@/components/site/services-section"
import { StatsSection } from "@/components/site/stats-section"
import { TestimonialsSection } from "@/components/site/testimonials-section"
import { TipsSection } from "@/components/site/tips-section"
import { TourWindow } from "@/components/site/tour-window"
import { WhatsAppFab } from "@/components/site/whatsapp-fab"
import { ZonesMarquee } from "@/components/site/zones-marquee"

export default function App() {
  return (
    <SmoothScroll>
      <GlobalScrub />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <ZonesMarquee />
        <PropertiesSection />
        <TourWindow />
        <ServicesSection />
        <TipsSection />
        <StatsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFab />
    </SmoothScroll>
  )
}
