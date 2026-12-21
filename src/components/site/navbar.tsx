import { useEffect, useState } from "react"
import { Menu } from "lucide-react"
import { Link, useLocation } from "react-router-dom"

import { IAIndicatorIcon, WhatsAppIcon } from "@/components/site/whatsapp"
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

const WHATSAPP_URL = "https://wa.me/12029087457"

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
      className={`fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur-sm transition-shadow duration-300 ${
        scrolled ? "border-b border-accent/20 shadow-cyan-500/20" : ""
      }`}
    >
      {/* IA WhatsApp flotante en esquina superior derecha */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat IA 24/7 - Asistente Hunama IA - WhatsApp +1 202-9087457"
        className="fixed top-4 right-4 z-[60] flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 px-3 py-2 text-white font-semibold text-sm shadow-[0_0_15px_rgba(34,211,255,0.5)] hover:scale-105 transition-all duration-300"
      >
        <IAIndicatorIcon className="size-4 animate-pulse" />
        <WhatsAppIcon className="size-4" />
        <span className="hidden sm:inline">IA 24/7</span>
      </a>
      
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 border-b border-gray-200">
        
        {/* Cyberpunk glowing line - estilo azul */}
        <div className="absolute inset-y-0 left-0 w-1 overflow-hidden">
          <div className="absolute inset-y-0 w-px bg-gradient-to-b from-blue-500 via-cyan-500 to-blue-700 shadow-[0_0_20px_rgba(34,211,255,0.5)]"></div>
        </div>
        
        <Link to="/" className="flex items-center gap-2.5 relative z-10" aria-label="Fontecilla Propiedades, ir al inicio">
          <div className="relative group">
            <img 
              src="/logo-main.gif" 
              alt="Fontecilla Propiedades" 
              className="size-9 relative z-10"
              onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                // Fallback al texto si el GIF falla
                const span = document.createElement('span');
                span.className = 'flex size-9 items-center justify-center rounded-lg bg-accent';
                span.innerHTML = '<span class="font-display text-lg leading-none font-bold text-accent-foreground">F</span>';
                e.currentTarget.parentNode?.replaceChild(span, e.currentTarget);
              }}
            />
            {/* Cyberpunk blue glow effect */}
            <div className="absolute -inset-2 rounded-lg bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 opacity-0 group-hover:opacity-30 transition-opacity duration-300 blur-sm shadow-[0_0_10px_rgba(34,211,255,0.5)]"></div>
          </div>
          <span className="text-left leading-none">
            {/* Título Fontecilla en rojo característico y PROPIEDADES en azul */}
            <span className="block font-display text-xl font-bold text-[#B00911] neon-red-text">
              Fontecilla
            </span>
            <span className="block text-[0.6rem] font-semibold tracking-[0.28em] text-cyan-600">
              PROPIEDADES
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`text-sm font-medium transition-all duration-300 relative px-2 py-1 rounded-md hover:text-cyan-600 ${
                  location.pathname === link.to
                    ? "text-cyan-600 font-semibold"
                    : "text-gray-700 hover:text-cyan-600"
                }`}
              >
                {link.label}
                {/* Hover underline animation - estilo cyberpunk azul */}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-300 ${
                  location.pathname === link.to ? "w-full" : "w-0 group-hover:w-full"
                }`}></span>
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
              className="border-cyan-500/30 bg-white/80 text-cyan-600 hover:bg-cyan-500 hover:text-white lg:hidden shadow-[0_0_10px_rgba(34,211,255,0.3)] transition-all duration-300"
              aria-label="Abrir menú"
            >
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72 bg-white border-l border-cyan-500/20">
            <SheetHeader>
              <SheetTitle className="text-left font-display text-2xl text-[#B00911] neon-red-text">
                Fontecilla Propiedades
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-2 px-4">
              {!isHome && (
                <Link
                  to="/"
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2.5 text-left text-base font-medium transition-all duration-300 hover:text-cyan-600 hover:bg-cyan-50"
                >
                  Inicio
                </Link>
              )}
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2.5 text-left text-base font-medium transition-all duration-300 hover:text-cyan-600 hover:bg-cyan-50"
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