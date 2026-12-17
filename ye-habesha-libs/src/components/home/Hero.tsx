"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { TibebPattern } from "@/components/ui/Pattern";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="grain relative isolate h-[min(88svh,780px)] min-h-[560px] overflow-hidden border-b border-line">
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <motion.div initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease }} className="absolute inset-0">
          <Image src="/images/hero-dark.webp" alt="Model wearing a white habesha kemis with gold tibeb" fill preload sizes="100vw" quality={85} className="dark-only object-cover object-[80%_center] md:object-[70%_center]" />
          <Image src="/images/hero-light.webp" alt="Model wearing a white habesha kemis with gold tibeb" fill sizes="100vw" quality={85} className="light-only object-cover object-[80%_center] md:object-[70%_center]" />
        </motion.div>
      </motion.div>

      {/* readability gradients */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-bg via-bg/75 to-transparent lg:via-bg/40" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-bg/80 to-transparent" />

      {/* tibeb border */}
      <div className="absolute inset-y-0 left-0 hidden w-16 border-r border-line md:block">
        <TibebPattern id="hero-edge" opacity={0.55} className="h-full w-full [mask-image:linear-gradient(180deg,transparent,black_15%,black_85%,transparent)]" />
      </div>

      <motion.div style={{ y: textY, opacity: fade }} className="container-lux flex h-full items-center md:pl-28">
        <div className="max-w-xl">
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.9, ease }} className="eyebrow">
            The Heritage Collection
          </motion.p>
          <h1 className="mt-5 font-serif text-[clamp(2.9rem,6.4vw,5.4rem)] font-medium leading-[0.98] tracking-tight">
            {["Ethiopian", "Heritage,", "Reimagined."].map((w, i) => (
              <span key={w} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.35 + i * 0.12, duration: 1.1, ease }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.9, duration: 1, ease }} className="mt-7 flex origin-left items-center gap-2 text-gold">
            <span className="h-px w-16 bg-gold" />
            <svg viewBox="0 0 10 10" className="h-2 w-2"><path d="M5 0L10 5L5 10L0 5Z" fill="currentColor" /></svg>
          </motion.div>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.9, ease }} className="mt-6 max-w-sm text-lg leading-relaxed text-text/85">
            Handcrafted tradition for the modern generation.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 0.9, ease }} className="mt-9 flex flex-wrap gap-3">
            <Link href="/shop" className="btn-gold">
              Discover Collection
            </Link>
            <Link href="/lookbook" className="btn-ghost">
              View the Runway <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
