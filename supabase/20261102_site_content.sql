-- ============================================================
-- Site Content Table — infografía home editable
-- Tabla: site_content para stats, proceso y zonas
-- ============================================================

create table if not exists public.site_content (
  "key" text primary key check ("key" in ('stats', 'proceso', 'zonas')),
  data jsonb not null,
  updated_at timestamptz not null default now()
);

drop policy if exists site_content_public_select on public.site_content;
create policy site_content_public_select on public.site_content for select to anon using (true);

drop policy if exists site_content_admin_all on public.site_content;
create policy site_content_admin_all on public.site_content for all to authenticated using (true) with check (true);

create or replace function public.touch_updated_at() returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger site_content_ts before update on public.site_content for each row execute function public.touch_updated_at();

-- seed inicial
insert into public.site_content (key, data) values
  ('stats', '{"items": [{"value": 850, "suffix": "+", "label": "Propiedades vendidas"}, {"value": 1200, "suffix": "+", "label": "Clientes acompañados"}, {"value": 15, "suffix": "", "label": "Años de experiencia"}, {"value": 98, "suffix": "%", "label": "Satisfacción de clientes"}]}'),
  ('proceso', '{"pasos": [{"titulo": "Asesoría", "descripcion": "Analizamos tus necesidades y el mercado"}, {"titulo": "Búsqueda", "descripcion": "Te presento las opciones perfectas"}, {"titulo": "Cierre", "descripcion": "Gestionamos la firma y trámites"}]}'),
  ('zonas', '{"zonas": [{"nombre": "Providencia", "propiedades": 24}, {"nombre": "Las Condes", "propiedades": 18}, {"nombre": "Ñuñoa", "propiedades": 15}, {"nombre": "Santiago Centro", "propiedades": 12}, {"nombre": "Quinta Normal", "propiedades": 9}, {"nombre": "Maipú", "propiedades": 7}, {"nombre": "La Florida", "propiedades": 5}, {"nombre": "Barrio Italia", "propiedades": 4}]}')
on conflict (key) do nothing;