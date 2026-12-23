import { fail, isMail, isPhone, str, tooMany } from "@/lib/forms";
import { QUESTIONS, isDisqualified, leadScore, type Answers } from "@/lib/funnel";
import { buildPayload, deliverLead } from "@/lib/leads";

export const maxDuration = 30;
const seen = new Set<string>();

/** Erstgespräch: prüft die Vorqualifizierung und übergibt an Kanzlei Brands OS bzw. E-Mail. */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body || typeof body !== "object") return fail(400, "Ungültige Anfrage.");
  if (body.website) return Response.json({ ok: true }); // Honeypot
  if (tooMany(request)) return fail(429, "Zu viele Anfragen.");

  const leadId = str(body.leadId, 64);
  if (!/^[a-zA-Z0-9-]{8,64}$/.test(leadId)) return fail(400, "Ungültige Anfrage.");
  if (seen.has(leadId)) return Response.json({ ok: true });

  const raw = (body.answers ?? {}) as Record<string, unknown>;
  const answers: Answers = {};
  for (const q of QUESTIONS) {
    const allowed = new Set(q.options.map((o) => o.value));
    const v = raw[q.id];
    if (q.multi && Array.isArray(v)) answers[q.id] = v.filter((x): x is string => typeof x === "string" && allowed.has(x));
    else if (typeof v === "string" && allowed.has(v)) answers[q.id] = v;
  }
  if (isDisqualified(answers)) return fail(422, "Anfrage passt nicht zu den Kriterien.");

  const c = (body.kontakt ?? {}) as Record<string, unknown>;
  const kontakt = {
    vorname: str(c.vorname, 80),
    nachname: str(c.nachname, 80),
    firma: str(c.firma, 160),
    email: str(c.email, 160),
    telefon: str(c.telefon, 40),
    erreichbarkeit: str(c.erreichbarkeit, 80) || undefined,
  };
  if (!kontakt.vorname || !kontakt.nachname || !kontakt.firma || !isMail(kontakt.email) || !isPhone(kontakt.telefon) || body.consent !== true)
    return fail(400, "Bitte alle Pflichtfelder ausfüllen.");

  const { delivered } = await deliverLead(
    buildPayload({ leadId, answers, kontakt, nachricht: str(body.nachricht, 2000) || undefined, score: leadScore(answers), imZielgebiet: null, tracking: {}, consentText: str(body.consentText, 600) }),
  );
  if (!delivered) return fail(502, "Übertragung fehlgeschlagen.");
  seen.add(leadId);
  if (seen.size > 500) seen.delete(seen.values().next().value!);
  return Response.json({ ok: true });
}
