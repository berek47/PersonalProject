"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Heart, Plus } from "lucide-react";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/site";
import { useWishlist } from "@/store/wishlist";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import { useHydrated } from "@/lib/hooks";

const quickSizes = ["S", "M", "L", "XL"];

export function WishButton({ id, name, className = "" }: { id: string; name: string; className?: string }) {
  const hydrated = useHydrated();
  const { ids, toggle } = useWishlist();
  const notify = useUI((s) => s.notify);
  const on = hydrated && ids.includes(id);
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(id);
        notify(on ? `Removed ${name} from wishlist` : `Saved ${name} to wishlist`);
      }}
      aria-pressed={on}
      aria-label={on ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
      className={`grid h-9 w-9 place-items-center rounded-full border border-line bg-bg/60 backdrop-blur transition hover:border-gold hover:text-gold ${on ? "text-gold" : "text-text/80"} ${className}`}
    >
      <motion.span key={String(on)} initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 15 }}>
        <Heart className="h-4 w-4" strokeWidth={1.6} fill={on ? "currentColor" : "none"} />
      </motion.span>
    </button>
  );
}

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const add = useCart((s) => s.add);
  const { setCart, notify } = useUI();

  const quickAdd = (size: string) => {
    add({ id: product.slug, slug: product.slug, name: product.name, price: product.price, image: product.image, size });
    notify(`${product.name} (${size}) added to bag`);
    setTimeout(() => setCart(true), 350);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5% 0px" }}
      transition={{ duration: 0.9, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group card-lux relative overflow-hidden transition-[border-color,transform,box-shadow] duration-500 hover:-translate-y-1 hover:border-line-strong hover:shadow-2xl hover:shadow-black/25"
    >
      <Link href={`/product/${product.slug}`} className="block">
        <div className="stage-bg relative aspect-[4/5] overflow-hidden">
          {/* arch frame */}
          <div className="absolute inset-x-[14%] bottom-0 top-[8%] rounded-t-full border border-line opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-contain object-bottom pt-4 transition-transform duration-[1.2s] ease-lux group-hover:scale-[1.06]"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-surface/70 to-transparent" />
          {product.isNew && (
            <span className="absolute left-3 top-3 rounded-full border border-line-strong bg-bg/60 px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.18em] text-gold backdrop-blur">
              New
            </span>
          )}
        </div>
        <div className="px-4 pb-5 pt-4 text-center">
          <h3 className="text-[0.95rem] text-text">{product.name}</h3>
          <p className="mt-1.5 font-medium text-gold">{formatPrice(product.price)}</p>
        </div>
      </Link>

      <WishButton id={product.slug} name={product.name} className="absolute right-3 top-3" />

      {/* quick add */}
      <div className="pointer-events-none absolute inset-x-3 bottom-[5.25rem] translate-y-3 opacity-0 transition-all duration-500 ease-lux group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 max-md:hidden">
        <div className="flex items-center justify-between gap-1 rounded-full border border-line-strong bg-bg/85 p-1 backdrop-blur-md">
          <span className="flex items-center gap-1 pl-3 text-[0.65rem] uppercase tracking-[0.15em] text-muted">
            <Plus className="h-3 w-3" /> Quick add
          </span>
          <div className="flex gap-0.5">
            {quickSizes.map((s) => (
              <button
                key={s}
                onClick={() => quickAdd(s)}
                className="grid h-7 w-7 place-items-center rounded-full text-[0.68rem] transition hover:bg-gold hover:text-on-gold"
                aria-label={`Add ${product.name} size ${s} to bag`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
