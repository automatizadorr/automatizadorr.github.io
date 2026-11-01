-- ============================================================
-- Fontevilla Propiedades — schema intranet
-- Proyecto Supabase: xvjeqaundtdunslmempr
-- Ejecutado via Management API (postgres)
-- ============================================================

create extension if not exists pgcrypto;
create extension if not exists pg_net;

-- ---------- TABLAS ----------

create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  zone text not null,
  operation text not null check (operation in ('Compra', 'Arriendo')),
  price text not null,
  m2 int not null default 0,
  bedrooms int not null default 0,
  bathrooms int not null default 0,
  image text,
  tag text,
  status text not null default 'publicada' check (status in ('publicada', 'borrador', 'cerrada')),
  featured boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  phone text,
  message text,
  source text not null default 'web',
  property_id uuid references public.properties(id) on delete set null,
  status text not null default 'nuevo' check (status in ('nuevo', 'contactado', 'visita', 'oferta', 'cerrado', 'perdido')),
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.lead_messages (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  channel text not null check (channel in ('email', 'whatsapp', 'evento')),
  direction text not null default 'system' check (direction in ('out', 'in', 'system')),
  subject text,
  body text,
  status text not null default 'enviado',
  provider_id text,
  created_at timestamptz not null default now()
);

create index if not exists idx_leads_status on public.leads (status);
create index if not exists idx_leads_created on public.leads (created_at desc);
create index if not exists idx_lead_messages_lead on public.lead_messages (lead_id);

-- ---------- RLS ----------

alter table public.properties enable row level security;
alter table public.leads enable row level security;
alter table public.lead_messages enable row level security;

drop policy if exists properties_public_select on public.properties;
create policy properties_public_select
  on public.properties for select
  to anon, authenticated
  using (status = 'publicada');

drop policy if exists properties_admin_all on public.properties;
create policy properties_admin_all
  on public.properties for all
  to authenticated
  using (true) with check (true);

drop policy if exists leads_public_insert on public.leads;
create policy leads_public_insert
  on public.leads for insert
  to anon, authenticated
  with check (true);

drop policy if exists leads_admin_all on public.leads;
create policy leads_admin_all
  on public.leads for all
  to authenticated
  using (true) with check (true);

drop policy if exists lead_messages_admin_select on public.lead_messages;
create policy lead_messages_admin_select
  on public.lead_messages for select
  to authenticated
  using (true);

-- ---------- TRIGGERS ----------

create or replace function public.touch_updated_at() returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists leads_touch on public.leads;
create trigger leads_touch
  before update on public.leads
  for each row execute function public.touch_updated_at();

-- Notifica a n8n cuando entra un lead nuevo (pg_net, fire-and-forget)
create or replace function public.notify_new_lead() returns trigger as $$
declare
  payload jsonb;
begin
  payload := jsonb_build_object('table', 'leads', 'event', 'INSERT', 'record', to_jsonb(new));
  perform net.http_post(
    url := 'https://n8n.lexhouse-ai.online/webhook/fontevilla-lead-nuevo?key=fv2026',
    body := payload,
    headers := jsonb_build_object('Content-Type', 'application/json')
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_lead_created on public.leads;
create trigger on_lead_created
  after insert on public.leads
  for each row execute function public.notify_new_lead();

-- ---------- SEED (8 propiedades del sitio) ----------

insert into public.properties (title, zone, operation, price, m2, bedrooms, bathrooms, image, tag, status, featured, sort_order)
select * from (values
  ('Departamento luminoso junto al metro', 'Quinta Normal', 'Compra', '8.200 UF', 68, 2, 1, 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop', 'Oportunidad', 'publicada', false, 1),
  ('Casa patrimonial restaurada en Yungay', 'Santiago Centro', 'Compra', '14.500 UF', 160, 4, 2, 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop', 'Exclusiva', 'publicada', false, 2),
  ('Ático con terraza en Providencia', 'Providencia', 'Compra', '18.900 UF', 110, 3, 2, 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop', 'Destacada', 'publicada', true, 3),
  ('Departamento nuevo con bodega', 'Ñuñoa', 'Compra', '11.300 UF', 82, 3, 2, 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1200&auto=format&fit=crop', 'Nuevo', 'publicada', false, 4),
  ('Casa familiar con patio grande', 'La Florida', 'Compra', '9.800 UF', 140, 4, 2, 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop', null, 'publicada', false, 5),
  ('Loft de diseño en Barrio Italia', 'Providencia', 'Arriendo', '$ 620.000/mes', 55, 1, 1, 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop', 'Destacada', 'publicada', false, 6),
  ('Amoblado con vista en Sanhattan', 'Las Condes', 'Arriendo', '$ 950.000/mes', 85, 2, 2, 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop', null, 'publicada', false, 7),
  ('Casa con quincho y piscina', 'Maipú', 'Compra', '10.500 UF', 170, 4, 3, 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop', 'Oportunidad', 'publicada', false, 8)
) as seed
where not exists (select 1 from public.properties limit 1);
