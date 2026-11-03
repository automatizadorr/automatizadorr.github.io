import { useEffect, useState } from "react"

import { SpotlightCard } from "@/components/bits/spotlight-card"
import { BlurFade } from "@/components/ui/blur-fade"
import { fallbackTips, tipIcons, type Tip } from "@/data/tips"
import { fetchTips } from "@/lib/supabase"

export function TipsSection() {
  const [list, setList] = useState<Tip[]>(fallbackTips)

  useEffect(() => {
    let alive = true
    fetchTips()
      .then((remote) => {
        if (alive && remote.length > 0) setList(remote)
      })
      .catch(() => {
        /* se mantiene el fallback local */
      })
    return () => {
      alive = false
    }
  }, [])

  return (
    <section id="tips" className="scroll-mt-20 px-4 py-24 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-3xl border border-white/40 bg-background/75 px-4 py-14 shadow-2xl backdrop-blur-md sm:px-8 sm:py-16 lg:px-12">
        <BlurFade inView direction="up" className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-accent uppercase">
            Tips inmobiliarios · Chile
          </p>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">
            Lo que conviene saber antes de firmar
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Una guía rápida del mercado chileno, escrita con criterio de
            arquitecta y planificadora urbana. Sin letra pequeña.
          </p>
        </BlurFade>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((tip, i) => {
            const Icon = tipIcons[tip.icon] ?? tipIcons["map-pin"]
            return (
              <BlurFade key={tip.id} inView direction="up" delay={(i % 4) * 0.07}>
                <SpotlightCard className="h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <div className="flex h-full flex-col gap-3 p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex size-11 items-center justify-center rounded-lg bg-accent/10 text-accent">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-primary/5 px-2.5 py-1 text-[0.65rem] font-semibold tracking-wide text-muted-foreground uppercase">
                        {tip.tag}
                      </span>
                    </div>
                    <h3 className="font-display text-lg leading-snug font-semibold">
                      {tip.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {tip.description}
                    </p>
                    <p className="mt-auto border-t border-border/60 pt-3 text-xs leading-relaxed text-foreground/70">
                      <span className="font-semibold text-accent">Clave: </span>
                      {tip.clue}
                    </p>
                  </div>
                </SpotlightCard>
              </BlurFade>
            )
          })}
        </div>
      </div>
    </section>
  )
}
