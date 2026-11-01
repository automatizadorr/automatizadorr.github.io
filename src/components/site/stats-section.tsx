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
    <section className="py-20" aria-label="Cifras">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {stats.map((s, i) => (
            <BlurFade key={s.label} inView direction="up" delay={i * 0.08}>
              <div className="rounded-2xl border border-white/15 bg-primary/40 px-4 py-8 text-center text-primary-foreground backdrop-blur-md">
                <dd className="font-display text-5xl font-bold text-accent [text-shadow:0_2px_20px_rgba(11,31,58,0.6)] sm:text-6xl">
                  <NumberTicker value={s.value} className="text-inherit" />
                  {s.suffix}
                </dd>
                <dt className="mt-2 text-sm tracking-wide text-primary-foreground/80 uppercase">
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
