import "server-only";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";

export type Article = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  category: string;
  date: string;
  updated: string;
  answer: string;
  points: string[];
  faq: { q: string; a: string }[];
  sources: { t: string; u: string }[];
  service: string;
  minutes: number;
  html: string;
  toc: { id: string; t: string }[];
};

const DIR = path.join(process.cwd(), "content/steuerwissen");
const slugify = (s: string) =>
  s.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function load(file: string): Article {
  const { data, content } = matter(readFileSync(path.join(DIR, file), "utf8"));
  const toc: Article["toc"] = [];
  const md = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        const id = slugify(text.replace(/<[^>]+>/g, ""));
        if (depth === 2) toc.push({ id, t: text.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"') });
        return `<h${depth} id="${id}">${text}</h${depth}>`;
      },
    },
  });
  const html = (md.parse(content) as string).replace(/<table>/g, '<div class="scroll-x" tabindex="0" role="region" aria-label="Tabelle"><table>').replace(/<\/table>/g, "</table></div>");
  return { ...(data as Omit<Article, "slug" | "minutes" | "html" | "toc">), slug: file.replace(/\.md$/, ""), minutes: Math.max(2, Math.round(content.split(/\s+/).length / 200)), html, toc };
}

/** Alle Artikel, neueste zuerst. Neuer Artikel = neue .md-Datei in content/steuerwissen. */
export const ARTICLES: Article[] = readdirSync(DIR)
  .filter((f) => f.endsWith(".md"))
  .map(load)
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

export const article = (slug: string) => ARTICLES.find((a) => a.slug === slug);
export const dateDe = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
