"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { allPieces, products } from "@/lib/products";
import { formatPrice } from "@/lib/site";
import { useHydrated } from "@/lib/hooks";
import { useWishlist } from "@/store/wishlist";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import { ProductCard, WishButton } from "./ProductCard";

export function WishlistView() {
  const hydrated = useHydrated();
  const ids = useWishlist((s) => s.ids);
  const add = useCart((s) => s.add);
  const notify = useUI((s) => s.notify);
  if (!hydrated) return <div className="h-64" />;
  const looks = products.filter((p) => ids.includes(p.slug));
  const pieces = allPieces.filter((p) => ids.includes(p.id));

  if (!looks.length && !pieces.length)
    return (
      <div className="flex flex-col items-center gap-5 py-16 text-center">
        <Heart className="h-12 w-12 text-gold" strokeWidth={1} />
        <p className="font-serif text-3xl">Nothing saved yet</p>
        <p className="text-muted">Tap the heart on any piece to keep it here.</p>
        <Link href="/shop" className="btn-gold">Discover Collection</Link>
      </div>
    );

  return (
    <div className="space-y-14">
      {looks.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {looks.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      )}
      {pieces.length > 0 && (
        <div>
          <p className="eyebrow mb-5">Saved pieces</p>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {pieces.map((p) => (
              <li key={p.id} className="card-lux flex items-center gap-4 p-3">
                <Link href={`/product/${p.product.slug}`} className="stage-bg relative h-20 w-20 shrink-0 overflow-hidden rounded">
                  <Image src={p.image} alt={p.name} fill sizes="80px" className="object-contain p-1.5" />
                </Link>
                <div className="flex-1">
                  <p className="text-sm">{p.name}</p>
                  <p className="text-sm text-gold">{formatPrice(p.price)}</p>
                </div>
                <WishButton id={p.id} name={p.name} />
                <button
                  onClick={() => {
                    add({ id: p.id, slug: p.product.slug, name: p.name, price: p.price, image: p.image });
                    notify(`${p.name} added to bag`);
                  }}
                  className="grid h-9 w-9 place-items-center rounded-full border border-line hover:border-gold hover:bg-gold hover:text-on-gold"
                  aria-label={`Add ${p.name} to bag`}
                >
                  <Plus className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
