import { ChevronDown, Search } from "lucide-react"
import { useNavigate } from "react-router-dom"

import { BlurText } from "@/components/bits/blur-text"
import { SplitText } from "@/components/bits/split-text"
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

export function Hero() {
  const navigate = useNavigate()

  const goToProperties = () => navigate("/propiedades")

  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-center overflow-hidden text-primary-foreground"
    >
      <div
        className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/40 to-primary/10"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-accent uppercase backdrop-blur-sm">
            Arquitectura · Urbanismo · Propiedades
          </span>

          <h1 className="font-display text-4xl leading-[1.05] font-bold [text-shadow:0_2px_32px_rgba(11,31,58,0.65)] sm:text-5xl lg:text-7xl">
            <SplitText text="Hogares que" delay={0.1} />
            <br />
            <span className="text-accent">
              <SplitText text="cuentan historias." delay={0.5} />
            </span>
          </h1>

          <div className="mt-6 max-w-xl text-base text-primary-foreground/85 [text-shadow:0_1px_16px_rgba(11,31,58,0.7)] sm:text-lg lg:text-xl">
            <BlurText
              text="Compra, venta y alquiler de propiedades excepcionales. Acompañamiento cercano y criterio experto en cada decisión."
              delay={0.9}
            />
          </div>

          <Card className="mt-8 border-white/10 bg-card/95 p-4 shadow-2xl backdrop-blur sm:mt-10 sm:p-5">
            <form
              className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end"
              onSubmit={(e) => {
                e.preventDefault()
                goToProperties()
              }}
            >
              <div className="flex-1">
                <label
                  htmlFor="zona"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-muted-foreground uppercase"
                >
                  Zona
                </label>
                <Select defaultValue="quinta-normal">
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
                <Select defaultValue="departamento">
                  <SelectTrigger id="tipo" className="w-full bg-background">
                    <SelectValue placeholder="Tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="departamento">Departamento</SelectItem>
                    <SelectItem value="casa">Casa</SelectItem>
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
                <Select defaultValue="12000uf">
                  <SelectTrigger id="precio" className="w-full bg-background">
                    <SelectValue placeholder="Precio" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="6000uf">6.000 UF</SelectItem>
                    <SelectItem value="9000uf">9.000 UF</SelectItem>
                    <SelectItem value="12000uf">12.000 UF</SelectItem>
                    <SelectItem value="18000uf">18.000 UF+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="submit"
                className="h-10 w-full bg-accent px-6 font-semibold text-accent-foreground hover:bg-accent/90 lg:w-auto"
              >
                <Search className="size-4" aria-hidden="true" />
                Buscar
              </Button>
            </form>
          </Card>
        </div>
      </div>

      <button
        onClick={goToProperties}
        aria-label="Ver propiedades"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 cursor-pointer rounded-full p-2 text-primary-foreground/70 transition-colors hover:text-accent"
      >
        <ChevronDown className="size-6 animate-float-slow" aria-hidden="true" />
      </button>
    </section>
  )
}
