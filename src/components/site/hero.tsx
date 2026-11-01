import { Suspense, lazy, useEffect, useState } from "react"
import { useReducedMotion } from "motion/react"
import { ChevronDown, Search } from "lucide-react"

import { Aurora } from "@/components/bits/aurora"
import { BlurText } from "@/components/bits/blur-text"
import { SplitText } from "@/components/bits/split-text"
import { scrollToSection } from "@/components/providers/smooth-scroll"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { zonas } from "@/data/properties"

const HeroScene = lazy(() => import("@/components/site/hero-scene"))

function useEnable3D() {
  const reduce = useReducedMotion()
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)")
    const update = () => setEnabled(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  return enabled && !reduce
}

export function Hero() {
  const enable3D = useEnable3D()

  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-primary text-primary-foreground"
    >
      <Aurora />
      {enable3D && (
        <div className="absolute inset-0" aria-hidden="true">
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </div>
      )}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-accent uppercase">
            Inmobiliaria boutique · Madrid
          </span>

          <h1 className="font-display text-5xl leading-[1.05] font-bold sm:text-6xl lg:text-7xl">
            <SplitText text="Hogares que" delay={0.1} />
            <br />
            <span className="text-accent">
              <SplitText text="cuentan historias." delay={0.5} />
            </span>
          </h1>

          <div className="mt-6 max-w-xl text-lg text-primary-foreground/80 sm:text-xl">
            <BlurText
              text="Compra, venta y alquiler de propiedades excepcionales. Acompañamiento cercano y criterio experto en cada decisión."
              delay={0.9}
            />
          </div>

          <Card className="mt-10 border-white/10 bg-card/95 p-4 shadow-2xl backdrop-blur sm:p-5">
            <form
              className="flex flex-col gap-3 lg:flex-row lg:items-end"
              onSubmit={(e) => {
                e.preventDefault()
                scrollToSection("propiedades")
              }}
            >
              <div className="flex-1">
                <label
                  htmlFor="zona"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-muted-foreground uppercase"
                >
                  Zona
                </label>
                <Select defaultValue="salamanca">
                  <SelectTrigger id="zona" className="w-full bg-background">
                    <SelectValue placeholder="Zona" />
                  </SelectTrigger>
                  <SelectContent>
                    {zonas.map((z) => (
                      <SelectItem key={z} value={z.toLowerCase().replace(/\s+/g, "-")}>
                        {z}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex-1">
                <label
                  htmlFor="tipo"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-muted-foreground uppercase"
                >
                  Tipo
                </label>
                <Select defaultValue="piso">
                  <SelectTrigger id="tipo" className="w-full bg-background">
                    <SelectValue placeholder="Tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="piso">Piso</SelectItem>
                    <SelectItem value="chalet">Chalet</SelectItem>
                    <SelectItem value="atico">Ático</SelectItem>
                    <SelectItem value="duplex">Dúplex</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex-1">
                <label
                  htmlFor="precio"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-muted-foreground uppercase"
                >
                  Precio máx.
                </label>
                <Select defaultValue="800k">
                  <SelectTrigger id="precio" className="w-full bg-background">
                    <SelectValue placeholder="Precio" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="400k">400.000 €</SelectItem>
                    <SelectItem value="600k">600.000 €</SelectItem>
                    <SelectItem value="800k">800.000 €</SelectItem>
                    <SelectItem value="1m">1.000.000 €+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="submit"
                className="h-10 bg-accent px-6 font-semibold text-accent-foreground hover:bg-accent/90 lg:mb-px"
              >
                <Search className="size-4" aria-hidden="true" />
                Buscar
              </Button>
            </form>
          </Card>
        </div>
      </div>

      <button
        onClick={() => scrollToSection("propiedades")}
        aria-label="Bajar a propiedades"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 cursor-pointer rounded-full p-2 text-primary-foreground/70 transition-colors hover:text-accent"
      >
        <ChevronDown className="size-6 animate-float-slow" aria-hidden="true" />
      </button>
    </section>
  )
}
