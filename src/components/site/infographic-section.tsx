import { useQuery } from "@tanstack/react-query"
import { BlurFade } from "@/components/ui/blur-fade"
import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { fetchSiteContent, fallbackContent } from "@/data/site-content"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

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
    <section className="relative isolate py-24" aria-label="Datos principales">
      <div className="absolute top-1/2 -translate-y-1/2 pointer-events-none w-full">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <BlurFade key={s.label} inView direction="up" delay={i * 0.08}>
                <div className="rounded-2xl border border-white/15 bg-background/60 backdrop-blur-md px-4 py-8 text-center shadow-lg">
                  <dd className="font-display text-4xl font-bold text-accent [text-shadow:0_2px_10px_rgba(11,31,58,0.4)] sm:text-5xl">
                    <NumberTicker value={s.value} className="text-inherit" />
                    {s.suffix}
                  </dd>
                  <dt className="mt-2 text-sm tracking-wide text-muted-foreground uppercase">
                    {s.label}
                  </dt>
                </div>
              </BlurFade>
            ))}
          </dl>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            Nuestro proceso
          </h2>
          <p className="mt-3 text-muted-foreground">
            Trabajamos contigo desde el primer trazo hasta la firma
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {pasos.map((step, index) => (
            <BlurFade key={step.titulo} inView direction="up" delay={index * 0.12}>
              <div className="rounded-2xl border border-white/15 bg-background/60 backdrop-blur-md p-6 shadow-lg">
                <div className="mb-3 inline-flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <span className="text-sm font-bold">{index + 1}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground">{step.titulo}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.descripcion}</p>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>

      <div className="mt-16 text-center">
        <Link to="/propiedades">
          <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
            Ver todas nuestras propiedades
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </section>
  )
}