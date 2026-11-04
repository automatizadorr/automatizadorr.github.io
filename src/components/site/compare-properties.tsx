import { useState } from "react"
import { Link } from "react-router-dom"
import { Bath, BedDouble, Maximize, Heart, Star } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { properties, type Property } from "@/data/properties"

const FAVORITES_KEY = "fontecilla_favorites"

function getFavorites(): string[] {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) ?? "[]")
  } catch {
    return []
  }
}

function formatPrice(p: Property): string {
  if (p.isUf) {
    return `${p.priceNumber.toLocaleString("es-CL")} UF`
  }
  const clp = p.priceNumber * 1000000
  return `$${clp.toLocaleString("es-CL")}`
}

function pricePerM2(p: Property): number {
  return p.priceNumber / p.m2
}

export function ComparePropertiesPage() {
  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    const favs = getFavorites()
    return favs.slice(0, 3)
  })

  const available = properties.filter((p) => !selectedIds.includes(p.id))

  const toggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((s) => s !== id))
    } else if (selectedIds.length < 3) {
      setSelectedIds([...selectedIds, id])
    }
  }

  const removeAll = () => setSelectedIds([])

  if (selectedIds.length === 0) {
    return (
      <section className="scroll-mt-20 px-4 py-20 text-center">
        <h1 className="mb-4 font-display text-3xl font-bold">Comparar propiedades</h1>
        <p className="mb-6 text-muted-foreground">
          Selecciona hasta 3 favoritos para comparar precios, m² y otros datos.
        </p>

        <div className="mb-8 max-w-md">
          <Select onValueChange={toggleSelect}>
            <SelectTrigger>
              <SelectValue placeholder="Agregar propiedad a comparar" />
            </SelectTrigger>
            <SelectContent>
              {available.map((p) => (
                <SelectItem key={p.id} value={p.id}>
                  <span className="flex flex-col">
                    <span className="font-medium">{p.title}</span>
                    <span className="text-xs text-muted-foreground">
                      {p.zone} · {formatPrice(p)}
                    </span>
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button asChild>
          <Link to="/propiedades">Volver a propiedades</Link>
        </Button>
      </section>
    )
  }

  const selected = properties.filter((p) => selectedIds.includes(p.id))

  return (
    <section className="scroll-mt-20 px-4 py-10 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl rounded-3xl border border-border/60 bg-card p-4 shadow-xl sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold">Comparar {selected.length} propiedad(es)</h2>
          <Button variant="ghost" size="sm" onClick={removeAll}>
            Limpiar
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px] table-fixed">
            <thead>
              <tr className="border-b border-border/60">
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Propiedad
                </th>
                {selected.map((p, idx) => (
                  <th key={p.id} className="px-4 py-3 text-center">
                    <Badge
                      variant={p.featured ? "default" : "secondary"}
                      className="font-semibold"
                    >
                      {p.title}
                    </Badge>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              <tr>
                <td className="px-4 py-3 font-medium text-muted-foreground">Precio</td>
                {selected.map((p) => (
                  <td key={p.id} className="px-4 py-3 text-right font-semibold">
                    {formatPrice(p)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-muted-foreground">Precio/m²</td>
                {selected.map((p) => (
                  <td key={p.id} className="px-4 py-3 text-right font-semibold text-accent">
                    {pricePerM2(p).toFixed(1)} {p.isUf ? "UF" : "CLP"}/m²
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-muted-foreground">Dormitorios</td>
                {selected.map((p) => (
                  <td key={p.id} className="px-4 py-3 text-center">
                    {p.bedrooms}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-muted-foreground">Baños</td>
                {selected.map((p) => (
                  <td key={p.id} className="px-4 py-3 text-center">
                    {p.bathrooms}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-muted-foreground">m²</td>
                {selected.map((p) => (
                  <td key={p.id} className="px-4 py-3 text-center">
                    {p.m2}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-muted-foreground">Precio/m² relativo</td>
                {selected.map((p, idx) => {
                  const base = pricePerM2(selected[0])
                  const diff = ((pricePerM2(p) - base) / base) * 100
                  return (
                    <td key={p.id} className="px-4 py-3 text-center">
                      <span className={idx === 0 ? "font-semibold text-accent" : ""}>
                        {diff > 0 ? "+" : ""
}{diff.toFixed(1)}%
                      </span>
                    </td>
                  )
                })}
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {available.length > 0 && (
            <Select onValueChange={toggleSelect}>
              <SelectTrigger>
                <SelectValue placeholder="Agregar otra propiedad" />
              </SelectTrigger>
              <SelectContent>
                {available.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    <span className="flex flex-col">
                      <span className="font-medium">{p.title}</span>
                      <span className="text-xs text-muted-foreground">
                        {p.zone} · {formatPrice(p)}
                      </span>
                    </span>
                  </SelectItem>
                ))}
                {available.length === 0 && <span className="text-sm text-muted-foreground">No hay más propiedades</span>}
              </SelectContent>
            </Select>
          )}
          <Button asChild className="sm:col-start-2">
            <Link to="/propiedades">Ver todas</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}