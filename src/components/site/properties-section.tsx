import { useEffect, useState } from "react"
import { Bath, BedDouble, Heart, Maximize } from "lucide-react"
import { Link } from "react-router-dom"

import { BlurFade } from "@/components/ui/blur-fade"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { properties as fallbackProperties, type Property, zonas } from "@/data/properties"
import { fetchPublicProperties } from "@/lib/db"

const FAVORITES_KEY = "fontecilla_favorites"

function getFavorites(): string[] {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) ?? "[]")
  } catch {
    return []
  }
}

function toggleFavorite(id: string) {
  const favs = getFavorites()
  const newFavs = favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id]
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavs))
  window.dispatchEvent(new CustomEvent("favorites-updated"))
}

function PropertyCard({ property, isFav, onToggle }: { property: Property; isFav: boolean; onToggle: () => void }) {
  return (
    <Card className="group relative flex flex-col gap-0 overflow-hidden border-border/60 py-0 transition-all duration-500 hover:-translate-y-2 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/15">
      <Link to={`/propiedades/${property.slug}`} className="relative aspect-[4/3] overflow-hidden">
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
      </Link>
      <CardContent className="flex flex-col gap-2 p-4">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-lg leading-snug font-semibold">
            <Link to={`/propiedades/${property.slug}`}>{property.title}</Link>
          </h3>
          <button
            onClick={onToggle}
            className="rounded-full p-1.5 transition-colors hover:bg-accent hover:text-accent-foreground"
            aria-label={isFav ? "Quitar de favoritos" : "Agregar a favoritos"}
          >
            <Heart className={`size-5 ${isFav ? "fill-current" : ""}`} />
          </button>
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
  const [favorites, setFavorites] = useState<string[]>(getFavorites())
  const [filters, setFilters] = useState({
    zone: "todos" as string,
    operation: "todos" as string,
  })

  useEffect(() => {
    let alive = true
    fetchPublicProperties()
      .then((rows) => {
        if (!alive || rows.length === 0) {
          return
        }
        const normalized = rows.map((r) => {
          const isUf = (r.price ?? "").toUpperCase().includes("UF")
          let numVal = 0
          if (isUf) {
            numVal = parseFloat((r.price?.split(" ")[0] ?? "0").replace(/[,.]/g, ""))
          } else {
            const clpMatch = (r.price ?? "").match(/\$?\s*([\d.]+)/)
            if (clpMatch) numVal = parseFloat(clpMatch[1].replace(/[,.]/g, "")) / 1000000
          }
          const slug =
            r.slug ||
            (r.title ?? "propiedad")
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-+|-+$/g, "")
          return {
            slug,
            id: r.id,
            title: r.title ?? "",
            zone: r.zone ?? "",
            operation: r.operation ?? "Compra",
            price: r.price ?? "",
            priceNumber: numVal,
            isUf,
            m2: r.m2 ?? 0,
            bedrooms: r.bedrooms ?? 0,
            bathrooms: r.bathrooms ?? 0,
            image: r.image ?? "",
            tag: r.tag ?? undefined,
          }
        })
        setList(normalized)
      })
      .catch(() => {
        // En caso de error, usar fallbackProperties
      })
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    const handleUpdate = () => setFavorites(getFavorites())
    window.addEventListener("favorites-updated", handleUpdate)
    return () => window.removeEventListener("favorites-updated", handleUpdate)
  }, [])

  const filtered = list.filter((p) => {
    const matchesZone = filters.zone === "todos" || p.zone === filters.zone
    const matchesOp =
      filters.operation === "todos" || p.operation === filters.operation
    return matchesZone && matchesOp
  })

  const clearFilters = () => {
    setFilters({ zone: "todos", operation: "todos" })
  }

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
            Una curaduría breve y exigente. Cada vivienda la conocemos en persona antes de recomendártela.
          </p>
        </BlurFade>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <Select
            value={filters.zone}
            onValueChange={(v) => setFilters((f) => ({ ...f, zone: v }))}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Comuna" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todas las comunas</SelectItem>
              {zonas.map((z) => (
                <SelectItem key={z} value={z}>
                  {z}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={filters.operation}
            onValueChange={(v) => setFilters((f) => ({ ...f, operation: v }))}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Operación" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todas</SelectItem>
              <SelectItem value="Compra">Compra</SelectItem>
              <SelectItem value="Arriendo">Arriendo</SelectItem>
            </SelectContent>
          </Select>

          {filters.zone !== "todos" || filters.operation !== "todos" ? (
            <Button variant="ghost" size="sm" onClick={clearFilters} className="mt-5">
              Limpiar filtros
            </Button>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.length === 0 ? (
            <p className="col-span-4 text-center text-muted-foreground">
              No hay propiedades que coincidan con los filtros.
            </p>
          ) : (
            filtered.map((p, i) => (
              <BlurFade key={p.id} inView direction="up" delay={(i % 4) * 0.08}>
                <PropertyCard
                  property={p}
                  isFav={favorites.includes(p.id)}
                  onToggle={() => toggleFavorite(p.id)}
                />
              </BlurFade>
            ))
          )}
        </div>
      </div>
    </section>
  )
}