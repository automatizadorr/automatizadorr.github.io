import { useEffect, useState } from "react"
import { Menu } from "lucide-react"
import { Link, useLocation } from "react-router-dom"

import { WHATSAPP_URL, WhatsAppIcon } from "@/components/site/whatsapp"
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
      className={`fixed inset-x-0 top-0 z-50 bg-primary transition-shadow duration-300 ${
        scrolled ? "border-b border-white/10 shadow-lg" : ""
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5" aria-label="Fontecilla Propiedades, ir al inicio">
          <img 
            src="/logo-main.gif" 
            alt="Fontecilla Propiedades" 
            className="size-9"
            onError={(e) => {
              // Fallback al texto si el GIF falla
              const span = document.createElement('span');
              span.className = 'flex size-9 items-center justify-center rounded-lg bg-accent';
              span.innerHTML = '<span class="font-display text-lg leading-none font-bold text-accent-foreground">F</span>';
              e.currentTarget.parentNode?.replaceChild(span, e.currentTarget);
            }}
          />
          <span className="text-left leading-none">
            <span className="block font-display text-xl font-bold text-white">
              Fontecilla
            </span>
            <span className="block text-[0.6rem] font-semibold tracking-[0.28em] text-primary-foreground/60">
              PROPIEDADES
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`text-sm font-medium transition-colors hover:text-white ${
                  location.pathname === link.to
                    ? "text-white"
                    : "text-primary-foreground/80"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Button
            asChild
            className="hidden bg-accent font-semibold text-accent-foreground hover:bg-accent/90 sm:inline-flex"
          >
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Escríbenos por WhatsApp"
            >
              <WhatsAppIcon className="size-4" />
              <span className="hidden xl:inline">+56 9 5645 3047</span>
              <span className="xl:hidden">WhatsApp</span>
            </a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white lg:hidden"
                aria-label="Abrir menú"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle className="text-left font-display text-lg">
                  Fontecilla Propiedades
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-2 px-4">
                {!isHome && (
                  <Link
                    to="/"
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-2.5 text-left text-base font-medium transition-colors hover:bg-muted"
                  >
                    Inicio
                  </Link>
                )}
                {links.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-2.5 text-left text-base font-medium transition-colors hover:bg-muted"
                  >
                    {link.label}
                  </Link>
                ))}
                <Button
                  asChild
                  className="mt-3 bg-accent font-semibold text-accent-foreground hover:bg-accent/90"
                >
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="size-4" />
                    WhatsApp +56 9 5645 3047
                  </a>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
