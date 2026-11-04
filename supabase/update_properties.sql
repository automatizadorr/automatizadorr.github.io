-- ============================================================
-- Fontecilla Propiedades — schema intranet (actualización)
-- Proyecto Supabase: xvjeqaundtdunslmempr
-- ============================================================

alter table public.properties add column if not exists slug text unique;
alter table public.properties add column if not exists price_uf numeric(15,2);

-- Generar slugs automáticos para existentes
update public.properties set slug = regexp_replace(lower(regexp_replace(title, '[^a-z0-9]+', '-', 'g')), '^-|-$', '', 'g') where slug is null;

-- ============================================================
-- Seed (8 propiedades)
-- ============================================================

insert into public.properties (title, slug, zone, operation, price, price_uf, m2, bedrooms, bathrooms, image, tag, status, featured, sort_order)
select * from (values
  ('Departamento luminoso junto al metro', 'departamento-luminoso-junto-al-metro', 'Quinta Normal', 'Compra', '8.200 UF', 8200, 68, 2, 1, 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop', 'Oportunidad', 'publicada', false, 1),
  ('Casa patrimonial restaurada en Yungay', 'casa-patrimonial-restaurada-en-yungay', 'Santiago Centro', 'Compra', '14.500 UF', 14500, 160, 4, 2, 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop', 'Exclusiva', 'publicada', false, 2),
  ('Ático con terraza en Providencia', 'atico-con-terraza-en-providencia', 'Providencia', 'Compra', '18.900 UF', 18900, 110, 3, 2, 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop', 'Destacada', 'publicada', true, 3),
  ('Departamento nuevo con bodega', 'departamento-nuevo-con-bodega', 'Ñuñoa', 'Compra', '11.300 UF', 11300, 82, 3, 2, 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1200&auto=format&fit=crop', 'Nuevo', 'publicada', false, 4),
  ('Casa familiar con patio grande', 'casa-familiar-con-patio-grande', 'La Florida', 'Compra', '9.800 UF', 9800, 140, 4, 2, 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop', null, 'publicada', false, 5),
  ('Loft de diseño en Barrio Italia', 'loft-de-diseño-en-barrio-italia', 'Providencia', 'Arriendo', '$ 620.000/mes', 0.62, 55, 1, 1, 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop', 'Destacada', 'publicada', false, 6),
  ('Amoblado con vista en Sanhattan', 'amoblado-con-vista-en-sanhattan', 'Las Condes', 'Arriendo', '$ 950.000/mes', 0.95, 85, 2, 2, 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop', null, 'publicada', false, 7),
  ('Casa con quincho y piscina', 'casa-con-quincho-y-piscina', 'Maipú', 'Compra', '10.500 UF', 10500, 170, 4, 3, 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop', 'Oportunidad', 'publicada', false, 8)
) as seed
where not exists (select 1 from public.properties limit 1);