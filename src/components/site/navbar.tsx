import { useEffect, useState } from "react"
import { Menu } from "lucide-react"
import { Link, useLocation } from "react-router-dom"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const links = [
  { label: "Propiedades", to: "/propiedades" },
  { label: "Tips", to: "/tips" },
  { label: "Testimonios", to: "/testimonios" },
  { label: "Contacto", to: "/contacto" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const isHome = location.pathname === "/"

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-cream/95 backdrop-blur-sm transition-shadow duration-300 ${
        scrolled ? "border-b border-navy/10 shadow-md shadow-navy/5" : ""
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Línea de acento del brand (rojo característico) */}
        <div className="absolute inset-y-0 left-0 w-1 overflow-hidden" aria-hidden="true">
          <div className="absolute inset-y-0 w-px bg-gradient-to-b from-[#B00911] via-[#C9A227] to-[#B00911]" />
        </div>

        <Link to="/" className="flex items-center gap-2.5" aria-label="Fontecilla Propiedades, ir al inicio">
          <img
            src="/logo-main.gif"
            alt="Fontecilla Propiedades"
            className="size-9"
            onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
              // Fallback al texto si el GIF falla
              const span = document.createElement("span")
              span.className =
                "flex size-9 items-center justify-center rounded-lg bg-[#B00911]"
              span.innerHTML =
                '<span class="font-display text-lg leading-none font-bold text-[#F5EFE0]">F</span>'
              e.currentTarget.parentNode?.replaceChild(span, e.currentTarget)
            }}
          />
          <span className="text-left leading-none">
            <span className="block font-display text-xl font-bold text-[#00214A]">
              Fontecilla
            </span>
            <span className="block text-[0.6rem] font-semibold tracking-[0.28em] text-[#B00911]">
              PROPIEDADES
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`group relative text-sm font-medium transition-colors duration-200 ${
                  location.pathname === link.to
                    ? "text-[#B00911]"
                    : "text-[#00214A]/80 hover:text-[#00214A]"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-[#B00911] transition-all duration-300 ${
                    location.pathname === link.to ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>

        {/* Menú móvil */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="border-[#00214A]/20 bg-transparent text-[#00214A] hover:bg-[#00214A]/5 hover:text-[#00214A] lg:hidden"
              aria-label="Abrir menú"
            >
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72 bg-cream">
            <SheetHeader>
              <SheetTitle className="text-left font-display text-2xl text-[#00214A]">
                Fontecilla Propiedades
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-2 px-4">
              {!isHome && (
                <Link
                  to="/"
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2.5 text-left text-base font-medium transition-colors hover:bg-[#00214A]/5 hover:text-[#B00911]"
                >
                  Inicio
                </Link>
              )}
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2.5 text-left text-base font-medium transition-colors hover:bg-[#00214A]/5 hover:text-[#B00911]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  )
}