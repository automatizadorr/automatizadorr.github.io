import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Building2, TrendingUp, Users } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { fetchAllProperties, fetchLeads, type LeadRow, type PropertyRow } from "@/lib/db"

export default function DashboardPage() {
  const [properties, setProperties] = useState<PropertyRow[]>([])
  const [leads, setLeads] = useState<LeadRow[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    Promise.all([fetchAllProperties(), fetchLeads()])
      .then(([p, l]) => {
        setProperties(p)
        setLeads(l)
      })
      .catch((e) => setError(e.message))
  }, [])

  const publicadas = properties.filter((p) => p.status === "publicada").length
  const nuevos = leads.filter((l) => l.status === "nuevo").length
  const semana = leads.filter((l) => Date.now() - new Date(l.created_at).getTime() < 7 * 864e5).length

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">Resumen del estado de Fontecilla Propiedades.</p>
      </div>

      {error && (
        <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground">Propiedades publicadas</CardTitle>
            <Building2 className="size-4 text-accent" aria-hidden="true" />
          </CardHeader>
          <CardContent className="font-display text-4xl font-bold">{publicadas}</CardContent>
        </Card>
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground">Leads nuevos</CardTitle>
            <Users className="size-4 text-accent" aria-hidden="true" />
          </CardHeader>
          <CardContent className="font-display text-4xl font-bold">{nuevos}</CardContent>
        </Card>
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground">Leads últimos 7 días</CardTitle>
            <TrendingUp className="size-4 text-accent" aria-hidden="true" />
          </CardHeader>
          <CardContent className="font-display text-4xl font-bold">{semana}</CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Últimos leads</CardTitle>
        </CardHeader>
        <CardContent>
          {leads.length === 0 ? (
            <p className="text-sm text-muted-foreground">Todavía no hay leads. El formulario del sitio los traerá aquí automáticamente.</p>
          ) : (
            <ul className="divide-y">
              {leads.slice(0, 5).map((l) => (
                <li key={l.id} className="flex items-center justify-between gap-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{l.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{l.email ?? l.phone ?? "sin contacto"}</p>
                  </div>
                  <Badge variant={l.status === "nuevo" ? "default" : "secondary"}>{l.status}</Badge>
                </li>
              ))}
            </ul>
          )}
          <Link to="/intranet/leads" className="mt-4 inline-block text-sm font-semibold text-accent hover:underline">
            Ver todos los leads →
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
