import { useEffect } from "react"
import { useLocation } from "react-router-dom"

import { Navbar } from "@/components/site/navbar"
import { Footer } from "@/components/site/footer"
import { WhatsAppFab } from "@/components/site/whatsapp-fab"
import { PropertiesSection } from "@/components/site/properties-section"
import { TipsSection } from "@/components/site/tips-section"
import { TestimonialsSection } from "@/components/site/testimonials-section"
import { ContactSection } from "@/components/site/contact-section"

export function SitePage() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0 })
      return
    }
    const id = location.hash.replace("#", "")
    const t = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
    }, 120)
    return () => clearTimeout(t)
  }, [location])

  return (
    <>
      <Navbar />
      <main className="relative z-10 bg-background">
        <PropertiesSection />
        <TipsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
