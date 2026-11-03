import { useEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"

import { Footer } from "@/components/site/footer"
import { Navbar } from "@/components/site/navbar"
import { WhatsAppFab } from "@/components/site/whatsapp-fab"

export function SectionPage() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [location.pathname])

  return (
    <>
      <Navbar />
      <main className="relative z-10 bg-background">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
