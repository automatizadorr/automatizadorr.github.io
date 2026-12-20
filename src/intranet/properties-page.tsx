import { useEffect, useState, type FormEvent } from "react"
import { Loader2, Pencil, Plus, Star, Trash2 } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  createProperty,
  deleteProperty,
  fetchAllProperties,
  updateProperty,
  type PropertyRow,
  type PropertyStatus,
} from "@/lib/db"

const ZONAS = [
  "Quinta Normal",
  "Santiago Centro",
  "Providencia",
  "Ñuñoa",
  "Las Condes",
  "La Florida",
  "Maipú",
  "La Reina",
  "Quilicura",
]

const STATUS_LABEL: Record<PropertyStatus, string> = {
  publicada: "Publicada",
  borrador: "Borrador",
  cerrada: "Cerrada",
}

interface FormState {
  title: string
  zone: string
  operation: "Compra" | "Arriendo"
  price: string
  m2: string
  bedrooms: string
  bathrooms: string
  image: string
  tag: string
  status: PropertyStatus
  featured: boolean
  sort_order: string
}

const EMPTY: FormState = {
  title: "",
  zone: ZONAS[0],
  operation: "Compra",
  price: "",
  m2: "60",
  bedrooms: "2",
  bathrooms: "1",
  image: "",
  tag: "",
  status: "publicada",
  featured: false,
  sort_order: "99",
}

function toForm(p: PropertyRow): FormState {
  return {
    title: p.title,
    zone: p.zone,
    operation: p.operation,
    price: p.price,
    m2: String(p.m2),
    bedrooms: String(p.bedrooms),
    bathrooms: String(p.bathrooms),
    image: p.image ?? "",
    tag: p.tag ?? "",
    status: p.status,
    featured: p.featured,
    sort_order: String(p.sort_order),
  }
}

const inputCls =
  "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

