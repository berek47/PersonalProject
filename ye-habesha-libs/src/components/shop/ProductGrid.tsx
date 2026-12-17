"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { products, type Product } from "@/lib/products";
import { ProductCard } from "./ProductCard";

const filters = [
  { key: "all", label: "All" },
  { key: "women", label: "Women" },
  { key: "men", label: "Men" },
  { key: "wedding", label: "Wedding" },
] as const;

const sorts = {
  featured: (a: Product, b: Product) => a.look - b.look,
  "price-asc": (a: Product, b: Product) => a.price - b.price,
  "price-desc": (a: Product, b: Product) => b.price - a.price,
};

export function ProductGrid({ slugs, showFilters = true }: { slugs?: string[]; showFilters?: boolean }) {
  const [filter, setFilter] = useState<(typeof filters)[number]["key"]>("all");
  const [sort, setSort] = useState<keyof typeof sorts>("featured");

  const list = useMemo(() => {
    let l = slugs ? products.filter((p) => slugs.includes(p.slug)) : products;
    if (filter !== "all") l = l.filter((p) => p.categories.includes(filter));
    return [...l].sort(sorts[sort]);
  }, [slugs, filter, sort]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        {showFilters ? (
          <div className="flex flex-wrap gap-1">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`relative rounded-full px-4 py-2 text-xs uppercase tracking-[0.16em] transition ${filter === f.key ? "text-on-gold" : "text-muted hover:text-gold"}`}
              >
                {filter === f.key && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-0 rounded-full bg-gold" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <span className="relative">{f.label}</span>
              </button>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted">{list.length} pieces</p>
        )}
        <label className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-muted">
          Sort
          <select value={sort} onChange={(e) => setSort(e.target.value as keyof typeof sorts)} className="rounded border border-line bg-surface px-3 py-2 text-xs normal-case tracking-normal text-text outline-none focus:border-gold">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>
      </div>
      <motion.div layout className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
        {list.map((p, i) => (
          <motion.div key={p.slug} layout transition={{ duration: 0.5 }}>
            <ProductCard product={p} index={i % 4} />
          </motion.div>
        ))}
      </motion.div>
      {list.length === 0 && <p className="py-20 text-center text-muted">No pieces here yet. New arrivals are on the way.</p>}
    </div>
  );
}
