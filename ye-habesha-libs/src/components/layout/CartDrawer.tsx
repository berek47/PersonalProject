"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShoppingBag, Trash2, X, Mail, Copy, Check } from "lucide-react";
import { useCart, cartTotal, cartCount, type CartItem } from "@/store/cart";
import { useUI } from "@/store/ui";
import { formatPrice, site } from "@/lib/site";
import { useHydrated } from "@/lib/hooks";
import { TelegramIcon, WhatsAppIcon } from "@/components/ui/Icons";

function orderText(items: CartItem[], name: string, city: string) {
  const lines = items.map((i) => `- ${i.name}${i.size ? ` (size ${i.size})` : ""} x ${i.qty}: ${formatPrice(i.price * i.qty)}`);
  return [
    `Hello ${site.name}! I would like to order:`,
    "",
    ...lines,
    "",
    `Total: ${formatPrice(cartTotal(items))}`,
    name ? `Name: ${name}` : "",
    city ? `Delivery city: ${city}` : "",
  ]
    .filter((l, i, a) => !(l === "" && a[i - 1] === ""))
    .join("\n")
    .trim();
}

export function CartDrawer() {
  const open = useUI((s) => s.cartOpen);
  const setCart = useUI((s) => s.setCart);
  const hydrated = useHydrated();
  const { items, setQty, remove } = useCart();
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setCart(false);
    document.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [open, setCart]);

  const list = hydrated ? items : [];
  const text = orderText(list, name, city);
  const enc = encodeURIComponent(text);

  const copyAndOpenTelegram = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
    window.open(site.socials.telegram, "_blank", "noopener");
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCart(false)}
          />
          <motion.aside
            role="dialog"
            aria-label="Shopping bag"
            className="fixed right-0 top-0 z-[61] flex h-full w-full max-w-md flex-col border-l border-line bg-bg"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 260 }}
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <div>
                <p className="eyebrow">Your Bag</p>
                <p className="mt-1 text-sm text-muted">{cartCount(list)} item(s)</p>
              </div>
              <button onClick={() => setCart(false)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-gold/10" aria-label="Close bag">
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            {list.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
                <div className="grid h-20 w-20 place-items-center rounded-full border border-line-strong text-gold">
                  <ShoppingBag className="h-8 w-8" strokeWidth={1.2} />
                </div>
                <p className="font-serif text-2xl">Your bag is empty</p>
                <p className="text-sm text-muted">Pieces you add will show up here.</p>
                <Link href="/shop" onClick={() => setCart(false)} className="btn-gold mt-2">
                  Discover Collection
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
                  <AnimatePresence initial={false}>
                    {list.map((i) => (
                      <motion.li
                        key={i.key}
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 30, height: 0 }}
                        className="flex gap-4 py-5"
                      >
                        <div className="stage-bg relative h-28 w-22 shrink-0 overflow-hidden rounded border border-line">
                          <Image src={i.image} alt={i.name} fill sizes="88px" className="object-contain p-1" />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-serif text-lg leading-tight">{i.name}</p>
                            <button onClick={() => remove(i.key)} className="text-muted hover:text-gold" aria-label={`Remove ${i.name}`}>
                              <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                            </button>
                          </div>
                          {i.size && <p className="mt-1 text-xs text-muted">Size: {i.size}</p>}
                          <div className="mt-auto flex items-center justify-between pt-3">
                            <div className="flex items-center rounded-full border border-line">
                              <button className="grid h-8 w-8 place-items-center hover:text-gold" onClick={() => setQty(i.key, i.qty - 1)} aria-label="Decrease">
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-6 text-center text-sm">{i.qty}</span>
                              <button className="grid h-8 w-8 place-items-center hover:text-gold" onClick={() => setQty(i.key, i.qty + 1)} aria-label="Increase">
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <p className="text-sm font-medium">{formatPrice(i.price * i.qty)}</p>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <div className="border-t border-line bg-surface px-6 py-5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted">Subtotal</span>
                    <span className="font-serif text-2xl">{formatPrice(cartTotal(list))}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted">We confirm sizing and shipping with you before you pay.</p>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="rounded border border-line bg-bg px-3 py-2.5 text-sm outline-none placeholder:text-muted focus:border-gold"
                    />
                    <input
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Delivery city"
                      className="rounded border border-line bg-bg px-3 py-2.5 text-sm outline-none placeholder:text-muted focus:border-gold"
                    />
                  </div>
                  <a href={`${site.whatsapp}?text=${enc}`} target="_blank" rel="noreferrer" className="btn-gold mt-4 w-full">
                    <WhatsAppIcon className="h-4 w-4" /> Order via WhatsApp
                  </a>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button onClick={copyAndOpenTelegram} className="btn-ghost px-3">
                      {copied ? <Check className="h-4 w-4" /> : <TelegramIcon className="h-4 w-4" />}
                      {copied ? "Copied" : "Telegram"}
                    </button>
                    <a href={`mailto:${site.email}?subject=${encodeURIComponent("New order from the website")}&body=${enc}`} className="btn-ghost px-3">
                      <Mail className="h-4 w-4" strokeWidth={1.6} /> Email
                    </a>
                  </div>
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-[0.7rem] text-muted">
                    <Copy className="h-3 w-3" /> Telegram copies your order so you can paste it in the chat.
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
