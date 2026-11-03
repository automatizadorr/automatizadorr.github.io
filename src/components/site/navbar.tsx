import { useEffect, useState } from "react"
import { Menu } from "lucide-react"
import { useLocation, useNavigate } from "react-router-dom"

import { scrollToSection } from "@/components/providers/smooth-scroll"
import { WHATSAPP_URL, WhatsAppIcon } from "@/components/site/whatsapp"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

interface NavLink {
  label: string
  to: string
  hash?: string
}

const links: NavLink[] = [
  { label: "Propiedades", to: "/propiedades" },
  { label: "Tips", to: "/propiedades", hash: "tips" },
  { label: "Testimonios", to: "/propiedades", hash: "testimonios" },
  { label: "Contacto", to: "/", hash: "contacto" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (link: NavLink) => {
    setOpen(false)
    const hash = link.hash ? `#${link.hash}` : ""
    if (location.pathname === link.to) {
      if (hash) {
        const el = document.getElementById(link.hash!)
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" })
          return
        }
      }
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }
    navigate(`${link.to}${hash}`)
    if (!hash) window.scrollTo({ top: 0 })
  }

  const goHome = () => {
    setOpen(false)
    if (location.pathname === "/") {
      scrollToSection("inicio")
    } else {
      navigate("/")
    }
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-primary transition-shadow duration-300 ${
        scrolled ? "border-b border-white/10 shadow-lg" : ""
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          onClick={goHome}
          className="flex cursor-pointer items-center gap-2.5"
          aria-label="Fontevilla Propiedades, ir al inicio"
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-accent">
            <span className="font-display text-lg leading-none font-bold text-accent-foreground">
              F
            </span>
          </span>
          <span className="text-left leading-none">
            <span className="block font-display text-xl font-bold text-white">
              Fontevilla
            </span>
            <span className="block text-[0.6rem] font-semibold tracking-[0.28em] text-primary-foreground/60">
              PROPIEDADES
            </span>
          </span>
        </button>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <li key={link.label}>
              <button
                onClick={() => go(link)}
                className="cursor-pointer text-sm font-medium text-primary-foreground/80 transition-colors hover:text-white"
              >
                {link.label}
              </button>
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
                  Fontevilla Propiedades
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-2 px-4">
                {links.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => go(link)}
                    className="cursor-pointer rounded-md px-3 py-2.5 text-left text-base font-medium transition-colors hover:bg-muted"
                  >
                    {link.label}
                  </button>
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
