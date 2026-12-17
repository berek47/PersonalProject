import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { collections, products } from "@/lib/products";
import { PageHero } from "@/components/shop/PageHero";
import { ProductGrid } from "@/components/shop/ProductGrid";

export function generateStaticParams() {
  return Object.keys(collections).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = collections[slug];
  return c ? { title: c.title, description: c.blurb } : {};
}

export default function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[80vh]" />}>
      <CollectionContent params={params} />
    </Suspense>
  );
}

async function CollectionContent({ params }: { params: PageProps<"/collections/[slug]">["params"] }) {
  const { slug } = await params;
  const c = collections[slug];
  if (!c) notFound();
  const slugs = products.filter(c.filter).map((p) => p.slug);
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} blurb={c.blurb} image={c.image} />
      <section className="container-lux py-16">
        <ProductGrid slugs={slugs} showFilters={false} />
      </section>
    </>
  );
}
