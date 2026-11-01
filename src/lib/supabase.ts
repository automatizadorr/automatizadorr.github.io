import { createClient } from "@supabase/supabase-js"

import type { Tip } from "@/data/tips"

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const supabase =
  url && anonKey ? createClient(url, anonKey) : null

export async function fetchTips(): Promise<Tip[]> {
  if (!supabase) return []
  const { data, error } = await supabase
    .from("tips")
    .select("id,tag,title,description,clue,icon")
    .order("sort_order")
  if (error || !data || data.length === 0) return []
  return data as Tip[]
}
