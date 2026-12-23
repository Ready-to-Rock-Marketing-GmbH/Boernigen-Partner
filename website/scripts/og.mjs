/* Vorschaubilder (1200×630) für Google, WhatsApp, LinkedIn: npm run og
   Liest Überschriften aus den Seiten eines laufenden Servers (BASE, Standard http://localhost:3000). */
import { createRequire } from "node:module";
import { mkdirSync, readFileSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");
const BASE = process.env.BASE ?? "http://localhost:3000";
const logo = `data:image/svg+xml;base64,${readFileSync("public/logo.svg").toString("base64")}`;
const img = (p) => `data:image/jpeg;base64,${readFileSync(p).toString("base64")}`;
const photos = { partner: [img("src/assets/fotos/partner-tisch.jpg"), "34% 50%"], jan: [img("src/assets/team/t18.jpg"), "50% 10%"], petra: [img("src/assets/team/t17.jpg"), "50% 10%"], team: [img("src/assets/fotos/team.jpg"), "52% 60%"] };
const map = { "/": ["start", "partner"], "/leistungen": ["leistungen", "partner"], "/steuerberater-wechseln": ["steuerberater-wechseln", "petra"], "/kanzlei": ["kanzlei", "team"], "/karriere": ["karriere", "team"], "/steuerwissen": ["steuerwissen", "jan"], "/kontakt": ["kontakt", "petra"], "/erstgespraech": ["erstgespraech", "partner"] };
const xml = await (await fetch(`${BASE}/sitemap.xml`)).text();
for (const [, loc] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const p = new URL(loc).pathname;
  const m = p.match(/^\/(leistungen|steuerwissen)\/(.+)/);
  if (m) map[p] = [m[2], m[1] === "steuerwissen" ? "art" : /lohn|finanz|jahres/.test(p) ? "petra" : "jan"];
}
mkdirSync("public/og", { recursive: true });
const b = await chromium.launch();
await Promise.all(Array.from({ length: 4 }, async (_, w) => {
  const pg = await b.newPage({ viewport: { width: 1200, height: 630 }, javaScriptEnabled: false });
  for (const [path, [name, kind]] of Object.entries(map).filter((_, i) => i % 4 === w)) {
    await pg.goto(BASE + path);
    await pg.evaluate(({ kind, logo, photo }) => {
      const h = document.querySelector("h1").innerHTML;
      const art = document.querySelector("article header svg[viewBox='0 0 480 300']")?.outerHTML;
      const right = kind === "art" ? art : `<div style="background:url(${photo[0]}) ${photo[1]}/cover;width:100%;height:100%"></div>`;
      document.body.innerHTML = `<div style="position:fixed;inset:0;z-index:99;background:#f6f5f2;display:grid;grid-template-columns:minmax(0,1fr) ${kind === "partner" || kind === "team" ? 640 : 470}px;color:#1d1b1c"><div style="padding:58px 40px 58px 60px;display:flex;flex-direction:column;justify-content:space-between"><img src="${logo}" style="width:300px"><div id="h" style="font-size:78px;font-weight:600;line-height:1.02;letter-spacing:-.04em;text-wrap:balance">${h}</div><div style="font-size:25px;font-weight:500">Steuerberater in Unterföhring & Haar bei München</div></div><div id="r" style="margin:24px 24px 24px 0;border-radius:36px;overflow:hidden">${right}</div></div>`;
      const s = document.querySelector("#r svg"); if (s) { s.removeAttribute("class"); s.style.width = "100%"; s.style.height = "100%"; s.setAttribute("preserveAspectRatio", "xMidYMid meet"); }
      const el = document.getElementById("h"); let f = 78;
      while ((el.scrollHeight > 350 || el.scrollWidth > el.clientWidth) && f > 34) el.style.fontSize = `${(f -= 2)}px`;
    }, { kind, logo, photo: photos[kind] });
    await pg.waitForTimeout(120);
    await pg.screenshot({ path: `public/og/${name}.jpg`, type: "jpeg", quality: 86 });
  }
}));
await b.close();
console.log(Object.keys(map).length, "Vorschaubilder erstellt");
