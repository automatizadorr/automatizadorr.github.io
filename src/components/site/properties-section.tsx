import { useEffect, useState } from "react"
import { Bath, BedDouble, Maximize } from "lucide-react"

import { BlurFade } from "@/components/ui/blur-fade"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { properties as fallbackProperties, type Property } from "@/data/properties"
import { fetchPublicProperties } from "@/lib/db"

function PropertyCard({ property }: { property: Property }) {
  return (
    <Card className="group gap-0 overflow-hidden border-border/60 py-0 transition-all duration-500 hover:-translate-y-2 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/15">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.image}
          alt={`Foto de ${property.title} en ${property.zone}`}
          width={1200}
          height={900}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
          aria-hidden="true"
        />
        {property.tag && (
          <Badge className="absolute top-3 left-3 bg-accent font-semibold text-accent-foreground shadow-md">
            {property.tag}
          </Badge>
        )}
        <Badge
          variant="secondary"
          className="absolute top-3 right-3 bg-primary/85 font-medium text-primary-foreground backdrop-blur"
        >
          {property.operation}
        </Badge>
      </div>
      <CardContent className="flex flex-col gap-2 p-4">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-lg leading-snug font-semibold">
            {property.title}
          </h3>
        </div>
        <p className="text-sm text-muted-foreground">{property.zone}</p>
        <p className="font-display text-xl font-bold text-primary transition-colors duration-300 group-hover:text-accent">
          {property.price}
        </p>
        <div className="mt-1 flex items-center gap-4 border-t border-border/70 pt-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Maximize className="size-4 text-accent" aria-hidden="true" />
            {property.m2} m²
          </span>
          <span className="flex items-center gap-1.5">
            <BedDouble className="size-4 text-accent" aria-hidden="true" />
            {property.bedrooms}
          </span>
          <span className="flex items-center gap-1.5">
            <Bath className="size-4 text-accent" aria-hidden="true" />
            {property.bathrooms}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

export function PropertiesSection() {
  const [list, setList] = useState<Property[]>(fallbackProperties)

  useEffect(() => {
    let alive = true
    fetchPublicProperties().then((rows) => {
      if (!alive || rows.length === 0) return
      setList(
        rows.map((r) => ({
          id: r.id,
          title: r.title,
          zone: r.zone,
          operation: r.operation,
          price: r.price,
          m2: r.m2,
          bedrooms: r.bedrooms,
          bathrooms: r.bathrooms,
          image: r.image ?? fallbackProperties[0].image,
          tag: r.tag ?? undefined,
        })),
      )
    })
    return () => {
      alive = false
    }
  }, [])

  return (
    <section id="propiedades" className="scroll-mt-20 px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl rounded-3xl border border-border/60 bg-card px-4 py-10 shadow-xl sm:px-8 sm:py-14 lg:px-12">
        <BlurFade inView direction="up" className="mb-8 max-w-2xl sm:mb-12">
          <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-accent uppercase">
            Selección actual
          </p>
          <h2 className="font-display text-3xl font-bold sm:text-4xl lg:text-5xl">
            Propiedades destacadas
          </h2>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            Una curaduría breve y exigente. Cada vivienda la conocemos en
            persona antes de recomendártela.
          </p>
        </BlurFade>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p, i) => (
            <BlurFade key={p.id} inView direction="up" delay={(i % 4) * 0.08}>
              <PropertyCard property={p} />
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  )
}
