import { BlurFade } from "@/components/ui/blur-fade"
import { NumberTicker } from "@/components/ui/number-ticker"

const stats = [
  { value: 850, suffix: "+", label: "Propiedades vendidas" },
  { value: 1200, suffix: "+", label: "Clientes acompañados" },
  { value: 15, suffix: "", label: "Años de experiencia" },
  { value: 98, suffix: "%", label: "Satisfacción de clientes" },
]

export function StatsSection() {
  return (
    <section className="bg-primary py-20 text-primary-foreground" aria-label="Cifras">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 gap-10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <BlurFade key={s.label} inView direction="up" delay={i * 0.08}>
              <div className="text-center">
                <dd className="font-display text-5xl font-bold text-accent sm:text-6xl">
                  <NumberTicker value={s.value} className="text-inherit" />
                  {s.suffix}
                </dd>
                <dt className="mt-2 text-sm tracking-wide text-primary-foreground/70 uppercase">
                  {s.label}
                </dt>
              </div>
            </BlurFade>
          ))}
        </dl>
      </div>
    </section>
  )
}
