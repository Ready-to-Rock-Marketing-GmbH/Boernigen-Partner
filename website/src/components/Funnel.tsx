"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { QUESTIONS, isDisqualified, type Answers } from "@/lib/funnel";
import { AmpMark } from "./visuals/AmpMark";
import { Failed, Field, Trap, check, focusFirst } from "./form";

const CONSENT = "Ich habe die Datenschutzerklärung gelesen und bin einverstanden, dass meine Angaben zur Bearbeitung der Anfrage verarbeitet werden.";
const TIMES = ["Vormittags", "Mittags", "Nachmittags", "Egal"];
const FIELDS = ["vorname", "nachname", "firma", "email", "telefon"];

export function Funnel({ embedded }: { embedded?: boolean } = {}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [err, setErr] = useState<string[]>([]);
  const [state, setState] = useState<"idle" | "busy" | "done" | "fail" | "out">("idle");
  const [name, setName] = useState("");
  const id = useRef("");
  const head = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  const total = QUESTIONS.length + 1;
  const q = QUESTIONS[step];

  // Antworten überstehen ein versehentliches Neuladen oder Zurück (nur in diesem Tab, nichts wird übertragen)
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem("erstgespraech") ?? "null");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- einmaliges Wiederherstellen aus dem Browser-Speicher
      if (saved && typeof saved.step === "number" && saved.step <= QUESTIONS.length) { setAnswers(saved.answers ?? {}); setStep(saved.step); }
    } catch { /* kein Speicher verfügbar */ }
  }, []);
  useEffect(() => {
    try {
      if (state === "done" || state === "out") sessionStorage.removeItem("erstgespraech");
      else if (step > 0) sessionStorage.setItem("erstgespraech", JSON.stringify({ step, answers }));
    } catch { /* kein Speicher verfügbar */ }
  }, [step, answers, state]);

  // Beim Schrittwechsel Fokus auf die neue Frage, damit Tastatur und Vorlesehilfen folgen
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (state === "busy" || state === "fail") return;
    head.current?.focus({ preventScroll: true });
    if (embedded) {
      // Eingebettet in einer Seite: nur nachführen, wenn der Kopf der Karte aus dem Bild gerutscht ist
      const card = head.current?.closest("[data-funnel]");
      if (card && card.getBoundingClientRect().top < 70) window.scrollTo({ top: window.scrollY + card.getBoundingClientRect().top - 90, behavior: "instant" });
    } else if (window.scrollY > 120) window.scrollTo({ top: 0, behavior: "instant" });
  }, [step, state, embedded]);

  function pick(v: string) {
    if (q.multi) {
      const cur = (answers[q.id] as string[] | undefined) ?? [];
      return setAnswers({ ...answers, [q.id]: cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v] });
    }
    const next = { ...answers, [q.id]: v };
    setAnswers(next);
    if (isDisqualified(next)) return setState("out");
    setTimeout(() => setStep(step + 1), 160);
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const bad = check(fd, FIELDS);
    if (!fd.get("datenschutz")) bad.push("datenschutz");
    setErr(bad);
    if (bad.length) return focusFirst(bad);
    id.current ||= `web-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    setName(`${fd.get("vorname")}`);
    setState("busy");
    try {
      const r = await fetch("/api/anfrage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leadId: id.current, answers, hp_feld: fd.get("hp_feld"), nachricht: fd.get("nachricht"), consent: true, consentText: CONSENT, kontakt: Object.fromEntries([...FIELDS, "erreichbarkeit"].map((f) => [f, fd.get(f)])) }),
      });
      setState(r.ok ? "done" : "fail");
    } catch {
      setState("fail");
    }
  }

  const box = `rounded-[2rem] bg-white p-6 text-ink ring-1 ring-line ${embedded ? "sm:p-8" : "sm:p-11"}`;
  if (state === "done")
    return (
      <div role="status" data-funnel data-cta className={box}>
        <AmpMark className="size-18" />
        <h2 ref={head} tabIndex={-1} className="headline mt-7 outline-none">Danke, {name}!</h2>
        <p className="lede mt-4 text-muted">Ihre Anfrage ist angekommen. Wir melden uns persönlich bei Ihnen und stimmen einen Termin ab.</p>
        <p className="mt-7 border-t border-line pt-6 text-lg">Bis dahin lesenswert: <Link href="/steuerwissen" className="font-semibold underline decoration-red decoration-2 underline-offset-4">unser Steuerwissen</Link></p>
      </div>
    );
  if (state === "out")
    return (
      <div data-funnel data-cta className={box}>
        <h2 ref={head} tabIndex={-1} className="headline outline-none">Wir sind ehrlich zu Ihnen.</h2>
        <p className="lede mt-5 text-muted">Nach Ihren Angaben sind wir gerade nicht die passende Kanzlei. Unser Angebot ist auf Unternehmen ab 500.000 € Umsatz in bestimmten Rechtsformen und Branchen zugeschnitten.</p>
        <p className="mt-5 text-lg leading-relaxed">Der <a href="https://www.dstv.de" target="_blank" rel="noopener noreferrer" className="font-semibold underline">Deutsche Steuerberaterverband</a> hilft bei der Suche nach einer Kanzlei in Ihrer Nähe.</p>
        <button type="button" onClick={() => setState("idle")} className="mt-8 inline-flex min-h-12 items-center gap-2 font-semibold"><ArrowLeft className="size-5" aria-hidden />Angabe ändern</button>
      </div>
    );

  return (
    <div data-funnel data-cta className={box}>
      <div className="flex items-center gap-5">
        <button type="button" onClick={() => setStep(Math.max(0, step - 1))} disabled={!step || state === "busy"} aria-label="Zurück" className="flex size-12 shrink-0 items-center justify-center rounded-full bg-paper transition-opacity disabled:opacity-30"><ArrowLeft className="size-5" aria-hidden /></button>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-paper-200" role="progressbar" aria-valuenow={step + 1} aria-valuemin={1} aria-valuemax={total} aria-label="Fortschritt"><div className="h-full origin-left rounded-full bg-red transition-transform duration-500 ease-out-expo" style={{ transform: `scaleX(${(step + 1) / total})` }} /></div>
        <span className="text-muted tabular-nums">{step + 1} von {total}</span>
      </div>

      {q ? (
        <div key={q.id} className="rise mt-9">
          <h2 ref={head} tabIndex={-1} className="title outline-none sm:text-3xl">{q.title}</h2>
          {q.subtitle && <p className="mt-2 text-lg text-muted">{q.subtitle}</p>}
          <div className="@container mt-7"><div className={`grid gap-2.5 ${q.options.length > 6 ? "@xl:grid-cols-2" : ""}`}>
            {q.options.map((o) => {
              const a = answers[q.id];
              const on = Array.isArray(a) ? a.includes(o.value) : a === o.value;
              return (
                <button key={o.value} type="button" aria-pressed={on} onClick={() => pick(o.value)} className={`flex min-h-15 min-w-0 items-center gap-4 rounded-2xl px-5 py-3 text-left text-[1.0625rem] leading-snug font-medium transition-colors ${on ? "bg-ink text-white" : "bg-paper hover:bg-paper-200"}`}>
                  <span className={`flex size-6 shrink-0 items-center justify-center ${q.multi ? "rounded-lg" : "rounded-full"} ${on ? "bg-red" : "ring-2 ring-ink/20 ring-inset"}`}>{on && <Check className="size-4" strokeWidth={3.5} aria-hidden />}</span>
                  <span className="min-w-0 hyphens-auto [overflow-wrap:anywhere]">{o.label}</span>
                </button>
              );
            })}
          </div></div>
          {q.multi && <button type="button" onClick={() => setStep(step + 1)} className="mt-7 min-h-14 w-full rounded-full bg-red px-7 text-lg font-semibold text-white transition-colors hover:bg-red-600">{(answers[q.id] as string[] | undefined)?.length ? "Weiter" : "Überspringen"}</button>}
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="rise relative mt-9 space-y-6">
          <Trap />
          <div><h2 ref={head} tabIndex={-1} className="title outline-none sm:text-3xl">Das passt. Wie erreichen wir Sie?</h2><p className="mt-2 text-lg text-muted">Wir melden uns persönlich. Kein Newsletter, kein Callcenter.</p></div>
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="Vorname" name="vorname" autoComplete="given-name" error={err.includes("vorname")} />
            <Field label="Nachname" name="nachname" autoComplete="family-name" error={err.includes("nachname")} />
          </div>
          <Field label="Unternehmen" name="firma" autoComplete="organization" error={err.includes("firma")} />
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label="E-Mail" name="email" type="email" autoComplete="email" error={err.includes("email")} />
            <Field label="Telefon" name="telefon" type="tel" autoComplete="tel" error={err.includes("telefon")} />
          </div>
          <fieldset>
            <legend className="text-[0.95rem] font-semibold">Wann passt ein Anruf? <span className="font-normal text-muted">(freiwillig)</span></legend>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">{TIMES.map((t) => <label key={t} className="flex min-h-13 cursor-pointer items-center justify-center rounded-2xl bg-paper px-2 font-medium ring-1 ring-ink/15 ring-inset has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-red"><input type="radio" name="erreichbarkeit" value={t} className="sr-only" />{t}</label>)}</div>
          </fieldset>
          <Field label="Was sollten wir vorab wissen?" name="nachricht" textarea optional />
          <label className="flex cursor-pointer gap-3 text-[0.95rem] leading-relaxed text-muted">
            <input type="checkbox" name="datenschutz" id="f-datenschutz" aria-invalid={err.includes("datenschutz") || undefined} className="mt-0.5 size-5.5 shrink-0 accent-red aria-invalid:outline-2 aria-invalid:outline-red" />
            <span>Ich habe die <Link href="/datenschutzerklaerung" target="_blank" className="underline">Datenschutzerklärung</Link> gelesen und bin einverstanden, dass meine Angaben zur Bearbeitung der Anfrage verarbeitet werden.</span>
          </label>
          {state === "fail" && <Failed />}
          <button type="submit" disabled={state === "busy"} className="min-h-14 w-full rounded-full bg-red px-7 text-lg font-semibold text-white transition-colors hover:bg-red-600 disabled:opacity-60">{state === "busy" ? "Wird gesendet …" : "Erstgespräch anfragen"}</button>
        </form>
      )}
    </div>
  );
}
