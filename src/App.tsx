import { SmoothScroll } from "@/components/providers/smooth-scroll"
import { ContactSection } from "@/components/site/contact-section"
import { Footer } from "@/components/site/footer"
import { GlobalScrub } from "@/components/site/global-scrub"
import { Hero } from "@/components/site/hero"
import { Navbar } from "@/components/site/navbar"
import { InfographicSection } from "@/components/site/infographic-section"
import { ZonesMarquee } from "@/components/site/zones-marquee"
import { WhatsAppFab } from "@/components/site/whatsapp-fab"

export default function App() {
  return (
    <SmoothScroll>
      <GlobalScrub />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <ZonesMarquee />
        <InfographicSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFab />
    </SmoothScroll>
  )
}