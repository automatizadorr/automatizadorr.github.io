import { PropertiesSection } from "@/components/site/properties-section"
import { TipsSection } from "@/components/site/tips-section"
import { TestimonialsSection } from "@/components/site/testimonials-section"
import { ContactSection } from "@/components/site/contact-section"

export function SitePage() {
  return (
    <main className="relative z-10">
      <PropertiesSection />
      <TipsSection />
      <TestimonialsSection />
      <ContactSection />
    </main>
  )
}