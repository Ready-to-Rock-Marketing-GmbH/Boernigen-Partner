import Link from "next/link";
import type { Article } from "@/lib/articles";
import { dateDe } from "@/lib/articles";
import { ArtCover } from "./visuals/ArtCover";

export function ArticleCard({ a, big }: { a: Article; big?: boolean }) {
  return (
    <article className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-line ${big ? "lg:grid lg:grid-cols-[1.1fr_1fr]" : ""}`}>
      <ArtCover slug={a.slug} className={big ? "aspect-[16/10] w-full lg:aspect-auto lg:h-full lg:min-h-96" : "aspect-[16/10] w-full"} />
      <div className={`flex flex-1 flex-col ${big ? "justify-center p-7 sm:p-11" : "p-6 sm:p-7"}`}>
        <p className="text-sm text-muted"><span className="font-semibold text-moss">{a.category}</span><span className="ml-3 inline-block whitespace-nowrap">{a.minutes} Min. Lesezeit</span></p>
        <h3 className={`mt-3 ${big ? "title sm:text-3xl sm:leading-[1.12]" : "text-xl leading-snug font-semibold tracking-[-0.02em]"}`}>
          <Link href={`/steuerwissen/${a.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-red group-hover:decoration-2 group-hover:underline-offset-4">{a.h1}</Link>
        </h3>
        <p className={`mt-3 leading-relaxed text-muted ${big ? "text-lg" : "line-clamp-3"}`}>{a.description}</p>
        <p className="mt-auto pt-5 text-sm text-muted">Stand: <time dateTime={a.updated}>{dateDe(a.updated)}</time></p>
      </div>
    </article>
  );
}
