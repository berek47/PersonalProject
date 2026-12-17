import type { Metadata } from "next";
import { PageHero } from "@/components/shop/PageHero";
import { WishlistView } from "@/components/shop/WishlistView";

export const metadata: Metadata = { title: "Wishlist" };

export default function WishlistPage() {
  return (
    <>
      <PageHero eyebrow="My Account" title="Wishlist" blurb="Pieces you have saved on this device." />
      <section className="container-lux py-16">
        <WishlistView />
      </section>
    </>
  );
}
