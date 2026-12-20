const fetch = require('node-fetch');
const k = process.env.SUPABASE_ACCESS_TOKEN;
if (!k) {
  console.error('Falta SUPABASE_ACCESS_TOKEN: define el token de Supabase en la variable de entorno.');
  process.exit(1);
}
const sql=`
INSERT INTO public.properties (title, slug, zone, operation, price, m2, bedrooms, bathrooms, image, tag, status, featured, sort_order)
SELECT * FROM (VALUES
  ('Departamento luminoso junto al metro', 'departamento-luminoso-junto-al-metro', 'Quinta Normal', 'Compra', '8.200 UF', 68, 2, 1, 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop', 'Oportunidad', 'publicada', false, 1),
  ('Casa patrimonial restaurada en Yungay', 'casa-patrimonial-restaurada-en-yungay', 'Santiago Centro', 'Compra', '14.500 UF', 160, 4, 2, 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop', 'Exclusiva', 'publicada', false, 2),
  ('Ático con terraza en Providencia', 'atico-con-terraza-en-providencia', 'Providencia', 'Compra', '18.900 UF', 110, 3, 2, 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop', 'Destacada', 'publicada', true, 3),
  ('Departamento nuevo con bodega', 'departamento-nuevo-con-bodega', 'Ñuñoa', 'Compra', '11.300 UF', 82, 3, 2, 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1200&auto=format&fit=crop', 'Nuevo', 'publicada', false, 4),
  ('Casa familiar con patio grande', 'casa-familiar-con-patio-grande', 'La Florida', 'Compra', '9.800 UF', 140, 4, 2, 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop', null, 'publicada', false, 5),
  ('Loft de diseño en Barrio Italia', 'loft-de-diseño-en-barrio-italia', 'Providencia', 'Arriendo', '$ 620.000/mes', 55, 1, 1, 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop', 'Destacada', 'publicada', false, 6),
  ('Amoblado con vista en Sanhattan', 'amoblado-con-vista-en-sanhattan', 'Las Condes', 'Arriendo', '$ 950.000/mes', 85, 2, 2, 'https://images.unsplash.com/photo-1600507619085-9c3974009676?q=80&w=1200&auto=format&fit=crop', null, 'publicada', false, 7),
  ('Casa con quincho y piscina', 'casa-con-quincho-y-piscina', 'Maipú', 'Compra', '10.500 UF', 170, 4, 3, 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop', 'Oportunidad', 'publicada', false, 8)
) as seed;`;
fetch('https://xvjeqaundtdunslmempr.supabase.co/rest/v1/query', {
  method: 'POST',
  headers: {Authorization: 'Bearer ' + k, 'Content-Type': 'application/json', Prefer: 'resolution=merge'},
  body: JSON.stringify({query: sql})
}).then(r=>r.json()).then(d=>console.log(JSON.stringify(d, null, 2))).catch(e=>console.error(e))
