"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Minus, Plus, Ruler, ShieldCheck, Truck, Scissors } from "lucide-react";
import { sizes, type Product } from "@/lib/products";
import { formatPrice, site } from "@/lib/site";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import { WishButton } from "./ProductCard";
import { WhatsAppIcon } from "@/components/ui/Icons";

const ease = [0.22, 1, 0.36, 1] as const;

function Accordion({ title, children, open: initial = false }: { title: string; children: React.ReactNode; open?: boolean }) {
  const [open, setOpen] = useState(initial);
  return (
    <div className="border-b border-line">
      <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between py-4 text-left text-sm uppercase tracking-[0.16em]" aria-expanded={open}>
        {title}
        <ChevronDown className={`h-4 w-4 text-gold transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }} className="overflow-hidden">
            <div className="pb-5 text-sm leading-relaxed text-muted">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ProductView({ product }: { product: Product }) {
  const gallery = [{ src: product.image, alt: product.name, look: true }, ...product.pieces.map((p) => ({ src: p.image, alt: p.name, look: false }))];
  const [idx, setIdx] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const add = useCart((s) => s.add);
  const { notify, setCart } = useUI();

  const addToBag = () => {
    if (!size) {
      setSizeError(true);
      return;
    }
    add({ id: product.slug, slug: product.slug, name: product.name, price: product.price, image: product.image, size }, qty);
    notify(`${product.name} added to bag`);
    setTimeout(() => setCart(true), 350);
  };

  const current = gallery[idx];
  const ask = encodeURIComponent(`Hello ${site.name}! I have a question about the ${product.name} (${formatPrice(product.price)}).`);

  return (
    <div className="grid min-w-0 gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      {/* gallery */}
      <div className="flex flex-col-reverse gap-4 sm:flex-row lg:sticky lg:top-24 lg:self-start">
        <div className="flex gap-2 sm:flex-col sm:gap-3">
          {gallery.map((g, i) => (
            <button
              key={g.src}
              onClick={() => setIdx(i)}
              className={`stage-bg relative h-20 w-[calc((100%-1.5rem)/4)] max-w-20 shrink-0 overflow-hidden rounded border transition sm:h-24 sm:w-20 sm:max-w-none ${i === idx ? "border-gold" : "border-line hover:border-line-strong"}`}
              aria-label={`Show ${g.alt}`}
            >
              <Image src={g.src} alt="" fill sizes="80px" className={g.look ? "object-contain pt-1" : "object-contain p-1.5"} />
            </button>
          ))}
        </div>
        <div
          className="stage-bg relative aspect-[4/5] flex-1 cursor-zoom-in overflow-hidden rounded-md border border-line"
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
          }}
          onMouseLeave={() => setZoom(null)}
        >
          <div className="absolute inset-x-[16%] bottom-0 top-[7%] rounded-t-full border border-line" />
          <AnimatePresence mode="wait">
            <motion.div key={current.src} className="absolute inset-0" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease }}>
              <Image
                src={current.src}
                alt={current.alt}
                fill
                preload={idx === 0}
                quality={85}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={`transition-transform duration-300 ${current.look ? "object-contain object-bottom pt-6" : "object-contain p-12"}`}
                style={zoom ? { transform: "scale(1.9)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
              />
            </motion.div>
          </AnimatePresence>
          <WishButton id={product.slug} name={product.name} className="absolute right-4 top-4 h-11 w-11" />
          <span className="absolute left-4 top-4 rounded-full border border-line-strong bg-bg/60 px-3 py-1 font-display text-[0.6rem] tracking-[0.3em] text-gold backdrop-blur">
            LOOK {String(product.look).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* info */}
      <div>
        <nav className="text-xs text-muted" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-gold">Home</Link> <span className="mx-1.5">/</span>
          <Link href={`/collections/${product.categories[0]}`} className="capitalize hover:text-gold">{product.categories[0]}</Link> <span className="mx-1.5">/</span>
          <span className="text-text/80">{product.name}</span>
        </nav>
        <h1 className="mt-5 font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.02]">{product.name}</h1>
        <p className="mt-3 text-2xl text-gold">{formatPrice(product.price)}</p>
        <p className="mt-1 text-sm text-muted">{product.palette}</p>
        <p className="mt-6 max-w-lg leading-relaxed text-text/85">{product.short}</p>

        <div className="mt-8">
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.18em]">Size{size && <span className="text-gold">: {size}</span>}</p>
            <Link href="/info/size-guide" className="flex items-center gap-1.5 text-xs text-muted hover:text-gold">
              <Ruler className="h-3.5 w-3.5" /> Size guide
            </Link>
          </div>
          <motion.div animate={sizeError ? { x: [0, -8, 8, -5, 5, 0] } : {}} transition={{ duration: 0.4 }} className="mt-3 flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button
                key={s}
                onClick={() => {
                  setSize(s);
                  setSizeError(false);
                }}
                className={`h-11 min-w-12 rounded border px-3 text-sm transition ${size === s ? "border-gold bg-gold text-on-gold" : "border-line hover:border-gold"}`}
              >
                {s}
              </button>
            ))}
          </motion.div>
          {sizeError && <p className="mt-2 text-xs text-gold">Please choose a size, or pick “Custom” for made to measure.</p>}
        </div>

        <div className="mt-6 flex gap-3">
          <div className="flex items-center rounded border border-line">
            <button className="grid h-12 w-11 place-items-center hover:text-gold" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity">
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-8 text-center">{qty}</span>
            <button className="grid h-12 w-11 place-items-center hover:text-gold" onClick={() => setQty(qty + 1)} aria-label="Increase quantity">
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <button onClick={addToBag} className="btn-gold flex-1">
            Add to bag
          </button>
        </div>
        <a href={`${site.whatsapp}?text=${ask}`} target="_blank" rel="noreferrer" className="btn-ghost mt-3 w-full">
          <WhatsAppIcon className="h-4 w-4" /> Ask about this piece
        </a>

        <div className="mt-6 grid grid-cols-3 gap-2 text-center text-[0.7rem] text-muted">
          {[
            { Icon: Scissors, t: "Handcrafted" },
            { Icon: Truck, t: "Worldwide delivery" },
            { Icon: ShieldCheck, t: "Quality guaranteed" },
          ].map(({ Icon, t }) => (
            <div key={t} className="flex flex-col items-center gap-2 rounded border border-line px-2 py-3">
              <Icon className="h-4 w-4 text-gold" strokeWidth={1.5} />
              {t}
            </div>
          ))}
        </div>

        <div className="mt-8 border-t border-line">
          <Accordion title="Description" open>
            {product.description}
          </Accordion>
          <Accordion title="Details">
            <ul className="list-inside list-disc space-y-1">
              {product.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </Accordion>
          <Accordion title="Shipping & returns">
            We confirm every order with you on WhatsApp, Telegram or email before you pay, including sizing, delivery time and cost. See our <Link href="/info/shipping" className="text-gold">shipping</Link> and{" "}
            <Link href="/info/returns" className="text-gold">returns</Link> pages.
          </Accordion>
          <Accordion title="Care">Hand wash cold or dry clean. Do not wring. Dry flat in the shade and iron on the reverse, avoiding the embroidery.</Accordion>
        </div>

        <CompleteTheLook product={product} />
      </div>
    </div>
  );
}

function CompleteTheLook({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const notify = useUI((s) => s.notify);
  const extras = product.pieces.slice(1);
  return (
    <div className="mt-10">
      <p className="eyebrow">Complete the look</p>
      <ul className="mt-4 space-y-3">
        {extras.map((p) => (
          <li key={p.id} className="card-lux flex items-center gap-4 p-3">
            <div className="stage-bg relative h-20 w-20 shrink-0 overflow-hidden rounded">
              <Image src={p.image} alt={p.name} fill sizes="80px" className="object-contain p-1.5" />
            </div>
            <div className="flex-1">
              <p className="text-sm">{p.name}</p>
              <p className="text-sm text-gold">{formatPrice(p.price)}</p>
            </div>
            <WishButton id={p.id} name={p.name} />
            <button
              onClick={() => {
                add({ id: p.id, slug: product.slug, name: p.name, price: p.price, image: p.image });
                notify(`${p.name} added to bag`);
              }}
              className="grid h-9 w-9 place-items-center rounded-full border border-line transition hover:border-gold hover:bg-gold hover:text-on-gold"
              aria-label={`Add ${p.name} to bag`}
            >
              <Plus className="h-4 w-4" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
