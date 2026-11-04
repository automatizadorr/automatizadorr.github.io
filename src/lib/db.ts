import { supabase } from "@/lib/supabase"

export type PropertyStatus = "publicada" | "borrador" | "cerrada"

export interface PropertyRow {
  id: string
  slug?: string
  title: string
  zone: string
  operation: "Compra" | "Arriendo"
  price: string
  m2: number
  bedrooms: number
  bathrooms: number
  image: string | null
  tag: string | null
  status: PropertyStatus
  featured: boolean
  sort_order: number
  created_at: string
  updated_at?: string
  gallery?: string[]
  tourEnabled?: boolean
}

export type LeadStatus = "nuevo" | "contactado" | "visita" | "oferta" | "cerrado" | "perdido"

export interface LeadRow {
  id: string
  name: string
  email: string | null
  phone: string | null
  message: string | null
  source: string
  property_id: string | null
  status: LeadStatus
  notes: string
  created_at: string
  updated_at: string
}

export interface LeadMessageRow {
  id: string
  lead_id: string
  channel: "email" | "whatsapp" | "evento"
  direction: "out" | "in" | "system"
  subject: string | null
  body: string | null
  status: string
  created_at: string
}

export const LEAD_STATUSES: LeadStatus[] = [
  "nuevo",
  "contactado",
  "visita",
  "oferta",
  "cerrado",
  "perdido",
]

function requireSupabase() {
  if (!supabase) throw new Error("Supabase no está configurado (faltan variables de entorno)")
  return supabase
}

// ---------- Properties ----------

export async function fetchPublicProperties(): Promise<PropertyRow[]> {
  try {
    const sb = requireSupabase()
    const { data, error } = await sb
      .from("properties")
      .select("id, slug, title, zone, operation, price, m2, bedrooms, bathrooms, image, tag, status, featured, sort_order")
      .eq("status", "publicada")
      .order("sort_order")
    if (error || !data) return []
    return data as PropertyRow[]
  } catch {
    return []
  }
}

export async function fetchPropertyBySlug(slug: string): Promise<PropertyRow | null> {
  try {
    const sb = requireSupabase()
    const { data, error } = await sb
      .from("properties")
      .select("id, slug, title, zone, operation, price, m2, bedrooms, bathrooms, image, tag, status, featured, sort_order")
      .eq("slug", slug)
      .eq("status", "publicada")
      .single()
    if (error || !data) return null
    return data as PropertyRow
  } catch {
    return null
  }
}

export async function fetchAllProperties(): Promise<PropertyRow[]> {
  const sb = requireSupabase()
  const { data, error } = await sb.from("properties").select("*").order("sort_order")
  if (error) throw new Error(error.message)
  return data as PropertyRow[]
}

export type PropertyInput = Omit<PropertyRow, "id" | "created_at">

export async function createProperty(input: PropertyInput): Promise<PropertyRow> {
  const sb = requireSupabase()
  const { data, error } = await sb.from("properties").insert(input).select().single()
  if (error) throw new Error(error.message)
  return data as PropertyRow
}

export async function updateProperty(id: string, patch: Partial<PropertyInput>): Promise<void> {
  const sb = requireSupabase()
  const { error } = await sb.from("properties").update(patch).eq("id", id)
  if (error) throw new Error(error.message)
}

export async function deleteProperty(id: string): Promise<void> {
  const sb = requireSupabase()
  const { error } = await sb.from("properties").delete().eq("id", id)
  if (error) throw new Error(error.message)
}

// ---------- Leads ----------

export async function fetchLeads(): Promise<LeadRow[]> {
  const sb = requireSupabase()
  const { data, error } = await sb
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false })
  if (error) throw new Error(error.message)
  return data as LeadRow[]
}

export async function updateLeadStatus(id: string, status: LeadStatus): Promise<void> {
  const sb = requireSupabase()
  const { error } = await sb.from("leads").update({ status }).eq("id", id)
  if (error) throw new Error(error.message)
}

export async function updateLeadNotes(id: string, notes: string): Promise<void> {
  const sb = requireSupabase()
  const { error } = await sb.from("leads").update({ notes }).eq("id", id)
  if (error) throw new Error(error.message)
}

export async function fetchLeadMessages(leadId: string): Promise<LeadMessageRow[]> {
  const sb = requireSupabase()
  const { data, error } = await sb
    .from("lead_messages")
    .select("*")
    .eq("lead_id", leadId)
    .order("created_at", { ascending: false })
  if (error) throw new Error(error.message)
  return data as LeadMessageRow[]
}

// ---------- Formulario publico ----------

export async function submitLead(input: {
  name: string
  email: string
  phone?: string
  message?: string
}): Promise<boolean> {
  try {
    const sb = requireSupabase()
    const { error } = await sb.rpc("submit_lead", {
      p_name: input.name,
      p_email: input.email,
      p_phone: input.phone ?? null,
      p_message: input.message ?? null,
      p_property_id: null,
    })
    return !error
  } catch {
    return false
  }
}
