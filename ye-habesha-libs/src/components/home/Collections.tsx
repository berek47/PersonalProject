"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const cards = [
  { title: "Women", href: "/collections/women", image: "/images/collections/women.webp" },
  { title: "Men", href: "/collections/men", image: "/images/collections/men.webp" },
  { title: "Wedding", href: "/collections/wedding", image: "/images/collections/wedding.webp" },
];

export function Collections() {
  return (
    <section className="border-t border-line bg-bg-alt py-20">
      <div className="container-lux">
        <SectionHeading title="Shop by Collection" />
        <div className="grid gap-4 md:grid-cols-3">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 50, clipPath: "inset(12% 0 0 0)" }}
              whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 1.1, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link href={c.href} className="group relative block aspect-[4/3] overflow-hidden rounded-md border border-line md:aspect-[5/4]">
                <Image src={c.image} alt={`${c.title} collection`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-[1.6s] ease-lux group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <div className="absolute inset-0 rounded-md ring-1 ring-inset ring-gold/0 transition duration-700 group-hover:ring-gold/60" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                  <div>
                    <h3 className="font-display text-2xl tracking-[0.08em] text-[#f4ecdc]">{c.title.toUpperCase()}</h3>
                    <p className="mt-1 text-sm text-[#f4ecdc]/75">Explore Collection</p>
                  </div>
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-[#f4ecdc]/50 text-[#f4ecdc] transition duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-[#1b1408]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
