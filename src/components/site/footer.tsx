import { Mail, MapPin, Phone } from "lucide-react"
import { Link } from "react-router-dom"

const explore = [
  { label: "Propiedades", to: "/propiedades" },
  { label: "Tips", to: "/tips" },
  { label: "Testimonios", to: "/testimonios" },
  { label: "Contacto", to: "/contacto" },
]

const services = [
  "Compra",
  "Venta",
  "Alquiler",
  "Tasación",
  "Asesoría legal",
  "Gestión integral",
]

const tools = [
  { label: "Comparar propiedades", to: "/comparar" },
  { label: "Calculadora hipotecaria", to: "/calcular" },
]

export function Footer() {
  return (
    <footer className="relative z-10 bg-gradient-to-b from-primary/90 via-primary/55 to-transparent text-primary-foreground backdrop-blur-[2px]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 [text-shadow:0_1px_8px_rgba(11,31,58,0.55)]">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-accent">
                <span className="font-display text-lg leading-none font-bold text-accent-foreground">
                  F
                </span>
              </span>
              <span className="leading-none">
                <span className="block font-display text-xl font-bold">
                  Fontecilla
                </span>
                <span className="block text-[0.6rem] font-semibold tracking-[0.28em] text-primary-foreground/60">
                  PROPIEDADES
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
              Arquitectura, urbanismo y propiedades. Arq. Cynthia Fontecilla,
              Planif. Urbana — criterio técnico en cada decisión.
            </p>
            <p className="mt-3 text-xs font-medium tracking-wide text-primary-foreground/50">
              www.Fontecillapropiedades.cl
            </p>
          </div>

          <nav aria-label="Explorar">
            <h3 className="mb-4 text-sm font-semibold tracking-widest text-accent uppercase">
              Explorar
            </h3>
            <ul className="space-y-2.5 text-sm">
              {explore.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-primary-foreground/70 transition-colors hover:text-accent"
                  >
                    {l.label}
                  </Link>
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

          <nav aria-label="Herramientas">
            <h3 className="mb-4 text-sm font-semibold tracking-widest text-accent uppercase">
              Herramientas
            </h3>
            <ul className="space-y-2.5 text-sm">
              {tools.map((t) => (
                <li key={t.label}>
                  <Link
                    to={t.to}
                    className="text-primary-foreground/70 transition-colors hover:text-accent"
                  >
                    {t.label}
                  </Link>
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
                +56 9 5645 3047
              </li>
              <li className="flex items-center gap-2.5 text-primary-foreground/70">
                <Mail className="size-4 shrink-0 text-accent" aria-hidden="true" />
                contacto@Fontecillapropiedades.cl
              </li>
              <li className="flex items-start gap-2.5 text-primary-foreground/70">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                Quinta Normal, Santiago de Chile
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-primary-foreground/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Fontecilla Propiedades · Arq. Cynthia Fontecilla. Todos los derechos reservados.</p>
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
