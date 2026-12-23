"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search as Icon, X } from "lucide-react";

export type SearchItem = { href: string; t: string; d: string; g: string; k?: string };

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** Lupe im Kopf der Seite. Das Suchfenster selbst gibt es nur einmal (siehe layout.tsx). */
export function SearchButton() {
  return (
    <button type="button" onClick={() => dispatchEvent(new Event("suche"))} aria-label="Suche öffnen" className="flex size-12 items-center justify-center rounded-full transition-colors hover:bg-paper">
      <Icon className="size-5" aria-hidden />
    </button>
  );
}

/** Suche über Leistungen, Steuerwissen, Stellen und Seiten. Öffnet per Klick, „/“ oder Strg/⌘ + K. */
export function Search({ items }: { items: SearchItem[] }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState("");
  const [n, setN] = useState(0);
  const router = useRouter();

  const hits = useMemo(() => {
    const words = norm(q).split(/\s+/).filter(Boolean);
    if (!words.length) return items.filter((i) => i.g === "Leistungen");
    return items
      .map((i) => {
        const t = norm(i.t), all = norm(`${i.t} ${i.d} ${i.k ?? ""}`);
        return { i, s: words.every((w) => all.includes(w)) ? words.reduce((s, w) => s + (t.startsWith(w) ? 3 : t.includes(w) ? 2 : 1), i.g === "Leistungen" ? 2 : 0) : 0 };
      })
      .filter((x) => x.s)
      .sort((a, b) => b.s - a.s)
      .slice(0, 8)
      .map((x) => x.i);
  }, [q, items]);

  const open = () => { setQ(""); setN(0); dlg.current?.showModal(); };
  const go = (href: string) => { dlg.current?.close(); router.push(href); };

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target as HTMLElement)?.tagName ?? "");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) { e.preventDefault(); open(); }
    };
    addEventListener("keydown", key);
    addEventListener("suche", open);
    return () => { removeEventListener("keydown", key); removeEventListener("suche", open); };
  }, []);

  return (
    <>
      <dialog ref={dlg} aria-label="Suche" onClick={(e) => e.target === dlg.current && dlg.current?.close()} className="m-0 mx-auto mt-[8vh] w-[min(40rem,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-3xl bg-white p-0 text-ink shadow-2xl backdrop:bg-ink/50 backdrop:backdrop-blur-sm">
        <div className="flex items-center gap-3 border-b border-line px-5">
          <Icon className="size-5 shrink-0 text-muted" aria-hidden />
          <input
            type="search" name="suche" autoComplete="off" spellCheck={false} enterKeyHint="go" aria-label="Wonach suchen Sie?" placeholder="Holding, Lohn, E-Rechnung …"
            value={q} onChange={(e) => { setQ(e.target.value); setN(0); }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setN((n + 1) % Math.max(hits.length, 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setN((n - 1 + hits.length) % Math.max(hits.length, 1)); }
              if (e.key === "Enter" && hits[n]) { e.preventDefault(); go(hits[n].href); }
            }}
            className="min-h-16 w-full min-w-0 bg-transparent text-lg outline-none placeholder:text-muted/70 [&::-webkit-search-cancel-button]:hidden"
          />
          <button type="button" onClick={() => dlg.current?.close()} aria-label="Suche schließen" className="-mr-2 flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-paper"><X className="size-5" aria-hidden /></button>
        </div>
        <div className="max-h-[min(60vh,28rem)] overflow-y-auto overscroll-contain p-2" aria-live="polite">
          {!q && <p className="px-3 pt-2 pb-1 text-sm text-muted">Häufig gesucht</p>}
          {hits.length ? (
            <ul>
              {hits.map((h, i) => (
                <li key={h.href}>
                  <a href={h.href} onClick={(e) => { e.preventDefault(); go(h.href); }} onMouseMove={() => setN(i)} className={`flex items-center gap-4 rounded-2xl px-3 py-3 ${i === n ? "bg-paper" : ""}`}>
                    <span className="min-w-0 flex-1"><span className="block truncate font-semibold tracking-[-0.01em]">{h.t}</span><span className="block truncate text-[0.95rem] text-muted">{h.d}</span></span>
                    <span className="shrink-0 text-sm text-muted max-sm:hidden">{h.g}</span>
                    <ArrowRight className={`size-4 shrink-0 text-red ${i === n ? "" : "invisible"}`} aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-3 py-6 text-muted">Dazu haben wir nichts gefunden. <a href="/kontakt" onClick={(e) => { e.preventDefault(); go("/kontakt"); }} className="font-semibold text-ink underline underline-offset-4">Fragen Sie uns direkt.</a></p>
          )}
        </div>
      </dialog>
    </>
  );
}
