import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { infoPages } from "@/lib/info";
import { PageHero } from "@/components/shop/PageHero";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return Object.keys(infoPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/info/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = infoPages[slug];
  return p ? { title: p.title, description: p.intro } : {};
}

export default function InfoPage({ params }: PageProps<"/info/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[80vh]" />}>
      <InfoContent params={params} />
    </Suspense>
  );
}

async function InfoContent({ params }: { params: PageProps<"/info/[slug]">["params"] }) {
  const { slug } = await params;
  const page = infoPages[slug];
  if (!page) notFound();
  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} blurb={page.intro} />
      <section className="container-lux max-w-3xl py-16">
        <div className="space-y-10">
          {page.sections.map((s) => (
            <div key={s.h}>
              <h2 className="font-serif text-2xl">{s.h}</h2>
              <p className="mt-3 leading-relaxed text-muted">{s.p}</p>
            </div>
          ))}
          {page.table && (
            <div className="overflow-x-auto rounded-md border border-line">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface-2">
                  <tr>
                    {page.table.head.map((h) => (
                      <th key={h} className="px-5 py-3 font-display text-xs tracking-[0.15em] text-gold">{h.toUpperCase()}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {page.table.rows.map((r) => (
                    <tr key={r[0]} className="border-t border-line">
                      {r.map((c, i) => (
                        <td key={i} className={`px-5 py-3 ${i === 0 ? "font-medium" : "text-muted"}`}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        <div className="card-lux mt-14 flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
          <p className="text-sm text-muted">Still have a question? Message us.</p>
          <div className="flex gap-2">
            <a href={site.whatsapp} target="_blank" rel="noreferrer" className="btn-gold px-5">WhatsApp</a>
            <Link href="/contact" className="btn-ghost px-5">Contact</Link>
          </div>
        </div>
      </section>
    </>
  );
}
