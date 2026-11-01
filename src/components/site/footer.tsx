import { Mail, MapPin, Phone } from "lucide-react"

import { scrollToSection } from "@/components/providers/smooth-scroll"

const explore = [
  { label: "Propiedades", id: "propiedades" },
  { label: "Servicios", id: "servicios" },
  { label: "Testimonios", id: "testimonios" },
  { label: "Contacto", id: "contacto" },
]

const services = [
  "Compra",
  "Venta",
  "Alquiler",
  "Tasación",
  "Asesoría legal",
  "Gestión integral",
]

export function Footer() {
  return (
    <footer className="relative z-10 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-white/5">
                <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                  <path
                    d="M12 3 L21 10.5 H18 V20 H14 V14 H10 V20 H6 V10.5 H3 Z"
                    fill="var(--gold)"
                  />
                </svg>
              </span>
              <span className="leading-none">
                <span className="block font-display text-xl font-bold">
                  Áurea
                </span>
                <span className="block text-[0.6rem] font-semibold tracking-[0.28em] text-primary-foreground/60">
                  INMOBILIARIA
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
              Hogares que cuentan historias. Inmobiliaria boutique en Madrid
              desde 2011.
            </p>
          </div>

          <nav aria-label="Explorar">
            <h3 className="mb-4 text-sm font-semibold tracking-widest text-accent uppercase">
              Explorar
            </h3>
            <ul className="space-y-2.5 text-sm">
              {explore.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => scrollToSection(l.id)}
                    className="cursor-pointer text-primary-foreground/70 transition-colors hover:text-accent"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Servicios">
            <h3 className="mb-4 text-sm font-semibold tracking-widest text-accent uppercase">
              Servicios
            </h3>
            <ul className="space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s} className="text-primary-foreground/70">
                  {s}
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-widest text-accent uppercase">
              Contacto
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5 text-primary-foreground/70">
                <Phone className="size-4 shrink-0 text-accent" aria-hidden="true" />
                +34 910 555 123
              </li>
              <li className="flex items-center gap-2.5 text-primary-foreground/70">
                <Mail className="size-4 shrink-0 text-accent" aria-hidden="true" />
                hola@aurea.inmo
              </li>
              <li className="flex items-start gap-2.5 text-primary-foreground/70">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                Calle de Serrano 41, 28001 Madrid
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-primary-foreground/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Áurea Inmobiliaria S.L. Todos los derechos reservados.</p>
          <p className="flex gap-5">
            <span className="cursor-pointer transition-colors hover:text-accent">
              Aviso legal
            </span>
            <span className="cursor-pointer transition-colors hover:text-accent">
              Privacidad
            </span>
            <span className="cursor-pointer transition-colors hover:text-accent">
              Cookies
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}
