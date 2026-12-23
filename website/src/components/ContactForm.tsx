"use client";
import Link from "next/link";
import { useState } from "react";
import { AmpMark } from "./visuals/AmpMark";
import { Failed, Field, Trap, check, focusFirst } from "./form";

export function ContactForm() {
  const [err, setErr] = useState<string[]>([]);
  const [state, setState] = useState<"idle" | "busy" | "done" | "fail">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const bad = check(fd, ["name", "email", "nachricht"]);
    if (!fd.get("datenschutz")) bad.push("datenschutz");
    setErr(bad);
    if (bad.length) return focusFirst(bad);
    setState("busy");
    try {
      const r = await fetch("/api/kontakt", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...Object.fromEntries(fd), datenschutz: true }) });
      setState(r.ok ? "done" : "fail");
    } catch {
      setState("fail");
    }
  }
  if (state === "done")
    return <div role="status" ref={(el) => el?.scrollIntoView({ block: "center", behavior: "instant" })} className="rounded-[2rem] bg-white p-8 ring-1 ring-line sm:p-12"><AmpMark className="size-16" /><p className="headline mt-6">Angekommen.</p><p className="lede mt-4 text-muted">Danke für Ihre Nachricht. Wir melden uns bei Ihnen.</p></div>;
  return (
    <form onSubmit={submit} noValidate className="relative space-y-6 rounded-[2rem] bg-white p-6 ring-1 ring-line sm:p-10">
      <Trap />
      <h2 className="title">Schreiben Sie uns.</h2>
      <Field label="Name" name="name" autoComplete="name" error={err.includes("name")} />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="E-Mail" name="email" type="email" autoComplete="email" error={err.includes("email")} />
        <Field label="Telefon" name="telefon" type="tel" autoComplete="tel" optional />
      </div>
      <Field label="Ihre Nachricht" name="nachricht" textarea error={err.includes("nachricht")} />
      <label className="flex cursor-pointer gap-3 text-[0.95rem] leading-relaxed text-muted">
        <input type="checkbox" name="datenschutz" id="f-datenschutz" aria-invalid={err.includes("datenschutz") || undefined} className="mt-0.5 size-5.5 shrink-0 accent-red aria-invalid:outline-2 aria-invalid:outline-red" />
        <span>Ich habe die <Link href="/datenschutzerklaerung" target="_blank" className="underline">Datenschutzerklärung</Link> gelesen und bin einverstanden, dass meine Angaben zur Beantwortung verarbeitet werden.</span>
      </label>
      {state === "fail" && <Failed />}
      <button type="submit" disabled={state === "busy"} className="min-h-14 w-full rounded-full bg-red px-7 text-lg font-semibold text-white transition-colors hover:bg-red-600 disabled:opacity-60">{state === "busy" ? "Wird gesendet …" : "Nachricht senden"}</button>
    </form>
  );
}
