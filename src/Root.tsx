import { lazy, Suspense } from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"

import App from "./App"
import { SectionPage } from "@/components/site/section-page"
import { PropertiesSection } from "@/components/site/properties-section"
import { PropertyDetailPage } from "@/components/site/property-detail"
import { ComparePropertiesPage } from "@/components/site/compare-properties"
import { MortgageCalculatorPage } from "@/components/site/mortgage-calculator"
import { TipsSection } from "@/components/site/tips-section"
import { TestimonialsSection } from "@/components/site/testimonials-section"
import { ContactSection } from "@/components/site/contact-section"

const IntranetApp = lazy(() => import("./intranet/intranet-app"))

export default function Root() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route element={<SectionPage />}>
          <Route path="/propiedades" element={<PropertiesSection />} />
          <Route path="/propiedades/:id" element={<PropertyDetailPage />} />
          <Route path="/comparar" element={<ComparePropertiesPage />} />
          <Route path="/calcular" element={<MortgageCalculatorPage />} />
          <Route path="/tips" element={<TipsSection />} />
          <Route path="/testimonios" element={<TestimonialsSection />} />
          <Route path="/contacto" element={<ContactSection />} />
        </Route>
        <Route
          path="/intranet/*"
          element={
            <Suspense>
              <IntranetApp />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
