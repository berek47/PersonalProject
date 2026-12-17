import type { Metadata } from "next";
import { PageHero } from "@/components/shop/PageHero";
import { ProductGrid } from "@/components/shop/ProductGrid";

export const metadata: Metadata = { title: "Shop All", description: "Shop handcrafted habesha kemis, men's wear and wedding attire." };

export default function ShopPage() {
  return (
    <>
      <PageHero eyebrow="Shop" title="Shop All" blurb="Every kemis, tunic and accessory we make." image="/images/hero-dark.webp" />
      <section className="container-lux py-16">
        <ProductGrid />
      </section>
    </>
  );
}
