const fetch = require('node-fetch');
const k = process.env.SUPABASE_ACCESS_TOKEN;
if (!k) {
  console.error('Falta SUPABASE_ACCESS_TOKEN: define el token de Supabase en la variable de entorno.');
  process.exit(1);
}
const sql=`alter table public.properties add column if not exists slug text unique;
alter table public.properties add column if not exists price_uf numeric(15,2);
update public.properties set slug = regexp_replace(lower(regexp_replace(title, '[^a-z0-9]+', '-', 'g')), '^-|-$', '', 'g') where slug is null;`;
fetch('https://xvjeqaundtdunslmempr.supabase.co/rest/v1/query', {
  method: 'POST',
  headers: {Authorization: 'Bearer ' + k, 'Content-Type': 'application/json', Prefer: 'resolution=merge'},
  body: JSON.stringify({query: sql})
}).then(r=>r.json()).then(d=>console.log(JSON.stringify(d, null, 2))).catch(e=>console.error(e))
