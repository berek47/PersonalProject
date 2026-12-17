"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Mouse, Plus, ShoppingBag } from "lucide-react";
import { products } from "@/lib/products";
import { formatPrice } from "@/lib/site";
import { useTheme } from "@/lib/hooks";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import { WishButton } from "@/components/shop/ProductCard";

const RunwayScene = dynamic(() => import("./RunwayScene"), { ssr: false });

const ease = [0.22, 1, 0.36, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

export function Runway({ id = "runway" }: { id?: string }) {
  const looks = products;
  const N = looks.length;
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [touched, setTouched] = useState(false);
  const theme = useTheme();
  const reduced = useReducedMotion() ?? false;
  const inView = useInView(stage, { margin: "100px 0px" });
  const add = useCart((s) => s.add);
  const { notify, setCart } = useUI();

  const goTo = useCallback(
    (i: number) => {
      const idx = Math.max(0, Math.min(N - 1, i));
      setActive((prev) => {
        if (prev !== idx) setTouched(true);
        return idx;
      });
    },
    [N],
  );

  const activeRef = useRef(active);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    if (!inView) return;
    const key = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight") goTo(activeRef.current + 1);
      if (e.key === "ArrowLeft") goTo(activeRef.current - 1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [inView, goTo]);

  /*
   * Gestures. The page is never locked:
   * - sideways trackpad swipes anywhere on the stage change the look
   * - vertical scrolling over the model (centre of the stage) changes the look, but only while the
   *   section fills the screen and there is a next/previous look; otherwise the page scrolls
   * - vertical scrolling over the side columns always scrolls the page
   * - touch: horizontal swipe changes the look, vertical swipe scrolls
   */
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let acc = 0;
    let gestureUsed = false;
    let gestureCaptured = false;
    let last = 0;

    const inModelZone = (x: number) => {
      const w = window.innerWidth;
      if (w < 1024) return false;
      return x > w * 0.36 && x < w - 340;
    };
    const sectionFillsScreen = () => {
      const r = el.getBoundingClientRect();
      return r.top <= 90 && r.top >= -90 && r.bottom >= window.innerHeight - 90;
    };

    const onWheel = (e: WheelEvent) => {
      const now = performance.now();
      const newGesture = now - last > 220;
      last = now;
      if (newGesture) {
        acc = 0;
        gestureUsed = false;
        gestureCaptured = false;
      }
      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.1;

      if (newGesture) {
        if (horizontal) gestureCaptured = true;
        else if (inModelZone(e.clientX) && sectionFillsScreen()) {
          const dir = e.deltaY > 0 ? 1 : -1;
          const next = activeRef.current + dir;
          gestureCaptured = next >= 0 && next < N;
        }
      }
      if (!gestureCaptured) return; // let the page scroll normally
      e.preventDefault();
      if (gestureUsed) return; // one look per gesture; swallow the momentum tail
      acc += horizontal ? e.deltaX : e.deltaY;
      if (Math.abs(acc) > 30) {
        gestureUsed = true;
        goTo(activeRef.current + (acc > 0 ? 1 : -1));
      }
    };

    let sx = 0;
    let sy = 0;
    const onTouchStart = (e: TouchEvent) => {
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    };
    const onTouchEnd = (e: TouchEvent) => {
      const t = e.changedTouches[0];
      const dx = t.clientX - sx;
      const dy = t.clientY - sy;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) goTo(activeRef.current + (dx < 0 ? 1 : -1));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
    };
  }, [N, goTo]);

  const look = looks[active];
  const onReady = useCallback(() => setReady(true), []);

  const addFullLook = () => {
    for (const p of look.pieces) add({ id: p.id, slug: look.slug, name: p.name, price: p.price, image: p.image });
    notify(`Look ${pad(look.look)} added to your bag`);
    setTimeout(() => setCart(true), 400);
  };

  return (
    <section id={id} className="relative" aria-label="The Tibeb Runway, interactive lookbook">
      <div ref={stage} className="stage-bg relative h-svh min-h-[640px] touch-pan-y overflow-hidden overscroll-x-none border-y border-line">
        {/* faint arches behind the runway */}
        <div aria-hidden className="pointer-events-none absolute inset-0 flex items-end justify-center gap-[6vw] opacity-60">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-[70%] w-[16vw] rounded-t-full border border-line" style={{ opacity: 0.35 + i * 0.12 }} />
          ))}
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-t from-gold/[0.07] to-transparent" />

        {/* 3D stage */}
        <div className="absolute inset-0">
          <RunwayScene
            images={looks.map((l) => l.image)}
            depths={looks.map((l) => l.image.replace(".webp", "-depth.webp"))}
            active={active}
            theme={theme}
            onSelect={(i) => goTo(i)}
            onReady={onReady}
            paused={!inView}
            reducedMotion={reduced}
          />
        </div>

        {/* loader */}
        <AnimatePresence>
          {!ready && (
            <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.8 }} className="absolute inset-0 grid place-items-center">
              <div className="flex flex-col items-center gap-4">
                <span className="h-10 w-10 animate-spin rounded-full border border-line border-t-gold" />
                <span className="eyebrow">Preparing the runway</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* soft scrim so left-hand text stays readable over the queue */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-[42%] bg-gradient-to-r from-stage/85 via-stage/40 to-transparent max-lg:w-full max-lg:bg-gradient-to-t max-lg:from-stage max-lg:via-stage/30 max-lg:to-transparent" />

        {/* overlay UI */}
        <div className="pointer-events-none absolute inset-0 pt-[72px]">
          <div className="container-lux relative h-full">
            {/* title */}
            <div className="pointer-events-auto absolute left-[clamp(1.25rem,4vw,2.5rem)] top-6 max-w-sm sm:top-10">
              <p className="eyebrow">The Tibeb Runway</p>
              <h2 className="mt-3 hidden font-serif text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.02] sm:block">
                Eight looks,
                <br />
                <em className="text-gold-gradient">seen up close.</em>
              </h2>
              <p className="mt-3 hidden max-w-xs text-sm leading-relaxed text-muted sm:block">
                Swipe sideways, or scroll over the model, for the next look. Every piece in the look is listed on the right.
              </p>
              <AnimatePresence>
                {!touched && ready && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-5 hidden items-center gap-2 text-[0.62rem] uppercase tracking-[0.3em] text-muted xl:flex">
                    <Mouse className="h-4 w-4 text-gold [animation:scroll-hint_1.8s_ease-in-out_infinite]" strokeWidth={1.4} /> Scroll or swipe to change the look
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* look counter + info */}
            <div className="pointer-events-auto absolute bottom-6 left-[clamp(1.25rem,4vw,2.5rem)] right-[clamp(1.25rem,4vw,2.5rem)] sm:bottom-10 lg:right-auto lg:max-w-md">
              <p className="font-display text-[0.62rem] tracking-[0.35em] text-muted sm:hidden">
                LOOK <span className="text-gold">{pad(look.look)}</span> / {pad(N)}
              </p>
              <div className="hidden items-end gap-4 sm:flex">
                <div className="relative h-[clamp(3.6rem,7vw,6rem)] min-w-[4.5rem] overflow-hidden">
                  <p className="absolute -top-0 left-0 font-display text-[0.65rem] tracking-[0.4em] text-muted">LOOK</p>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.p
                      key={active}
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: "-100%", opacity: 0 }}
                      transition={{ duration: 0.75, ease }}
                      className="pt-3 font-serif text-[clamp(3rem,6vw,5.2rem)] leading-none text-gold-gradient"
                    >
                      {pad(look.look)}
                    </motion.p>
                  </AnimatePresence>
                </div>
                <p className="pb-2 font-display text-xs tracking-[0.3em] text-muted">/ {pad(N)}</p>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={look.slug} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease } }} exit={{ opacity: 0, y: -6, transition: { duration: 0.22, ease: "easeIn" } }}>
                  <h3 className="mt-1 font-serif text-[1.6rem] leading-tight sm:mt-2 sm:text-3xl">{look.name}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {look.palette}
                    <span className="ml-3 text-gold">{formatPrice(look.price)}</span>
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* mobile pieces strip */}
              <div className="mt-3 flex gap-2 lg:hidden">
                {look.pieces.map((p) => (
                  <Link key={p.id} href={`/product/${look.slug}`} className="stage-bg relative h-14 w-14 overflow-hidden rounded border border-line bg-surface sm:h-16 sm:w-16">
                    <Image src={p.image} alt={p.name} fill sizes="64px" className="object-contain p-1" />
                  </Link>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2 sm:mt-5 sm:gap-3">
                <Link href={`/product/${look.slug}`} className="btn-gold max-sm:flex-1 max-sm:px-4">
                  Shop this look
                </Link>
                <button onClick={addFullLook} className="btn-ghost bg-bg/80 backdrop-blur-sm max-sm:px-4" aria-label="Add full look to bag">
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.6} /> <span className="max-sm:hidden">Add full look</span>
                </button>
              </div>

              <div className="mt-4 flex items-center gap-4 sm:mt-6">
                <button onClick={() => goTo(active - 1)} disabled={active === 0} className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-gold transition hover:bg-gold hover:text-on-gold disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gold" aria-label="Previous look">
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <div className="flex flex-1 gap-1.5">
                  {looks.map((l, i) => (
                    <button key={l.slug} onClick={() => goTo(i)} className="group relative h-6 flex-1" aria-label={`Go to look ${i + 1}`}>
                      <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line-strong" />
                      <motion.span
                        className="absolute inset-x-0 top-1/2 h-[2px] origin-left -translate-y-1/2 bg-gold"
                        initial={false}
                        animate={{ scaleX: i <= active ? 1 : 0 }}
                        transition={{ duration: 0.6, ease }}
                      />
                    </button>
                  ))}
                </div>
                <button onClick={() => goTo(active + 1)} disabled={active === N - 1} className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-gold transition hover:bg-gold hover:text-on-gold disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gold" aria-label="Next look">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* pieces panel (desktop) */}
            <aside className="pointer-events-auto absolute bottom-8 right-[clamp(1.25rem,4vw,2.5rem)] top-8 hidden w-[290px] flex-col lg:flex">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <p className="eyebrow">In this look</p>
                <p className="text-xs text-muted">{look.pieces.length} pieces</p>
              </div>
              <div className="relative mt-4 flex-1">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.ul key={look.slug} className="absolute inset-0 flex flex-col gap-3">
                    {look.pieces.map((p, i) => (
                      <motion.li
                        key={p.id}
                        initial={{ opacity: 0, x: 28 }}
                        animate={{ opacity: 1, x: 0, transition: { delay: 0.06 * i + 0.12, duration: 0.65, ease } }}
                        exit={{ opacity: 0, x: -14, transition: { delay: 0.03 * i, duration: 0.3, ease: "easeIn" } }}
                        className="group card-lux relative flex min-h-0 flex-1 overflow-hidden bg-surface transition hover:border-line-strong"
                      >
                        <Link href={`/product/${look.slug}`} className="relative w-[46%] shrink-0 overflow-hidden">
                          <Image src={p.image} alt={p.name} fill sizes="140px" className="object-contain p-2 transition-transform duration-700 ease-lux group-hover:scale-110" />
                        </Link>
                        <div className="flex flex-1 flex-col justify-center gap-1 py-3 pr-3">
                          <p className="text-sm leading-snug">{p.name}</p>
                          <p className="text-sm text-gold">{formatPrice(p.price)}</p>
                          <div className="mt-2 flex gap-1.5">
                            <WishButton id={p.id} name={p.name} className="h-8 w-8" />
                            <button
                              onClick={() => {
                                add({ id: p.id, slug: look.slug, name: p.name, price: p.price, image: p.image });
                                notify(`${p.name} added to bag`);
                              }}
                              className="grid h-8 w-8 place-items-center rounded-full border border-line bg-bg/60 transition hover:border-gold hover:bg-gold hover:text-on-gold"
                              aria-label={`Add ${p.name} to bag`}
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </motion.ul>
                </AnimatePresence>
              </div>
            </aside>

          </div>
        </div>
      </div>
    </section>
  );
}
