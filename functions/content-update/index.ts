import { serve } from "https://deno.land/std@0.224.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const supabaseAdmin = createClient(
  Deno.env.get("SUPABASE_URL") ?? "https://xvjeqaundtdunslmempr.supabase.co",
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
  { auth: { persistSession: false } }
)

serve(async (req) => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405 })
  }

  try {
    const body = await req.json()
    const { key, data } = body

    if (!key || !data) {
      return new Response(JSON.stringify({ error: "Missing key or data" }), { status: 400 })
    }

    const validKeys = ["stats", "proceso", "zonas"]
    if (!validKeys.includes(key)) {
      return new Response(JSON.stringify({ error: "Invalid key" }), { status: 400 })
    }

    const { error } = await supabaseAdmin
      .from("site_content")
      .upsert({ key, data, updated_at: new Date().toISOString() }, { onConflict: "key" })

    if (error) throw error

    return new Response(JSON.stringify({ success: true }), { status: 200 })
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 500 })
  }
})