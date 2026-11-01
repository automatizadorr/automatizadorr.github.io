// Builder de workflows n8n para Fontevilla Propiedades.
// Uso: node scripts/build-n8n-fontevilla.mjs
// Lee N8N_API_KEY de (orden): env N8N_API_KEY > ../Bobby-pet/.env
// Lee SUPABASE_SERVICE_ROLE_KEY de ./.env (NUNCA al frontend)
import fs from "node:fs"
import { randomUUID } from "node:crypto"

const ROOT = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")
function readEnv(path) {
  try {
    const txt = fs.readFileSync(path, "utf8")
    const m = {}
    for (const line of txt.split("\n")) {
      const mm = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.+?)\s*$/)
      if (mm) m[mm[1]] = mm[2]
    }
    return m
  } catch {
    return {}
  }
}

const imobEnv = readEnv(ROOT + ".env")
const bpEnv = readEnv(ROOT.replace(/inmobiliaria-web.*/, "Bobby-pet/.env").replace(/\//g, "\\"))
const N8N_KEY = process.env.N8N_API_KEY || bpEnv.N8N_API_KEY
const SERVICE = process.env.SUPABASE_SERVICE_ROLE_KEY || imobEnv.SUPABASE_SERVICE_ROLE_KEY
const SB_URL = (imobEnv.VITE_SUPABASE_URL || "").trim()

if (!N8N_KEY) throw new Error("Falta N8N_API_KEY (env o Bobby-pet/.env)")
if (!SERVICE) throw new Error("Falta SUPABASE_SERVICE_ROLE_KEY en .env")
if (!SB_URL) throw new Error("Falta VITE_SUPABASE_URL en .env")

const BASE = process.env.N8N_BASE || "http://127.0.0.1:5678/api/v1"
const HEADERS = { "X-N8N-API-KEY": N8N_KEY, "Content-Type": "application/json" }
const FOLDER = "Fontevilla"
const WEBHOOK_KEY = "fv2026"

async function api(path, opts = {}) {
  const res = await fetch(BASE + path, { ...opts, headers: { ...HEADERS, ...(opts.headers || {}) } })
  const text = await res.text()
  let json = null
  try { json = JSON.parse(text) } catch {}
  if (!res.ok) throw new Error(`${opts.method || "GET"} ${path} -> ${res.status}: ${text.slice(0, 300)}`)
  return json
}

// ---------- helpers de nodos ----------
const webhook = (path, name = "Webhook") => ({
  id: randomUUID(),
  name,
  type: "n8n-nodes-base.webhook",
  typeVersion: 2,
  position: [-40, 0],
  webhookId: randomUUID(),
  parameters: { httpMethod: "POST", path, responseMode: "responseNode", options: {} },
})

const validateCode = (extra = "") => ({
  id: randomUUID(),
  name: "Validar key",
  type: "n8n-nodes-base.code",
  typeVersion: 2,
  position: [180, 0],
  parameters: {
    mode: "runOnceForAllItems",
    jsCode: [
      "const wh = $('Webhook').first().json;",
      "const q = wh.query || {};",
      `if (q.key !== '${WEBHOOK_KEY}') { throw new Error('unauthorized'); }`,
      "const rec = (wh.body && wh.body.record) || {};",
      "return [{ json: {",
      "  leadId: rec.id || null,",
      "  name: rec.name || '',",
      "  email: rec.email || '',",
      "  phone: rec.phone || '',",
      "  message: rec.message || ''",
      "} }];",
      extra,
    ].join("\n"),
  },
})

const respond = (body) => ({
  id: randomUUID(),
  name: "Responder",
  type: "n8n-nodes-base.respondToWebhook",
  typeVersion: 1.1,
  position: [820, 0],
  parameters: { respondWith: "json", responseBody: `=${JSON.stringify(body)}` },
})

const sticky = (content, position, width = 380, height = 220) => ({
  id: randomUUID(),
  name: "Nota",
  type: "n8n-nodes-base.stickyNote",
  typeVersion: 1,
  position,
  parameters: { content, width, height, color: 4 },
})

// ---------- Workflow 1: Lead nuevo (ACTIVO) ----------
function wfLeadNuevo() {
  const nodes = [
    webhook("fontevilla-lead-nuevo"),
    {
      id: randomUUID(),
      name: "Validar key",
      type: "n8n-nodes-base.code",
      typeVersion: 2,
      position: [180, 0],
      parameters: {
        mode: "runOnceForAllItems",
        jsCode: [
          "const wh = $('Webhook').first().json;",
          "const q = wh.query || {};",
          `if (q.key !== '${WEBHOOK_KEY}') { throw new Error('unauthorized'); }`,
          "const rec = (wh.body && wh.body.record) || {};",
          "if (!rec.id) { throw new Error('payload sin record.id'); }",
          "return [{ json: {",
          "  leadId: rec.id,",
          "  name: rec.name || '',",
          "  email: rec.email || '',",
          "  phone: rec.phone || '',",
          "  message: rec.message || ''",
          "} }];",
        ].join("\n"),
      },
    },
    {
      id: randomUUID(),
      name: "Registrar evento",
      type: "n8n-nodes-base.httpRequest",
      typeVersion: 4.2,
      position: [400, 0],
      parameters: {
        method: "POST",
        url: `${SB_URL}/rest/v1/lead_messages`,
        sendHeaders: true,
        headerParameters: {
          parameters: [
            { name: "apikey", value: SERVICE },
            { name: "Authorization", value: `Bearer ${SERVICE}` },
          ],
        },
        sendBody: true,
        specifyBody: "json",
        jsonBody:
          '={{ JSON.stringify({ lead_id: $json.leadId, channel: "evento", direction: "system", subject: "Lead recibido", body: "Nuevo lead: " + $json.name + " (" + ($json.email || $json.phone || "sin contacto") + ")", status: "recibido" }) }}',
        options: {},
      },
      onError: "continueRegularOutput",
    },
    respond({ ok: true }),
    sticky(
      [
        "## Fontevilla · Lead nuevo",
        "Disparado por trigger pg_net de Supabase (INSERT en `leads`).",
        "",
        "**v2 — cuando exista número WhatsApp**: conectar rama de aviso a Cynthia vía Evolution (instancia `fontevilla`).",
        "**v2 — cuando exista dominio**: conectar autoreply email vía Resend desde contacto@fontevillapropiedades.cl.",
        "",
        `Auth webhook: ?key=${WEBHOOK_KEY}`,
      ].join("\n"),
      [-40, 260],
    ),
  ]
  const connections = {
    Webhook: { main: [[{ node: "Validar key", type: "main", index: 0 }]] },
    "Validar key": { main: [[{ node: "Registrar evento", type: "main", index: 0 }]] },
    "Registrar evento": { main: [[{ node: "Responder", type: "main", index: 0 }]] },
  }
  return { name: "Fontevilla · Lead nuevo", nodes, connections, settings: { executionOrder: "v1" } }
}

// ---------- Workflow 2/3: stubs de envio (INACTIVOS) ----------
function wfStub(path, wfName, errCode, hint) {
  const nodes = [
    webhook(path),
    validateCode(),
    respond({ ok: false, error: errCode, hint }),
    sticky(
      [`## ${wfName}`, hint, "", "Workflow INACTIVO por diseño. Activar en v2.", `Auth: ?key=${WEBHOOK_KEY}`].join("\n"),
      [-40, 260],
    ),
  ]
  const connections = {
    Webhook: { main: [[{ node: "Validar key", type: "main", index: 0 }]] },
    "Validar key": { main: [[{ node: "Responder", type: "main", index: 0 }]] },
  }
  return { name: wfName, nodes, connections, settings: { executionOrder: "v1" } }
}

// ---------- ejecucion ----------
async function ensureFolder() {
  try {
    const folders = (await api("/folders", { method: "GET" })) || []
    const found = (folders.data || folders).find?.((f) => f.name === FOLDER)
    if (found) return found.id
    const created = await api("/folders", { method: "POST", body: JSON.stringify({ name: FOLDER }) })
    console.log("FOLDER_CREATED", created.id)
    return created.id
  } catch (e) {
    console.log("FOLDER_UNAVAILABLE (agrupamos por prefijo 'Fontevilla ·'):", e.message.slice(0, 100))
    return null
  }
}

async function upsertWorkflow(def, folderId, activate) {
  const list = await api("/workflows?limit=250")
  const existing = (list.data || list).find?.((w) => w.name === def.name)
  let id
  if (existing) {
    const updated = await api(`/workflows/${existing.id}`, {
      method: "PUT",
      body: JSON.stringify({ ...def, folderId: folderId || undefined }),
    })
    id = updated.id
    console.log("WF_UPDATED", def.name, id)
  } else {
    const body = { ...def }
    if (folderId) body.folderId = folderId
    const created = await api("/workflows", { method: "POST", body: JSON.stringify(body) })
    id = created.id
    console.log("WF_CREATED", def.name, id)
  }
  // PUT/POST dejan el WF activo -> fijar estado deseado
  const cur = await api(`/workflows/${id}`)
  if (activate && !cur.active) {
    await api(`/workflows/${id}/activate`, { method: "POST" })
    console.log("WF_ACTIVATED", def.name)
  } else if (!activate && cur.active) {
    await api(`/workflows/${id}/deactivate`, { method: "POST" })
    console.log("WF_DEACTIVATED", def.name)
  } else {
    console.log("WF_STATE_OK", def.name, "active:", cur.active)
  }
  return id
}

const folderId = await ensureFolder()
await upsertWorkflow(wfLeadNuevo(), folderId, true)
await upsertWorkflow(
  wfStub("fontevilla-send-email", "Fontevilla · Enviar email (stub)", "email_no_configurado",
    "Activar cuando el dominio fontevillapropiedades.cl esté verificado en Resend. Nodo Resend: from contacto@fontevillapropiedades.cl + INSERT lead_messages(channel=email)."),
  folderId,
  false,
)
await upsertWorkflow(
  wfStub("fontevilla-send-wa", "Fontevilla · Enviar WhatsApp (stub)", "whatsapp_no_configurado",
    "Activar cuando exista número: crear instancia 'fontevilla' en Evolution (:8080), escanear QR, agregar nodo HTTP a Evolution /message/sendText/fontevilla + INSERT lead_messages(channel=whatsapp). NO reusar números de BobbyPet."),
  folderId,
  false,
)
console.log("DONE")
