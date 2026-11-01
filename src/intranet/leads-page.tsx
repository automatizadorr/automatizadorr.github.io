import { useCallback, useEffect, useState } from "react"
import { Loader2, Mail, MessageCircle, Save } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Textarea } from "@/components/ui/textarea"
import {
  fetchLeadMessages,
  fetchLeads,
  updateLeadNotes,
  updateLeadStatus,
  LEAD_STATUSES,
  type LeadMessageRow,
  type LeadRow,
  type LeadStatus,
} from "@/lib/db"

const inputCls =
  "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString("es-CL", { dateStyle: "medium", timeStyle: "short" })
}

export default function LeadsPage() {
  const [list, setList] = useState<LeadRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selected, setSelected] = useState<LeadRow | null>(null)
  const [messages, setMessages] = useState<LeadMessageRow[]>([])
  const [notes, setNotes] = useState("")
  const [notesBusy, setNotesBusy] = useState(false)
  const [notesSaved, setNotesSaved] = useState(false)

  const refresh = useCallback(async () => {
    setLoading(true)
    try {
      setList(await fetchLeads())
      setError(null)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error cargando leads")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  useEffect(() => {
    if (!selected) return
    setNotes(selected.notes)
    setNotesSaved(false)
    fetchLeadMessages(selected.id)
      .then(setMessages)
      .catch(() => setMessages([]))
  }, [selected])

  async function changeStatus(lead: LeadRow, status: LeadStatus) {
    await updateLeadStatus(lead.id, status)
    setList((prev) => prev.map((l) => (l.id === lead.id ? { ...l, status } : l)))
    if (selected?.id === lead.id) setSelected({ ...selected, status })
  }

  async function saveNotes() {
    if (!selected) return
    setNotesBusy(true)
    try {
      await updateLeadNotes(selected.id, notes)
      setSelected({ ...selected, notes })
      setNotesSaved(true)
      setTimeout(() => setNotesSaved(false), 2000)
    } finally {
      setNotesBusy(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Leads</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Contactos que llegan desde el formulario del sitio. Cada lead nuevo dispara el flujo de n8n.
        </p>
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
              <th className="px-4 py-3">Nombre</th>
              <th className="px-4 py-3">Contacto</th>
              <th className="px-4 py-3">Mensaje</th>
              <th className="px-4 py-3">Estado</th>
              <th className="px-4 py-3">Recibido</th>
              <th className="px-4 py-3 text-right">Detalle</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {loading ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-muted-foreground">
                  <Loader2 className="mx-auto size-5 animate-spin" aria-hidden="true" />
                </td>
              </tr>
            ) : list.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-muted-foreground">
                  Sin leads todavía. Prueba enviando el formulario de contacto del sitio.
                </td>
              </tr>
            ) : (
              list.map((l) => (
                <tr key={l.id} className="cursor-pointer hover:bg-muted/30" onClick={() => setSelected(l)}>
                  <td className="px-4 py-3 font-semibold">{l.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    <p>{l.email}</p>
                    {l.phone && <p className="text-xs">{l.phone}</p>}
                  </td>
                  <td className="max-w-64 truncate px-4 py-3 text-muted-foreground">{l.message}</td>
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <select
                      aria-label={`Estado de ${l.name}`}
                      className={inputCls}
                      value={l.status}
                      onChange={(e) => changeStatus(l, e.target.value as LeadStatus)}
                    >
                      {LEAD_STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{formatDate(l.created_at)}</td>
                  <td className="px-4 py-3 text-right">
                    <Button variant="ghost" size="sm" onClick={() => setSelected(l)}>Ver</Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Sheet open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
          {selected && (
            <>
              <SheetHeader>
                <SheetTitle className="font-display">{selected.name}</SheetTitle>
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  {selected.email && <span>{selected.email}</span>}
                  {selected.phone && <span>· {selected.phone}</span>}
                  <Badge variant={selected.status === "nuevo" ? "default" : "secondary"}>{selected.status}</Badge>
                  <span className="text-xs">{formatDate(selected.created_at)}</span>
                </div>
              </SheetHeader>

              <div className="space-y-6 px-4 pb-8">
                {selected.message && (
                  <section>
                    <h3 className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Mensaje</h3>
                    <p className="rounded-xl bg-muted/50 p-4 text-sm">{selected.message}</p>
                  </section>
                )}

                <section className="space-y-2">
                  <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Notas internas</h3>
                  <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={4} placeholder="Seguimiento, acuerdos, próxima acción…" />
                  <div className="flex items-center gap-3">
                    <Button size="sm" onClick={saveNotes} disabled={notesBusy}>
                      {notesBusy ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Save className="size-4" aria-hidden="true" />}
                      Guardar notas
                    </Button>
                    {notesSaved && <span className="text-xs text-accent">Guardado ✓</span>}
                  </div>
                </section>

                <section className="space-y-2">
                  <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Mensajería</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" disabled title="Se activará cuando el dominio esté verificado en Resend">
                      <Mail className="size-4" aria-hidden="true" />
                      Email
                    </Button>
                    <Button variant="outline" disabled title="Se activará cuando exista número de WhatsApp (Evolution)">
                      <MessageCircle className="size-4" aria-hidden="true" />
                      WhatsApp
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    v2: al verificar el dominio se habilita el email; al conectar el número se habilita WhatsApp (workflows n8n ya creados).
                  </p>
                </section>

                <section className="space-y-2">
                  <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Historial</h3>
                  {messages.length === 0 ? (
                    <p className="text-sm text-muted-foreground">Sin eventos registrados.</p>
                  ) : (
                    <ul className="space-y-2">
                      {messages.map((m) => (
                        <li key={m.id} className="rounded-xl border p-3 text-sm">
                          <div className="flex items-center justify-between gap-2">
                            <Badge variant="secondary">{m.channel}</Badge>
                            <span className="text-xs text-muted-foreground">{formatDate(m.created_at)}</span>
                          </div>
                          {m.subject && <p className="mt-2 font-semibold">{m.subject}</p>}
                          {m.body && <p className="mt-1 text-muted-foreground">{m.body}</p>}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}
