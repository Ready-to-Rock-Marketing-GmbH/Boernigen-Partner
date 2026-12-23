/** Stammdaten der Kanzlei – einzige Stelle, an der Adresse, Telefon und Links gepflegt werden. */
/** Ohne eigene Angabe gilt die Adresse, unter der Vercel die Seite gerade ausliefert (z. B. die Vorschau-Domain). */
const VERCEL_URL = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || (VERCEL_URL ? `https://${VERCEL_URL}` : "https://www.bup-steuerberater.de")).replace(/\/$/, "");

/** Suchmaschinen erst zulassen, wenn die Seite auf der echten Domain live ist (NEXT_PUBLIC_INDEX=true). */
export const INDEXABLE = process.env.NEXT_PUBLIC_INDEX === "true";

export const KANZLEI = {
  name: "Börnigen & Partners",
  firma: "Börnigen & Partners Steuerberatungsgesellschaft mbH",
  telefon: "+49 89 189 3538 0",
  telefonHref: "tel:+498918935380",
  email: "kanzlei@bup-steuerberater.de",
  emailKarriere: "karriere@bup-steuerberater.de",
  instagram: "https://www.instagram.com/stb_boernigen",
  facebook: "https://www.facebook.com/bupsteuerberater",
  linkedin: "https://www.linkedin.com/company/36685310",
  datevUo: "https://duo.datev.de",
  portal: "https://online.bup-steuerberater.de",
} as const;

export const STANDORTE = [
  {
    slug: "unterfoehring",
    ort: "Unterföhring",
    strasse: "Münchner Str. 123",
    plz: "85774",
    maps: "https://www.google.com/maps/search/?api=1&query=B%C3%B6rnigen+Partner+Steuerberater+M%C3%BCnchner+Str.+123+85774+Unterf%C3%B6hring",
  },
  {
    slug: "haar",
    ort: "Haar",
    strasse: "Münchener Str. 14",
    plz: "85540",
    maps: "https://www.google.com/maps/search/?api=1&query=M%C3%BCnchener+Str.+14+85540+Haar",
  },
] as const;

export const ERSTGESPRAECH = "/erstgespraech";
