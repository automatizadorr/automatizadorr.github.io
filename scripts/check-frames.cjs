const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch();
  for (const vp of [{n:"DESKTOP",width:1440,height:900},{n:"MOVIL",width:390,height:844}]) {
    const p = await (await b.newContext({viewport:{width:vp.width,height:vp.height}})).newPage();
    const reqs = [];
    p.on("request", r => { if (r.url().includes("/frames")) reqs.push(r.url()); });
    await p.goto("https://inmobiliaria-web-teal.vercel.app/", {waitUntil:"load", timeout:60000});
    await p.waitForTimeout(5000);
    const fourk = reqs.filter(u=>u.includes("frames-4k")).length;
    const hd = reqs.filter(u=>u.includes("/frames/")).length;
    const canvas = await p.evaluate(()=>{const c=document.querySelector("canvas");return c?{w:c.width,h:c.height}:null;});
    console.log(`${vp.n}: frames-4k=${fourk} frames=${hd} canvas=${JSON.stringify(canvas)}`);
  }
  await b.close();
})();
