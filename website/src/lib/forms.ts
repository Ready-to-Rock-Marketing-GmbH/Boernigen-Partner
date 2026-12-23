import "server-only";

export const str = (v: unknown, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");
export const isMail = (s: string) => /^\S+@\S+\.\S+$/.test(s);
export const isPhone = (s: string) => s.replace(/\D/g, "").length >= 6;

/** Bremst automatisierte Massenanfragen: höchstens 8 je Absender in 10 Minuten (pro Serverinstanz). */
const hits = new Map<string, number[]>();
export function tooMany(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (!ip) return false;
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 1000) hits.delete(hits.keys().next().value!);
  return recent.length > 8;
}
export const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status });
