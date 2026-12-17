import type { Metadata } from "next";
import { Runway } from "@/components/runway/Runway";
import { PageHero } from "@/components/shop/PageHero";
import { ProductGrid } from "@/components/shop/ProductGrid";

export const metadata: Metadata = { title: "Lookbook", description: "See every look on our 3D runway and shop each piece." };

export default function LookbookPage() {
  return (
    <>
      <PageHero eyebrow="Lookbook" title="The Tibeb Runway" blurb="Scroll or swipe through eight looks and shop every piece in each one." />
      <Runway id="lookbook-runway" />
      <section className="container-lux py-20">
        <ProductGrid />
      </section>
    </>
  );
}
