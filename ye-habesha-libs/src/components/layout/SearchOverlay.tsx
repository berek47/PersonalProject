"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";
import { useUI } from "@/store/ui";
import { products } from "@/lib/products";
import { formatPrice } from "@/lib/site";

const suggestions = ["Kemis", "Wedding", "Men", "Netela", "Emerald", "Gold"];

export function SearchOverlay() {
  const open = useUI((s) => s.searchOpen);
  const setSearch = useUI((s) => s.setSearch);
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => input.current?.focus(), 150);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setSearch(false);
    document.addEventListener("keydown", esc);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", esc);
    };
  }, [open, setSearch]);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return products.slice(0, 4);
    return products.filter((p) =>
      [p.name, p.short, p.palette, ...p.categories, ...p.pieces.map((x) => x.name)].join(" ").toLowerCase().includes(s),
    );
  }, [q]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] overflow-y-auto bg-bg/97 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="container-lux py-8">
            <div className="flex justify-end">
              <button onClick={() => setSearch(false)} className="grid h-11 w-11 place-items-center rounded-full border border-line hover:border-gold" aria-label="Close search">
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
            <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="mx-auto mt-6 max-w-3xl">
              <p className="eyebrow">Search</p>
              <label className="mt-4 flex items-center gap-4 border-b border-line-strong pb-4 focus-within:border-gold">
                <Search className="h-7 w-7 text-gold" strokeWidth={1.3} />
                <input
                  ref={input}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Kemis, netela, wedding…"
                  className="w-full bg-transparent font-serif text-3xl outline-none placeholder:text-muted/60 sm:text-5xl"
                />
              </label>
              <div className="mt-5 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button key={s} onClick={() => setQ(s)} className="rounded-full border border-line px-4 py-1.5 text-xs tracking-wider text-muted transition hover:border-gold hover:text-gold">
                    {s}
                  </button>
                ))}
              </div>

              <p className="mt-10 text-xs uppercase tracking-[0.2em] text-muted">{q ? `${results.length} result(s)` : "Popular right now"}</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {results.map((p, i) => (
                  <motion.li key={p.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                    <Link href={`/product/${p.slug}`} onClick={() => setSearch(false)} className="card-lux group flex items-center gap-4 p-3 transition hover:border-gold">
                      <div className="stage-bg relative h-24 w-18 shrink-0 overflow-hidden rounded">
                        <Image src={p.image} alt={p.name} fill sizes="72px" className="object-contain" />
                      </div>
                      <div className="flex-1">
                        <p className="font-serif text-xl">{p.name}</p>
                        <p className="text-sm text-gold">{formatPrice(p.price)}</p>
                      </div>
                      <ArrowRight className="mr-2 h-4 w-4 text-gold transition-transform group-hover:translate-x-1" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              {q && results.length === 0 && <p className="mt-6 text-muted">Nothing found for “{q}”. Try “kemis” or “wedding”.</p>}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
