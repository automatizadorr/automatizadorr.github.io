const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const viewports = [
    { name: 'MOVIL', width: 390, height: 844 },
    { name: 'TABLET', width: 768, height: 1024 },
    { name: 'DESKTOP', width: 1440, height: 900 },
  ];
  const routes = ['/', '/propiedades', '/tips', '/testimonios', '/contacto'];
  let issues = 0;

  for (const vp of viewports) {
    const page = await (await browser.newContext({ viewport: { width: vp.width, height: vp.height } })).newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    for (const route of routes) {
      await page.goto('https://inmobiliaria-web-teal.vercel.app' + route, { waitUntil: 'networkidle', timeout: 60000 });
      await page.waitForTimeout(600);
      const audit = await page.evaluate(() => {
        const out = { overflowX: false, wide: [], overflowText: 0, rendered: document.getElementById('root').innerHTML.length > 1000 };
        out.overflowX = document.documentElement.scrollWidth > window.innerWidth + 2;
        document.querySelectorAll('section,footer,header,main').forEach(s => {
          const r = s.getBoundingClientRect();
          if (r.width > window.innerWidth + 4) out.wide.push((s.id || s.tagName) + ':' + Math.round(r.width));
        });
        document.querySelectorAll('h1,h2,h3,p,button,a,li').forEach(el => {
          if (el.scrollWidth > el.clientWidth + 8 && el.clientWidth > 0) out.overflowText++;
        });
        return out;
      });
      const bad = !audit.rendered || audit.overflowX || audit.wide.length > 0 || audit.overflowText > 0 || errors.length > 0;
      if (bad) issues++;
      console.log(`${vp.name} ${route} | render:${audit.rendered} overflowX:${audit.overflowX} desbordeSecciones:${JSON.stringify(audit.wide)} textosCortados:${audit.overflowText} erroresJS:${errors.length}`);
      errors.length = 0;
    }
    await page.close();
  }

  // Navegación desde navbar en móvil
  const m = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await m.goto('https://inmobiliaria-web-teal.vercel.app/', { waitUntil: 'networkidle', timeout: 60000 });
  await m.click('button[aria-label="Abrir menú"]');
  await m.waitForTimeout(600);
  await m.click('div[data-slot="sheet-content"] a[href="/propiedades"], [role="dialog"] a[href="/propiedades"]');
  await m.waitForURL('**/propiedades', { timeout: 15000 });
  console.log('NAV MOVIL home->/propiedades: OK');
  await browser.close();
  console.log(issues === 0 ? 'AUDIT PASS' : 'AUDIT con ' + issues + ' vistas con problemas');
})();
