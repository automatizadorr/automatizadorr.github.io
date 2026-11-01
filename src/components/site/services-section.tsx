import {
  Calculator,
  ClipboardList,
  DoorOpen,
  KeyRound,
  Scale,
  Tag,
  type LucideIcon,
} from "lucide-react"

import { SpotlightCard } from "@/components/bits/spotlight-card"
import { BlurFade } from "@/components/ui/blur-fade"

interface Service {
  icon: LucideIcon
  title: string
  description: string
  span?: string
}

const services: Service[] = [
  {
    icon: KeyRound,
    title: "Compra",
    description:
      "Acceso anticipado a cartera off-market y acompañamiento integral hasta la entrega de llaves.",
    span: "md:col-span-2",
  },
  {
    icon: Tag,
    title: "Venta",
    description:
      "Tasación honesta, reportaje profesional y estrategia de lanzamiento para vender al mejor precio.",
  },
  {
    icon: DoorOpen,
    title: "Alquiler",
    description:
      "Inquilinos verificados, contratos claros y gestión de incidencias sin fricción.",
  },
  {
    icon: Calculator,
    title: "Tasación",
    description:
      "Valoración de mercado en 48 horas respaldada por datos reales de la zona.",
  },
  {
    icon: Scale,
    title: "Asesoría legal",
    description:
      "Notarías, cargas, hipotecas y fiscalidad revisadas por nuestro equipo jurídico.",
    span: "md:col-span-2",
  },
  {
    icon: ClipboardList,
    title: "Gestión integral",
    description:
      "Reformas, suministros, seguros y comunidad: nos ocupamos de todo lo que sigue a la firma.",
  },
]

export function ServicesSection() {
  return (
    <section id="servicios" className="scroll-mt-20 px-4 py-24 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-3xl border border-white/40 bg-background/90 px-4 py-14 shadow-2xl backdrop-blur-md sm:px-8 sm:py-16 lg:px-12">
        <BlurFade inView direction="up" className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-accent uppercase">
            Lo que hacemos
          </p>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">
            Un servicio para cada etapa
          </h2>
        </BlurFade>

        <div className="grid auto-rows-[minmax(11rem,auto)] grid-cols-1 gap-4 md:grid-cols-3">
          {services.map((s, i) => (
            <BlurFade
              key={s.title}
              inView
              direction="up"
              delay={i * 0.06}
              className={s.span}
            >
              <SpotlightCard className="h-full transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                <div className="flex h-full flex-col gap-3 p-6">
                  <span className="flex size-11 items-center justify-center rounded-lg bg-primary/5 text-accent">
                    <s.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl font-semibold">
                    {s.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                </div>
              </SpotlightCard>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  )
}