export default function PropertiesPage() {
  const [list, setList] = useState<PropertyRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [editing, setEditing] = useState<PropertyRow | null>(null)
  const [creating, setCreating] = useState(false)
  const [form, setForm] = useState<FormState>(EMPTY)
  const [busy, setBusy] = useState(false)

  async function refresh() {
    setLoading(true)
    try {
      setList(await fetchAllProperties())
      setError(null)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error cargando propiedades")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
  }, [])

  function openCreate() {
    setForm(EMPTY)
    setCreating(true)
  }

  function openEdit(p: PropertyRow) {
    setForm(toForm(p))
    setEditing(p)
  }

  function closeDialog() {
    setCreating(false)
    setEditing(null)
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    const payload = {
      title: form.title.trim(),
      zone: form.zone,
      operation: form.operation,
      price: form.price.trim(),
      m2: Number(form.m2) || 0,
      bedrooms: Number(form.bedrooms) || 0,
      bathrooms: Number(form.bathrooms) || 0,
      image: form.image.trim() || null,
      tag: form.tag.trim() || null,
      status: form.status,
      featured: form.featured,
      sort_order: Number(form.sort_order) || 99,
    }
    try {
      if (editing) await updateProperty(editing.id, payload)
      else await createProperty(payload)
      closeDialog()
      await refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error guardando")
    } finally {
      setBusy(false)
    }
  }

  async function toggleStatus(p: PropertyRow) {
    const next: PropertyStatus = p.status === "publicada" ? "borrador" : "publicada"
    await updateProperty(p.id, { status: next })
    refresh()
  }

  async function toggleFeatured(p: PropertyRow) {
    await updateProperty(p.id, { featured: !p.featured })
    refresh()
  }

  async function handleDelete(p: PropertyRow) {
    if (!window.confirm(`¿Eliminar "${p.title}"? Esta acción no se puede deshacer.`)) return
    await deleteProperty(p.id)
    refresh()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Propiedades</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Las publicadas aparecen automáticamente en el sitio web.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="size-4" aria-hidden="true" />
          Nueva
        </Button>
      </div>

      {error && (
        <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </p>
      )}

      <div className="overflow-x-auto rounded-2xl border bg-background shadow-sm">
        <table className="w-full text-sm">
          <thead className="border-b bg-muted/50 text-left text-xs tracking-wide text-muted-foreground uppercase">
            <tr>
              <th className="px-4 py-3">Propiedad</th>
              <th className="px-4 py-3">Operación</th>
              <th className="px-4 py-3">Precio</th>
              <th className="px-4 py-3">Estado</th>
              <th className="px-4 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {loading ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-muted-foreground">
                  <Loader2 className="mx-auto size-5 animate-spin" aria-hidden="true" />
                </td>
              </tr>
            ) : list.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-muted-foreground">
                  Sin propiedades todavía.
                </td>
              </tr>
            ) : (
              list.map((p) => (
                <tr key={p.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {p.featured && <Star className="size-4 fill-accent text-accent" aria-label="Destacada" />}
                      <div>
                        <p className="font-semibold">{p.title}</p>
                        <p className="text-xs text-muted-foreground">{p.zone} · {p.m2} m² · {p.bedrooms} dorm · {p.bathrooms} baños</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">{p.operation}</td>
                  <td className="px-4 py-3 font-semibold">{p.price}</td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleStatus(p)}
                      className="cursor-pointer"
                      title="Cambiar estado"
                    >
                      <Badge variant={p.status === "publicada" ? "default" : "secondary"}>
                        {STATUS_LABEL[p.status]}
                      </Badge>
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" title={p.featured ? "Quitar destacada" : "Destacar"} onClick={() => toggleFeatured(p)}>
                        <Star className={`size-4 ${p.featured ? "fill-accent text-accent" : ""}`} aria-hidden="true" />
                      </Button>
                      <Button variant="ghost" size="icon" title="Editar" onClick={() => openEdit(p)}>
                        <Pencil className="size-4" aria-hidden="true" />
                      </Button>
                      <Button variant="ghost" size="icon" title="Eliminar" className="text-destructive hover:text-destructive" onClick={() => handleDelete(p)}>
                        <Trash2 className="size-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Dialog open={creating || !!editing} onOpenChange={(open) => !open && closeDialog()}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="font-display">{editing ? "Editar propiedad" : "Nueva propiedad"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="p-title">Título</Label>
              <Input id="p-title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="p-zone">Comuna / zona</Label>
              <select id="p-zone" className={inputCls} value={form.zone} onChange={(e) => setForm({ ...form, zone: e.target.value })}>
                {ZONAS.map((z) => (
                  <option key={z} value={z}>{z}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="p-op">Operación</Label>
              <select id="p-op" className={inputCls} value={form.operation} onChange={(e) => setForm({ ...form, operation: e.target.value as "Compra" | "Arriendo" })}>
                <option value="Compra">Compra</option>
                <option value="Arriendo">Arriendo</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="p-price">Precio</Label>
              <Input id="p-price" required placeholder="8.200 UF o $ 620.000/mes" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="p-tag">Etiqueta (opcional)</Label>
              <Input id="p-tag" placeholder="Oportunidad, Nuevo…" value={form.tag} onChange={(e) => setForm({ ...form, tag: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="p-m2">m²</Label>
              <Input id="p-m2" type="number" min="0" value={form.m2} onChange={(e) => setForm({ ...form, m2: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="p-bed">Dorm.</Label>
                <Input id="p-bed" type="number" min="0" value={form.bedrooms} onChange={(e) => setForm({ ...form, bedrooms: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="p-bath">Baños</Label>
                <Input id="p-bath" type="number" min="0" value={form.bathrooms} onChange={(e) => setForm({ ...form, bathrooms: e.target.value })} />
              </div>
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="p-image">URL de imagen</Label>
              <Input id="p-image" type="url" placeholder="https://…" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="p-status">Estado</Label>
              <select id="p-status" className={inputCls} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as PropertyStatus })}>
                <option value="publicada">Publicada</option>
                <option value="borrador">Borrador</option>
                <option value="cerrada">Cerrada</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="p-sort">Orden</Label>
              <Input id="p-sort" type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: e.target.value })} />
            </div>
            <label className="flex cursor-pointer items-center gap-2 text-sm sm:col-span-2">
              <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="size-4 accent-[var(--color-accent)]" />
              Destacada (estrella en el listado)
            </label>
            <DialogFooter className="sm:col-span-2">
              <Button type="button" variant="outline" onClick={closeDialog}>Cancelar</Button>
              <Button type="submit" disabled={busy}>
                {busy && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
                Guardar
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
