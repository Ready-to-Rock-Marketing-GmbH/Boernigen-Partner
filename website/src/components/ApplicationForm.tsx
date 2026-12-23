"use client";
import Link from "next/link";
import { useState } from "react";
import { Paperclip } from "lucide-react";
import { KANZLEI } from "@/lib/site";
import { AmpMark } from "./visuals/AmpMark";
import { Failed, Field, Trap, check, focusFirst } from "./form";

const EXP = ["Einstieg", "1 bis 3 Jahre", "4 bis 7 Jahre", "Über 7 Jahre"];
const MAX = 4 * 1024 * 1024;

export function ApplicationForm({ stelle }: { stelle: string }) {
  const [err, setErr] = useState<string[]>([]);
  const [state, setState] = useState<"idle" | "busy" | "done" | "fail">("idle");
  const [file, setFile] = useState("");
  const [name, setName] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const bad = check(fd, ["name", "email", "telefon"]);
    if (!fd.get("erfahrung")) bad.push("erfahrung");
    if (!fd.get("datenschutz")) bad.push("datenschutz");
    const f = fd.get("lebenslauf") as File | null;
    if (f && f.size > MAX) bad.push("lebenslauf");
    setErr(bad);
    if (bad.length) return focusFirst(bad);
    setName(String(fd.get("name")).split(" ")[0]);
    setState("busy");
    try {
      const r = await fetch("/api/bewerbung", { method: "POST", body: fd });
      setState(r.ok ? "done" : "fail");
    } catch {
      setState("fail");
    }
  }

  if (state === "done")
    return (
      <div role="status" ref={(el) => el?.scrollIntoView({ block: "center", behavior: "instant" })} className="rounded-[2rem] bg-white p-8 text-ink sm:p-12">
        <AmpMark className="size-16" />
        <p className="headline mt-6">Danke, {name}!</p>
        <p className="lede mt-4 text-muted">Deine Bewerbung ist angekommen. Wir melden uns persönlich bei dir.</p>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate className="relative mx-auto w-full max-w-xl min-w-0 space-y-4 rounded-[2rem] bg-white p-5 text-ink sm:p-8 lg:ml-auto lg:mr-0">
      <Trap />
      <input type="hidden" name="stelle" value={stelle} />
      <Field label="Dein Name" name="name" autoComplete="name" error={err.includes("name")} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="E-Mail" name="email" type="email" autoComplete="email" error={err.includes("email")} />
        <Field label="Telefon" name="telefon" type="tel" autoComplete="tel" error={err.includes("telefon")} />
      </div>
      <fieldset>
        <legend className="text-[0.95rem] font-semibold">Berufserfahrung</legend>
        <div className={`mt-2 grid grid-cols-2 gap-2 rounded-2xl sm:grid-cols-4 ${err.includes("erfahrung") ? "p-1 ring-2 ring-red" : ""}`}>
          {EXP.map((x, i) => <label key={x} className="flex min-h-11 cursor-pointer items-center justify-center rounded-full bg-paper px-2 text-center text-[0.95rem] font-medium whitespace-nowrap transition-colors hover:bg-paper-200 has-checked:hover:bg-ink ring-1 ring-ink/15 ring-inset has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-red"><input type="radio" name="erfahrung" value={x} id={i ? undefined : "f-erfahrung"} className="sr-only" />{x}</label>)}
        </div>
        {err.includes("erfahrung") && <p className="mt-1.5 text-[0.95rem] font-medium text-red-600">Bitte auswählen.</p>}
      </fieldset>
      <div>
        <label className={`flex min-h-13 cursor-pointer items-center gap-3 rounded-2xl border-2 border-dashed px-4 py-2 transition-colors hover:bg-paper has-focus-visible:outline-2 has-focus-visible:outline-red ${err.includes("lebenslauf") ? "border-red" : "border-ink/20"}`}>
          <Paperclip className="size-5 shrink-0 text-red" aria-hidden />
          <span className="min-w-0 truncate"><span className="font-semibold">{file || "Lebenslauf anhängen"}</span>{!file && <span className="text-sm text-muted"> (freiwillig, bis 4 MB)</span>}</span>
          <input type="file" id="f-lebenslauf" name="lebenslauf" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" className="sr-only" onChange={(e) => setFile(e.target.files?.[0]?.name ?? "")} />
        </label>
        {err.includes("lebenslauf") && <p className="mt-1.5 text-[0.95rem] font-medium text-red-600">Die Datei ist größer als 4 MB.</p>}
      </div>
      <Field label="Magst du noch etwas loswerden?" name="nachricht" textarea rows={2} optional />
      <label className="flex cursor-pointer gap-3 text-sm leading-relaxed text-muted">
        <input type="checkbox" name="datenschutz" id="f-datenschutz" aria-invalid={err.includes("datenschutz") || undefined} className="mt-0.5 size-5.5 shrink-0 accent-red aria-invalid:outline-2 aria-invalid:outline-red" />
        <span>Ich habe die <Link href="/datenschutzerklaerung" target="_blank" className="underline">Datenschutzerklärung</Link> gelesen und bin einverstanden, dass meine Angaben für die Bewerbung verarbeitet werden.</span>
      </label>
      {state === "fail" && <Failed mail={KANZLEI.emailKarriere} />}
      <button type="submit" disabled={state === "busy"} className="min-h-13 w-full rounded-full bg-red px-7 text-base font-semibold text-white transition-colors hover:bg-red-600 disabled:opacity-60">{state === "busy" ? "Wird gesendet …" : "Bewerbung abschicken"}</button>
      <p className="text-center text-sm text-muted">Kein Anschreiben nötig.</p>
    </form>
  );
}
