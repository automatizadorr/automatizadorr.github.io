import { useEffect, useState } from "react"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { fetchSiteContent, type StatItem, type ProcessStep, type Zone, fallbackContent } from "@/data/site-content"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"

const FUNCTIONS_URL = "https://xvjeqaundtdunslmempr.supabase.co/functions/v1/content-update"

export function ContentPage() {
  const queryClient = useQueryClient()
  const { data: content, isLoading } = useQuery({
    queryKey: ["site-content"],
    queryFn: fetchSiteContent,
    staleTime: 1000 * 60,
  })

  const stats = content?.stats?.items ?? fallbackContent.stats.items
  const pasos = content?.pasos ?? fallbackContent.pasos
  const zonasArray = content?.zonas
  const zonas = Array.isArray(zonasArray) ? zonasArray : fallbackContent.zonas

  const [localStats, setLocalStats] = useState<StatItem[]>(stats)
  const [localPasos, setLocalPasos] = useState<ProcessStep[]>(pasos)
  const [localZonas, setLocalZonas] = useState<Zone[]>(zonas)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setLocalStats(stats)
    setLocalPasos(pasos)
    setLocalZonas(zonas)
  }, [stats, pasos, zonas])

  const saveSection = async (key: string, data: object) => {
    setSaving(true)
    try {
      const res = await fetch(FUNCTIONS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, data }),
      })
      if (!res.ok) throw new Error("Error al actualizar")
      await res.json()
      queryClient.invalidateQueries({ queryKey: ["site-content"] })
      toast.success("Contenido actualizado")
    } catch {
      toast.error("Error al actualizar")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8 p-6">
      <h1 className="font-display text-3xl font-bold">Contenido del sitio</h1>

      {isLoading ? (
        <p>Cargando...</p>
      ) : (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Estadísticas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {localStats.map((s, i) => (
                  <div key={i} className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <Input
                      type="number"
                      value={s.value}
                      onChange={(e) => {
                        const v = [...localStats]
                        v[i] = { ...s, value: Number(e.target.value) }
                        setLocalStats(v)
                      }}
                    />
                    <Input
                      value={s.suffix}
                      onChange={(e) => {
                        const v = [...localStats]
                        v[i] = { ...s, suffix: e.target.value }
                        setLocalStats(v)
                      }}
                    />
                    <Input
                      value={s.label}
                      onChange={(e) => {
                        const v = [...localStats]
                        v[i] = { ...s, label: e.target.value }
                        setLocalStats(v)
                      }}
                    />
                  </div>
                ))}
              </div>
              <Button className="mt-4" disabled={saving} onClick={() => saveSection("stats", { items: localStats })}>
                Guardar estadísticas
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Proceso</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {localPasos.map((p, i) => (
                  <div key={i} className="space-y-2">
                    <Input
                      value={p.titulo}
                      onChange={(e) => {
                        const v = [...localPasos]
                        v[i] = { ...p, titulo: e.target.value }
                        setLocalPasos(v)
                      }}
                      placeholder="Título"
                    />
                    <Textarea
                      value={p.descripcion}
                      onChange={(e) => {
                        const v = [...localPasos]
                        v[i] = { ...p, descripcion: e.target.value }
                        setLocalPasos(v)
                      }}
                      placeholder="Descripción"
                      rows={2}
                    />
                  </div>
                ))}
              </div>
              <Button className="mt-4" disabled={saving} onClick={() => saveSection("proceso", { pasos: localPasos })}>
                Guardar proceso
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Zonas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {localZonas.map((z, i) => (
                  <div key={i} className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <Input
                      value={z.nombre}
                      onChange={(e) => {
                        const v = [...localZonas]
                        v[i] = { ...z, nombre: e.target.value }
                        setLocalZonas(v)
                      }}
                      placeholder="Nombre de zona"
                    />
                    <Input
                      type="number"
                      value={z.propiedades}
                      onChange={(e) => {
                        const v = [...localZonas]
                        v[i] = { ...z, propiedades: Number(e.target.value) }
                        setLocalZonas(v)
                      }}
                      placeholder="Propiedades"
                    />
                  </div>
                ))}
              </div>
              <Button className="mt-4" disabled={saving} onClick={() => saveSection("zonas", { zonas: localZonas })}>
                Guardar zonas
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}