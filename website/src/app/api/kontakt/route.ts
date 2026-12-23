import { fail, isMail, str, tooMany } from "@/lib/forms";
import { list, sendMail, table } from "@/lib/mail";
import { KANZLEI } from "@/lib/site";

export async function POST(request: Request) {
  const b = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b || typeof b !== "object") return fail(400, "Ungültige Anfrage.");
  if (b.hp_feld) return Response.json({ ok: true }); // Honeypot
  if (tooMany(request)) return fail(429, "Zu viele Anfragen.");
  const name = str(b.name, 120), email = str(b.email, 160), nachricht = str(b.nachricht, 4000);
  if (!name || !isMail(email) || !nachricht || b.datenschutz !== true) return fail(400, "Bitte alle Pflichtfelder ausfüllen.");
  try {
    await sendMail({
      to: list(process.env.CONTACT_EMAIL, KANZLEI.email),
      subject: `Nachricht über die Website: ${name.replace(/[\r\n]+/g, " ")}`,
      replyTo: email,
      html: `<h2 style="font-family:Arial,sans-serif;color:#1d1b1c">Neue Nachricht über die Website</h2>${table([["Name", name], ["E-Mail", email], ["Telefon", str(b.telefon, 40)], ["Nachricht", nachricht]])}`,
    });
    return Response.json({ ok: true });
  } catch (e) {
    console.error("[kontakt]", e);
    return fail(502, "Übertragung fehlgeschlagen.");
  }
}
