import { supabase } from "@/lib/supabase"

export interface StatItem {
  value: number
  suffix: string
  label: string
}

export interface ProcessStep {
  titulo: string
  descripcion: string
}

export interface Zone {
  nombre: string
  propiedades: number
}

export interface Stats {
  items: StatItem[]
}

export interface Process {
  pasos: ProcessStep[]
}

export interface Zonas {
  zonas: Zone[]
}

export type SiteContent = { stats: Stats } & Process & Zonas

export async function fetchSiteContent(): Promise<SiteContent | null> {
  if (!supabase) return null
  
  const { data: statsRow, error: statsErr } = await supabase
    .from("site_content")
    .select("data")
    .eq("key", "stats")
    .single()
  
  const { data: procesoRow, error: procesoErr } = await supabase
    .from("site_content")
    .select("data")
    .eq("key", "proceso")
    .single()
  
  const { data: zonasRow, error: zonasErr } = await supabase
    .from("site_content")
    .select("data")
    .eq("key", "zonas")
    .single()
  
  if (statsErr || procesoErr || zonasErr || !statsRow?.data || !procesoRow?.data || !zonasRow?.data) {
    console.warn("Fallo al cargar site_content", statsErr, procesoErr, zonasErr)
    return null
  }
  
  return {
    stats: statsRow.data as Stats,
    ...(procesoRow.data as Process),
    ...(zonasRow.data as Zonas),
  }
}

export const fallbackContent: SiteContent = {
  stats: {
    items: [
      { value: 850, suffix: "+", label: "Propiedades vendidas" },
      { value: 1200, suffix: "+", label: "Clientes acompañados" },
      { value: 15, suffix: "", label: "Años de experiencia" },
      { value: 98, suffix: "%", label: "Satisfacción de clientes" },
    ]
  },
  pasos: [
    { titulo: "Asesoría", descripcion: "Analizamos tus necesidades y el mercado" },
    { titulo: "Búsqueda", descripcion: "Te presento las opciones perfectas" },
    { titulo: "Cierre", descripcion: "Gestionamos la firma y trámites" },
  ],
  zonas: [
    { nombre: "Providencia", propiedades: 24 },
    { nombre: "Las Condes", propiedades: 18 },
    { nombre: "Ñuñoa", propiedades: 15 },
    { nombre: "Santiago Centro", propiedades: 12 },
    { nombre: "Quinta Normal", propiedades: 9 },
    { nombre: "Maipú", propiedades: 7 },
    { nombre: "La Florida", propiedades: 5 },
    { nombre: "Barrio Italia", propiedades: 4 },
  ]
}