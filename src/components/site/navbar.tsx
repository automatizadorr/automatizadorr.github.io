import { useEffect, useState } from "react"
import { Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { scrollToSection } from "@/components/providers/smooth-scroll"

const links = [
  { label: "Propiedades", id: "propiedades" },
  { label: "Servicios", id: "servicios" },
  { label: "Testimonios", id: "testimonios" },
  { label: "Contacto", id: "contacto" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (id: string) => {
    setOpen(false)
    scrollToSection(id)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border/60 bg-background/85 shadow-sm backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => go("inicio")}
          className="flex cursor-pointer items-center gap-2.5"
          aria-label="Áurea Inmobiliaria, ir al inicio"
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary">
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
              <path
                d="M12 3 L21 10.5 H18 V20 H14 V14 H10 V20 H6 V10.5 H3 Z"
                fill="var(--gold)"
              />
            </svg>
          </span>
          <span className="text-left leading-none">
            <span className="block font-display text-xl font-bold text-primary">
              Áurea
            </span>
            <span className="block text-[0.6rem] font-semibold tracking-[0.28em] text-muted-foreground">
              INMOBILIARIA
            </span>
          </span>
        </button>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => go(link.id)}
                className="cursor-pointer text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Button
            onClick={() => go("contacto")}
            className="hidden bg-accent font-semibold text-accent-foreground hover:bg-accent/90 sm:inline-flex"
          >
            Agenda una visita
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="lg:hidden"
                aria-label="Abrir menú"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle className="text-left font-display text-lg">
                  Áurea Inmobiliaria
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-2 px-4">
                {links.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => go(link.id)}
                    className="cursor-pointer rounded-md px-3 py-2.5 text-left text-base font-medium transition-colors hover:bg-muted"
                  >
                    {link.label}
                  </button>
                ))}
                <Button
                  onClick={() => go("contacto")}
                  className="mt-3 bg-accent font-semibold text-accent-foreground hover:bg-accent/90"
                >
                  Agenda una visita
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
