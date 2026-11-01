import { SmoothScroll } from "@/components/providers/smooth-scroll"
import { ContactSection } from "@/components/site/contact-section"
import { Footer } from "@/components/site/footer"
import { Hero } from "@/components/site/hero"
import { Navbar } from "@/components/site/navbar"
import { PropertiesSection } from "@/components/site/properties-section"
import { ScrollScrub } from "@/components/site/scroll-scrub"
import { ServicesSection } from "@/components/site/services-section"
import { StatsSection } from "@/components/site/stats-section"
import { TestimonialsSection } from "@/components/site/testimonials-section"
import { ZonesMarquee } from "@/components/site/zones-marquee"

export default function App() {
  return (
    <SmoothScroll>
      <Navbar />
      <main>
        <Hero />
        <ZonesMarquee />
        <PropertiesSection />
        <ScrollScrub />
        <ServicesSection />
        <StatsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </SmoothScroll>
  )
}
