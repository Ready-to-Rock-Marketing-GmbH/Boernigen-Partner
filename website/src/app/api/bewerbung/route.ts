import { fail, isMail, isPhone, str, tooMany } from "@/lib/forms";
import { list, sendMail, table } from "@/lib/mail";
import { KANZLEI } from "@/lib/site";

const MAX = 4 * 1024 * 1024;
const TYPES = [".pdf", ".doc", ".docx", ".jpg", ".jpeg", ".png"];

export async function POST(request: Request) {
  const fd = await request.formData().catch(() => null);
  if (!fd) return fail(400, "Ungültige Anfrage.");
  if (fd.get("hp_feld")) return Response.json({ ok: true }); // Honeypot
  if (tooMany(request)) return fail(429, "Zu viele Anfragen.");
  const name = str(fd.get("name"), 120), email = str(fd.get("email"), 160), telefon = str(fd.get("telefon"), 40);
  if (!name || !isMail(email) || !isPhone(telefon) || !fd.get("datenschutz")) return fail(400, "Bitte alle Pflichtfelder ausfüllen.");

  const attachments = [];
  const file = fd.get("lebenslauf");
  if (file instanceof File && file.size > 0) {
    const ext = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
    if (file.size > MAX || !TYPES.includes(ext)) return fail(400, "Datei zu groß oder falsches Format.");
    attachments.push({ filename: file.name.replace(/[^\p{L}\p{N}._ -]/gu, "_").slice(-100), content: Buffer.from(await file.arrayBuffer()) });
  }
  const stelle = str(fd.get("stelle"), 160) || "Initiativbewerbung";
  try {
    await sendMail({
      to: list(process.env.BEWERBUNG_EMAIL, KANZLEI.emailKarriere),
      subject: `Neue Bewerbung: ${stelle}, ${name}`.replace(/[\r\n]+/g, " "),
      replyTo: email,
      attachments,
      html: `<h2 style="font-family:Arial,sans-serif;color:#1d1b1c">Neue Bewerbung über die Website</h2>${table([["Stelle", stelle], ["Name", name], ["E-Mail", email], ["Telefon", telefon], ["Berufserfahrung", str(fd.get("erfahrung"), 60)], ["Nachricht", str(fd.get("nachricht"), 3000)], ["Lebenslauf", attachments[0]?.filename ?? "nicht angehängt"]])}`,
    });
    return Response.json({ ok: true });
  } catch (e) {
    console.error("[bewerbung]", e);
    return fail(502, "Übertragung fehlgeschlagen.");
  }
}
