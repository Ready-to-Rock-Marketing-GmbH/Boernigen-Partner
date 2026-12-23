import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/articles";
import { JOBS } from "@/lib/jobs";
import { SERVICES } from "@/lib/services";
import { SITE_URL, STANDORTE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const p = (path: string, priority: number, lastModified?: string) => ({ url: `${SITE_URL}${path}`, priority, ...(lastModified ? { lastModified } : {}) });
  return [
    p("", 1), p("/leistungen", 0.9),
    ...SERVICES.map((s) => p(`/leistungen/${s.slug}`, 0.9)),
    p("/steuerberater-wechseln", 0.9), p("/kanzlei", 0.7), p("/karriere", 0.8),
    ...JOBS.map((j) => p(`/karriere/${j.slug}`, 0.7, j.posted)),
    p("/steuerwissen", 0.8, ARTICLES[0].updated),
    ...ARTICLES.map((a) => p(`/steuerwissen/${a.slug}`, 0.7, a.updated)),
    ...STANDORTE.map((s) => p(`/standorte/${s.slug}`, 0.7)),
    p("/erstgespraech", 0.8), p("/kontakt", 0.6), p("/mandanten", 0.3), p("/impressum", 0.1), p("/datenschutzerklaerung", 0.1),
  ];
}
