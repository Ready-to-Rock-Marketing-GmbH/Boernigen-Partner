"use client";
import { KANZLEI } from "@/lib/site";

export const inputCls = "mt-1.5 block min-h-12 w-full rounded-xl border-0 bg-paper px-4 py-3 text-base text-ink ring-1 ring-ink/15 ring-inset placeholder:text-muted/70 focus:ring-2 focus:ring-ink focus:outline-none aria-invalid:ring-2 aria-invalid:ring-red";

export function Field({ label, name, error, optional, textarea, ...p }: { label: string; name: string; error?: boolean; optional?: boolean; textarea?: boolean; rows?: number } & React.InputHTMLAttributes<HTMLInputElement>) {
  const Tag = (textarea ? "textarea" : "input") as "input";
  return (
    <label className="block text-[0.95rem] font-semibold">
      {label}{optional && <span className="font-normal text-muted"> (freiwillig)</span>}
      <Tag name={name} id={`f-${name}`} aria-invalid={error || undefined} aria-describedby={error ? `e-${name}` : undefined} required={!optional} {...(textarea ? { rows: 3 } : {})} {...(p.type === "email" ? { spellCheck: false, autoCapitalize: "none" } : {})} {...p} className={inputCls} />
      {error && <span id={`e-${name}`} className="mt-1.5 block font-medium text-red-600">Bitte ausfüllen{p.type === "email" ? ": eine gültige E-Mail-Adresse" : p.type === "tel" ? ": eine gültige Telefonnummer" : ""}.</span>}
    </label>
  );
}

/** Unsichtbares Feld gegen Spam-Bots */
export const Trap = () => <input type="text" name="hp_feld" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" aria-hidden className="absolute -left-[9999px] size-px" />;

export const check = (fd: FormData, fields: string[]) =>
  fields.filter((f) => {
    const v = String(fd.get(f) ?? "").trim();
    if (f === "email") return !/^\S+@\S+\.\S+$/.test(v);
    if (f === "telefon") return v.replace(/\D/g, "").length < 6;
    return !v;
  });

export function Failed({ mail = KANZLEI.email }: { mail?: string }) {
  return (
    <p role="alert" className="rounded-2xl bg-red-50 px-5 py-4 leading-relaxed text-ink">
      <strong className="font-semibold">Das hat leider nicht geklappt.</strong> Bitte versuchen Sie es noch einmal oder melden Sie sich direkt: <a className="font-semibold underline" href={`mailto:${mail}`}>{mail}</a> oder <a className="font-semibold whitespace-nowrap underline" href={KANZLEI.telefonHref}>{KANZLEI.telefon}</a>.
    </p>
  );
}

export const focusFirst = (names: string[]) => requestAnimationFrame(() => document.getElementById(`f-${names[0]}`)?.focus());
