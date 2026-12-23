/* Qualitätsprüfung aller Seiten gegen einen laufenden Server: npm run check (BASE, Standard http://localhost:3000) */
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const BASE = process.env.BASE ?? "http://localhost:3000";
const xml = await (await fetch(`${BASE}/sitemap.xml`)).text();
const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const bad = [], titles = new Map(), links = new Set(), assets = new Set();
const b = await chromium.launch();
const queue = [...paths];
await Promise.all(Array.from({ length: 4 }, async () => {
  const pg = await b.newPage();
  let path;
  pg.on("console", (m) => m.type() === "error" && bad.push(`${path}: Konsole ${m.text().slice(0, 160)}`));
  pg.on("pageerror", (e) => bad.push(`${path}: ${e.message.slice(0, 160)}`));
  while ((path = queue.shift())) {
    await pg.setViewportSize({ width: 375, height: 812 });
    const r = await pg.goto(BASE + path);
    if (r.status() !== 200) bad.push(`${path}: Status ${r.status()}`);
    const d = await pg.evaluate(() => ({
      t: document.title, d: document.querySelector('meta[name="description"]')?.content ?? "", og: document.querySelector('meta[property="og:image"]')?.content, c: document.querySelector('link[rel="canonical"]')?.href,
      h1: document.querySelectorAll("h1").length, alt: [...document.images].filter((i) => !i.hasAttribute("alt")).length,
      a: [...document.querySelectorAll("a[href^='/']")].map((a) => a.getAttribute("href")), ids: [...document.querySelectorAll("a[href^='#']")].filter((a) => !document.getElementById(decodeURIComponent(a.hash.slice(1)))).map((a) => a.hash),
      ld: [...document.querySelectorAll('script[type="application/ld+json"]')].filter((s) => { try { JSON.parse(s.textContent); } catch { return true; } }).length,
    }));
    if (d.t.length > 70 || d.t.length < 20) bad.push(`${path}: Titel ${d.t.length} Zeichen`);
    if (d.d.length > 160 || d.d.length < 80) bad.push(`${path}: Beschreibung ${d.d.length} Zeichen`);
    if (titles.has(d.t)) bad.push(`${path}: Titel doppelt mit ${titles.get(d.t)}`);
    titles.set(d.t, path);
    if (d.h1 !== 1) bad.push(`${path}: ${d.h1} H1`);
    if (d.alt || d.ld || !d.c || !d.og) bad.push(`${path}: alt ${d.alt}, JSON-LD ${d.ld}, canonical ${d.c}, og ${d.og}`);
    d.ids.forEach((i) => bad.push(`${path}: Sprungziel ${i} fehlt`));
    d.a.forEach((h) => links.add(h.split("#")[0] || "/"));
    if (d.og) assets.add(new URL(d.og).pathname);
    for (const w of [375, 390, 768, 1024, 1440]) {
      await pg.setViewportSize({ width: w, height: 850 });
      const o = await pg.evaluate(() => { const w = document.documentElement.clientWidth; const out = [...document.querySelectorAll("main h1, main h2, main h3, main p, main a, main button, main dd, main dt")].find((e) => { const r = e.getBoundingClientRect(); return r.width && r.right > w + 1 && !e.closest(".m-swipe, .scroll-x, [role=img], [class*=overflow-x]"); }); return { s: document.documentElement.scrollWidth > w, e: out?.textContent.slice(0, 40) }; });
      if (o.s || o.e) bad.push(`${path} @${w}: läuft über ${o.e ?? ""}`);
    }
  }
}));
await b.close();
for (const l of [...links, ...assets]) { const r = await fetch(BASE + l); if (!r.ok) bad.push(`Link ${l}: ${r.status}`); }
console.log(`${paths.length} Seiten, ${links.size} interne Links, ${assets.size} Vorschaubilder geprüft`);
console.log(bad.length ? bad.join("\n") : "Alles in Ordnung");
process.exit(bad.length ? 1 : 0);
