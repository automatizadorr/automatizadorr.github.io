import { useQuery } from "@tanstack/react-query"
import { ArrowRight, MessageCircle } from "lucide-react"
import { Link } from "react-router-dom"

import { BlurFade } from "@/components/ui/blur-fade"
import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { fetchSiteContent, fallbackContent } from "@/data/site-content"

export function InfographicSection() {
  const { data: content } = useQuery({
    queryKey: ["site-content"],
    queryFn: fetchSiteContent,
    staleTime: 1000 * 60 * 5,
    placeholderData: fallbackContent,
  })

  const stats = content?.stats?.items ?? fallbackContent.stats.items
  const pasos = content?.pasos ?? fallbackContent.pasos

  return (
    <section className="relative isolate px-4 py-16 sm:px-6 sm:py-24 lg:px-8" aria-label="Datos principales">
      <div className="mx-auto max-w-7xl">
        <dl className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {stats.map((s, i) => (
            <BlurFade key={s.label} inView direction="up" delay={i * 0.08}>
              <div className="rounded-2xl border border-white/20 bg-primary/45 px-3 py-6 text-center shadow-lg backdrop-blur-xl sm:px-4 sm:py-8">
                <dd className="font-display text-3xl font-bold text-accent [text-shadow:0_2px_14px_rgba(0,0,0,0.45)] sm:text-5xl">
                  <NumberTicker value={s.value} className="text-inherit" />
                  {s.suffix}
                </dd>
                <dt className="mt-2 text-[0.7rem] tracking-wide text-white/85 uppercase [text-shadow:0_1px_8px_rgba(0,0,0,0.5)] sm:text-sm">
                  {s.label}
                </dt>
              </div>
            </BlurFade>
          ))}
        </dl>

        <div className="mt-16 mb-10 text-center sm:mt-24 sm:mb-12">
          <h2 className="font-display text-3xl font-bold text-white [text-shadow:0_2px_16px_rgba(11,31,58,0.8)] sm:text-4xl">
            Nuestro proceso
          </h2>
          <p className="mt-3 text-sm text-white/85 [text-shadow:0_1px_10px_rgba(11,31,58,0.8)] sm:text-base">
            Trabajamos contigo desde el primer trazo hasta la firma
          </p>
        </div>

        <div className="grid gap-4 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {pasos.map((step, index) => (
            <BlurFade key={step.titulo} inView direction="up" delay={index * 0.12}>
              <div className="h-full rounded-2xl border border-white/20 bg-primary/45 p-5 shadow-lg backdrop-blur-xl sm:p-6">
                <div className="mb-3 inline-flex size-10 items-center justify-center rounded-full border border-accent/40 bg-accent/20 text-accent">
                  <span className="text-sm font-bold">{index + 1}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-white [text-shadow:0_1px_10px_rgba(11,31,58,0.8)]">
                  {step.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/85 [text-shadow:0_1px_8px_rgba(11,31,58,0.7)]">
                  {step.descripcion}
                </p>
              </div>
            </BlurFade>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-center gap-3 sm:mt-16 sm:flex-row sm:gap-4">
          <Button
            asChild
            size="lg"
            className="w-full bg-accent font-semibold text-accent-foreground shadow-xl hover:bg-accent/90 sm:w-auto"
          >
            <Link to="/propiedades">
              Ver propiedades
              <ArrowRight className="ml-2 size-4" aria-hidden="true" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="w-full border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white sm:w-auto"
          >
            <Link to="/contacto">
              <MessageCircle className="mr-2 size-4" aria-hidden="true" />
              Agenda una visita
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
